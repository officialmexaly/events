"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Search, SearchX, X } from "lucide-react";

import { AdminEntity, AdminRecord, useAdminData } from "@/components/AdminProvider";
import { entityMeta } from "@/components/adminConfig";

type NavItem =
  | { kind: "table"; entity: AdminEntity }
  | { kind: "record"; entity: AdminEntity; record: AdminRecord; field: string };

const MAX_PER_TABLE = 5;
const MAX_RECORDS = 20;

function humanizeKey(key: string) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^./, (char) => char.toUpperCase());
}

/** Search every own column of a record (not just name/subtitle/status) and
 * report which column matched, so results read like "table + row + column". */
function findMatchingField(record: AdminRecord, q: string): string | null {
  for (const [key, value] of Object.entries(record)) {
    if (key === "id" || value === undefined || value === null) continue;
    if (String(value).toLowerCase().includes(q)) {
      return key;
    }
  }
  return null;
}

export function AdminSearch({ className = "" }: { className?: string }) {
  const router = useRouter();
  const { records } = useAdminData();
  const containerRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const { tableItems, groups, navItems } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { tableItems: [], groups: [], navItems: [] as NavItem[] };

    const matchingEntities = (Object.keys(entityMeta) as AdminEntity[]).filter((entity) => {
      const meta = entityMeta[entity];
      return (
        entity.toLowerCase().includes(q) ||
        meta.plural.toLowerCase().includes(q) ||
        meta.singular.toLowerCase().includes(q)
      );
    });

    const rawGroups: { entity: AdminEntity; items: { record: AdminRecord; field: string }[] }[] = [];
    let recordCount = 0;
    (Object.keys(records) as AdminEntity[]).forEach((entity) => {
      if (recordCount >= MAX_RECORDS) return;
      const items: { record: AdminRecord; field: string }[] = [];
      for (const record of records[entity]) {
        const field = findMatchingField(record, q);
        if (field) {
          items.push({ record, field });
          recordCount += 1;
          if (items.length >= MAX_PER_TABLE || recordCount >= MAX_RECORDS) break;
        }
      }
      if (items.length) rawGroups.push({ entity, items });
    });

    const navItems: NavItem[] = [
      ...matchingEntities.map((entity): NavItem => ({ kind: "table", entity })),
      ...rawGroups.flatMap((group) =>
        group.items.map((item): NavItem => ({ kind: "record", entity: group.entity, record: item.record, field: item.field }))
      ),
    ];

    // Attach each row's position in navItems up front so rendering never
    // needs to mutate a counter (keeps render pure).
    let cursor = 0;
    const tableItems = matchingEntities.map((entity) => ({ entity, index: cursor++ }));
    const groups = rawGroups.map((group) => ({
      entity: group.entity,
      items: group.items.map((item) => ({ ...item, index: cursor++ })),
    }));

    return { tableItems, groups, navItems };
  }, [query, records]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function goTo(item: NavItem) {
    if (item.kind === "table") {
      router.push(`/admin/${item.entity}`);
    } else {
      router.push(`/admin/${item.entity}/${item.record.id}`);
    }
    setQuery("");
    setOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!navItems.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % navItems.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + navItems.length) % navItems.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      goTo(navItems[activeIndex]);
    }
  }

  return (
    <div ref={containerRef} className={`relative w-full max-w-md ${className}`}>
      <label className="flex w-full items-center gap-2 rounded-full border border-slate-border bg-surface-container-lowest px-4 py-2 transition-all focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/20">
        <Search size={16} className="text-on-surface-variant" />
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          className="w-full border-none bg-transparent p-0 font-body-md text-body-md text-on-background placeholder:text-outline focus:outline-none"
          placeholder="Search tables, rows, and columns..."
          role="combobox"
          aria-expanded={open && navItems.length > 0}
          aria-autocomplete="list"
          aria-controls="admin-search-results"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveIndex(0);
              setOpen(false);
            }}
            className="text-on-surface-variant hover:text-on-background"
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        ) : null}
      </label>

      <AnimatePresence>
        {open && query.trim() ? (
          <motion.div
            id="admin-search-results"
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-0 right-0 top-full z-40 mt-2 max-h-96 origin-top overflow-y-auto rounded-xl border border-slate-border bg-surface-container-lowest p-1.5 shadow-xl"
          >
            {navItems.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-8 text-center">
                <SearchX size={20} className="text-outline-variant" />
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  No results for &ldquo;{query}&rdquo;
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {tableItems.length > 0 && (
                  <div>
                    <p className="px-2.5 pb-1 pt-1 font-label-caps text-[10px] tracking-[0.12em] text-on-surface-variant/70">
                      TABLES
                    </p>
                    <ul className="flex flex-col gap-0.5">
                      {tableItems.map(({ entity, index }) => (
                        <li key={`table-${entity}`}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => goTo({ kind: "table", entity })}
                            className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left transition-colors duration-150 ${
                              index === activeIndex ? "bg-slate-surface" : "hover:bg-slate-surface/60"
                            }`}
                          >
                            <LayoutGrid size={14} className="text-primary" />
                            <span className="font-table-header text-table-header text-on-background">
                              {entityMeta[entity].plural}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {groups.map((group) => (
                  <div key={`group-${group.entity}`}>
                    <p className="px-2.5 pb-1 pt-1 font-label-caps text-[10px] tracking-[0.12em] text-on-surface-variant/70">
                      {entityMeta[group.entity].plural.toUpperCase()}
                    </p>
                    <ul className="flex flex-col gap-0.5">
                      {group.items.map((item) => {
                        const { index } = item;
                        return (
                          <li key={`${group.entity}-${item.record.id}`}>
                            <button
                              type="button"
                              onMouseEnter={() => setActiveIndex(index)}
                              onClick={() => goTo({ kind: "record", entity: group.entity, record: item.record, field: item.field })}
                              className={`flex w-full flex-col items-start gap-0.5 rounded-md px-2.5 py-2 text-left transition-colors duration-150 ${
                                index === activeIndex ? "bg-slate-surface" : "hover:bg-slate-surface/60"
                              }`}
                            >
                              <span className="font-table-header text-table-header text-on-background">
                                {item.record.name}
                              </span>
                              <span className="font-body-sm text-body-sm text-on-surface-variant">
                                Matched in {humanizeKey(item.field)}: &ldquo;{String(item.record[item.field])}&rdquo;
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

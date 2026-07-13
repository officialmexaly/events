"use client";

import type { LucideIcon } from "lucide-react";
import { MoreVertical } from "lucide-react";

import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";

export type ListView = {
  key: string;
  label: string;
  icon: LucideIcon;
};

export type ListAction = {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  shortcut?: string;
};

export function ListOverflowMenu({
  views,
  activeView,
  onViewChange,
  actions,
}: {
  views?: ListView[];
  activeView?: string;
  onViewChange?: (key: string) => void;
  actions: ListAction[];
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="outline" className="border-slate-border px-2 text-on-background">
          <MoreVertical size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-xl border-slate-border/60 bg-surface-container-lowest/80 backdrop-blur-md backdrop-saturate-150">
        {views && views.length > 0 && (
          <>
            <DropdownMenuLabel className="font-label-caps text-label-caps text-on-surface-variant">
              Views
            </DropdownMenuLabel>
            {views.map((view) => {
              const Icon = view.icon;
              return (
                <DropdownMenuItem
                  key={view.key}
                  onClick={() => onViewChange?.(view.key)}
                  className="gap-2 font-body-sm text-body-sm text-on-background"
                >
                  <Icon size={15} className={activeView === view.key ? "text-primary" : "text-on-surface-variant"} />
                  {view.label}
                </DropdownMenuItem>
              );
            })}
            <DropdownMenuSeparator />
          </>
        )}
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <DropdownMenuItem
              key={action.label}
              onClick={action.onClick}
              className="gap-2 font-body-sm text-body-sm text-on-background"
            >
              <Icon size={15} className="text-on-surface-variant" />
              {action.label}
              {action.shortcut && (
                <span className="ml-auto font-label-caps text-[10px] text-outline">
                  {action.shortcut}
                </span>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

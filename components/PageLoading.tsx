"use client";

import { motion, useReducedMotion } from "framer-motion";

type PageLoadingProps = {
  variant?: "site" | "admin";
};

export function PageLoading({ variant = "site" }: PageLoadingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={`flex min-h-screen items-center justify-center overflow-hidden ${
        variant === "admin" ? "bg-slate-950 text-white" : "bg-stone-50 text-slate-950"
      }`}
    >
      <div className="relative w-full max-w-md px-6">
        <motion.div
          aria-hidden="true"
          className={`absolute inset-x-12 top-1/2 h-40 -translate-y-1/2 rounded-full blur-3xl ${
            variant === "admin" ? "bg-orange-500/20" : "bg-orange-300/35"
          }`}
          animate={reduceMotion ? undefined : { opacity: [0.5, 1, 0.5], scale: [0.96, 1, 0.96] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />

        <div
          className={`relative rounded-3xl border p-6 shadow-xl ${
            variant === "admin"
              ? "border-white/10 bg-white/5"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center gap-4">
            <motion.div
              className={`size-12 rounded-2xl ${
                variant === "admin" ? "bg-orange-500" : "bg-slate-950"
              }`}
              animate={reduceMotion ? undefined : { rotate: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="min-w-0 flex-1">
              <div className="h-4 w-28 rounded-full bg-current/15" />
              <div className="mt-3 h-3 w-44 rounded-full bg-current/10" />
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <div className="h-3 rounded-full bg-current/10" />
            <div className="h-3 w-5/6 rounded-full bg-current/10" />
            <div className="h-3 w-3/5 rounded-full bg-current/10" />
          </div>

          <div className="mt-8 flex items-center gap-3">
            <motion.div
              className={`h-10 flex-1 rounded-full ${
                variant === "admin" ? "bg-orange-500/90" : "bg-slate-950"
              }`}
              animate={reduceMotion ? undefined : { opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <div
              className={`h-10 w-24 rounded-full ${
                variant === "admin" ? "bg-white/10" : "bg-slate-200"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

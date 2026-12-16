"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

// The state lives in <html data-sidebar> (restored before paint in app/layout.tsx), so the server
// renders the shell the same way for everyone and there's no React state to sync.
export function SidebarToggle() {
  const toggle = () => {
    const next = document.documentElement.dataset.sidebar === "collapsed" ? "expanded" : "collapsed";
    document.documentElement.dataset.sidebar = next;
    localStorage.setItem("sidebar", next);
  };
  return (
    <button
      type="button"
      onClick={toggle}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[15px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground collapsed:justify-center collapsed:px-0"
    >
      <PanelLeftClose className="size-5 opacity-60 collapsed:hidden" />
      <PanelLeftOpen className="hidden size-5 opacity-60 collapsed:block collapsed:size-6" />
      <span className="collapsed:hidden">Collapse</span>
      <span className="sr-only hidden collapsed:inline">Expand sidebar</span>
    </button>
  );
}

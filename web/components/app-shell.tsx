import { LogOut } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { logout } from "@/app/login/actions";
import { Brand } from "@/components/brand";
import { ActiveBottomNav, ActiveSidebarNav, BottomNav, SidebarNav } from "@/components/nav-links";
import { ScanStatus } from "@/components/scan-status";
import { SidebarToggle } from "@/components/sidebar-toggle";
import { getStats } from "@/lib/jobs";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 flex h-[calc(3.5rem+env(safe-area-inset-top))] items-center pt-[env(safe-area-inset-top)] justify-between border-b border-border/60 bg-background/70 px-4 backdrop-blur-xl md:hidden">
        <Link href="/" aria-label="Job Hunter home">
          <Brand />
        </Link>
        <Suspense>
          <ScanStatus compact />
        </Suspense>
      </header>

      {/* Full-height panel on the left edge, separated by a hairline; collapses to a 4rem icon rail. */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-sidebar-border bg-sidebar p-3 md:flex collapsed:w-16">
        <Link href="/" aria-label="Job Hunter home" className="mb-6 px-2 pt-2 collapsed:flex collapsed:justify-center collapsed:px-0">
          <Brand />
        </Link>
        {/* Collapsed, the icons sit in the vertical middle of the rail (the aside is fixed, so it anchors this). */}
        <div className="collapsed:absolute collapsed:inset-x-3 collapsed:top-1/2 collapsed:-translate-y-1/2">
          <Suspense fallback={<SidebarNav />}>
            <SidebarWithCounts />
          </Suspense>
        </div>
        <div className="mt-auto flex flex-col gap-2">
          <div className="rounded-xl border border-sidebar-border bg-background p-3 collapsed:flex collapsed:justify-center collapsed:border-0 collapsed:bg-transparent collapsed:py-2">
            <Suspense>
              <ScanStatus />
            </Suspense>
          </div>
          <SidebarToggle />
          <form action={logout}>
            <button
              type="submit"
              title="Log out"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[15px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground collapsed:justify-center collapsed:px-0"
            >
              <LogOut className="size-5 opacity-60 collapsed:size-6" />
              <span className="collapsed:sr-only">Log out</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Left padding clears the panel (15rem, or 4rem collapsed). The right padding mirrors it once the window
          fits a max-w-4xl page (56rem) on top, so the page is centered on the window, not beside the panel. */}
      <main className="pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-0 md:pl-60 md:pr-[clamp(0px,calc(100%_-_71rem),15rem)] md:in-data-[sidebar=collapsed]:pl-16 md:in-data-[sidebar=collapsed]:pr-[clamp(0px,calc(100%_-_60rem),4rem)]">{children}</main>

      <Suspense fallback={<BottomNav />}>
        <ActiveBottomNav />
      </Suspense>
    </div>
  );
}

async function SidebarWithCounts() {
  const stats = await getStats();
  const counts = { "/": stats.new, "/saved": stats.saved, "/applied": stats.applied };
  return (
    <Suspense fallback={<SidebarNav counts={counts} />}>
      <ActiveSidebarNav counts={counts} />
    </Suspense>
  );
}

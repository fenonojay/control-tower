import type { ReactNode } from "react";
import { BuildingIcon, CalendarIcon, ChevronIcon, GridIcon, PulseIcon, SettingsIcon, SlidersIcon, UsersIcon } from "./icons";

const navigation = [
  { label: "Dashboard", icon: GridIcon, active: true },
  { label: "Events", icon: CalendarIcon },
  { label: "Clients", icon: UsersIcon },
  { label: "Hotels", icon: BuildingIcon },
  { label: "Activity", icon: PulseIcon },
  { label: "Settings", icon: SettingsIcon },
];

const filters = ["Sep 20 - Oct 18", "Maya Nguyen", "All markets", "All hotels", "All clients"];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0c131d] text-[#dce2e7]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-56 flex-col border-r border-[#293747] bg-[#101a26] lg:flex">
        <div className="flex h-[72px] items-center justify-between border-b border-[#293747] px-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center border border-[#7d8ea0] bg-[#1e3044] text-xs font-bold tracking-tight text-[#e3c78a]">CT</span>
            <div><p className="text-sm font-semibold tracking-tight text-[#f0f2f1]">Control Tower</p><p className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#77899c]">Hotel Sales</p></div>
          </div>
          <button type="button" aria-label="Collapse sidebar" className="grid h-7 w-7 place-items-center border border-[#35475b] text-[#9aabba] transition-colors hover:bg-[#203045]"><ChevronIcon className="h-3.5 w-3.5 rotate-180" /></button>
        </div>
        <nav className="flex-1 px-2 py-4" aria-label="Primary navigation">
          <ul className="space-y-1">
            {navigation.map(({ label, icon: Icon, active }) => <li key={label}><button type="button" aria-label={`Open ${label}`} aria-current={active ? "page" : undefined} className={`flex h-9 w-full items-center gap-3 border px-3 text-left text-sm transition-colors ${active ? "border-[#3c5873] bg-[#1a2a3b] text-[#edf0ed]" : "border-transparent text-[#91a0ae] hover:border-[#2d4054] hover:bg-[#172535] hover:text-[#e5e8e9]"}`}><Icon className="h-4 w-4" />{label}</button></li>)}
          </ul>
        </nav>
        <div className="border-t border-[#293747] p-3">
          <div className="flex items-center gap-2.5 border border-[#2e4053] bg-[#142130] p-2.5"><span className="grid h-7 w-7 place-items-center rounded-full bg-[#36536d] text-[10px] font-bold text-[#f1dfb4]">MN</span><div className="min-w-0"><p className="truncate text-xs font-medium text-[#e0e5e8]">Maya Nguyen</p><p className="text-[10px] text-[#7f91a3]">Senior Sales</p></div></div>
        </div>
      </aside>
      <main className="lg:pl-56">
        <header className="sticky top-0 z-10 border-b border-[#293747] bg-[#101a26]/95 px-4 py-3 backdrop-blur lg:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <div className="mr-auto flex items-center gap-2 lg:hidden"><span className="grid h-7 w-7 place-items-center border border-[#7d8ea0] bg-[#1e3044] text-[10px] font-bold text-[#e3c78a]">CT</span><span className="text-sm font-semibold">Control Tower</span></div>
            <div className="hidden items-center gap-2 sm:flex"><SlidersIcon className="h-4 w-4 text-[#8295a8]" /><span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8295a8]">View</span></div>
            {filters.map((filter, index) => <button key={filter} type="button" aria-label={`${["Date range", "Owner", "Market", "Hotel", "Client"][index]} filter: ${filter}`} className="control-button">{filter}<ChevronIcon className="h-3 w-3 rotate-90" /></button>)}
            <div className="ml-auto flex border border-[#3a4b5f] bg-[#0f1824] p-0.5" role="group" aria-label="Dashboard scope"><button type="button" aria-label="Show my view" className="bg-[#2c4660] px-3 py-1.5 text-xs font-semibold text-[#edf1f1]">My</button><button type="button" aria-label="Show team view" className="px-3 py-1.5 text-xs text-[#9cadbc] hover:text-[#e5e8e9]">Team</button></div>
          </div>
        </header>
        <div className="mx-auto max-w-[1680px] p-4 lg:p-6">{children}</div>
      </main>
    </div>
  );
}

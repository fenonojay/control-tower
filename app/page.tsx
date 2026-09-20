import { AppShell } from "./components/app-shell";
import { ActivityPanel, ClosingQueuePanel, HotEventsPanel, PipelinePanel, TimelinePanel, TodayPanel } from "./components/dashboard-panels";

export default function Home() {
  return (
    <AppShell>
      <div className="mb-5 flex items-end justify-between border-b border-[#293747] pb-4">
        <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8396a7]">Sales operations</p><h1 className="mt-1 text-xl font-semibold tracking-tight text-[#edf0ee]">Dashboard</h1></div>
        <p className="hidden text-right text-xs text-[#8294a4] sm:block">Sunday, September 20, 2026<br /><span className="text-[#65798c]">All times Central</span></p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <TodayPanel />
        <ActivityPanel />
        <HotEventsPanel />
        <ClosingQueuePanel />
        <PipelinePanel />
        <TimelinePanel />
      </div>
    </AppShell>
  );
}

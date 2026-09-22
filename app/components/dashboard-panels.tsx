"use client";

import { useEffect, useState } from "react";
import { activities as initialActivities, closingTasks, events, getClient, getEvent, getHotel, getOwner, hotEvents, priorities, timeline, type Activity } from "@/app/data/dashboard";
import { DashboardWindow } from "./dashboard-window";
import { CalendarIcon, CloseIcon, DocumentIcon, PlusIcon, PulseIcon, UsersIcon } from "./icons";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function toneClass(tone: "urgent" | "watch" | "calm") { return { urgent: "border-[#ae6658] bg-[#382528] text-[#e4a498]", watch: "border-[#8f7750] bg-[#352f25] text-[#e3c88b]", calm: "border-[#3d6470] bg-[#1e3039] text-[#9bc7d1]" }[tone]; }

function EventMeta({ eventId }: { eventId: string }) {
  const event = getEvent(eventId);
  if (!event) return null;
  const client = getClient(event.clientId);
  const hotel = getHotel(event.hotelId);
  return <p className="truncate text-[11px] text-[#91a0ae]">{client?.company} <span className="px-1 text-[#536779]">/</span> {hotel?.name}</p>;
}

export function TodayPanel() {
  return <DashboardWindow title="Today" eyebrow="Sunday, September 20" className="lg:col-span-1"><div className="divide-y divide-[#263647]">{priorities.map((priority) => <div key={priority.id} className="flex gap-3 px-3 py-2"><span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${priority.tone === "urgent" ? "bg-[#d78476]" : priority.tone === "watch" ? "bg-[#d2b16d]" : "bg-[#6ba9b7]"}`} /><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><p className="text-sm font-medium text-[#e1e6e8]">{priority.label}</p><span className={`shrink-0 border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide ${toneClass(priority.tone)}`}>{priority.due}</span></div><EventMeta eventId={priority.eventId} /><p className="mt-1 text-xs text-[#b2bec8]">{priority.detail}</p></div></div>)}</div><div className="border-t border-[#304054] bg-[#13202e] px-3 py-2.5"><p className="text-xs text-[#d5c291]"><span className="font-semibold">Alert:</span> Northstar has 2 unresolved approval points before signing.</p></div></DashboardWindow>;
}

export function ActivityPanel() {
  const [activities, setActivities] = useState(initialActivities);
  const [menu, setMenu] = useState<"closed" | "root" | "activity">("closed");
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (menu === "closed") return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenu("closed");
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menu]);

  function selectAction(action: "Upload Document" | "New Event" | "New Client") {
    setNotice(`${action} is ready for local MVP entry.`);
    setMenu("closed");
  }

  function logActivity(type: Activity["type"]) {
    setActivities((current) => [{ id: `activity-local-${current.length}`, eventId: "event-northstar-summit", ownerId: "owner-maya", summary: `Logged ${type.toLowerCase()} for Northstar Leadership Summit`, time: "Now", type }, ...current]);
    setNotice(`${type} logged to the local activity feed.`);
    setMenu("closed");
  }

  const rootActions = [
    { label: "Log", description: "Log Activity", className: "quick-add-ring-north", icon: PulseIcon, onClick: () => setMenu("activity") },
    { label: "Doc", description: "Upload Document", className: "quick-add-ring-east", icon: DocumentIcon, onClick: () => selectAction("Upload Document") },
    { label: "Event", description: "New Event", className: "quick-add-ring-south", icon: CalendarIcon, onClick: () => selectAction("New Event") },
    { label: "Client", description: "New Client", className: "quick-add-ring-west", icon: UsersIcon, onClick: () => selectAction("New Client") },
  ];
  const activityActions: Activity["type"][] = ["Call", "Email", "Note", "Meeting"];

  return <DashboardWindow title="Completed Activity" eyebrow="Live log"><div className="activity-panel-body"><div className="activity-feed divide-y divide-[#263647]">{activities.map((activity) => { const event = getEvent(activity.eventId); const owner = getOwner(activity.ownerId); return <article key={activity.id} className="flex gap-2.5 px-3 py-2"><span className="mt-0.5 grid h-5 w-5 shrink-0 rounded-full bg-[#29445a] text-[8px] font-bold text-[#d2e0e4]">{owner?.initials}</span><div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><p className="truncate text-xs font-medium text-[#dce2e6]">{event?.name}</p><time className="shrink-0 text-[10px] text-[#718497]">{activity.time}</time></div><p className="truncate text-[11px] text-[#99a9b6]">{activity.summary}</p></div></article>; })}</div><div className="quick-add-dock"><div><p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7f92a3]">Quick capture</p><p className="mt-1 max-w-32 text-[10px] leading-4 text-[#8193a2]">Add a local activity, document, event, or client.</p>{notice && <p className="mt-2 max-w-36 text-[10px] leading-4 text-[#b8cbd3]" role="status">{notice}</p>}</div><div className="quick-add-hub"><div className={`quick-add-ring ${menu === "closed" ? "hidden" : ""}`} role="menu" aria-label={menu === "activity" ? "Log activity type" : "Quick add actions"}>{menu === "root" && rootActions.map((action) => { const Icon = action.icon; return <button key={action.label} type="button" role="menuitem" aria-label={action.description} className={`quick-add-option ${action.className}`} onClick={action.onClick}><Icon className="h-3.5 w-3.5" /><span>{action.label}</span></button>; })}{menu === "activity" && activityActions.map((type, index) => <button key={type} type="button" role="menuitem" className={`quick-add-option quick-add-ring-${["north", "east", "south", "west"][index]}`} onClick={() => logActivity(type)}><span>{type}</span></button>)}</div><button type="button" aria-label={menu === "closed" ? "Open quick add" : "Close quick add"} aria-expanded={menu !== "closed"} className="quick-add-trigger" onClick={() => setMenu((current) => current === "closed" ? "root" : "closed")}>{menu === "closed" ? <><PlusIcon className="h-4 w-4" /><span>Add</span></> : <><CloseIcon className="h-4 w-4" /><span>Close</span></>}</button></div></div></div></DashboardWindow>;
}

export function HotEventsPanel() {
  return <DashboardWindow title="Hot Events" eyebrow="Time-sensitive" className="lg:col-span-1"><div className="divide-y divide-[#263647]">{hotEvents.map((item) => <article key={item.id} className="px-3 py-2"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="truncate text-sm font-medium text-[#e2e6e5]">{getEvent(item.eventId)?.name}</p><p className="mt-0.5 text-xs text-[#b5c0c8]">{item.label}</p></div><span className={`shrink-0 border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide ${toneClass(item.tone)}`}>{item.due}</span></div><p className="mt-1.5 text-[11px] text-[#8598a8]">{item.detail}</p></article>)}</div></DashboardWindow>;
}

export function ClosingQueuePanel() {
  return <DashboardWindow title="Closing Queue" eyebrow="Revenue unblockers" className="min-h-[290px]"><div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left"><thead className="border-b border-[#304054] bg-[#13202e] text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7f92a3]"><tr><th className="px-3 py-2">Event</th><th className="px-3 py-2">Pressure point</th><th className="px-3 py-2">Owner</th><th className="px-3 py-2 text-right">Due</th></tr></thead><tbody className="divide-y divide-[#263647]">{closingTasks.map((task) => { const event = getEvent(task.eventId); const owner = getOwner(task.ownerId); return <tr key={task.id} className="text-xs"><td className="px-3 py-3"><p className="font-medium text-[#dfe4e7]">{event?.name}</p><p className="text-[10px] text-[#7e91a3]">{money.format(event?.value ?? 0)}</p></td><td className="px-3 py-3"><p className="font-medium text-[#cbd4d9]">{task.action}</p><p className="text-[10px] text-[#8294a4]">{task.detail}</p></td><td className="px-3 py-3"><span className="flex items-center gap-1.5 text-[#aab7c1]"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#29445a] text-[8px] font-bold text-[#d5e2e4]">{owner?.initials}</span>{owner?.name.split(" ")[0]}</span></td><td className="px-3 py-3 text-right"><span className={`border px-1.5 py-1 text-[9px] font-semibold ${toneClass(task.tone)}`}>{task.due}</span></td></tr>; })}</tbody></table></div></DashboardWindow>;
}

export function PipelinePanel() {
  const stages = ["Lead", "Prospect", "Contract Out", "Definite Signed"] as const;
  return <DashboardWindow title="Pipeline" eyebrow="Active event value" className="min-h-[290px] lg:col-span-2"><div className="grid h-[238px] grid-cols-4 divide-x divide-[#304054]">{stages.map((stage) => { const stageEvents = events.filter((event) => event.stage === stage); const total = stageEvents.reduce((sum, event) => event.value + sum, 0); return <div key={stage} className="min-w-0 p-2.5"><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#7f91a3]">{stage}</p><p className="mt-1 text-sm font-semibold tracking-tight text-[#e0e5e5]">{money.format(total)}</p><p className="mb-3 text-[10px] text-[#8093a3]">{stageEvents.length} event{stageEvents.length === 1 ? "" : "s"}</p><div className="space-y-2">{stageEvents.map((event) => <article key={event.id} className="border-l-2 border-[#587d9a] bg-[#142231] px-2 py-1.5"><p className="truncate text-[11px] font-medium text-[#d4dce1]">{event.name}</p><p className="truncate text-[10px] text-[#8396a6]">{getClient(event.clientId)?.company}</p></article>)}</div></div>; })}</div></DashboardWindow>;
}

export function TimelinePanel() {
  return <DashboardWindow title="Upcoming Timeline" eyebrow="Planning and execution runway" className="min-h-[216px] lg:col-span-3" action={<span className="text-[10px] text-[#889aaa]">Sep 22 - Oct 9</span>}><div className="overflow-x-auto p-4"><div className="relative min-w-[820px] pt-5"><div className="flex justify-between border-b border-dashed border-[#405366] pb-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#718599]"><span>Sep 22</span><span>Sep 25</span><span>Sep 29</span><span>Oct 3</span><span>Oct 9</span></div><div className="absolute left-0 right-0 top-[73px] border-t border-[#4a5e70]" />{timeline.map((milestone) => { const event = getEvent(milestone.eventId); const colors = { blue: "border-[#6097ac] bg-[#1c3543] text-[#b9d7df]", gold: "border-[#a68a57] bg-[#382f22] text-[#e2ca95]", slate: "border-[#607488] bg-[#24303e] text-[#c4d0d8]" }; return <article key={milestone.id} className="absolute top-9 w-36 -translate-x-1/2" style={{ left: `${milestone.position}%` }}><span className={`mb-2 block h-3 w-3 border-2 ${colors[milestone.tone]}`} /><div className={`border p-2 ${colors[milestone.tone]}`}><p className="text-[10px] font-semibold">{milestone.label}</p><p className="mt-1 truncate text-[9px] opacity-80">{event?.name}</p><time className="mt-1 block text-[9px] opacity-70">{milestone.date}</time></div></article>; })}</div></div></DashboardWindow>;
}

export type Owner = {
  id: string;
  initials: string;
  name: string;
};

export type Client = {
  id: string;
  company: string;
  contact: string;
};

export type Hotel = {
  id: string;
  name: string;
  market: string;
};

export type Event = {
  id: string;
  name: string;
  clientId: string;
  hotelId: string;
  ownerId: string;
  dates: string;
  rooms: number;
  value: number;
  stage: "Lead" | "Prospect" | "Contract Out" | "Definite Signed";
};

export type Activity = {
  id: string;
  eventId: string;
  ownerId: string;
  summary: string;
  time: string;
  type: "Call" | "Email" | "Note" | "Meeting";
};

export type Priority = {
  id: string;
  eventId: string;
  label: string;
  detail: string;
  due: string;
  tone: "urgent" | "watch" | "calm";
};

export type ClosingTask = {
  id: string;
  eventId: string;
  ownerId: string;
  action: string;
  detail: string;
  due: string;
  tone: "urgent" | "watch" | "calm";
};

export type TimelineMilestone = {
  id: string;
  eventId: string;
  label: string;
  date: string;
  position: number;
  tone: "blue" | "gold" | "slate";
};

export const owners: Owner[] = [
  { id: "owner-maya", initials: "MN", name: "Maya Nguyen" },
  { id: "owner-sam", initials: "SL", name: "Sam Lee" },
  { id: "owner-jules", initials: "JR", name: "Jules Rivera" },
];

export const clients: Client[] = [
  { id: "client-northstar", company: "Northstar Health", contact: "Ava Patel" },
  { id: "client-archer", company: "Archer & Row", contact: "Daniel Cho" },
  { id: "client-mosaic", company: "Mosaic Works", contact: "Tess Monroe" },
  { id: "client-peregrine", company: "Peregrine Systems", contact: "Owen Black" },
];

export const hotels: Hotel[] = [
  { id: "hotel-peninsula", name: "The Peninsula Chicago", market: "Chicago" },
  { id: "hotel-line", name: "The LINE Austin", market: "Austin" },
  { id: "hotel-pendry", name: "Pendry West Hollywood", market: "Los Angeles" },
  { id: "hotel-langham", name: "The Langham Boston", market: "Boston" },
];

export const events: Event[] = [
  {
    id: "event-northstar-summit",
    name: "Northstar Leadership Summit",
    clientId: "client-northstar",
    hotelId: "hotel-peninsula",
    ownerId: "owner-maya",
    dates: "Oct 14-17, 2026",
    rooms: 184,
    value: 286000,
    stage: "Contract Out",
  },
  {
    id: "event-archer-forum",
    name: "Archer Creative Forum",
    clientId: "client-archer",
    hotelId: "hotel-line",
    ownerId: "owner-sam",
    dates: "Nov 3-6, 2026",
    rooms: 96,
    value: 118000,
    stage: "Prospect",
  },
  {
    id: "event-mosaic-offsite",
    name: "Mosaic Product Offsite",
    clientId: "client-mosaic",
    hotelId: "hotel-pendry",
    ownerId: "owner-maya",
    dates: "Sep 28-Oct 1, 2026",
    rooms: 72,
    value: 94000,
    stage: "Definite Signed",
  },
  {
    id: "event-peregrine-qbr",
    name: "Peregrine Q4 Planning",
    clientId: "client-peregrine",
    hotelId: "hotel-langham",
    ownerId: "owner-jules",
    dates: "Dec 8-10, 2026",
    rooms: 128,
    value: 164000,
    stage: "Lead",
  },
];

export const activities: Activity[] = [
  { id: "activity-1", eventId: "event-northstar-summit", ownerId: "owner-maya", summary: "Sent revised attrition language to Ava Patel", time: "09:42", type: "Email" },
  { id: "activity-2", eventId: "event-archer-forum", ownerId: "owner-sam", summary: "Hotel confirmed rooftop hold through Friday", time: "09:18", type: "Call" },
  { id: "activity-3", eventId: "event-mosaic-offsite", ownerId: "owner-maya", summary: "Added final rooming list review to production plan", time: "08:55", type: "Note" },
  { id: "activity-4", eventId: "event-peregrine-qbr", ownerId: "owner-jules", summary: "Discovery scheduled with Owen Black", time: "Yesterday", type: "Meeting" },
];

export const priorities: Priority[] = [
  { id: "priority-1", eventId: "event-northstar-summit", label: "Resolve legal redline", detail: "Client counsel returned clause 8.2", due: "Due 10:30", tone: "urgent" },
  { id: "priority-2", eventId: "event-archer-forum", label: "Protect the room block", detail: "Hold expires at 16:00 CT", due: "Today", tone: "watch" },
  { id: "priority-3", eventId: "event-mosaic-offsite", label: "Confirm pre-con attendees", detail: "6 of 9 department leads confirmed", due: "Tomorrow", tone: "calm" },
];

export const hotEvents: Priority[] = [
  { id: "hot-1", eventId: "event-archer-forum", label: "Competing proposal received", detail: "Client requested response before 14:00 CT", due: "5h left", tone: "urgent" },
  { id: "hot-2", eventId: "event-peregrine-qbr", label: "Dates shifted by one week", detail: "Re-check Langham availability for Dec 15", due: "Today", tone: "watch" },
  { id: "hot-3", eventId: "event-northstar-summit", label: "F&B minimum needs approval", detail: "Variance is $12,400 over first pass", due: "Tomorrow", tone: "calm" },
];

export const closingTasks: ClosingTask[] = [
  { id: "closing-1", eventId: "event-northstar-summit", ownerId: "owner-maya", action: "Legal review", detail: "Client redline awaiting hotel response", due: "10:30", tone: "urgent" },
  { id: "closing-2", eventId: "event-northstar-summit", ownerId: "owner-maya", action: "Signature packet", detail: "Route when attrition language clears", due: "Today", tone: "watch" },
  { id: "closing-3", eventId: "event-archer-forum", ownerId: "owner-sam", action: "Hotel response", detail: "Requesting revised AV and rooftop terms", due: "14:00", tone: "urgent" },
  { id: "closing-4", eventId: "event-peregrine-qbr", ownerId: "owner-jules", action: "Follow-up", detail: "Qualify flexibility on meeting pattern", due: "Tomorrow", tone: "calm" },
];

export const timeline: TimelineMilestone[] = [
  { id: "timeline-1", eventId: "event-archer-forum", label: "Site visit", date: "Sep 22", position: 8, tone: "blue" },
  { id: "timeline-2", eventId: "event-peregrine-qbr", label: "Shortlist review", date: "Sep 25", position: 25, tone: "slate" },
  { id: "timeline-3", eventId: "event-northstar-summit", label: "Hotel choice", date: "Sep 29", position: 46, tone: "gold" },
  { id: "timeline-4", eventId: "event-mosaic-offsite", label: "Rooming list", date: "Oct 3", position: 67, tone: "blue" },
  { id: "timeline-5", eventId: "event-mosaic-offsite", label: "Pre-con work", date: "Oct 9", position: 88, tone: "gold" },
];

export function getEvent(eventId: string) {
  return events.find((event) => event.id === eventId);
}

export function getClient(clientId: string) {
  return clients.find((client) => client.id === clientId);
}

export function getHotel(hotelId: string) {
  return hotels.find((hotel) => hotel.id === hotelId);
}

export function getOwner(ownerId: string) {
  return owners.find((owner) => owner.id === ownerId);
}

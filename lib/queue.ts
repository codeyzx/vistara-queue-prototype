export type ContactType = "instagram" | "whatsapp";
export type PaymentStatus = "paid" | "unpaid";
export type QueueStatus =
  | "waiting"
  | "called"
  | "in_session"
  | "completed"
  | "no_show"
  | "cancelled"
  | "moved_to_back";

export type Customer = {
  id: string;
  name: string;
  contactType: ContactType;
  contactValue: string;
};

export type QueueEntry = {
  id: string;
  queueNumber: string;
  customer: Customer;
  paymentStatus: PaymentStatus;
  queueStatus: QueueStatus;
  registeredAt: string;
  estimatedStartAt?: string;
  calledAt?: string;
  arrivedAt?: string;
  sessionStartedAt?: string;
  sessionEndedAt?: string;
  finalStatus?: string;
  staffNotes?: string;
  order: number;
  movedCount?: number;
  sessionDurationMinutes?: number;
};

export type QueueSettings = {
  defaultSessionDurationMinutes: number;
  firstNotificationBeforeMinutes: number;
  secondNotificationBeforeMinutes: number;
  lateToleranceMinutes: number;
  longQueueThreshold: number;
  shortQueueThreshold: number;
};

export type ActivityLog = {
  id: string;
  timestamp: string;
  actor: "staff" | "system" | "customer";
  action: string;
  queueEntryId?: string;
  message: string;
};

export type QueueState = {
  eventName: string;
  queueEntries: QueueEntry[];
  settings: QueueSettings;
  activityLog: ActivityLog[];
};

export const DEFAULT_SETTINGS: QueueSettings = {
  defaultSessionDurationMinutes: 6,
  firstNotificationBeforeMinutes: 5,
  secondNotificationBeforeMinutes: 2,
  lateToleranceMinutes: 2,
  longQueueThreshold: 7,
  shortQueueThreshold: 5,
};

export const statusLabels: Record<QueueStatus, string> = {
  waiting: "Menunggu",
  called: "Dipanggil",
  in_session: "Dalam Sesi",
  completed: "Selesai",
  no_show: "Tidak Datang",
  cancelled: "Dibatalkan",
  moved_to_back: "Dipindahkan ke Belakang",
};

export const paymentLabels: Record<PaymentStatus, string> = {
  paid: "Sudah Bayar",
  unpaid: "Belum Bayar",
};

export const activeStatuses: QueueStatus[] = ["waiting", "called", "in_session"];

const now = new Date();
const minutesAgo = (minutes: number) => new Date(now.getTime() - minutes * 60_000).toISOString();
const minutesFrom = (minutes: number) => new Date(now.getTime() + minutes * 60_000).toISOString();

function entry(
  order: number,
  queueNumber: string,
  name: string,
  contactType: ContactType,
  contactValue: string,
  paymentStatus: PaymentStatus,
  queueStatus: QueueStatus,
  note: string,
): QueueEntry {
  return {
    id: queueNumber.toLowerCase(),
    queueNumber,
    customer: {
      id: `cust-${queueNumber.toLowerCase()}`,
      name,
      contactType,
      contactValue,
    },
    paymentStatus,
    queueStatus,
    registeredAt: minutesAgo(42 - order * 3),
    calledAt: queueStatus === "called" || queueStatus === "in_session" ? minutesAgo(4) : undefined,
    sessionStartedAt: queueStatus === "in_session" ? minutesAgo(3) : undefined,
    estimatedStartAt: minutesFrom(order * DEFAULT_SETTINGS.defaultSessionDurationMinutes),
    finalStatus: ["completed", "no_show", "cancelled"].includes(queueStatus) ? statusLabels[queueStatus] : undefined,
    staffNotes: note,
    order,
  };
}

export const initialState: QueueState = recalculateEstimates({
  eventName: "Vistara Photobooth - Campus Night",
  settings: DEFAULT_SETTINGS,
  queueEntries: [
    entry(1, "A-001", "Rania", "instagram", "@raniaxx", "paid", "in_session", "Pelanggan sedang sesi aktif"),
    entry(2, "A-002", "Hana", "instagram", "@hanaaa", "unpaid", "called", "Pelanggan sedang dipanggil"),
    entry(3, "A-003", "Fajar", "instagram", "@fajarphoto", "paid", "waiting", "Antrean aktif"),
    entry(4, "A-004", "Sinta", "whatsapp", "081234567890", "unpaid", "waiting", "Antrean aktif"),
    entry(5, "A-005", "Kevin", "instagram", "@kevin.event", "paid", "waiting", "Antrean aktif"),
    entry(6, "A-006", "Mira", "instagram", "@miraaa", "unpaid", "waiting", "Antrean aktif"),
    entry(7, "A-007", "Aldi", "whatsapp", "089876543210", "paid", "waiting", "Antrean aktif"),
    entry(8, "A-008", "Naya", "instagram", "@naya.event", "unpaid", "waiting", "Antrean aktif"),
    historical(901, "A-901", "Dinda", "instagram", "@dinda", "paid", "completed"),
    historical(902, "A-902", "Reza", "whatsapp", "087700112233", "unpaid", "no_show"),
    historical(903, "A-903", "Putri", "instagram", "@putri.photo", "paid", "cancelled"),
    historical(904, "A-904", "Iqbal", "whatsapp", "081111222333", "paid", "completed"),
  ],
  activityLog: [
    log("system", "init", "Data dummy antrean dimuat untuk demo."),
    log("staff", "call", "A-002 Hana dipanggil.", "a-002"),
    log("staff", "start", "A-001 Rania mulai sesi.", "a-001"),
  ],
});

function historical(
  order: number,
  queueNumber: string,
  name: string,
  contactType: ContactType,
  contactValue: string,
  paymentStatus: PaymentStatus,
  queueStatus: "completed" | "no_show" | "cancelled",
): QueueEntry {
  const registeredAt = minutesAgo(180 - (order - 900) * 18);
  const calledAt = minutesAgo(165 - (order - 900) * 18);
  const sessionStartedAt = queueStatus === "completed" ? minutesAgo(162 - (order - 900) * 18) : undefined;
  const sessionEndedAt = queueStatus === "completed" ? minutesAgo(156 - (order - 900) * 18) : undefined;
  return {
    id: queueNumber.toLowerCase(),
    queueNumber,
    customer: { id: `cust-${queueNumber.toLowerCase()}`, name, contactType, contactValue },
    paymentStatus,
    queueStatus,
    registeredAt,
    estimatedStartAt: calledAt,
    calledAt: queueStatus !== "cancelled" ? calledAt : undefined,
    arrivedAt: sessionStartedAt,
    sessionStartedAt,
    sessionEndedAt,
    finalStatus: statusLabels[queueStatus],
    staffNotes: queueStatus === "completed" ? "Sesi selesai normal" : queueStatus === "no_show" ? "Tidak hadir saat dipanggil" : "Dibatalkan oleh staf",
    order,
  };
}

export function log(actor: ActivityLog["actor"], action: string, message: string, queueEntryId?: string): ActivityLog {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    timestamp: new Date().toISOString(),
    actor,
    action,
    queueEntryId,
    message,
  };
}

export function recalculateEstimates(state: QueueState): QueueState {
  const active = state.queueEntries
    .filter((entry) => activeStatuses.includes(entry.queueStatus))
    .sort((a, b) => a.order - b.order);
  const nowMs = Date.now();
  const nextEntries = state.queueEntries.map((entry) => {
    const activeIndex = active.findIndex((item) => item.id === entry.id);
    if (activeIndex === -1) {
      return entry;
    }
    let cumulativeMinutes = 0;
    for (let j = 0; j < activeIndex; j++) {
      cumulativeMinutes += active[j].sessionDurationMinutes ?? state.settings.defaultSessionDurationMinutes;
    }
    return {
      ...entry,
      estimatedStartAt: new Date(nowMs + cumulativeMinutes * 60_000).toISOString(),
    };
  });
  return { ...state, queueEntries: nextEntries };
}

export function addCustomer(
  state: QueueState,
  data: {
    name: string;
    contactType: ContactType;
    contactValue: string;
    paymentStatus: PaymentStatus;
    staffNotes?: string;
    actor?: "staff" | "customer";
  },
): QueueState {
  const nextNumber = nextQueueNumber(state.queueEntries);
  const order = Math.max(0, ...state.queueEntries.map((item) => item.order)) + 1;
  const newEntry: QueueEntry = {
    id: nextNumber.toLowerCase(),
    queueNumber: nextNumber,
    customer: {
      id: `cust-${nextNumber.toLowerCase()}`,
      name: data.name,
      contactType: data.contactType,
      contactValue: data.contactValue,
    },
    paymentStatus: data.paymentStatus,
    queueStatus: "waiting",
    registeredAt: new Date().toISOString(),
    staffNotes: data.staffNotes,
    order,
  };
  return recalculateEstimates({
    ...state,
    queueEntries: [...state.queueEntries, newEntry],
    activityLog: [
      log(data.actor ?? "customer", "register", `${nextNumber} ${data.name} masuk antrean.`, newEntry.id),
      ...state.activityLog,
    ],
  });
}

export function updatePayment(state: QueueState, id: string): QueueState {
  const entry = state.queueEntries.find((item) => item.id === id);
  if (!entry) return state;
  const paymentStatus: PaymentStatus = entry.paymentStatus === "paid" ? "unpaid" : "paid";
  return {
    ...state,
    queueEntries: state.queueEntries.map((item) => (item.id === id ? { ...item, paymentStatus } : item)),
    activityLog: [
      log("staff", "payment", `${entry.queueNumber} pembayaran diubah ke ${paymentLabels[paymentStatus]}.`, id),
      ...state.activityLog,
    ],
  };
}

export function applyAction(state: QueueState, id: string, action: "call" | "start" | "finish" | "skip" | "cancel" | "terminate" | "move_back" | "delay"): QueueState {
  const entry = state.queueEntries.find((item) => item.id === id);
  if (!entry) return state;
  const maxOrder = Math.max(0, ...state.queueEntries.map((item) => item.order));
  const stamp = new Date().toISOString();
  let message = "";
  const queueEntries = state.queueEntries.map((item) => {
    if (item.id !== id) return item;
    if (action === "call" && item.queueStatus === "waiting") {
      message = `${item.queueNumber} ${item.customer.name} dipanggil.`;
      return { ...item, queueStatus: "called" as const, calledAt: stamp };
    }
    if (action === "start" && item.queueStatus === "called") {
      const hasActiveSession = state.queueEntries.some((e) => e.queueStatus === "in_session");
      if (hasActiveSession) return item;
      message = `${item.queueNumber} ${item.customer.name} mulai sesi.`;
      return { ...item, queueStatus: "in_session" as const, arrivedAt: stamp, sessionStartedAt: stamp };
    }
    if (action === "finish" && item.queueStatus === "in_session") {
      message = `${item.queueNumber} ${item.customer.name} selesai sesi.`;
      return { ...item, queueStatus: "completed" as const, sessionEndedAt: stamp, finalStatus: "Selesai" };
    }
    if (action === "skip" && item.queueStatus === "called") {
      message = `${item.queueNumber} ${item.customer.name} di-skip karena tidak hadir.`;
      return { ...item, queueStatus: "no_show" as const, finalStatus: "Tidak Datang", staffNotes: "Di-skip karena tidak hadir saat dipanggil" };
    }
    if ((action === "cancel" || action === "terminate") && (item.queueStatus === "waiting" || item.queueStatus === "called")) {
      message = `${item.queueNumber} ${item.customer.name} dibatalkan.`;
      return { ...item, queueStatus: "cancelled" as const, finalStatus: "Dibatalkan", staffNotes: action === "terminate" ? "Terminate oleh staf" : "Cancel oleh staf" };
    }
    if (action === "move_back" && (item.queueStatus === "waiting" || item.queueStatus === "called")) {
      message = `${item.queueNumber} ${item.customer.name} dipindahkan ke belakang antrean.`;
      return { ...item, queueStatus: "waiting" as const, order: maxOrder + 1, movedCount: (item.movedCount ?? 0) + 1, staffNotes: "Dipindahkan ke belakang" };
    }
    if (action === "delay" && item.queueStatus === "in_session") {
      message = `${item.queueNumber} ${item.customer.name} mengalami delay sesi simulasi.`;
      return { ...item, staffNotes: "Simulasi delay sesi 12 menit", sessionDurationMinutes: 12 };
    }
    return item;
  });
  if (!message) return state;
  const nextState = { ...state, queueEntries, activityLog: [log("staff", action, message, id), ...state.activityLog] };
  return recalculateEstimates(nextState);
}

export function saveSettings(state: QueueState, settings: QueueSettings): QueueState {
  return recalculateEstimates({
    ...state,
    settings,
    activityLog: [log("staff", "settings", "Settings antrean diperbarui."), ...state.activityLog],
  });
}

export function nextQueueNumber(entries: QueueEntry[]) {
  const max = entries.reduce((highest, entry) => {
    const value = Number(entry.queueNumber.replace("A-", ""));
    return Number.isFinite(value) && value < 900 ? Math.max(highest, value) : highest;
  }, 0);
  return `A-${String(max + 1).padStart(3, "0")}`;
}

export function orderedEntries(entries: QueueEntry[]) {
  return [...entries].sort((a, b) => a.order - b.order);
}

export function peopleAhead(entries: QueueEntry[], id: string) {
  const active = orderedEntries(entries).filter((entry) => activeStatuses.includes(entry.queueStatus));
  const index = active.findIndex((entry) => entry.id === id);
  return Math.max(0, index);
}

export function minutesUntil(iso?: string) {
  if (!iso) return 0;
  return Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 60_000));
}

export function formatClock(iso?: string) {
  if (!iso) return "-";
  return new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
}

export function averageSessionMinutes(entries: QueueEntry[]) {
  const finished = entries.filter((entry) => entry.sessionStartedAt && entry.sessionEndedAt);
  if (!finished.length) return 6;
  const total = finished.reduce((sum, entry) => {
    return sum + (new Date(entry.sessionEndedAt!).getTime() - new Date(entry.sessionStartedAt!).getTime()) / 60_000;
  }, 0);
  return Math.round((total / finished.length) * 10) / 10;
}

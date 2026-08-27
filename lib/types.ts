/** Known honeypot event types written to logs/events.json */
export type LogEventType = "login_attempt" | "member_access";

/** One line in the unified logs/events.json file */
export interface LogEvent {
  type: LogEventType;
  details: Record<string, string>;
  ip: string;
  timestamp: string;
}

/** Arguments passed to the shared logEvent() utility */
export interface LogEventInput {
  type: LogEventType;
  details: Record<string, string>;
  ip: string;
  timestamp: string;
}

/** Summary fields shown in member tables. */
export interface Member {
  id: string;
  name: string;
  tier: "VIP" | "Gold" | "Regular";
  phone: string;
  lastVisit: string;
}

/** Full fake member record including "sensitive" detail fields. */
export interface MemberRecord extends Member {
  email: string;
  paymentMethod: string;
  idNumber: string;
  homeAddress: string;
  notes: string;
}

import { MEMBER_RECORDS } from "./members-data";
import type { Member } from "./types";

/**
 * Shorter member list used on the main dashboard overview.
 * Derived from the full members dataset so data stays consistent.
 */
export const SAMPLE_MEMBERS: Member[] = MEMBER_RECORDS.slice(0, 6).map(
  ({ id, name, tier, phone, lastVisit }) => ({
    id,
    name,
    tier,
    phone,
    lastVisit,
  }),
);

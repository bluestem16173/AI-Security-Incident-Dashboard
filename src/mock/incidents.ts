import type { Incident } from "../types";

export const incidents: Incident[] = [
  {
    id: "INC-001",
    severity: "high",
    source: "auth-service",
    timestamp: "2026-05-04T10:32:00Z",
    message: "Multiple failed login attempts",
    status: "open",
  },
  {
    id: "INC-002",
    severity: "medium",
    source: "payment-api",
    timestamp: "2026-05-04T09:12:00Z",
    message: "Unusual transaction pattern",
    status: "investigating",
  },
];
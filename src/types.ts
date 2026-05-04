export type Incident = {
    id: string;
    severity: "low" | "medium" | "high";
    source: string;
    timestamp: string;
    message: string;
    status: string;
};
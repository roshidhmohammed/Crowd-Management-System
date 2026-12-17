export function getSeverityClass(severity: string): string {
  switch (severity.toLowerCase()) {
    case "high":
      return "bg-red-700 text-white";
    case "medium":
      return "bg-amber-500 text-white";
    case "low":
      return "bg-emerald-500 text-white";
    default:
      return "bg-slate-500 text-white";
  }
}

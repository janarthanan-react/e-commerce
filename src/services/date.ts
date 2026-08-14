/** Add days to a date and return a formatted label. */
export function addDaysLabel(days: number, date = new Date()): string {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

/** Format an ISO date for display. */
export function formatFull(dateIso: string): string {
  return new Date(dateIso).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Next available delivery ETA label. */
export function nextDeliveryETA(minutesAhead = 30): string {
  const d = new Date(Date.now() + minutesAhead * 60000);
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}


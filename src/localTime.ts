/** Time of day in a time zone, like "3:42 PM", and whether it's working hours there (9 AM to 9 PM). */
export function localTime(date: Date, timeZone: string): { text: string; awake: boolean } {
  const text = new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(date)
  const hour = Number(new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', hourCycle: 'h23' }).format(date))
  return { text, awake: hour >= 9 && hour < 21 }
}

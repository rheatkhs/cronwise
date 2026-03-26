const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function explainCron(expression: string): string | null {
  const trimmed = expression.trim();
  const fields = trimmed.split(/\s+/);
  
  if (fields.length !== 5) {
    return null;
  }
  
  const [minute, hour, dom, month, dow] = fields;
  
  if (minute.startsWith('*/') && hour === '*' && dom === '*' && month === '*' && dow === '*') {
    const step = minute.slice(2);
    if (/^\d+$/.test(step) && parseInt(step, 10) > 0) {
      return `Every ${step} minutes`;
    }
  }
  
  if (/^\d+$/.test(minute) && /^\d+$/.test(hour) && dom === '*' && month === '*' && dow === '*') {
    const minPadded = minute.padStart(2, '0');
    const hourPadded = hour.padStart(2, '0');
    return `Every day at ${hourPadded}:${minPadded}`;
  }
  
  if (/^\d+$/.test(minute) && /^\d+$/.test(hour) && dom === '*' && month === '*' && /^\d+$/.test(dow)) {
    const dowNum = parseInt(dow, 10);
    if (dowNum >= 0 && dowNum <= 7) {
      const minPadded = minute.padStart(2, '0');
      const hourPadded = hour.padStart(2, '0');
      const weekdayName = WEEKDAYS[dowNum];
      return `At ${hourPadded}:${minPadded} on ${weekdayName}`;
    }
  }
  
  return 'Valid cron expression, but no human-readable explanation is available yet.';
}

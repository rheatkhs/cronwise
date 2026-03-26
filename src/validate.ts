import { CronValidationResult } from './types';

function validateField(field: string, min: number, max: number, name: string): string | null {
  if (field === '*') return null;
  
  if (field.startsWith('*/')) {
    const stepStr = field.slice(2);
    if (!/^\d+$/.test(stepStr)) {
      return `Invalid step value for ${name}: must be a positive integer`;
    }
    const step = parseInt(stepStr, 10);
    if (step <= 0) return `Invalid step value for ${name}: must be greater than 0`;
    return null;
  }
  
  if (!/^\d+$/.test(field)) {
    return `Invalid format for ${name}: must be numeric, '*', or '*/n'`;
  }
  
  const val = parseInt(field, 10);
  if (val < min || val > max) {
    return `${name} must be between ${min} and ${max}`;
  }
  
  return null;
}

export function validateCron(expression: string): CronValidationResult {
  const trimmed = expression.trim();
  const fields = trimmed.split(/\s+/);
  
  if (fields.length !== 5) {
    return {
      valid: false,
      errors: [`Expected exactly 5 fields, but got ${fields.length}`]
    };
  }
  
  const [minute, hour, dom, month, dow] = fields;
  const errors: string[] = [];
  
  const minuteErr = validateField(minute, 0, 59, 'Minute');
  if (minuteErr) errors.push(minuteErr);
  
  const hourErr = validateField(hour, 0, 23, 'Hour');
  if (hourErr) errors.push(hourErr);
  
  const domErr = validateField(dom, 1, 31, 'Day-of-month');
  if (domErr) errors.push(domErr);
  
  const monthErr = validateField(month, 1, 12, 'Month');
  if (monthErr) errors.push(monthErr);
  
  const dowErr = validateField(dow, 0, 7, 'Day-of-week');
  if (dowErr) errors.push(dowErr);
  
  return {
    valid: errors.length === 0,
    errors
  };
}

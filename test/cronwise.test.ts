import { describe, it, expect } from 'vitest';
import { validateCron, explainCron, parseCron } from '../src/index';

describe('validateCron', () => {
  it('validates standard * fields', () => {
    const res = validateCron('* * * * *');
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual([]);
  });

  it('validates exact numbers', () => {
    const res = validateCron('0 9 15 1 1');
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual([]);
  });

  it('validates steps', () => {
    const res = validateCron('*/15 */2 * * *');
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual([]);
  });

  it('fails on too few fields', () => {
    const res = validateCron('* * * *');
    expect(res.valid).toBe(false);
    expect(res.errors).toContain('Expected exactly 5 fields, but got 4');
  });

  it('fails on too many fields', () => {
    const res = validateCron('* * * * * *');
    expect(res.valid).toBe(false);
    expect(res.errors).toContain('Expected exactly 5 fields, but got 6');
  });

  it('fails on out of range numeric values', () => {
    const res = validateCron('60 24 32 13 8');
    expect(res.valid).toBe(false);
    expect(res.errors).toEqual([
      'Minute must be between 0 and 59',
      'Hour must be between 0 and 23',
      'Day-of-month must be between 1 and 31',
      'Month must be between 1 and 12',
      'Day-of-week must be between 0 and 7'
    ]);
  });

  it('fails on negative step values or step 0', () => {
    const res1 = validateCron('*/0 * * * *');
    expect(res1.valid).toBe(false);
    expect(res1.errors).toContain('Invalid step value for Minute: must be greater than 0');

    const res2 = validateCron('*/-1 * * * *');
    expect(res2.valid).toBe(false);
    expect(res2.errors).toContain('Invalid step value for Minute: must be a positive integer');
  });
});

describe('explainCron', () => {
  it('explains every n minutes', () => {
    expect(explainCron('*/15 * * * *')).toBe('Every 15 minutes');
    expect(explainCron('*/5 * * * *')).toBe('Every 5 minutes');
  });

  it('explains every day at HH:MM', () => {
    expect(explainCron('0 9 * * *')).toBe('Every day at 09:00');
    expect(explainCron('30 14 * * *')).toBe('Every day at 14:30');
  });

  it('explains at HH:MM on weekday', () => {
    expect(explainCron('0 9 * * 1')).toBe('At 09:00 on Monday');
    expect(explainCron('15 20 * * 0')).toBe('At 20:15 on Sunday');
  });

  it('returns valid fallback message for unsupported valid syntax', () => {
    expect(explainCron('*/15 9 * * *')).toBe('Valid cron expression, but no human-readable explanation is available yet.');
  });

  it('returns null on invalid field count', () => {
    expect(explainCron('* * *')).toBeNull();
  });
});

describe('parseCron', () => {
  it('returns false validity and null explanation for invalid input', () => {
    const res = parseCron('60 * * * *');
    expect(res.valid).toBe(false);
    expect(res.errors.length).toBeGreaterThan(0);
    expect(res.explanation).toBeNull();
  });

  it('returns true validity and explanation for valid input', () => {
    const res = parseCron('0 9 * * 1');
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual([]);
    expect(res.explanation).toBe('At 09:00 on Monday');
  });
});

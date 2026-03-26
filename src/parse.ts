import { CronParseResult } from './types';
import { validateCron } from './validate';
import { explainCron } from './explain';

export function parseCron(expression: string): CronParseResult {
  const validation = validateCron(expression);
  
  if (!validation.valid) {
    return {
      valid: false,
      errors: validation.errors,
      explanation: null
    };
  }
  
  return {
    valid: true,
    errors: [],
    explanation: explainCron(expression)
  };
}

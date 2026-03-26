export interface CronValidationResult {
  valid: boolean;
  errors: string[];
}

export interface CronParseResult extends CronValidationResult {
  explanation: string | null;
}

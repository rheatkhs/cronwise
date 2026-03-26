# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-03-26

### Added
- Initial release of `cronwise`.
- `validateCron` function to validate standard 5-field cron expressions.
- `explainCron` function to generate human-readable descriptions for supported cron patterns:
  - `*/n * * * *` (Every n minutes)
  - `<minute> <hour> * * *` (Every day at HH:MM)
  - `<minute> <hour> * * <weekday>` (At HH:MM on a specific weekday)
- `parseCron` function combining validation and explanation logic.
- Full TypeScript support with exported types (`CronValidationResult`, `CronParseResult`).
- ESM and CommonJS builds via `tsup`.

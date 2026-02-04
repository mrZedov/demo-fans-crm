export const Environment = {
  versionAPI: '1',
  dateTime: 0,
  dateTimeMs: 3,
} as const;

export const Millis = {
  minuteMs: 60_000,
  hourMs: 3600_000,
  dayMs: 3600_000 * 24,
  daySec: (3600_000 * 24) / 1000,
  monthMs: 2_592_000_000,
  oneHourMs: 3600_000,
  oneDayMs: 3600_000 * 24,
  oneMounthMs: 2_592_000_000,
} as const;

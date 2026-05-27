/**
 * Environment configuration.
 *
 * Per the Clean Architecture contract, `process.env` is only read inside
 * `src/infrastructure/`. Domain and application code receives config
 * through constructor injection.
 */
export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  isProduction: process.env.NODE_ENV === "production",
} as const;

export class RatingConfigurationError extends Error {
  constructor(reason: string) {
    super(`Rating configuration is invalid: ${reason}`);
    this.name = 'RatingConfigurationError';
  }
}

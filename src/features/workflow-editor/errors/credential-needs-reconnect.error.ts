// The backend's message names the credential and says its owner must reconnect it.
export class CredentialNeedsReconnectError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CredentialNeedsReconnectError';
  }
}

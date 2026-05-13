import credentials from '../test-data/credentials.json';

type CredentialRecord = {
  email: string;
  password: string;
};

type CredentialsMap = Record<string, CredentialRecord>;

const CREDENTIALS = credentials as CredentialsMap;

export function getCredentials(roleKey: string): CredentialRecord {
  const key = roleKey.trim().toLowerCase();
  const record = CREDENTIALS[key];
  if (!record) {
    throw new Error(
      `Unknown credentials key "${roleKey}". Available keys: ${Object.keys(CREDENTIALS).join(', ')}`,
    );
  }
  return record;
}

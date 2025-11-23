export function validateTronAddress(address: string): {
  isValid: boolean;
  error: 'too_short' | 'too_long' | 'invalid_format' | null;
} {
  if (!address || address.trim().length === 0) {
    return { isValid: false, error: null };
  }

  const trimmed = address.trim();
  const length = trimmed.length;

  if (length < 34) {
    return { isValid: false, error: 'too_short' };
  }

  if (length > 34) {
    return { isValid: false, error: 'too_long' };
  }

  if (!trimmed.startsWith('T')) {
    return { isValid: false, error: 'invalid_format' };
  }

  const base58Regex = /^[123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]+$/;
  if (!base58Regex.test(trimmed)) {
    return { isValid: false, error: 'invalid_format' };
  }

  return { isValid: true, error: null };
}

export function formatTronAddress(address: string, startChars: number = 6, endChars: number = 4): string {
  if (!address || address.length <= startChars + endChars) {
    return address;
  }
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}


/**
 * Standard VTU USN format (e.g. 1AB21CS001, 4GH25EC025):
 * 1 digit (1-9) + 2 uppercase letters + 2 digits + 2 uppercase letters + 3 digits.
 */
export const USN_REGEX = /^[1-9][A-Z]{2}\d{2}[A-Z]{2}\d{3}$/;

const NAME_ALLOWED_REGEX = /^[A-Za-z.\s'’-]+$/;
const NAME_HAS_LETTER_REGEX = /[A-Za-z]/;

export function normalizeFullName(value = '') {
  return String(value).trim().replace(/\s+/g, ' ');
}

export function normalizeUsn(value = '') {
  return String(value).replace(/\s+/g, '').toUpperCase();
}

export function validateFullName(value = '') {
  const normalized = normalizeFullName(value);

  if (!normalized) {
    return 'Full Name is required.';
  }
  if (normalized.length < 3 || normalized.length > 50) {
    return 'Full Name must be between 3 and 50 characters.';
  }
  if (!NAME_ALLOWED_REGEX.test(normalized) || !NAME_HAS_LETTER_REGEX.test(normalized)) {
    return 'Use only letters, spaces, dots, hyphens, or apostrophes.';
  }
  return '';
}

export function validateUsn(value = '') {
  const normalized = normalizeUsn(value);

  if (!normalized) {
    return 'USN is required.';
  }
  if (!USN_REGEX.test(normalized)) {
    return 'Enter a valid USN (e.g. 1AB21CS001).';
  }
  return '';
}

export function validateCertificateInputs({ fullName, usn }) {
  const normalizedName = normalizeFullName(fullName ?? '');
  const normalizedUsn = normalizeUsn(usn ?? '');

  const errors = {
    fullName: validateFullName(normalizedName),
    usn: validateUsn(normalizedUsn),
  };

  return {
    isValid: !errors.fullName && !errors.usn,
    errors,
    normalized: {
      fullName: normalizedName,
      usn: normalizedUsn,
    },
  };
}

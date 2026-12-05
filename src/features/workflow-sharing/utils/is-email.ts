// Only decides which hint an empty search shows; the backend validates the address.
export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

import { config } from './config.js';

export function validateSearchInput(value) {
  if (typeof value !== 'string') return { valid: false, message: 'Search must be text.' };
  if (value.length > config.maxSearchLength) return { valid: false, message: `Search must be ${config.maxSearchLength} characters or fewer.` };
  if (value.trim().length === 0 && value.length > 0) return { valid: false, message: 'Enter a keyword or use Reset to show all records.' };
  return { valid: true, message: '' };
}

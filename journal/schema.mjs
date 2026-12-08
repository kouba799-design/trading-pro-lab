// TRADING JOURNAL PRO 0.1.0 – FOUNDATION / schema 1
// Inactive model configuration only; not a broker account or risk engine.
export const VERSION = '0.1.0';
export function createFoundation() {
  return { schemaVersion: 1, version: VERSION, mode: 'MODEL',
    accountId: 'PT001', currency: 'CZK', timezone: 'Europe/Prague',
    initialCapitalMinor: 2000000, plannedRiskBps: 75,
    status: 'INACTIVE', newEntries: 'BLOCKED', newsLock: 'NOT_READY',
    demoVerified: false, balanceMinor: null, equityMinor: null, events: [] };
}
// Strict whitelist: this version cannot import active accounts or events.
export function validateFoundation(value) {
  const expected = createFoundation();
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  if (Object.keys(value).length !== Object.keys(expected).length) return false;
  return Object.keys(expected).every(key => Object.hasOwn(value,key) &&
    (key === 'events' ? Array.isArray(value[key]) && value[key].length === 0 : value[key] === expected[key]));
}
export function exportFoundation(value) {
  if (!validateFoundation(value)) throw new Error('BLOCKED: invalid foundation');
  return JSON.stringify(value, null, 2);
}
export function importFoundation(raw) {
  if (typeof raw !== 'string' || raw.length > 10000) throw new Error('BLOCKED: invalid input');
  const value = JSON.parse(raw);
  if (!validateFoundation(value)) throw new Error('BLOCKED: invalid foundation');
  return createFoundation();
}

export const STORAGE_KEY = 'inputValue';

export function readContacts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const contacts = raw === null ? [] : JSON.parse(raw);
  if (!Array.isArray(contacts) || !contacts.every(name => typeof name === 'string')) {
    throw new Error('Saved users have an unsupported format. Existing data was not changed.');
  }
  return contacts;
}

export function addContact(name) {
  const contacts = readContacts();
  const next = [...contacts, name];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event('contacts-updated'));
  return next;
}

export function clearContacts() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event('contacts-updated'));
}

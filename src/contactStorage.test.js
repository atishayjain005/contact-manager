import { readContacts, addContact, clearContacts } from './contactStorage';

beforeEach(() => localStorage.clear());
test('preserves legacy names and appends against the latest stored value', () => {
  localStorage.setItem('inputValue', '["Existing"]');
  expect(readContacts()).toEqual(['Existing']);
  localStorage.setItem('inputValue', '["Existing","Other tab"]');
  expect(addContact('New')).toEqual(['Existing', 'Other tab', 'New']);
});
test.each(['invalid JSON', '{}', '[null]', '[4]'])('never overwrites malformed data: %s', raw => {
  localStorage.setItem('inputValue', raw);
  expect(() => addContact('New')).toThrow();
  expect(localStorage.getItem('inputValue')).toBe(raw);
});
test('clears only this application key', () => {
  localStorage.setItem('unrelated', 'keep');
  addContact('Name');
  clearContacts();
  expect(readContacts()).toEqual([]);
  expect(localStorage.getItem('unrelated')).toBe('keep');
});
test('does not announce a save when storage rejects the write', () => {
  const spy = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota'); });
  expect(() => addContact('Name')).toThrow('quota');
  spy.mockRestore();
});

export const STORAGE_KEY = "joinus_form_v1";

export const loadForm = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed;
  } catch {
    return null;
  }
};

export const saveForm = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
};

export const clearForm = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
};
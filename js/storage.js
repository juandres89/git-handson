const STORAGE_KEY = 'habitTracker';

function getData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { habits: [] };
    const data = JSON.parse(raw);
    return data.habits ? data : { habits: [] };
  } catch {
    return { habits: [] };
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

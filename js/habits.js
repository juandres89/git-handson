// Lógica de hábitos

function getHabits() {
  const data = getData();
  return data.habits || [];
}

function validateHabitName(name) {
  const trimmed = (name || '').trim();
  return trimmed.length > 0 && trimmed.length <= 100;
}

function addHabit(name) {
  if (!validateHabitName(name)) return null;
  const data = getData();
  const habits = data.habits || [];
  const id = 'habit-' + Date.now();
  const habit = { id: id, name: (name || '').trim(), completedDates: [] };
  habits.push(habit);
  saveData({ habits: habits });
  return habit;
}

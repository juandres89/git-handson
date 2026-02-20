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

function isCompletedOn(habit, dateStr) {
  if (!habit || !habit.completedDates || !dateStr) return false;
  return habit.completedDates.indexOf(dateStr) !== -1;
}

function toggleHabitDate(habitId, dateStr) {
  if (!dateStr) return;
  const data = getData();
  const habits = data.habits || [];
  const habit = habits.find(function (h) { return h.id === habitId; });
  if (!habit) return;
  habit.completedDates = habit.completedDates || [];
  const idx = habit.completedDates.indexOf(dateStr);
  if (idx === -1) {
    habit.completedDates.push(dateStr);
  } else {
    habit.completedDates.splice(idx, 1);
  }
  habit.completedDates.sort();
  saveData({ habits: habits });
}

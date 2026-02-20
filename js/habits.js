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

function updateHabitName(habitId, newName) {
  if (!validateHabitName(newName)) return false;
  const data = getData();
  const habits = data.habits || [];
  const habit = habits.find(function (h) { return h.id === habitId; });
  if (!habit) return false;
  habit.name = (newName || '').trim();
  saveData({ habits: habits });
  return true;
}

function deleteHabit(habitId) {
  const data = getData();
  const habits = (data.habits || []).filter(function (h) { return h.id !== habitId; });
  saveData({ habits: habits });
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

function getCurrentStreak(habit) {
  if (!habit || !habit.completedDates || habit.completedDates.length === 0) return 0;
  var today = new Date();
  var y = today.getFullYear();
  var m = today.getMonth() + 1;
  var d = today.getDate();
  var todayStr = y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  var dates = habit.completedDates.slice().sort();
  if (dates.indexOf(todayStr) === -1) {
    var yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    var ys = yesterday.getFullYear() + '-' + String(yesterday.getMonth() + 1).padStart(2, '0') + '-' + String(yesterday.getDate()).padStart(2, '0');
    if (dates.indexOf(ys) === -1) return 0;
  }
  var count = 0;
  var check = new Date(today);
  for (;;) {
    var cs = check.getFullYear() + '-' + String(check.getMonth() + 1).padStart(2, '0') + '-' + String(check.getDate()).padStart(2, '0');
    if (dates.indexOf(cs) === -1) break;
    count++;
    check.setDate(check.getDate() - 1);
  }
  return count;
}

function getMaxStreak(habit) {
  if (!habit || !habit.completedDates || habit.completedDates.length === 0) return 0;
  var dates = habit.completedDates.slice().sort();
  var max = 1;
  var current = 1;
  for (var i = 1; i < dates.length; i++) {
    var prev = parseDateStr(dates[i - 1]);
    var curr = parseDateStr(dates[i]);
    var diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      current++;
      if (current > max) max = current;
    } else {
      current = 1;
    }
  }
  return max;
}

function parseDateStr(str) {
  var parts = str.split('-');
  return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
}

function getCompletedDatesForDisplay(habit) {
  if (!habit || !habit.completedDates || habit.completedDates.length === 0) return [];
  return habit.completedDates.slice().sort();
}

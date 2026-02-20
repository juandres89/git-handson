function renderHabitsList() {
  const habits = getHabits();
  const container = document.getElementById('habits-list');
  if (!container) return;
  container.innerHTML = habits.length === 0
    ? '<p class="habits-empty">No hay hábitos todavía.</p>'
    : '<ul class="habits-list">' + habits.map(function (h) {
        return '<li class="habit-item" data-habit-id="' + h.id + '">' + escapeHtml(h.name) + '</li>';
      }).join('') + '</ul>';
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', function () {
  renderHabitsList();

  var form = document.getElementById('habit-form');
  var input = document.getElementById('habit-name');
  if (form && input) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = input.value;
      if (addHabit(name)) {
        renderHabitsList();
        input.value = '';
      }
    });
  }
});

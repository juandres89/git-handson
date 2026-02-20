function getSelectedDateStr() {
  var input = document.getElementById('habit-date');
  if (!input || !input.value) {
    var today = new Date();
    var y = today.getFullYear();
    var m = String(today.getMonth() + 1).padStart(2, '0');
    var d = String(today.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }
  return input.value;
}

function renderHabitsList() {
  var habits = getHabits();
  var container = document.getElementById('habits-list');
  var selectedDate = getSelectedDateStr();
  if (!container) return;
  if (habits.length === 0) {
    container.innerHTML = '<p class="habits-empty">No hay hábitos todavía.</p>';
    return;
  }
  container.innerHTML = '<ul class="habits-list">' + habits.map(function (h) {
    var completed = isCompletedOn(h, selectedDate);
    var currentStreak = getCurrentStreak(h);
    var maxStreak = getMaxStreak(h);
    var datesDisplay = getCompletedDatesForDisplay(h);
    var historyHtml = datesDisplay.length === 0
      ? '<p class="habit-history-empty">Sin registros aún.</p>'
      : '<p class="habit-history-label">Completado en:</p><ul class="habit-history-dates">' +
        datesDisplay.map(function (d) { return '<li>' + formatDateForDisplay(d) + '</li>'; }).join('') + '</ul>';
    return '<li class="habit-item' + (completed ? ' is-completed' : '') + '" data-habit-id="' + h.id + '">' +
      '<label class="habit-check-wrap">' +
      '<input type="checkbox" class="habit-check" ' + (completed ? 'checked' : '') + ' data-habit-id="' + h.id + '"> ' +
      '<span class="habit-name" data-habit-id="' + h.id + '">' + escapeHtml(h.name) + '</span>' +
      '</label>' +
      '<span class="habit-streaks">Racha: ' + currentStreak + ' | Máxima: ' + maxStreak + '</span>' +
      '<div class="habit-history">' + historyHtml + '</div>' +
      '<div class="habit-actions">' +
      '<button type="button" class="habit-btn habit-btn-edit" data-habit-id="' + h.id + '" title="Editar">Editar</button>' +
      '<button type="button" class="habit-btn habit-btn-delete" data-habit-id="' + h.id + '" title="Eliminar">Eliminar</button>' +
      '</div>' +
      '</li>';
  }).join('') + '</ul>';

  container.querySelectorAll('.habit-check').forEach(function (cb) {
    cb.addEventListener('change', function () {
      var id = this.getAttribute('data-habit-id');
      toggleHabitDate(id, getSelectedDateStr());
      renderHabitsList();
    });
  });

  container.querySelectorAll('.habit-btn-edit').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = this.getAttribute('data-habit-id');
      var habit = habits.find(function (h) { return h.id === id; });
      if (!habit) return;
      var newName = window.prompt('Nuevo nombre del hábito:', habit.name);
      if (newName != null && updateHabitName(id, newName)) renderHabitsList();
    });
  });

  container.querySelectorAll('.habit-btn-delete').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = this.getAttribute('data-habit-id');
      if (window.confirm('¿Eliminar este hábito?')) {
        deleteHabit(id);
        renderHabitsList();
      }
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDateForDisplay(ymd) {
  if (!ymd) return '';
  var parts = ymd.split('-');
  if (parts.length !== 3) return ymd;
  return parts[2] + '/' + parts[1] + '/' + parts[0];
}

document.addEventListener('DOMContentLoaded', function () {
  var dateInput = document.getElementById('habit-date');
  if (dateInput && !dateInput.value) {
    var t = new Date();
    dateInput.value = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  }

  renderHabitsList();

  if (dateInput) {
    dateInput.addEventListener('change', function () { renderHabitsList(); });
  }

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

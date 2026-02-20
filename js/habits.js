// Lógica de hábitos

function getHabits() {
  const data = getData();
  return data.habits || [];
}

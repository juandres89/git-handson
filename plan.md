# Plan: Habit Tracker local (HTML/CSS/JS + Git por ramas)

## Flujo Git recomendado

- Crear rama desde `main` para cada feature: `git checkout -b feature/nombre-feature`
- Completar la feature y hacer commit(s) en esa rama
- Volver a `main`: `git checkout main`
- Hacer merge: `git merge feature/nombre-feature`
- Repetir para la siguiente feature

---

## Resumen de decisiones

- **Racha**: Mostrar racha actual (consecutivos hasta hoy) y máxima racha histórica.
- **Días**: Permitir marcar/desmarcar para cualquier día (selector de fecha).
- **CRUD**: Crear, editar nombre y eliminar hábitos.
- **Historial**: Vista sencilla por hábito (lista de fechas) para ver en qué días se completó.

---

## Estructura de archivos objetivo

```
git-handson/
├── index.html      # Punto de entrada, estructura principal
├── css/
│   └── styles.css  # Estilos (layout responsive, componentes)
├── js/
│   ├── storage.js  # Lectura/escritura localStorage, modelo de datos
│   ├── habits.js   # Lógica hábitos (CRUD, marcar día, rachas)
│   └── app.js      # Inicialización y eventos del DOM
└── plan.md         # Este plan con checklists
```

**Modelo de datos en localStorage**: clave `habitTracker`, valor `{ habits: [ { id, name, completedDates: ['YYYY-MM-DD', ...] } ] }`.

---

## Rama 1: Estructura inicial del proyecto

**Objetivo**: Carpeta del proyecto, `index.html` mínimo y esqueleto de JS/CSS sin lógica.

**Archivos**: `index.html` (doctype, charset, título, enlaces a CSS y JS, `#app`), `css/styles.css` (mínimo), `js/storage.js` (`getData`/`saveData`), `js/habits.js` (stub), `js/app.js` (console.log al cargar).

**Checklist**:

- [ ] Crear carpetas `css/` y `js/`.
- [ ] Crear `index.html` con estructura básica y referencias a CSS/JS.
- [ ] Crear `css/styles.css` y los tres `js/*.js` con stubs.
- [ ] Abrir `index.html` en el navegador y verificar que no hay errores en consola.
- [ ] Commit: `git add .` y `git commit -m "Estructura inicial: HTML, CSS y JS vanilla"`.

---

## Rama 2: Listado básico de hábitos

**Objetivo**: Mostrar en la página la lista de hábitos guardados.

**Archivos**: `js/storage.js` (leer/escribir localStorage), `js/habits.js` (`getHabits()`), `js/app.js` (pintar lista en `#habits-list`), `index.html` (contenedor `#habits-list`).

**Checklist**:

- [ ] Implementar lectura/escritura real en `storage.js`.
- [ ] Implementar `getHabits()` en `habits.js`.
- [ ] En `app.js`, pintar la lista de hábitos en el DOM (vacía si no hay datos).
- [ ] Probar añadiendo manualmente un hábito en localStorage y recargar para ver el listado.
- [ ] Commit: `git commit -m "Listado básico de hábitos desde localStorage"`.

---

## Rama 3: Formulario para crear hábitos

**Objetivo**: Input + botón para crear un hábito; se guarda y se muestra en la lista.

**Archivos**: `index.html` (form + input + button), `js/habits.js` (`addHabit(name)`), `js/app.js` (submit → addHabit, refrescar lista, limpiar input).

**Checklist**:

- [ ] Añadir formulario en `index.html`.
- [ ] Implementar `addHabit(name)` en `habits.js`.
- [ ] Enlazar submit en `app.js` y actualizar la lista tras crear.
- [ ] Probar crear varios hábitos y recargar para ver persistencia.
- [ ] Commit: `git commit -m "Formulario para crear hábitos"`.

---

## Rama 4: Marcar hábitos como completados (día actual y cualquier día)

**Objetivo**: Marcar/desmarcar por día con selector de fecha (por defecto hoy).

**Archivos**: `js/habits.js` (`toggleHabitDate`, `isCompletedOn`), `js/app.js` (checkbox por hábito, selector de fecha, estado según fecha), `index.html` (selector de fecha).

**Checklist**:

- [ ] Implementar `toggleHabitDate` y `isCompletedOn` en `habits.js`.
- [ ] Añadir selector de fecha en la UI y usarlo al marcar/desmarcar.
- [ ] Mostrar visualmente si el hábito está completado para la fecha elegida.
- [ ] Probar marcar/desmarcar hoy y otros días y recargar para ver persistencia.
- [ ] Commit: `git commit -m "Marcar hábitos completados por día con selector de fecha"`.

---

## Rama 5: Cálculo y visualización de la racha por hábito

**Objetivo**: Mostrar racha actual y máxima racha histórica por hábito.

**Archivos**: `js/habits.js` (`getCurrentStreak`, `getMaxStreak`), `js/app.js` (mostrar ambas rachas en cada ítem), `css/styles.css` (clases para rachas).

**Checklist**:

- [ ] Implementar `getCurrentStreak(habit)` (consecutivos hasta hoy).
- [ ] Implementar `getMaxStreak(habit)` (máxima racha en el historial).
- [ ] Mostrar ambas rachas junto a cada hábito en la lista.
- [ ] Probar con datos de varios días para verificar cálculos.
- [ ] Commit: `git commit -m "Cálculo y visualización de racha actual y máxima por hábito"`.

---

## Rama 6: Editar y eliminar hábitos

**Objetivo**: Editar nombre y eliminar hábito.

**Archivos**: `js/habits.js` (`updateHabitName`, `deleteHabit`), `js/app.js` (botones Editar/Eliminar, prompt/confirm), `css/styles.css` (estilos de botones).

**Checklist**:

- [ ] Implementar `updateHabitName` y `deleteHabit` en `habits.js`.
- [ ] Añadir controles Editar y Eliminar y enlazar eventos en `app.js`.
- [ ] Probar editar nombre y eliminar y recargar para ver persistencia.
- [ ] Commit: `git commit -m "Editar nombre y eliminar hábitos"`.

---

## Rama 7: Vista sencilla de historial por hábito

**Objetivo**: Ver en qué días se completó cada hábito (lista de fechas).

**Archivos**: `js/habits.js` (opcional `getCompletedDatesForDisplay`), `js/app.js` (mostrar lista "Completado en: DD/MM/YYYY..."), `css/styles.css` (estilos historial).

**Checklist**:

- [ ] Decidir formato: lista de fechas (recomendado) o mini calendario.
- [ ] Mostrar fechas completadas por hábito (expandible o siempre visible).
- [ ] Dar estilo básico al historial.
- [ ] Commit: `git commit -m "Vista de historial de fechas completadas por hábito"`.

---

## Rama 8: Estilos básicos (layout responsive)

**Objetivo**: Layout limpio y responsive (móvil y escritorio).

**Archivos**: `css/styles.css` (reset, contenedor, tipografía, form, lista, botones, media query), `index.html` (clases semánticas).

**Checklist**:

- [ ] Aplicar clases en `index.html` a formulario, lista e ítems.
- [ ] Implementar layout en `styles.css` (max-width, márgenes, padding).
- [ ] Estilizar botones, inputs y texto de rachas/historial.
- [ ] Añadir al menos una media query para móvil.
- [ ] Commit: `git commit -m "Estilos básicos y layout responsive"`.

---

## Orden sugerido

1. Estructura inicial → 2. Listado → 3. Formulario crear → 4. Marcar por día → 5. Rachas → 6. Editar/Eliminar → 7. Historial → 8. Estilos.

Cada paso puede ser una rama: `git checkout -b feature/...`, implementar, commit, `git checkout main`, `git merge feature/...`.

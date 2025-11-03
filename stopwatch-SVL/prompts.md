````markdown
# prompt.md

## 🧠 Prompt utilizado

Quiero que actúes como un desarrollador front-end experto en JavaScript Vanilla y arquitectura limpia, con dominio de principios SOLID, buenas prácticas de documentación (JSDoc) y estándares modernos de desarrollo web.

Tu tarea es crear tres archivos (index.html, script.js y styles.css) para implementar una aplicación web funcional de cronómetro y cuenta atrás, inspirada en el diseño de https://www.online-stopwatch.com/  (utilizar misma referencia visual pero con otros colores más calidos).

🎯 Objetivo general

Desarrollar una SPA que permita:

Iniciar, pausar y reiniciar un cronómetro (stopwatch).

Configurar, iniciar, pausar y reiniciar una cuenta atrás (countdown timer).

Mostrar el tiempo en formato mm:ss:ms, con actualización fluida (intervalos ≤ 10 ms).

Mantener un diseño limpio, funcional y responsivo, inspirado en la referencia.

🧩 Estructura esperada

1. index.html

Estructura HTML5 semántica y accesible.

Vincular correctamente styles.css y script.js.

Disposición clara con dos secciones: una para el cronómetro y otra para la cuenta atrás.

Botones bien definidos (Start, Pause, Reset, Set Time, etc.).

Campos de entrada solo cuando sea necesario (por ejemplo, para ajustar el tiempo del countdown).

2. script.js

Código modular y perfectamente comentado con JSDoc.

Aplicar principios SOLID (en especial SRP y OCP).

Separar la lógica del tiempo de la manipulación del DOM.

Precisión temporal basada en referencias a Date.now() (evitar drift).

Manejo robusto del estado (running, paused, reset, finished).

Código mantenible y escalable (preparado para añadir funciones futuras como laps o alertas).

3. styles.css

Diseño limpio, moderno y centrado.

Uso de Flexbox o CSS Grid para la disposición general.

Paleta de colores neutra con contraste adecuado y tipografía legible.

Botones con estados hover y transiciones suaves.

Estilos responsivos para distintos tamaños de pantalla.

Cumplir con estándares de accesibilidad y usabilidad (por ejemplo, tamaños mínimos de clic, contraste AA).

✅ Requisitos de calidad

Cumplir con los principios SOLID y DRY.

Código claramente comentado y documentado.

Nombres de variables y funciones autoexplicativos.

HTML semántico y accesible (uso correcto de roles y etiquetas).

Ninguna dependencia externa (solo HTML, CSS y JS puros).

🧱 Entregable final esperado

index.html listo para abrir en navegador.

script.js modular y documentado.

styles.css separado, con diseño moderno y responsivo.

🧭 Instrucción final

Genera directamente el código completo y funcional de los tres archivos, sin explicaciones adicionales, listos para copiar y ejecutar.


---

## 💻 Respuesta generada

```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cronómetro & Cuenta Atrás</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <main class="app-container">
    <section class="timer-section" id="stopwatch-section">
      <h1>Cronómetro</h1>
      <div class="display" id="stopwatch-display">00:00:00</div>
      <div class="controls">
        <button id="start-stopwatch">Iniciar</button>
        <button id="pause-stopwatch">Pausar</button>
        <button id="reset-stopwatch">Reiniciar</button>
      </div>
    </section>

    <section class="timer-section" id="countdown-section">
      <h1>Cuenta Atrás</h1>
      <div class="display" id="countdown-display">00:00:00</div>
      <div class="inputs">
        <label for="countdown-minutes">Min:</label>
        <input type="number" id="countdown-minutes" min="0" max="59" value="1" />
        <label for="countdown-seconds">Seg:</label>
        <input type="number" id="countdown-seconds" min="0" max="59" value="0" />
      </div>
      <div class="controls">
        <button id="set-countdown">Configurar</button>
        <button id="start-countdown">Iniciar</button>
        <button id="pause-countdown">Pausar</button>
        <button id="reset-countdown">Reiniciar</button>
      </div>
    </section>
  </main>
  <script src="script.js"></script>
</body>
</html>
````

```css
/* styles.css */
:root {
  --bg-color: #fff5ec;
  --accent-color: #d87b4a;
  --accent-hover: #e89a6d;
  --text-color: #333;
  --button-bg: #f2c48d;
  --button-hover: #e6b77b;
  --border-radius: 10px;
  --shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.app-container {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  align-items: center;
  padding: 1rem;
  width: 90%;
  max-width: 600px;
}

.timer-section {
  background: #fff;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  width: 100%;
  text-align: center;
}

.display {
  font-size: 3rem;
  margin: 1rem 0;
  font-weight: bold;
  color: var(--accent-color);
}

.controls {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

button {
  background-color: var(--button-bg);
  border: none;
  border-radius: var(--border-radius);
  padding: 0.8rem 1.2rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: var(--button-hover);
}

.inputs {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

input {
  width: 60px;
  padding: 0.4rem;
  border-radius: var(--border-radius);
  border: 1px solid #ccc;
  text-align: center;
}

@media (max-width: 480px) {
  .display {
    font-size: 2.2rem;
  }
  button {
    padding: 0.6rem 1rem;
    font-size: 0.9rem;
  }
}
```

```javascript
// script.js

/**
 * @file script.js
 * @description Aplicación de Cronómetro y Cuenta Atrás con arquitectura limpia y principios SOLID.
 */

/**
 * Clase base para timers (Stopwatch y Countdown)
 * @abstract
 */
class Timer {
  constructor(displayElement) {
    this.displayElement = displayElement;
    this.startTime = 0;
    this.elapsed = 0;
    this.interval = null;
    this.isRunning = false;
  }

  /**
   * Inicia el temporizador.
   */
  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.startTime = Date.now() - this.elapsed;
    this.interval = setInterval(() => this.update(), 10);
  }

  /**
   * Pausa el temporizador.
   */
  pause() {
    if (!this.isRunning) return;
    this.isRunning = false;
    clearInterval(this.interval);
    this.elapsed = Date.now() - this.startTime;
  }

  /**
   * Reinicia el temporizador.
   */
  reset() {
    this.isRunning = false;
    clearInterval(this.interval);
    this.elapsed = 0;
    this.updateDisplay(0);
  }

  /**
   * Actualiza la visualización del tiempo.
   * @abstract
   */
  update() {
    throw new Error('Método abstracto');
  }

  /**
   * Convierte milisegundos a formato mm:ss:ms.
   * @param {number} ms - Milisegundos.
   * @returns {string} Tiempo formateado.
   */
  formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(2, '0')}`;
  }

  /**
   * Actualiza el contenido del display.
   * @param {number} ms - Tiempo en milisegundos.
   */
  updateDisplay(ms) {
    this.displayElement.textContent = this.formatTime(ms);
  }
}

/**
 * Cronómetro (Stopwatch)
 */
class Stopwatch extends Timer {
  update() {
    this.elapsed = Date.now() - this.startTime;
    this.updateDisplay(this.elapsed);
  }
}

/**
 * Cuenta atrás (Countdown)
 */
class Countdown extends Timer {
  constructor(displayElement) {
    super(displayElement);
    this.duration = 0;
    this.remaining = 0;
  }

  /**
   * Configura la duración inicial del countdown.
   * @param {number} ms - Duración total en milisegundos.
   */
  setDuration(ms) {
    this.duration = ms;
    this.remaining = ms;
    this.updateDisplay(this.remaining);
  }

  update() {
    const now = Date.now();
    this.remaining = this.duration - (now - this.startTime);
    if (this.remaining <= 0) {
      this.remaining = 0;
      this.updateDisplay(0);
      this.pause();
      return;
    }
    this.updateDisplay(this.remaining);
  }

  start() {
    if (this.isRunning || this.remaining <= 0) return;
    this.isRunning = true;
    this.startTime = Date.now() - (this.duration - this.remaining);
    this.interval = setInterval(() => this.update(), 10);
  }

  reset() {
    super.reset();
    this.remaining = this.duration;
    this.updateDisplay(this.duration);
  }
}

/* =====================
   Inicialización del DOM
   ===================== */
document.addEventListener('DOMContentLoaded', () => {
  const stopwatchDisplay = document.getElementById('stopwatch-display');
  const countdownDisplay = document.getElementById('countdown-display');
  const stopwatch = new Stopwatch(stopwatchDisplay);
  const countdown = new Countdown(countdownDisplay);

  // Cronómetro
  document.getElementById('start-stopwatch').addEventListener('click', () => stopwatch.start());
  document.getElementById('pause-stopwatch').addEventListener('click', () => stopwatch.pause());
  document.getElementById('reset-stopwatch').addEventListener('click', () => stopwatch.reset());

  // Cuenta atrás
  document.getElementById('set-countdown').addEventListener('click', () => {
    const minutes = parseInt(document.getElementById('countdown-minutes').value) || 0;
    const seconds = parseInt(document.getElementById('countdown-seconds').value) || 0;
    countdown.setDuration((minutes * 60 + seconds) * 1000);
  });

  document.getElementById('start-countdown').addEventListener('click', () => countdown.start());
  document.getElementById('pause-countdown').addEventListener('click', () => countdown.pause());
  document.getElementById('reset-countdown').addEventListener('click', () => countdown.reset());
});
```

```
```

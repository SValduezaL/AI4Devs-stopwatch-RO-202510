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

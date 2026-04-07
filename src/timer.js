const MODE_ORDER = ['focus', 'shortBreak', 'longBreak'];

export default class PomodoroTimer {
  constructor() {
    this.durations = {
      focus: 25,
      shortBreak: 5,
      longBreak: 10,
    };

    this.mode = 'focus';
    this.remainingSeconds = this.durations.focus * 60;
    this.running = false;
    this.intervalId = null;
    this.onTick = () => {};
    this.onModeChange = () => {};
    this.onStateChange = () => {};
  }

  getTime() {
    return {
      minutes: Math.floor(this.remainingSeconds / 60),
      seconds: this.remainingSeconds % 60,
    };
  }

  setCallbacks({ onTick, onModeChange, onStateChange } = {}) {
    if (typeof onTick === 'function') this.onTick = onTick;
    if (typeof onModeChange === 'function') this.onModeChange = onModeChange;
    if (typeof onStateChange === 'function') this.onStateChange = onStateChange;
  }

  notifyTick() {
    this.onTick(this.getTime());
  }

  notifyModeChange() {
    this.onModeChange(this.mode);
  }

  notifyStateChange() {
    this.onStateChange(this.running);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.notifyStateChange();

    this.intervalId = window.setInterval(() => {
      if (this.remainingSeconds <= 0) {
        this.pause();
        return;
      }

      this.remainingSeconds -= 1;
      this.notifyTick();

      if (this.remainingSeconds <= 0) {
        this.pause();
      }
    }, 1000);
  }

  pause() {
    if (!this.running) return;
    this.running = false;
    clearInterval(this.intervalId);
    this.intervalId = null;
    this.notifyStateChange();
  }

  toggle() {
    if (this.running) {
      this.pause();
    } else {
      this.start();
    }
  }

  reset() {
    this.pause();
    this.remainingSeconds = this.durations[this.mode] * 60;
    this.notifyTick();
  }

  setMode(mode) {
    if (!this.durations[mode] || this.mode === mode) return;
    this.mode = mode;
    this.remainingSeconds = this.durations[mode] * 60;
    this.pause();
    this.notifyModeChange();
    this.notifyTick();
  }

  nextMode() {
    const currentIndex = MODE_ORDER.indexOf(this.mode);
    const nextIndex = (currentIndex + 1) % MODE_ORDER.length;
    this.setMode(MODE_ORDER[nextIndex]);
  }

  setDuration(mode, minutes) {
    const normalized = Math.min(60, Math.max(1, minutes));
    if (!this.durations[mode] || this.durations[mode] === normalized) return;
    this.durations[mode] = normalized;

    if (mode === this.mode) {
      this.remainingSeconds = normalized * 60;
      this.notifyTick();
    }
  }
}

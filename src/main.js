import PomodoroTimer from './timer.js';
import { ui, updateTimerDisplay, updateModeLabel, setActiveMode, setPlayState, updateSettingValues } from './ui.js';

const timer = new PomodoroTimer();

timer.setCallbacks({
  onTick: ({ minutes, seconds }) => updateTimerDisplay(minutes, seconds),
  onModeChange: (mode) => {
    updateModeLabel(mode);
    setActiveMode(mode);
  },
  onStateChange: (running) => setPlayState(running),
});

function changeMode(mode) {
  timer.setMode(mode);
  updateSettingValues(timer.durations);
}

function changeDuration(mode, amount) {
  const nextValue = timer.durations[mode] + amount;
  timer.setDuration(mode, nextValue);
  updateSettingValues(timer.durations);
}

ui.modeButtons.forEach((button) => {
  button.addEventListener('click', () => changeMode(button.dataset.mode));
});

ui.playButton.addEventListener('click', () => timer.toggle());
ui.resetButton.addEventListener('click', () => timer.reset());
ui.nextButton.addEventListener('click', () => {
  timer.nextMode();
  updateSettingValues(timer.durations);
});

ui.settingRows.forEach((row) => {
  const mode = row.dataset.mode;
  const decrease = row.querySelector('[data-action="decrease"]');
  const increase = row.querySelector('[data-action="increase"]');

  if (decrease) {
    decrease.addEventListener('click', () => changeDuration(mode, -1));
  }

  if (increase) {
    increase.addEventListener('click', () => changeDuration(mode, 1));
  }
});

setActiveMode(timer.mode);
updateModeLabel(timer.mode);
updateTimerDisplay(timer.getTime().minutes, timer.getTime().seconds);
updateSettingValues(timer.durations);
setPlayState(timer.running);

export const ui = {
  modeButtons: Array.from(document.querySelectorAll('.mode-btn')),
  playButton: document.querySelector('.play-btn'),
  resetButton: document.querySelector('.reset-btn'),
  nextButton: document.querySelector('.next-btn'),
  timerValue: document.querySelector('.timer-value'),
  timerLabel: document.querySelector('.timer-label'),
  settingRows: Array.from(document.querySelectorAll('.setting-row')),
};

const MODE_LABEL = {
  focus: 'FOCUS TIME',
  shortBreak: 'SHORT BREAK',
  longBreak: 'LONG BREAK',
};

export function formatTime(minutes, seconds) {
  const minutesString = String(minutes).padStart(2, '0');
  const secondsString = String(seconds).padStart(2, '0');
  return `${minutesString}:${secondsString}`;
}

export function updateTimerDisplay(minutes, seconds) {
  ui.timerValue.textContent = formatTime(minutes, seconds);
}

export function updateModeLabel(mode) {
  ui.timerLabel.textContent = MODE_LABEL[mode] || '';
}

export function setActiveMode(mode) {
  ui.modeButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.mode === mode);
  });
}

export function setPlayState(isRunning) {
  ui.playButton.textContent = isRunning ? '❚❚' : '▶';
}

export function updateSettingValues(durations) {
  ui.settingRows.forEach((row) => {
    const mode = row.dataset.mode;
    const valueElement = row.querySelector('.setting-value');
    if (valueElement && durations[mode] !== undefined) {
      valueElement.textContent = durations[mode];
    }
  });
}

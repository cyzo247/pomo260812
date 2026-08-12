const STORAGE_KEY = "pomodoroMinutes";
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

const minutesInput = document.getElementById("minutes-input");
const saveBtn = document.getElementById("save-btn");

function isValidMinutes(value) {
  if (value === "") return false;
  const num = Number(value);
  return Number.isInteger(num) && num >= MIN_MINUTES && num <= MAX_MINUTES;
}

function updateSaveBtnState() {
  saveBtn.disabled = !isValidMinutes(minutesInput.value);
}

function loadSavedMinutes() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved !== null) {
    minutesInput.value = saved;
  }
  updateSaveBtnState();
}

function saveMinutes() {
  if (!isValidMinutes(minutesInput.value)) return;
  localStorage.setItem(STORAGE_KEY, minutesInput.value);
  location.href = "index.html";
}

minutesInput.oninput = updateSaveBtnState;
saveBtn.onclick = saveMinutes;

loadSavedMinutes();

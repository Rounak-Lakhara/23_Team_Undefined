/* issue/script.js - material+brand dropdown, chips, quantity steppers, overdraw guard */

const materialSelect = document.getElementById('material-select');
const balancePill = document.getElementById('balance-pill');
const qtyUnit = document.getElementById('qty-unit');
const qtyInput = document.getElementById('issue-quantity');
const warning = document.getElementById('overdraw-warning');
const remainingText = document.getElementById('remaining-text');
const submitBtn = document.getElementById('issue-submit');
const statusText = document.getElementById('issue-status');

let yardStock = 0; // Selected brand ka yard balance
let dailyBurn = 1; // Selected material ka avg burn per day
let unit = 'Bags';

// Number ko clean dikhao (3,000 / 4.2)
function fmt(n) {
  return Number(n.toFixed(1)).toLocaleString('en-IN');
}

// Dropdown se selected material + brand ka data padho
function loadMaterial() {
  const opt = materialSelect.options[materialSelect.selectedIndex];
  yardStock = Number(opt.getAttribute('data-stock'));
  dailyBurn = Number(opt.getAttribute('data-burn'));
  unit = opt.getAttribute('data-unit');
  balancePill.textContent = 'Current Yard Balance: ' + fmt(yardStock) + ' ' + unit + ' Available';
  qtyUnit.textContent = unit;
  warning.textContent = 'Cannot issue more than available stock (' + fmt(yardStock) + ' ' + unit + ')';
}

// Chip select (ek group me ek hi active)
function selectChip(el) {
  const chips = el.parentElement.querySelectorAll('.chip');
  chips.forEach(function (chip) {
    chip.classList.remove('chip--active');
  });
  el.classList.add('chip--active');
}

// "+ New ..." chip dabane par naam likhne ka row kholo / band karo
function toggleAddRow(rowId) {
  const row = document.getElementById(rowId);
  row.hidden = !row.hidden;
  if (!row.hidden) {
    row.querySelector('input').focus();
  }
}

// Naya location / gang chip banao aur select kar do
function addChip(groupId, rowId, extraClass) {
  const group = document.getElementById(groupId);
  const row = document.getElementById(rowId);
  const input = row.querySelector('input');
  const name = input.value.trim();
  if (name === '') {
    return;
  }
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.className = 'chip ' + extraClass;
  chip.textContent = name;
  chip.addEventListener('click', function () {
    selectChip(chip);
  });
  group.insertBefore(chip, group.querySelector('.chip--add'));
  selectChip(chip);
  input.value = '';
  row.hidden = true;
}

// Quantity change (-5, +5, +10, +25)
function changeQuantity(delta) {
  qtyInput.value = Math.max(0, (Number(qtyInput.value) || 0) + delta);
  updateIssue();
}

// MAX = selected brand ka poora balance
function setMax() {
  qtyInput.value = yardStock;
  updateIssue();
}

// Remaining balance + overdraw validation
function updateIssue() {
  const qty = Number(qtyInput.value) || 0;
  const remaining = Math.round((yardStock - qty) * 100) / 100;
  const isOver = qty > yardStock;

  // Error state: red border, warning dikhao, submit disable
  qtyInput.classList.toggle('qty-input--error', isOver);
  warning.hidden = !isOver;
  submitBtn.disabled = isOver || qty <= 0;
  statusText.textContent = '';

  if (isOver) {
    remainingText.textContent = 'Stock Remaining After Issue: not possible';
    return;
  }
  const days = Math.floor(remaining / dailyBurn);
  let level = 'Adequate for ' + days + ' Days';
  if (days < 2) {
    level = 'Critical - reorder today';
  } else if (days < 5) {
    level = 'Low - only ' + days + ' Days';
  }
  remainingText.textContent = 'Stock Remaining After Issue: ' + fmt(remaining) + ' ' + unit + ' — ' + level;
}

// Material / brand badalne par balance aur quantity reset
materialSelect.addEventListener('change', function () {
  loadMaterial();
  qtyInput.value = 0;
  updateIssue();
});

qtyInput.addEventListener('input', updateIssue);

// Form submit: page reload roko, confirmation dikhao
document.getElementById('issue-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const opt = materialSelect.options[materialSelect.selectedIndex];
  const location = document.querySelector('#location-group .chip--active');
  statusText.textContent = 'Issued ' + qtyInput.value + ' ' + unit + ' of ' + opt.getAttribute('data-brand') + (location ? ' to ' + location.textContent : '');
});

// Page load par pehli baar sync karo
loadMaterial();
updateIssue();

/* inward/script.js - material tabs, supplier chips, quantity steppers, confirm */

// Material tab select (active state sirf ek par)
function selectMaterial(el) {
  const tabs = document.querySelectorAll('.material-tab');
  tabs.forEach(function (tab) {
    tab.classList.remove('chip--active');
  });
  el.classList.add('chip--active');
  // Material ke hisaab se supplier chips dikhao
  document.querySelectorAll('.supplier-group').forEach(function (group) {
    group.hidden = group.id !== 'supplier-' + el.getAttribute('data-material');
  });
  // Unit label (Bags / Tons / Units) update karo
  document.getElementById('quantity-unit').textContent = el.getAttribute('data-unit');
}

// Supplier chip select (ek group me ek hi active)
function selectChip(el) {
  const chips = el.parentElement.querySelectorAll('.chip');
  chips.forEach(function (chip) {
    chip.classList.remove('chip--active');
  });
  el.classList.add('chip--active');
}

// Quick add: val = 0 matlab CLEAR
function addQuantity(val) {
  const input = document.getElementById('quantity');
  if (val === 0) {
    input.value = 0;
    return;
  }
  input.value = (Number(input.value) || 0) + val;
}

// Challan photo select hone par file ka naam dikhao
document.getElementById('challan-photo').addEventListener('change', function (e) {
  const file = e.target.files[0];
  document.getElementById('upload-text').textContent = file ? 'Photo added: ' + file.name : 'TAP TO CAPTURE PAPER CHALLAN';
});

// Delivery confirm: validation + success message
function confirmDelivery() {
  const status = document.getElementById('form-status');
  const qty = Number(document.getElementById('quantity').value) || 0;
  const material = document.querySelector('.material-tab.chip--active').textContent;
  const supplier = document.querySelector('.supplier-group:not([hidden]) .chip--active');

  status.classList.remove('form-status--error');
  if (qty <= 0) {
    status.classList.add('form-status--error');
    status.textContent = 'Enter the quantity received before confirming.';
    return;
  }
  status.textContent = 'Added to stock: ' + qty + ' - ' + material + (supplier ? ' from ' + supplier.textContent : '') + ' (Pass #GRN-8941)';
}

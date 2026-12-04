/* alert/script.js - WhatsApp par supplier order bhejna */

// Pre-composed message ko WhatsApp me open karo
function sendOrder() {
  const message = document.getElementById('order-message').textContent;
  window.open('https://wa.me/?text=' + encodeURIComponent(message), '_blank');
}

// Snooze: 2 ghante ke liye alert home screen se hata do (home/script.js isi key ko padhta hai)
function snoozeAlert() {
  try {
    localStorage.setItem('siteflowAlertSnoozedUntil', String(Date.now() + 2 * 60 * 60 * 1000));
  } catch (e) {
    // Storage block ho to bhi page home par chala jaayega
  }
}

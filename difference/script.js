/* difference/script.js - WhatsApp summary copy */

// Summary text banao aur clipboard me copy karo
function copySummary() {
  const status = document.getElementById('copy-status');
  const summary = [
    'SiteFlow - Cement Reconciliation (This Week)',
    'Total Arrived at Gate: ' + document.getElementById('val-arrived').textContent,
    'Recorded as Issued: ' + document.getElementById('val-issued').textContent,
    'Current Physical Count: ' + document.getElementById('val-physical').textContent,
    document.getElementById('val-gap').textContent
  ].join('\n');

  navigator.clipboard.writeText(summary).then(function () {
    status.textContent = 'Summary copied. Paste it in WhatsApp.';
  }, function () {
    status.textContent = 'Could not copy. Please copy the summary manually.';
  });
}

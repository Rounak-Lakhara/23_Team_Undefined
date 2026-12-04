 /* home/script.js - snooze hua alert banner home screen se hatao */

// alert/script.js ki key (2 ghante ka snooze)
function isAlertSnoozed() {
  try {
    return Number(localStorage.getItem('siteflowAlertSnoozedUntil')) > Date.now();
  } catch (e) {
    return false;
  }
}

// Snooze active ho to sirf red urgent banner chhupao (header ka alert button hamesha rahega)
if (isAlertSnoozed()) {
  document.getElementById('urgent-banner').hidden = true;
}

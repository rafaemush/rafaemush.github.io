/* Config handling only: show the Upwork button when a valid URL is set in config.js. */
(function () {
  var cfg = window.SITE || {};
  var url = typeof cfg.upwork === "string" ? cfg.upwork.trim() : "";
  var ok = /^https:\/\/(www\.)?upwork\.com\//i.test(url);
  var buttons = document.querySelectorAll(".js-upwork");
  var notes = document.querySelectorAll(".js-upwork-pending");
  for (var i = 0; i < buttons.length; i++) {
    if (ok) { buttons[i].setAttribute("href", url); buttons[i].hidden = false; }
    else { buttons[i].removeAttribute("href"); buttons[i].hidden = true; }
  }
  for (var j = 0; j < notes.length; j++) { notes[j].hidden = ok; }
})();

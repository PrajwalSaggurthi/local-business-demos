// Shared WhatsApp helper.
// TODO: replace 910000000000 with the client's real number (country code + number, digits only, no +).
window.WA_NUMBER = "910000000000";
window.waLink = function (text) {
  return "https://wa.me/" + window.WA_NUMBER + "?text=" + encodeURIComponent(text);
};
// Validate required fields in a form; returns true if all OK. Shows inline errors.
window.checkForm = function (form) {
  var ok = true, first = null;
  form.querySelectorAll("[required]").forEach(function (el) {
    var err = form.querySelector("#" + el.id + "-err");
    var bad = !el.value.trim() || (el.type === "tel" && el.value.replace(/\D/g, "").length < 10);
    el.setAttribute("aria-invalid", bad ? "true" : "false");
    if (err) err.textContent = bad ? (el.type === "tel" ? "Enter a 10-digit mobile number." : "This field is required.") : "";
    if (bad) { ok = false; first = first || el; }
  });
  if (first) first.focus();
  return ok;
};

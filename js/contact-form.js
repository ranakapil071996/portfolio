(function () {
  "use strict";

  var COOLDOWN_MS = 60 * 1000;
  var MIN_FILL_TIME_MS = 2 * 1000;
  var COOLDOWN_KEY = "portfolio-contact-last-sent";

  function getText(key, fallback) {
    return window.I18n && window.I18n.getDict
      ? window.I18n.t(key) || fallback
      : fallback;
  }

  function setStatus(form, message, type) {
    var status = form.querySelector(".contact-form-status");
    if (!status) return;
    status.textContent = message;
    status.className = "contact-form-status is-" + type;
    status.hidden = false;
  }

  function setBusy(form, busy) {
    var button = form.querySelector('button[type="submit"]');
    if (!button) return;
    button.disabled = busy;
    button.setAttribute("aria-busy", busy ? "true" : "false");
    if (busy) {
      button.textContent = getText("contact.formSending", "Sending…");
    } else {
      button.textContent = getText("contact.formSend", "Send message");
    }
  }

  function getLastSent() {
    try {
      return Number(localStorage.getItem(COOLDOWN_KEY)) || 0;
    } catch (error) {
      return 0;
    }
  }

  function bindForm(form) {
    if (form.dataset.bound === "true") return;
    form.dataset.bound = "true";

    var startedAt = form.querySelector('[name="form_started_at"]');
    if (startedAt) startedAt.value = String(Date.now());

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var honeypot = form.querySelector('[name="_gotcha"]');
      if (honeypot && honeypot.value) return;

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var elapsed = startedAt ? Date.now() - Number(startedAt.value) : 0;
      if (elapsed < MIN_FILL_TIME_MS) {
        setStatus(form, getText("contact.formError", "Please try again in a moment."), "error");
        return;
      }

      var remaining = COOLDOWN_MS - (Date.now() - getLastSent());
      if (remaining > 0) {
        setStatus(
          form,
          getText("contact.formCooldown", "Please wait before sending another message."),
          "error"
        );
        return;
      }

      setBusy(form, true);
      setStatus(form, "", "loading");

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Form submission failed");
          return response.json().catch(function () {
            return {};
          });
        })
        .then(function () {
          try {
            localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
          } catch (error) {}
          form.reset();
          if (startedAt) startedAt.value = String(Date.now());
          setStatus(
            form,
            getText("contact.formSuccess", "Thanks — your message has been sent."),
            "success"
          );
        })
        .catch(function () {
          setStatus(
            form,
            getText("contact.formError", "Something went wrong. Please try again later."),
            "error"
          );
        })
        .finally(function () {
          setBusy(form, false);
        });
    });
  }

  function bindForms() {
    var forms = document.querySelectorAll(".contact-form");
    forms.forEach(bindForm);
    return forms.length > 0;
  }

  function init() {
    if (bindForms()) return;
    var observer = new MutationObserver(function () {
      if (bindForms()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

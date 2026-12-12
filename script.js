    const form = document.getElementById("form");
    const btn = document.getElementById("btn");
    const alertEl = document.getElementById("alert");

    const rules = {
      name: v => v.trim().length >= 2 ? "" : "Please enter your name",
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter a valid email address",
      subject: v => v ? "" : "Choose a subject",
      message: v => v.trim().length >= 10 ? "" : "Message must be at least 10 characters",
    };

    function check(key, show = true) {
      const wrap = document.querySelector(`[data-f="${key}"]`);
      const err = rules[key](document.getElementById(key).value);
      if (show) {
        wrap.classList.toggle("bad", !!err);
        wrap.querySelector(".err").textContent = err;
      }
      return !err;
    }

    Object.keys(rules).forEach(k => {
      const el = document.getElementById(k);
      el.addEventListener("blur", () => check(k));
      el.addEventListener("input", () => {
        if (document.querySelector(`[data-f="${k}"]`).classList.contains("bad")) check(k);
      });
    });

    function showAlert(text, type) {
      alertEl.className = "alert show " + type;
      alertEl.textContent = text;
      setTimeout(() => alertEl.classList.remove("show"), 4000);
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      const ok = Object.keys(rules).map(k => check(k)).every(Boolean);
      if (!ok) {
        showAlert("Please fix the highlighted fields.", "bad");
        return;
      }
      btn.disabled = true;
      btn.innerHTML = `<span class="spin"></span>Sending...`;
      // Simulated request. Replace with fetch() to your backend.
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = "Send message";
        form.reset();
        showAlert("Thanks! Your message has been sent. We'll reply soon.", "ok");
      }, 1300);
    });
  

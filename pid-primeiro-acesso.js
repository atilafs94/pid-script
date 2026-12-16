(function () {
  function initFirstAccess() {
    var box = document.getElementById("pidFirstAccessBox");
    var btn = document.getElementById("pidFaBtnConfirmar");
    if (!box || !btn) return false;
    if (box.getAttribute("data-fa-bound") === "1") return true;
    box.setAttribute("data-fa-bound", "1");

    var inpEmail = document.getElementById("pidFaEmail");
    var statusEl = document.getElementById("pidFaStatus");
    var msgEl = document.getElementById("pidFaMsg");
    var btnVoltar = document.getElementById("pidFaBtnVoltar");

    function setBadge(text, kind) {
      if (!statusEl) return;
      statusEl.textContent = text;
      if (kind === "loading") {
        statusEl.style.background = "#e0f2fe";
        statusEl.style.color = "#0369a1";
      } else if (kind === "success") {
        statusEl.style.background = "#dcfce7";
        statusEl.style.color = "#15803d";
      } else if (kind === "error") {
        statusEl.style.background = "#fee2e2";
        statusEl.style.color = "#b91c1c";
      } else {
        statusEl.style.background = "#f1f5f9";
        statusEl.style.color = "#475569";
      }
    }

    function showMsg(text, kind) {
      if (!msgEl) return;
      msgEl.style.display = "block";
      msgEl.textContent = text;
      if (kind === "error") {
        msgEl.style.background = "#fef2f2";
        msgEl.style.color = "#b91c1c";
        msgEl.style.border = "1px solid #fecaca";
      } else if (kind === "success") {
        msgEl.style.background = "#f0fdf4";
        msgEl.style.color = "#15803d";
        msgEl.style.border = "1px solid #bbf7d0";
      } else {
        msgEl.style.background = "#f0f9ff";
        msgEl.style.color = "#0369a1";
        msgEl.style.border = "1px solid #bae6fd";
      }
    }

    function goLogin() {
      var loginUrl = (box.getAttribute("data-login-url") || "").trim();
      if (!loginUrl) return;
      try {
        window.top.location.href = loginUrl;
      } catch (e) {
        window.location.href = loginUrl;
      }
    }

    if (btnVoltar) {
      btnVoltar.addEventListener("click", goLogin);
    }

    function submitEmail() {
      var url = (box.getAttribute("data-url") || "").trim();
      var domain = (box.getAttribute("data-domain") || "@tjpa.jus.br").trim().toLowerCase();
      var email = (inpEmail && inpEmail.value || "").trim().toLowerCase();

      if (!email || email.indexOf("@") === -1) {
        setBadge("E-mail inválido", "error");
        showMsg("Digite um endereço de e-mail institucional válido.", "error");
        if (inpEmail) inpEmail.focus();
        return;
      }

      if (domain && email.slice(-domain.length) !== domain) {
        setBadge("Domínio inválido", "error");
        showMsg("Use seu e-mail institucional (" + domain + ").", "error");
        if (inpEmail) inpEmail.focus();
        return;
      }

      if (!url || url.indexOf("http") !== 0) {
        setBadge("Sem webhook", "error");
        showMsg("Configure a URL do fluxo no atributo data-url.", "error");
        return;
      }

      btn.disabled = true;
      btn.style.opacity = "0.75";
      var oldLabel = btn.textContent;
      btn.textContent = "Validando no ambiente...";
      setBadge("Validando...", "loading");
      showMsg("Consultando usuário no diretório e preparando envio...", "info");

      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email })
      })
        .then(function (r) {
          return r.text().then(function (txt) {
            var parsed = {};
            try { parsed = txt ? JSON.parse(txt) : {}; } catch (_) {}
            if (!r.ok || parsed.ok === false || parsed.sucesso === false) {
              throw new Error(parsed.mensagem || parsed.erro || "E-mail não validado no ambiente (HTTP " + r.status + ").");
            }
            return parsed;
          });
        })
        .then(function (data) {
          setBadge("E-mail enviado", "success");
          showMsg(
            data.mensagem || "Enviamos um link para " + email + ". Acesse seu e-mail para cadastrar sua senha.",
            "success"
          );
          if (inpEmail) inpEmail.value = "";
        })
        .catch(function (err) {
          setBadge("Falha", "error");
          showMsg(err.message || "Não foi possível validar o e-mail.", "error");
        })
        .finally(function () {
          btn.disabled = false;
          btn.style.opacity = "1";
          btn.textContent = oldLabel;
        });
    }

    btn.addEventListener("click", submitEmail);
    if (inpEmail) {
      inpEmail.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") {
          ev.preventDefault();
          submitEmail();
        }
      });
    }

    return true;
  }

  function watchFa() {
    if (initFirstAccess()) return;
    var n = 0;
    var iv = setInterval(function () {
      n++;
      if (initFirstAccess() || n > 80) clearInterval(iv);
    }, 200);
    if (typeof MutationObserver !== "undefined" && document.body) {
      var obs = new MutationObserver(function () {
        if (initFirstAccess()) obs.disconnect();
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchFa);
  } else {
    watchFa();
  }
})();

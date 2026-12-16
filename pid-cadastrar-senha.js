(function () {
  function initSetPassword() {
    var box = document.getElementById("pidSetPassBox");
    var btnSalvar = document.getElementById("pidSpBtnSalvar");
    if (!box || !btnSalvar) return false;
    if (box.getAttribute("data-sp-bound") === "1") return true;
    box.setAttribute("data-sp-bound", "1");

    var inpPass1 = document.getElementById("pidSpPass1");
    var inpPass2 = document.getElementById("pidSpPass2");
    var statusEl = document.getElementById("pidSpStatus");
    var msgEl = document.getElementById("pidSpMsg");
    var btnLogin = document.getElementById("pidSpBtnLogin");

    var emailParam = "";
    try {
      var params = new URLSearchParams(window.location.search || "");
      emailParam = (params.get("email") || params.get("u") || params.get("usuario") || "")
        .trim()
        .toLowerCase();
    } catch (e) {}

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

    if (btnLogin) {
      btnLogin.addEventListener("click", goLogin);
    }

    if (!emailParam) {
      setBadge("E-mail ausente", "error");
      showMsg(
        "Link incompleto: o e-mail não foi identificado na URL. Solicite um novo link na tela de 1º acesso.",
        "error"
      );
      btnSalvar.disabled = true;
      btnSalvar.style.opacity = "0.55";
      return true;
    }

    setBadge("Pronto", "info");

    function submitPassword() {
      var url = (box.getAttribute("data-url") || "").trim();
      var p1 = (inpPass1 && inpPass1.value || "").trim();
      var p2 = (inpPass2 && inpPass2.value || "").trim();

      if (p1.length < 6) {
        setBadge("Senha curta", "error");
        showMsg("A senha deve ter pelo menos 6 caracteres.", "error");
        if (inpPass1) inpPass1.focus();
        return;
      }

      if (p1 !== p2) {
        setBadge("Não confere", "error");
        showMsg("As senhas digitadas não são iguais.", "error");
        if (inpPass2) inpPass2.focus();
        return;
      }

      if (!url || url.indexOf("http") !== 0) {
        setBadge("Sem webhook", "error");
        showMsg("Configure a URL do fluxo no atributo data-url do HTML.", "error");
        return;
      }

      var usuarioDerivado = emailParam.indexOf("@") !== -1 ? emailParam.split("@")[0] : emailParam;

      btnSalvar.disabled = true;
      btnSalvar.style.opacity = "0.75";
      var oldLabel = btnSalvar.textContent;
      btnSalvar.textContent = "Salvando senha...";
      setBadge("Salvando...", "loading");
      showMsg("Salvando sua senha na base de credenciais...", "info");

      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailParam,
          usuario: usuarioDerivado,
          senha: p1
        })
      })
        .then(function (r) {
          return r.text().then(function (txt) {
            var parsed = {};
            try {
              parsed = txt ? JSON.parse(txt) : {};
            } catch (_) {}
            if (!r.ok || parsed.ok === false || parsed.sucesso === false) {
              throw new Error(
                parsed.mensagem || parsed.erro || "Não foi possível salvar a senha (HTTP " + r.status + ")."
              );
            }
            return parsed;
          });
        })
        .then(function (data) {
          setBadge("Concluído", "success");
          showMsg(
            data.mensagem || "Senha cadastrada com sucesso! Redirecionando para o login...",
            "success"
          );
          if (inpPass1) inpPass1.value = "";
          if (inpPass2) inpPass2.value = "";
          setTimeout(goLogin, 1600);
        })
        .catch(function (err) {
          setBadge("Erro", "error");
          showMsg(err.message || "Erro ao salvar a senha.", "error");
          btnSalvar.disabled = false;
          btnSalvar.style.opacity = "1";
          btnSalvar.textContent = oldLabel;
        });
    }

    btnSalvar.addEventListener("click", submitPassword);

    [inpPass1, inpPass2].forEach(function (inp) {
      if (!inp) return;
      inp.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") {
          ev.preventDefault();
          submitPassword();
        }
      });
    });

    return true;
  }

  function watchSetPassword() {
    if (initSetPassword()) return;
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (initSetPassword() || tries > 80) clearInterval(iv);
    }, 200);

    if (typeof MutationObserver !== "undefined" && document.body) {
      var obs = new MutationObserver(function () {
        if (initSetPassword()) obs.disconnect();
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchSetPassword);
  } else {
    watchSetPassword();
  }
})();

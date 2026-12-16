(function () {
  function initLogin() {
    var app = document.getElementById("pidLoginApp");
    var btnGo = document.getElementById("pidBtnGo");
    if (!app || !btnGo) return false;
    if (app.getAttribute("data-login-bound") === "1") return true;
    app.setAttribute("data-login-bound", "1");

    var boxEntrar = document.getElementById("pidBoxEntrar");
    var boxRec = document.getElementById("pidBoxRec");
    var inpUser = document.getElementById("pidUser");
    var inpPass = document.getElementById("pidPass");
    var msgLogin = document.getElementById("pidMsgLogin");

    var btnPrimeiroAcesso = document.getElementById("pidBtnPrimeiroAcesso");
    var linkRec = document.getElementById("pidLinkRec");
    var linkVoltar = document.getElementById("pidLinkVoltar");

    var inpRecUser = document.getElementById("pidRecUser");
    var btnRec = document.getElementById("pidBtnRec");
    var msgRec = document.getElementById("pidMsgRec");

    function showMsg(el, text, kind) {
      if (!el) return;
      el.style.display = "block";
      el.textContent = text;
      if (kind === "error") {
        el.style.background = "#fef2f2";
        el.style.color = "#b91c1c";
        el.style.border = "1px solid #fecaca";
      } else if (kind === "success") {
        el.style.background = "#f0fdf4";
        el.style.color = "#15803d";
        el.style.border = "1px solid #bbf7d0";
      } else {
        el.style.background = "#f0f9ff";
        el.style.color = "#0369a1";
        el.style.border = "1px solid #bae6fd";
      }
    }

    function hideMsg(el) {
      if (!el) return;
      el.style.display = "none";
      el.textContent = "";
    }

    function toggleBox(showRecovery) {
      hideMsg(msgLogin);
      hideMsg(msgRec);
      if (boxEntrar) boxEntrar.style.display = showRecovery ? "none" : "block";
      if (boxRec) boxRec.style.display = showRecovery ? "block" : "none";
      if (showRecovery && inpRecUser) inpRecUser.focus();
      else if (!showRecovery && inpUser) inpUser.focus();
    }

    function normalizeSameHost(url) {
      if (!url) return "";
      if (window.location.hostname === "www.tjpa.jus.br") {
        url = url.replace("://tjpa.jus.br/", "://www.tjpa.jus.br/");
      }
      return url;
    }

    function navigateTo(url) {
      url = normalizeSameHost(url);
      if (!url) return;
      try {
        window.top.location.href = url;
      } catch (e) {
        window.location.href = url;
      }
    }

    if (btnPrimeiroAcesso) {
      btnPrimeiroAcesso.addEventListener("click", function (ev) {
        var firstUrl = (app.getAttribute("data-first-access-url") || "").trim();
        if (!firstUrl || (firstUrl.indexOf("http") !== 0 && firstUrl.indexOf("/") !== 0)) {
          ev.preventDefault();
          showMsg(msgLogin, "Configure a URL da página de 1º acesso no atributo data-first-access-url.", "error");
          return;
        }
        ev.preventDefault();
        navigateTo(firstUrl);
      });
    }

    if (linkRec) {
      linkRec.addEventListener("click", function () {
        toggleBox(true);
      });
    }

    if (linkVoltar) {
      linkVoltar.addEventListener("click", function () {
        toggleBox(false);
      });
    }

    function saveAuthSession(resolvedName, rawUser) {
      var cleanName = String(resolvedName || rawUser || "").trim();
      var payload = JSON.stringify({
        user: cleanName,
        usuario: cleanName,
        ts: Date.now()
      });
      var stores = [];
      try { stores.push(window.sessionStorage); } catch (e) {}
      try { stores.push(window.localStorage); } catch (e) {}
      try { if (window.top && window.top.sessionStorage) stores.push(window.top.sessionStorage); } catch (e) {}

      stores.forEach(function (st) {
        if (!st) return;
        try {
          st.setItem("tjpa_pid_user", cleanName);
          st.setItem("tjpa_pid_auth", payload);
          st.setItem("pid_user", cleanName);
          st.setItem("pid_usuario", cleanName);
          st.setItem("pid_auth", "1");
        } catch (e) {}
      });
    }

    function doLogin() {
      var authUrl = (app.getAttribute("data-auth-url") || "").trim();
      var nextUrl = (app.getAttribute("data-next-url") || "").trim();
      var userVal = (inpUser && inpUser.value || "").trim();
      var passVal = (inpPass && inpPass.value || "").trim();

      hideMsg(msgLogin);

      if (!userVal || !passVal) {
        showMsg(msgLogin, "Preencha usuário e senha para entrar.", "error");
        if (!userVal && inpUser) inpUser.focus();
        else if (!passVal && inpPass) inpPass.focus();
        return;
      }

      if (!authUrl || authUrl.indexOf("http") !== 0) {
        showMsg(msgLogin, "URL de autenticação não configurada.", "error");
        return;
      }

      btnGo.disabled = true;
      btnGo.style.opacity = "0.75";
      var oldText = btnGo.textContent;
      btnGo.textContent = "Autenticando...";
      showMsg(msgLogin, "Validando credenciais...", "info");

      fetch(authUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          acao: "login",
          usuario: userVal,
          senha: passVal
        })
      })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.text().then(function (txt) {
            if (!txt) return { ok: true };
            try {
              return JSON.parse(txt);
            } catch (_) {
              return { ok: true, mensagem: txt };
            }
          });
        })
        .then(function (data) {
          var isDenied =
            data &&
            (data.ok === false ||
              data.autenticado === false ||
              data.sucesso === false ||
              data.autorizado === false);

          if (isDenied) {
            throw new Error(data.mensagem || data.erro || "Usuário ou senha inválidos.");
          }

          var resolvedName =
            (data && (data.nome || data.Nome || data.operador || data.Operador || data.usuario || data.Usuario)) ||
            userVal;

          saveAuthSession(resolvedName, userVal);

          showMsg(msgLogin, "Acesso liberado! Redirecionando...", "success");

          if (nextUrl) {
            setTimeout(function () {
              navigateTo(nextUrl);
            }, 350);
          } else {
            btnGo.disabled = false;
            btnGo.style.opacity = "1";
            btnGo.textContent = oldText;
          }
        })
        .catch(function (err) {
          showMsg(msgLogin, err.message || "Falha ao autenticar.", "error");
          btnGo.disabled = false;
          btnGo.style.opacity = "1";
          btnGo.textContent = oldText;
        });
    }

    btnGo.addEventListener("click", doLogin);

    [inpUser, inpPass].forEach(function (inp) {
      if (!inp) return;
      inp.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") {
          ev.preventDefault();
          doLogin();
        }
      });
    });

    if (btnRec) {
      btnRec.addEventListener("click", function () {
        var recUrl = (app.getAttribute("data-rec-url") || app.getAttribute("data-auth-url") || "").trim();
        var recUser = (inpRecUser && inpRecUser.value || "").trim();

        hideMsg(msgRec);

        if (!recUser) {
          showMsg(msgRec, "Informe seu usuário para solicitar a recuperação.", "error");
          if (inpRecUser) inpRecUser.focus();
          return;
        }

        if (!recUrl || recUrl.indexOf("http") !== 0) {
          showMsg(msgRec, "URL de recuperação não configurada.", "error");
          return;
        }

        btnRec.disabled = true;
        btnRec.style.opacity = "0.75";
        var oldRecText = btnRec.textContent;
        btnRec.textContent = "Enviando...";
        showMsg(msgRec, "Processando solicitação...", "info");

        fetch(recUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            acao: "recuperar",
            usuario: recUser
          })
        })
          .then(function (r) {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.text().then(function (txt) {
              if (!txt) return { ok: true };
              try {
                return JSON.parse(txt);
              } catch (_) {
                return { ok: true, mensagem: txt };
              }
            });
          })
          .then(function (data) {
            if (data && (data.ok === false || data.sucesso === false)) {
              throw new Error(data.mensagem || data.erro || "Não foi possível enviar a recuperação.");
            }
            showMsg(
              msgRec,
              (data && data.mensagem) || "Se o usuário for válido, enviaremos as instruções para o e-mail institucional.",
              "success"
            );
          })
          .catch(function (err) {
            showMsg(msgRec, err.message || "Erro ao solicitar recuperação.", "error");
          })
          .finally(function () {
            btnRec.disabled = false;
            btnRec.style.opacity = "1";
            btnRec.textContent = oldRecText;
          });
      });
    }

    return true;
  }

  function watchLoginBoot() {
    if (initLogin()) return;
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (initLogin() || tries > 80) clearInterval(iv);
    }, 200);

    if (typeof MutationObserver !== "undefined" && document.body) {
      var obs = new MutationObserver(function () {
        if (initLogin()) obs.disconnect();
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchLoginBoot);
  } else {
    watchLoginBoot();
  }
})();

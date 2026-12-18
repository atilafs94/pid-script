(function () {
  var DEFAULT_SESSION_MINUTES = 60; // 1 hora
  var SESSION_KEY = "tjpa_pid_otp_session";

  var app = document.getElementById("pidLoginApp");
  if (!app || app.getAttribute("data-bound") === "1") return;
  app.setAttribute("data-bound", "1");

  var authUrl = (app.getAttribute("data-auth-url") || "").trim();
  var otpUrl = (app.getAttribute("data-otp-url") || authUrl).trim();
  var nextUrl = (app.getAttribute("data-next-url") || "").trim();

  var boxEntrar = document.getElementById("pidBoxEntrar");
  var boxOtp = document.getElementById("pidBoxOtp");
  var inpEmail = document.getElementById("pidUser");
  var btnGo = document.getElementById("pidBtnGo");
  var msgLogin = document.getElementById("pidMsgLogin");

  var otpEmailLbl = document.getElementById("pidOtpEmailLbl");
  var btnVerifyOtp = document.getElementById("pidBtnVerifyOtp");
  var btnVoltarEmail = document.getElementById("pidBtnVoltarEmail");
  var btnReenviarOtp = document.getElementById("pidBtnReenviarOtp");
  var msgOtp = document.getElementById("pidMsgOtp");
  var otpDigits = Array.prototype.slice.call(app.querySelectorAll(".pid-otp-digit"));

  var state = {
    email: "",
    challengeToken: "",
    busy: false,
    resendTimer: null
  };

  function obterTtlMs() {
    var raw = app.getAttribute("data-session-minutes");
    var mins = Number(raw);
    if (!isFinite(mins) || mins <= 0) mins = DEFAULT_SESSION_MINUTES;
    return mins * 60 * 1000;
  }

  function navigateTo(url) {
    if (!url) return;
    try {
      window.top.location.href = url;
    } catch (e) {
      window.location.href = url;
    }
  }

  function lerSessaoAtiva() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (!obj || !obj.email || !obj.exp) return null;
      if (Date.now() >= Number(obj.exp)) {
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem("tjpa_pid_user");
        return null;
      }
      return obj;
    } catch (e) {
      return null;
    }
  }

  function salvarSessaoOtp(payload) {
    var agora = Date.now();
    var exp = agora + obterTtlMs();
    var email = String(payload.email || "").trim().toLowerCase();
    var registro = {
      email: email,
      nome: String(payload.nome || "").trim(),
      pid: payload.pid || "",
      token: payload.token || "",
      issuedAt: agora,
      exp: exp,
      loginEm: new Date(agora).toISOString()
    };

    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(registro));
      localStorage.setItem("tjpa_pid_user", email);
      sessionStorage.setItem("tjpa_pid_user", email);
      sessionStorage.setItem("pid_operador_sessao", JSON.stringify(registro));
    } catch (e) {}
  }

  function setText(el, val) {
    if (el) el.textContent = val;
  }

  function showMsg(el, text, ok) {
    if (!el) return;
    el.style.display = "block";
    el.textContent = text;
    if (ok) {
      el.style.background = "#dcfce7";
      el.style.color = "#166534";
      el.style.border = "1px solid #86efac";
    } else {
      el.style.background = "#fee2e2";
      el.style.color = "#991b1b";
      el.style.border = "1px solid #fca5a5";
    }
  }

  function clearMsg(el) {
    if (!el) return;
    el.style.display = "none";
    el.textContent = "";
  }

  function isValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());
  }

  function getCode() {
    return otpDigits.map(function (d) { return (d.value || "").replace(/\D/g, ""); }).join("");
  }

  function clearDigits(focusFirst) {
    otpDigits.forEach(function (d) { d.value = ""; });
    if (focusFirst && otpDigits[0]) otpDigits[0].focus();
  }

  function startResendCountdown(seconds) {
    if (!btnReenviarOtp) return;
    if (state.resendTimer) clearInterval(state.resendTimer);
    var left = seconds;
    btnReenviarOtp.disabled = true;
    btnReenviarOtp.style.opacity = "0.55";
    setText(btnReenviarOtp, "Reenviar código (" + left + "s)");

    state.resendTimer = setInterval(function () {
      left -= 1;
      if (left <= 0) {
        clearInterval(state.resendTimer);
        state.resendTimer = null;
        btnReenviarOtp.disabled = false;
        btnReenviarOtp.style.opacity = "1";
        setText(btnReenviarOtp, "Reenviar código");
      } else {
        setText(btnReenviarOtp, "Reenviar código (" + left + "s)");
      }
    }, 1000);
  }

  function postJson(url, payload) {
    return fetch(url, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.text().then(function (txt) {
        var data = {};
        if (txt) {
          try { data = JSON.parse(txt); } catch (e) { data = { raw: txt }; }
        }
        if (!r.ok) {
          throw new Error(data.message || data.erro || ("Erro HTTP " + r.status));
        }
        return data;
      });
    });
  }

  function sendOtp(isResend) {
    var email = isResend ? state.email : String((inpEmail && inpEmail.value) || "").trim().toLowerCase();
    if (!isValidEmail(email)) {
      showMsg(msgLogin, "Informe um e-mail válido.", false);
      if (inpEmail) inpEmail.focus();
      return;
    }
    if (!authUrl) {
      showMsg(msgLogin, "URL de autenticação não configurada.", false);
      return;
    }

    state.busy = true;
    var activeBtn = isResend ? btnReenviarOtp : btnGo;
    var oldLabel = activeBtn ? activeBtn.textContent : "";
    if (activeBtn) {
      activeBtn.disabled = true;
      setText(activeBtn, isResend ? "Reenviando..." : "Validando e-mail...");
    }
    clearMsg(msgLogin);
    clearMsg(msgOtp);

    postJson(authUrl, {
      acao: "solicitar_otp",
      email: email,
      usuario: email,
      resend: !!isResend
    })
      .then(function (data) {
        state.busy = false;
        if (activeBtn) {
          activeBtn.disabled = false;
          setText(activeBtn, oldLabel);
        }

        var autorizado = data.ok !== false && data.autorizado !== false && data.authorized !== false;
        if (!autorizado) {
          showMsg(isResend ? msgOtp : msgLogin, data.message || data.mensagem || "E-mail não autorizado.", false);
          return;
        }

        if (!boxEntrar || !boxOtp) {
          console.error("IDs OTP ausentes no DOM:", {
            pidBoxEntrar: !!boxEntrar,
            pidBoxOtp: !!boxOtp,
            pidOtpEmailLbl: !!otpEmailLbl,
            pidBtnReenviarOtp: !!btnReenviarOtp,
            pidMsgOtp: !!msgOtp
          });
          showMsg(msgLogin, "Erro de estrutura da tela OTP (veja o console F12).", false);
          return;
        }

        state.email = email;
        state.challengeToken = data.challengeToken || data.token || "";
        setText(otpEmailLbl, email);

        boxEntrar.style.display = "none";
        boxOtp.style.display = "block";
        clearDigits(true);
        startResendCountdown(60);
        showMsg(msgOtp, data.message || data.mensagem || "Código enviado! Verifique sua caixa de entrada.", true);
      })
      .catch(function (err) {
        state.busy = false;
        if (activeBtn) {
          activeBtn.disabled = false;
          setText(activeBtn, oldLabel);
        }
        showMsg(isResend ? msgOtp : msgLogin, (err && err.message) || "Falha ao conectar com a automação.", false);
      });
  }

  function verifyOtp() {
    var code = getCode();
    if (code.length < 6) {
      showMsg(msgOtp, "Digite os 6 dígitos do código OTP.", false);
      if (otpDigits[0]) otpDigits[0].focus();
      return;
    }
    if (!otpUrl) {
      showMsg(msgOtp, "URL de validação OTP não configurada.", false);
      return;
    }

    state.busy = true;
    if (btnVerifyOtp) {
      btnVerifyOtp.disabled = true;
      setText(btnVerifyOtp, "Validando...");
    }
    clearMsg(msgOtp);

    postJson(otpUrl, {
      acao: "validar_otp",
      email: state.email,
      usuario: state.email,
      codigo: code,
      otp: code,
      challengeToken: state.challengeToken
    })
      .then(function (data) {
        state.busy = false;
        if (btnVerifyOtp) {
          btnVerifyOtp.disabled = false;
          setText(btnVerifyOtp, "Validar e Entrar no Sistema");
        }

        var valido = data.valid === true || data.valido === true || data.ok === true;
        if (!valido) {
          showMsg(msgOtp, data.message || data.mensagem || "Código inválido ou expirado.", false);
          clearDigits(true);
          return;
        }

        var emailConfirmado = String(data.email || state.email || "").trim().toLowerCase();
        salvarSessaoOtp({
          email: emailConfirmado,
          nome: data.nome || data.operador || data.name || "",
          pid: data.pid || "",
          token: data.token || data.sessionToken || ""
        });

        showMsg(msgOtp, "Acesso liberado! Redirecionando...", true);
        setTimeout(function () {
          navigateTo(nextUrl);
        }, 600);
      })
      .catch(function (err) {
        state.busy = false;
        if (btnVerifyOtp) {
          btnVerifyOtp.disabled = false;
          setText(btnVerifyOtp, "Validar e Entrar no Sistema");
        }
        showMsg(msgOtp, (err && err.message) || "Erro ao validar o código.", false);
      });
  }

  // Se clicou em Sair (?sair=1), para na tela de login sem quicar de volta
  var forcouSaida = false;
  try {
    forcouSaida = new URLSearchParams(window.location.search).get("sair") === "1";
  } catch (e) {}

  if (!forcouSaida && nextUrl && lerSessaoAtiva()) {
    navigateTo(nextUrl);
    return;
  }

  if (btnGo) btnGo.addEventListener("click", function () { if (!state.busy) sendOtp(false); });
  if (inpEmail) inpEmail.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !state.busy) sendOtp(false);
  });

  if (btnVerifyOtp) btnVerifyOtp.addEventListener("click", function () { if (!state.busy) verifyOtp(); });
  if (btnReenviarOtp) btnReenviarOtp.addEventListener("click", function () {
    if (!state.busy && !btnReenviarOtp.disabled) sendOtp(true);
  });

  if (btnVoltarEmail) {
    btnVoltarEmail.addEventListener("click", function () {
      if (state.resendTimer) clearInterval(state.resendTimer);
      if (boxOtp) boxOtp.style.display = "none";
      if (boxEntrar) boxEntrar.style.display = "block";
      clearMsg(msgOtp);
      if (inpEmail) inpEmail.focus();
    });
  }

  otpDigits.forEach(function (inp, idx) {
    inp.addEventListener("input", function () {
      inp.value = inp.value.replace(/\D/g, "").slice(0, 1);
      if (inp.value && idx < otpDigits.length - 1) otpDigits[idx + 1].focus();
      if (getCode().length === 6 && !state.busy) verifyOtp();
    });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !inp.value && idx > 0) otpDigits[idx - 1].focus();
    });
    inp.addEventListener("paste", function (e) {
      var paste = (e.clipboardData || window.clipboardData).getData("text") || "";
      var clean = paste.replace(/\D/g, "").slice(0, 6);
      if (!clean) return;
      e.preventDefault();
      for (var i = 0; i < otpDigits.length; i++) otpDigits[i].value = clean.charAt(i) || "";
      if (otpDigits[Math.min(clean.length, 5)]) otpDigits[Math.min(clean.length, 5)].focus();
      if (clean.length === 6 && !state.busy) verifyOtp();
    });
  });
})();

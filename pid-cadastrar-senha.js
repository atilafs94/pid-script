(() => {
  const box = document.getElementById("pidSetPassBox");
  if (!box) return;

  const urlFluxo = (box.getAttribute("data-url") || "").trim();
  const urlLogin = (box.getAttribute("data-login-url") || "").trim();

  const pass1El = document.getElementById("pidSpPass1");
  const pass2El = document.getElementById("pidSpPass2");
  const btnSalvar = document.getElementById("pidSpBtnSalvar");
  const btnLogin = document.getElementById("pidSpBtnLogin");
  const statusEl = document.getElementById("pidSpStatus");
  const msgEl = document.getElementById("pidSpMsg");

  const params = new URLSearchParams(window.location.search);
  const email = (params.get("email") || "").trim().toLowerCase();
  const token = (params.get("token") || "").trim();

  function setStatus(texto, bg, color) {
    if (!statusEl) return;
    statusEl.textContent = texto;
    statusEl.style.background = bg;
    statusEl.style.color = color;
  }

  function showMsg(tipo, texto) {
    if (!msgEl) return;
    msgEl.style.display = "block";
    msgEl.textContent = texto;

    if (tipo === "ok") {
      msgEl.style.background = "#f0fdf4";
      msgEl.style.border = "1px solid #bbf7d0";
      msgEl.style.color = "#15803d";
    } else {
      msgEl.style.background = "#fef2f2";
      msgEl.style.border = "1px solid #fecaca";
      msgEl.style.color = "#b91c1c";
    }
  }

  function setCamposDisabled(disabled) {
    if (pass1El) pass1El.disabled = disabled;
    if (pass2El) pass2El.disabled = disabled;
    if (btnSalvar) btnSalvar.disabled = disabled;
  }

  if (btnLogin) {
    btnLogin.addEventListener("click", () => {
      if (urlLogin) {
        window.location.href = urlLogin;
      }
    });
  }

  if (!email || !token) {
    setStatus("Inválido", "#fef2f2", "#b91c1c");
    showMsg("erro", "Link inválido ou incompleto. Solicite um novo link na tela de login.");
    setCamposDisabled(true);
    return;
  }

  if (!urlFluxo) {
    setStatus("Erro", "#fef2f2", "#b91c1c");
    showMsg("erro", "URL do fluxo de redefinição não configurada.");
    setCamposDisabled(true);
    return;
  }

  if (btnSalvar) {
    btnSalvar.addEventListener("click", async () => {
      const novaSenha = (pass1El ? pass1El.value : "").trim();
      const confirmarSenha = (pass2El ? pass2El.value : "").trim();

      if (novaSenha.length < 6) {
        showMsg("erro", "A senha deve ter pelo menos 6 caracteres.");
        if (pass1El) pass1El.focus();
        return;
      }

      if (novaSenha !== confirmarSenha) {
        showMsg("erro", "As senhas não conferem.");
        if (pass2El) pass2El.focus();
        return;
      }

      setCamposDisabled(true);
      btnSalvar.textContent = "Salvando...";
      setStatus("Enviando...", "#eff6ff", "#1d4ed8");
      if (msgEl) msgEl.style.display = "none";

      try {
        const resp = await fetch(urlFluxo, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email,
            token: token,
            senha: novaSenha
          })
        });

        const data = await resp.json().catch(() => ({}));

        if (resp.ok && data.ok === true) {
          setStatus("Concluído", "#f0fdf4", "#15803d");
          showMsg("ok", data.mensagem || "Senha salva com sucesso! Redirecionando para o login...");
          if (pass1El) pass1El.value = "";
          if (pass2El) pass2El.value = "";

          if (urlLogin) {
            setTimeout(() => {
              window.location.replace(urlLogin);
            }, 2200);
          }
        } else {
          setCamposDisabled(false);
          btnSalvar.textContent = "Salvar Senha e Concluir";
          setStatus("Erro", "#fef2f2", "#b91c1c");
          showMsg(
            "erro",
            data.mensagem || "Link inválido, expirado ou já utilizado. Solicite um novo link."
          );
        }
      } catch (err) {
        setCamposDisabled(false);
        btnSalvar.textContent = "Salvar Senha e Concluir";
        setStatus("Erro", "#fef2f2", "#b91c1c");
        showMsg("erro", "Erro de conexão ao salvar a senha. Tente novamente.");
      }
    });
  }
})();

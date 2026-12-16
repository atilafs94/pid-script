(function () {
  var SERVICOS_POR_PARCERIA = {
    "TRIBUNAL DE JUSTIÇA - PA": [
      "Acompanhamento processual (PJe / SEEU)",
      "Consulta processual / certidão",
      "Atendimento virtual / balcão",
      "Intimação / citação / audiência",
      "Atermação / juizado especial",
      "Esclarecimento de dúvidas",
      "Outros serviços TJPA"
    ],
    "TRIBUNAL REGIONAL DO TRABALHO 8º": [
      "Consulta / acompanhamento processual",
      "Reclamação / atermação trabalhista",
      "Esclarecimento de dúvidas",
      "Outros serviços TRT8"
    ],
    "MINISTÉRIO PÚBLICO - PA": [
      "Atendimento / representação ao MPPA",
      "Consulta / andamento de procedimento",
      "Esclarecimento de dúvidas",
      "Outros serviços MPPA"
    ],
    "RECEITA FEDERAL": [
      "CPF (inscrição, alteração, regularização)",
      "Gov.br (nível prata/ouro, recuperação)",
      "Declaração / situação fiscal",
      "Outros serviços Receita Federal"
    ],
    "TRIBUNAL REGIONAL ELEITORAL - PA": [
      "Título de eleitor / biometria / situação",
      "Transferência / regularização eleitoral",
      "Certidão eleitoral",
      "Outros serviços TRE-PA"
    ],
    "CARTÓRIO": [
      "Certidão / registro civil",
      "Autenticação / reconhecimento / procuração",
      "Esclarecimento de dúvidas",
      "Outros serviços de Cartório"
    ],
    "OUTROS": [
      "Orientação / encaminhamento",
      "Acesso a serviços digitais / cidadania",
      "Outros serviços"
    ]
  };

  function getTodayISO() {
    var now = new Date();
    var off = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - off).toISOString().slice(0, 10);
  }

  function resolveOperator() {
    var keys = [
      "pidOperador",
      "operadorPid",
      "operador_pid",
      "pid_operador",
      "usuarioPid",
      "usuario_pid",
      "usuarioLogado",
      "operador",
      "usuario",
      "pid"
    ];

    try {
      var params = new URLSearchParams(window.location.search || "");
      for (var p = 0; p < keys.length; p++) {
        var qVal = params.get(keys[p]);
        if (qVal && String(qVal).trim()) return String(qVal).trim();
      }
    } catch (e0) {}

    var storages = [window.sessionStorage, window.localStorage];
    for (var s = 0; s < storages.length; s++) {
      var st = storages[s];
      if (!st) continue;
      for (var k = 0; k < keys.length; k++) {
        try {
          var raw = st.getItem(keys[k]);
          if (!raw) continue;
          var trimmed = String(raw).trim();
          if (trimmed.charAt(0) === "{") {
            var obj = JSON.parse(trimmed);
            var candidate = obj.nome || obj.operador || obj.usuario || obj.login || obj.pid || "";
            if (candidate && String(candidate).trim()) return String(candidate).trim();
          } else if (trimmed) {
            return trimmed;
          }
        } catch (e1) {}
      }
    }

    return "";
  }

  function clearOperatorSession() {
    var keys = [
      "pidOperador",
      "operadorPid",
      "operador_pid",
      "pid_operador",
      "usuarioPid",
      "usuario_pid",
      "usuarioLogado",
      "operador",
      "usuario"
    ];
    [window.sessionStorage, window.localStorage].forEach(function (st) {
      if (!st) return;
      keys.forEach(function (k) {
        try { st.removeItem(k); } catch (e) {}
      });
    });
  }

  function maskPhone(val) {
    var digits = String(val || "").replace(/\D/g, "").slice(0, 11);
    if (!digits.length) return "";
    if (digits.length <= 2) return "(" + digits;
    if (digits.length <= 6) return "(" + digits.slice(0, 2) + ") " + digits.slice(2);
    if (digits.length <= 10) {
      return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 6) + "-" + digits.slice(6);
    }
    return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 7) + "-" + digits.slice(7);
  }

  function setStatus(text, type) {
    var tag = document.getElementById("pidStatusTag");
    if (!tag) return;
    tag.textContent = text;
    if (type === "loading") {
      tag.style.background = "#e0f2fe";
      tag.style.color = "#0369a1";
      tag.style.borderColor = "#7dd3fc";
    } else if (type === "success") {
      tag.style.background = "#dcfce7";
      tag.style.color = "#15803d";
      tag.style.borderColor = "#86efac";
    } else if (type === "error") {
      tag.style.background = "#fee2e2";
      tag.style.color = "#b91c1c";
      tag.style.borderColor = "#fca5a5";
    } else {
      tag.style.background = "#f8fafc";
      tag.style.color = "#475569";
      tag.style.borderColor = "#cbd5e1";
    }
  }

  function populateServicos(parceriaValue) {
    var selServico = document.getElementById("pidTipoServico");
    if (!selServico) return;

    selServico.innerHTML = "";
    var list = SERVICOS_POR_PARCERIA[parceriaValue];
    if (!list || !list.length) {
      var optEmpty = document.createElement("option");
      optEmpty.value = "";
      optEmpty.textContent = "Escolha a parceria antes";
      selServico.appendChild(optEmpty);
      return;
    }

    var optDefault = document.createElement("option");
    optDefault.value = "";
    optDefault.textContent = "Selecione o tipo de serviço...";
    selServico.appendChild(optDefault);

    for (var i = 0; i < list.length; i++) {
      var opt = document.createElement("option");
      opt.value = list[i];
      opt.textContent = list[i];
      selServico.appendChild(opt);
    }
  }

  function handleSubmit() {
    var box = document.getElementById("pidAppBox");
    var btnSalvar = document.getElementById("pidBtnSalvar");
    var inpSolicitante = document.getElementById("pidSolicitante");
    var inpTelefone = document.getElementById("pidTelefone");
    var inpData = document.getElementById("pidDataAtendimento");
    var selParceria = document.getElementById("pidParceria");
    var selServico = document.getElementById("pidTipoServico");
    var loggedEl = document.getElementById("pidLoggedUserBig");

    if (!box) return;
    var url = (box.getAttribute("data-url") || "").trim();
    if (!url) {
      setStatus("URL de envio não configurada", "error");
      return;
    }

    var solicitante = (inpSolicitante && inpSolicitante.value || "").trim();
    var telefone = (inpTelefone && inpTelefone.value || "").trim();
    var dataAtend = (inpData && inpData.value || "").trim() || getTodayISO();
    var parceria = (selParceria && selParceria.value || "").trim();
    var servico = (selServico && selServico.value || "").trim();
    var operador = (loggedEl && loggedEl.textContent || "").trim();
    if (!operador || operador === "—" || operador === "&mdash;") {
      operador = resolveOperator() || "Não identificado";
    }

    if (!solicitante) {
      setStatus("Informe o nome do solicitante", "error");
      if (inpSolicitante) inpSolicitante.focus();
      return;
    }
    if (!parceria) {
      setStatus("Selecione a parceria", "error");
      if (selParceria) selParceria.focus();
      return;
    }
    if (!servico) {
      setStatus("Selecione o tipo de serviço", "error");
      if (selServico) selServico.focus();
      return;
    }

    var payload = {
      Solicitante: solicitante,
      Telefone: telefone,
      DataAtendimento: dataAtend,
      Parceria: parceria,
      TipoServico: servico,
      Operador: operador
    };

    if (btnSalvar) {
      btnSalvar.disabled = true;
      btnSalvar.style.opacity = "0.7";
      btnSalvar.textContent = "Enviando...";
    }
    setStatus("Enviando registro...", "loading");

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then(function () {
        setStatus("Registrado com sucesso", "success");
        if (inpSolicitante) inpSolicitante.value = "";
        if (inpTelefone) inpTelefone.value = "";
        if (inpData) inpData.value = getTodayISO();
        if (selParceria) selParceria.value = "";
        populateServicos("");
        if (inpSolicitante) inpSolicitante.focus();
      })
      .catch(function (err) {
        setStatus("Erro ao enviar: " + err.message, "error");
      })
      .finally(function () {
        if (btnSalvar) {
          btnSalvar.disabled = false;
          btnSalvar.style.opacity = "1";
          btnSalvar.textContent = "Registrar Atendimento";
        }
      });
  }

  function bindRegistroUi() {
    var box = document.getElementById("pidAppBox");
    if (!box) return false;
    if (box.getAttribute("data-reg-bound") === "1") return true;
    box.setAttribute("data-reg-bound", "1");

    var loggedEl = document.getElementById("pidLoggedUserBig");
    if (loggedEl) {
      var op = resolveOperator();
      loggedEl.textContent = op || "Não identificado";
    }

    var inpData = document.getElementById("pidDataAtendimento");
    if (inpData && !inpData.value) {
      inpData.value = getTodayISO();
    }

    var inpTelefone = document.getElementById("pidTelefone");
    if (inpTelefone) {
      inpTelefone.addEventListener("input", function () {
        this.value = maskPhone(this.value);
      });
    }

    var selParceria = document.getElementById("pidParceria");
    if (selParceria) {
      selParceria.addEventListener("change", function () {
        populateServicos(this.value);
      });
    }

    var btnSair = document.getElementById("pidBtnSair");
    if (btnSair) {
      btnSair.addEventListener("click", function () {
        clearOperatorSession();
        var loginUrl = (box.getAttribute("data-login-url") || "").trim();
        if (loginUrl) {
          window.location.href = loginUrl;
        }
      });
    }

    var btnSalvar = document.getElementById("pidBtnSalvar");
    if (btnSalvar) {
      btnSalvar.addEventListener("click", handleSubmit);
    }

    return true;
  }

  function watchRegistroBoot() {
    if (bindRegistroUi()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (bindRegistroUi() || tries > 60) clearInterval(timer);
    }, 250);

    if (typeof MutationObserver !== "undefined" && document.body) {
      var obs = new MutationObserver(function () {
        if (bindRegistroUi()) obs.disconnect();
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchRegistroBoot);
  } else {
    watchRegistroBoot();
  }
})();

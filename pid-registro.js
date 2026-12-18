(function () {
  var DEFAULT_SESSION_MINUTES = 60; // 1 hora
  var SESSION_KEY = "tjpa_pid_otp_session";

  var pids = [
    ["pid.acara", "Acará — Acará (Quilombola)guajará miri"],
    ["pid.maniva", "Afuá — Rio Maniva"],
    ["pid.jupaty", "Afuá — Jupaty"],
    ["pid.riobaiano", "Afuá — Rio Baiano"],
    ["pid.serraria", "Afuá — Serraria Pequena"],
    ["pid.rioguajara", "Afuá — Rio Guajará"],
    ["pid.butirire", "Afuá — Rio pagãos"],
    ["pid.camburao", "Alenquer — Camburão"],
    ["pid.curua", "Alenquer — Curuá"],
    ["pid.vilacanaa", "Altamira — vila canaã"],
    ["pid.kwatinema", "Altamira — Aldeia indigena Kwatinema"],
    ["pid.snascente", "Altamira — sol nascente"],
    ["pid.castelosonhos", "Altamira — Castelo dos Sonhos"],
    ["pid.mocambo", "Anajás — Vila Mocambo"],
    ["pid.moria", "Anajás — Vila Moriá"],
    ["pid.vencedora", "Anajás — Vila Vencedora"],
    ["pid.vilasurubim", "Anapu — Vila Surubim"],
    ["pid.bagre", "Bagre — Bagre(porto oeiras)"],
    ["pid.breves", "Breves — Rio Tajapuru"],
    ["pid.tracuateua", "Bragança — Tracuateua"],
    ["pid.santacruz", "Cachoeira do Arari — Santa Cruz do Arari"],
    ["pid.stamariabarreiras", "Conceição do Araguaia — Santa Maria das Barreiras"],
    ["pid.saojoaodaponta", "Castanhal — São João da Ponta"],
    ["pid.serrapelada", "Curionópolis — Serra Pelada"],
    ["pid.terraalta", "Curuçá — Terra Alta"],
    ["pid.vilabelavista", "Dom Eliseu — Vila Bela Vista"],
    ["pid.carrazedo", "Gurupá — Vila carrazedo"],
    ["pid.itapua", "Gurupá — Comunidade Itatupã"],
    ["pid.irituia", "Irituia — Irituia (Vila Patrimônio)"],
    ["pid.aveiro", "Itaituba — Aveiro"],
    ["pid.trairao", "Itaituba — Trairão"],
    ["pid.cruzeirodosul", "Itupiranga — Cruzeiro do Sul (Vila)"],
    ["pid.comsaosebastiao", "Itupiranga — São Sebastião"],
    ["pid.bomjesus", "Marabá — Bom Jesus do Tocantins"],
    ["pid.novaipixuna", "Marabá — Nova Ipixuna"],
    ["pid.melgaco", "Melgaço — Melgaço"],
    ["pid.tajapuru", "Melgaço — Tajapuru"],
    ["pid.saojose", "Melgaço — Comunidade São José"],
    ["pid.vilavaleria", "Muaná — Vila Valéria"],
    ["pid.pistaciex", "Novo Repartimento — Vila Pista da Ciex"],
    ["pid.vconquista", "Novo Repartimento — Vitória da Conquista"],
    ["pid.belomonte", "Novo Repartimento — Belo Monte"],
    ["pid.flexal", "Óbidos — Flexal"],
    ["pid.cporteira", "Oriximiná — Cachoeira da Porteira"],
    ["pid.boavista", "Oriximiná — Quilombo Boa Vista"],
    ["pid.jauari", "Oriximiná — Comunidade Jauari"],
    ["pid.serrinha", "Oriximiná — Comunidade Serrinha"],
    ["pid.altorioguama", "Paragominas — Alto Rio Guamá"],
    ["pid.arari", "Ponta de Pedras — Santana do Arari"],
    ["pid.acutipereira", "Portel — Comunidade Acutipereira"],
    ["pid.portel", "Portel — PID Flutuante Portel"],
    ["pid.acangata", "Portel — Comunidade Acangatá"],
    ["pid.bjesus", "Porto de Moz — Comunidade Bom Jesus"],
    ["pid.primavera", "Porto de Moz — Comunidade Primavera"],
    ["pid.pid.abelfigueiredo", "Rondon do Pará — Abel Fiueiredo"],
    ["pid.cumaru", "Redenção — Cumaru do Norte"],
    ["pid.paudarco", "Redenção — Pau D'Arco"],
    ["pid.bannach", "Rio Maria — Bannach"],
    ["pid.divinopolis", "Rurópolis — vila divinópolis"],
    ["pid.curuai", "Santarém — Vila Curuai"],
    ["pid.belterra", "Santarém — Belterra"],
    ["pid.mojuidoscampos", "Santarém — Mojuí dos Campos"],
    ["pid.boaesperanca", "Santarém — Boa Esperança"],
    ["pid.paraua", "Santarém — Comunidade Paraurá"],
    ["pid.piria", "Santa Luzia do Pará — Cachoeira do piriá"],
    ["pid.saofelix", "São Félix do Xingu — São Félix do Xingu (Taboca)"],
    ["pid.picarra", "São Geraldo do Araguaia — Piçarra"],
    ["pid.brejogrande", "São João do Araguaia — Brejo Grande do Araguaia"],
    ["pid.palestina", "São João do Araguaia — Palestina do Pará"],
    ["pid.placas", "Uruará — Placas"],
    ["pid.barreta", "Vigia — Bom Jardim Barreta"],
    ["pid.portosalvo", "Vigia — Porto Salvo"],
    ["pid.nazare", "Viseu — Vila Nazaré"],
    ["pid.fbelo", "Viseu — Fernandes Belo"],
    ["pid.aguaazul", "Xinguara — Água Azul do Norte"]
  ];

  var padraoServicos = [
    "CONSULTA DE PROCESSOS",
    "AUDIENCIAS",
    "ASSINATURA EM JUIZO",
    "AUDIENCIAS PARA RÉUS PRESOS",
    "CEJUSC",
    "CONSULTA BALCÃO VIRTUAL",
    "ESCLARECIMENTO DE DUVIDAS",
    "SITUAÇÃO DE VIOLENCIA DOMÉSTICA FAMILIAR CONTRA MULHER"
  ];

  var mapaServicos = {
    "TRIBUNAL DE JUSTIÇA - PA": padraoServicos,
    "TRIBUNAL REGIONAL DO TRABALHO 8º": padraoServicos,
    "MINISTÉRIO PÚBLICO - PA": padraoServicos,
    "RECEITA FEDERAL": ["SERVIÇOS DA RECEITA"],
    "TRIBUNAL REGIONAL ELEITORAL - PA": padraoServicos,
    "CARTÓRIO": ["SERVIÇOS DE CARTÓRIO"],
    "OUTROS": ["OUTROS SERVIÇOS"]
  };

  function extrairNome(obj) {
    if (!obj || typeof obj !== "object") return "";
    return String(
      obj.nome ||
      obj.operador ||
      obj.name ||
      obj.displayName ||
      obj.fullName ||
      ""
    ).trim();
  }

  function obterTtlMs(box) {
    var raw = box ? box.getAttribute("data-session-minutes") : "";
    var mins = Number(raw);
    if (!isFinite(mins) || mins <= 0) mins = DEFAULT_SESSION_MINUTES;
    return mins * 60 * 1000;
  }

  function limparSessaoCompleta() {
    var chaves = [
      SESSION_KEY,
      "tjpa_pid_user",
      "pid_auth_session",
      "pid_user_email",
      "pid_otp_user",
      "pid_user",
      "pid_operador_sessao"
    ];
    for (var i = 0; i < chaves.length; i++) {
      try { sessionStorage.removeItem(chaves[i]); } catch (e) {}
      try { localStorage.removeItem(chaves[i]); } catch (e) {}
    }
  }

  function lerSessaoEstruturada() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (!obj || !obj.email || !obj.exp) return null;
      if (Date.now() >= Number(obj.exp)) {
        limparSessaoCompleta();
        return null;
      }
      var nome = extrairNome(obj);
      if (!nome) {
        try {
          var rawSs = sessionStorage.getItem("pid_operador_sessao");
          if (rawSs) nome = extrairNome(JSON.parse(rawSs));
        } catch (e2) {}
      }
      return {
        email: String(obj.email).trim().toLowerCase(),
        nome: nome,
        exp: Number(obj.exp),
        issuedAt: Number(obj.issuedAt || Date.now())
      };
    } catch (e) {
      return null;
    }
  }

  function gravarSessaoEstruturada(email, ttlMs, expExistente, nomeExistente) {
    var limpo = String(email || "").trim().toLowerCase();
    if (!limpo) return null;
    var agora = Date.now();
    var exp = expExistente && Number(expExistente) > agora ? Number(expExistente) : agora + ttlMs;
    var nomeLimpo = String(nomeExistente || "").trim();
    var payload = { email: limpo, nome: nomeLimpo, issuedAt: agora, exp: exp };
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
      localStorage.setItem("tjpa_pid_user", limpo);
      sessionStorage.setItem("tjpa_pid_user", limpo);
    } catch (e) {}
    return payload;
  }

  function extrairLegado(raw) {
    if (!raw) return null;
    var s = String(raw).trim();
    if (!s) return null;
    if (s.charAt(0) === "{") {
      try {
        var obj = JSON.parse(s);
        if (obj.exp && Number(obj.exp) <= Date.now()) return null;
        if (obj.expiresAt && Number(obj.expiresAt) <= Date.now()) return null;
        var email = String(obj.email || obj.user || obj.usuario || obj.u || "").trim().toLowerCase();
        var nome = extrairNome(obj);
        return email ? { email: email, nome: nome } : null;
      } catch (e) {
        return null;
      }
    }
    return { email: s.toLowerCase(), nome: "" };
  }

  function initRegistro() {
    var box = document.getElementById("pidAppBox");
    var elBtnSalvar = document.getElementById("pidBtnSalvar");
    if (!box || !elBtnSalvar) return false;
    if (box.getAttribute("data-reg-bound") === "1") return true;
    box.setAttribute("data-reg-bound", "1");

    var ttlMs = obterTtlMs(box);
    var elUserBig = document.getElementById("pidLoggedUserBig");
    var elFiltro = document.getElementById("pidFiltro");
    var elUnidade = document.getElementById("pidUnidade");
    var elMemInfo = document.getElementById("pidMemoriaInfo");
    var elParceria = document.getElementById("pidParceria");
    var elTipoServico = document.getElementById("pidTipoServico");
    var elBtnSair = document.getElementById("pidBtnSair");
    var elStatus = document.getElementById("pidStatusTag");
    var saindo = false;
    var sessaoTimer = null;

    function setStatus(texto, bg, cor, borda) {
      if (!elStatus) return;
      elStatus.textContent = texto;
      elStatus.style.background = bg;
      elStatus.style.color = cor;
      elStatus.style.borderColor = borda;
    }

    function redirecionarParaLogin(forcadoPeloBotaoSair) {
      if (saindo) return;
      var loginUrl = (box.getAttribute("data-login-url") || "").trim();
      if (loginUrl.indexOf("http") !== 0 && loginUrl.indexOf("/") !== 0) {
        if (elUserBig) elUserBig.textContent = "sessão expirada";
        return;
      }

      if (sessaoTimer) {
        clearInterval(sessaoTimer);
        sessaoTimer = null;
      }
      saindo = true;

      try { sessionStorage.removeItem("pid_redirect_guard"); } catch (e) {}
      if (forcadoPeloBotaoSair) {
        try { sessionStorage.setItem("pid_logout_ts", String(Date.now())); } catch (e) {}
      }

      var destino = loginUrl;
      if (forcadoPeloBotaoSair && destino.indexOf("sair=1") === -1) {
        var sep = destino.indexOf("?") === -1 ? "?" : "&";
        destino = destino + sep + "sair=1";
      }

      try {
        if (window.top && window.top.location && window.top.location.origin === window.location.origin) {
          window.top.location.replace(destino);
          return;
        }
      } catch (e) {}
      try {
        window.location.replace(destino);
      } catch (e2) {
        window.location.href = destino;
      }
    }

    function resolverUsuarioLogado() {
      var sessao = lerSessaoEstruturada();

      if (!sessao) {
        var chavesLegadas = [
          "pid_operador_sessao",
          "tjpa_pid_user",
          "pid_auth_session",
          "pid_user_email",
          "pid_otp_user",
          "pid_user"
        ];
        for (var i = 0; i < chavesLegadas.length; i++) {
          var legado = null;
          try { legado = extrairLegado(sessionStorage.getItem(chavesLegadas[i])); } catch (e) {}
          if (!legado) {
            try { legado = extrairLegado(localStorage.getItem(chavesLegadas[i])); } catch (e) {}
          }
          if (legado && legado.email) {
            sessao = gravarSessaoEstruturada(legado.email, ttlMs, null, legado.nome);
            break;
          }
        }
      }

      var usuarioFinal = sessao ? sessao.email : "";
      var exibicao = sessao && sessao.nome ? sessao.nome : usuarioFinal;
      if (elUserBig) {
        elUserBig.textContent = exibicao || "não identificado";
      }
      return usuarioFinal;
    }

    function popularPids(filtroTexto) {
      if (!elUnidade) return;
      var atual = elUnidade.value;
      var q = String(filtroTexto || "").toLowerCase().trim();
      elUnidade.innerHTML = "";

      var optPadrao = document.createElement("option");
      optPadrao.value = "";
      optPadrao.textContent = "Selecione o PID...";
      elUnidade.appendChild(optPadrao);

      for (var i = 0; i < pids.length; i++) {
        var cod = pids[i][0];
        var nome = pids[i][1];
        if (!q || cod.toLowerCase().indexOf(q) !== -1 || nome.toLowerCase().indexOf(q) !== -1) {
          var opt = document.createElement("option");
          opt.value = cod;
          opt.textContent = nome + " (" + cod + ")";
          elUnidade.appendChild(opt);
        }
      }

      if (atual) elUnidade.value = atual;
    }

    function carregarServicos(parceria) {
      if (!elTipoServico) return;
      var lista = mapaServicos[parceria] || [];
      elTipoServico.innerHTML = "";

      var opt0 = document.createElement("option");
      opt0.value = "";
      opt0.textContent = lista.length ? "Selecione o serviço..." : "Escolha a parceria antes";
      elTipoServico.appendChild(opt0);

      for (var i = 0; i < lista.length; i++) {
        var opt = document.createElement("option");
        opt.value = lista[i];
        opt.textContent = lista[i];
        elTipoServico.appendChild(opt);
      }
    }

    function salvarMemoriaPid(valor) {
      if (!valor) return;
      try {
        localStorage.setItem("tjpa_pid_unidade", valor);
      } catch (e) {}
      if (elMemInfo) {
        elMemInfo.textContent = "Salvo neste navegador: " + valor;
        elMemInfo.style.color = "#15803d";
      }
    }

    function obterPidAtual() {
      if (elUnidade && elUnidade.value) return elUnidade.value.trim();
      try {
        return (localStorage.getItem("tjpa_pid_unidade") || "").trim();
      } catch (e) {
        return "";
      }
    }

    if (elFiltro) {
      elFiltro.addEventListener("input", function () {
        popularPids(this.value);
      });
    }

    if (elUnidade) {
      elUnidade.addEventListener("change", function () {
        salvarMemoriaPid(this.value);
      });
    }

    if (elParceria) {
      elParceria.addEventListener("change", function () {
        carregarServicos(this.value);
      });
    }

    if (elBtnSair) {
      elBtnSair.addEventListener("click", function (e) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        try { sessionStorage.removeItem("tjpa_pid_user"); } catch (err) {}
        redirecionarParaLogin(true);
      });
    }

    elBtnSalvar.addEventListener("click", function () {
      var url = (box.getAttribute("data-url") || "").trim();
      var usuarioAtual = resolverUsuarioLogado();
      if (!usuarioAtual) {
        redirecionarParaLogin(false);
        return;
      }

      var pid = obterPidAtual();
      var elSol = document.getElementById("pidSolicitante");
      var elTel = document.getElementById("pidTelefone");
      var elDat = document.getElementById("pidDataAtendimento");
      var sol = (elSol ? elSol.value : "").trim();
      var tel = (elTel ? elTel.value : "").trim();
      var dat = elDat ? elDat.value : "";
      var par = elParceria ? elParceria.value : "";
      var tip = elTipoServico ? elTipoServico.value : "";

      if (!sol || !tel || !dat || !par || !tip || (elUnidade && !pid)) {
        setStatus("Preencha todos os campos", "#fef2f2", "#b91c1c", "#fecaca");
        return;
      }

      if (pid) salvarMemoriaPid(pid);

      if (!url || url.indexOf("http") !== 0) {
        setStatus("Configure a URL do fluxo", "#fffbeb", "#b45309", "#fde68a");
        return;
      }

      elBtnSalvar.disabled = true;
      setStatus("Salvando...", "#f0f9ff", "#0284c7", "#bae6fd");

      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          Usuario: usuarioAtual,
          PID: pid,
          DataAtendimento: dat,
          Solicitante: sol,
          Telefone: tel,
          Parceria: par,
          TipoServico: tip,
          DataRegistro: new Date().toISOString()
        })
      })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.text().then(function (t) {
            try {
              return JSON.parse(t);
            } catch (_) {
              return { ok: true };
            }
          });
        })
        .then(function () {
          setStatus("Atendimento registrado!", "#f0fdf4", "#15803d", "#bbf7d0");
          if (elSol) elSol.value = "";
          if (elTel) elTel.value = "";
          if (elParceria) elParceria.value = "";
          carregarServicos("");
          elBtnSalvar.disabled = false;
        })
        .catch(function (err) {
          setStatus("Erro ao salvar: " + err.message, "#fef2f2", "#b91c1c", "#fecaca");
          elBtnSalvar.disabled = false;
        });
    });

    popularPids("");
    carregarServicos(elParceria ? elParceria.value : "");

    try {
      var savedPid = localStorage.getItem("tjpa_pid_unidade");
      if (savedPid && elUnidade) {
        elUnidade.value = savedPid;
        salvarMemoriaPid(savedPid);
      }
    } catch (e) {}

    var uInicial = resolverUsuarioLogado();
    if (!uInicial) {
      redirecionarParaLogin(false);
      return true;
    }

    sessaoTimer = setInterval(function () {
      if (!lerSessaoEstruturada()) {
        redirecionarParaLogin(false);
      }
    }, 60000);

    return true;
  }

  function startWatch() {
    if (initRegistro()) return;
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (initRegistro() || tries > 80) clearInterval(iv);
    }, 200);

    if (typeof MutationObserver !== "undefined" && document.body) {
      var obs = new MutationObserver(function () {
        if (initRegistro()) obs.disconnect();
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startWatch);
  } else {
    startWatch();
  }
})();

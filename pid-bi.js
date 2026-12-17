(function () {
  var PAGE_SIZE = 100;
  var PID_META = {
    "pid.acara": { mun: "Acará", nome: "Acará (Quilombola) Guajará Miri", km: 140 },
    "pid.maniva": { mun: "Afuá", nome: "Rio Maniva", km: 320 },
    "pid.jupaty": { mun: "Afuá", nome: "Jupaty", km: 310 },
    "pid.riobaiano": { mun: "Afuá", nome: "Rio Baiano", km: 330 },
    "pid.serraria": { mun: "Afuá", nome: "Serraria Pequena", km: 300 },
    "pid.rioguajara": { mun: "Afuá", nome: "Rio Guajará", km: 315 },
    "pid.butirire": { mun: "Afuá", nome: "Rio Pagãos", km: 325 },
    "pid.camburao": { mun: "Alenquer", nome: "Camburão", km: 180 },
    "pid.curua": { mun: "Alenquer", nome: "Curuá", km: 160 },
    "pid.vilacanaa": { mun: "Altamira", nome: "Vila Canaã", km: 190 },
    "pid.kwatinema": { mun: "Altamira", nome: "Aldeia Indígena Kwatinema", km: 260 },
    "pid.snascente": { mun: "Altamira", nome: "Sol Nascente", km: 150 },
    "pid.castelosonhos": { mun: "Altamira", nome: "Castelo dos Sonhos", km: 980 },
    "pid.mocambo": { mun: "Anajás", nome: "Vila Mocambo", km: 140 },
    "pid.moria": { mun: "Anajás", nome: "Vila Moriá", km: 130 },
    "pid.vencedora": { mun: "Anajás", nome: "Vila Vencedora", km: 150 },
    "pid.vilasurubim": { mun: "Anapu", nome: "Vila Surubim", km: 140 },
    "pid.bagre": { mun: "Bagre", nome: "Bagre (Porto Oeiras)", km: 120 },
    "pid.breves": { mun: "Breves", nome: "Rio Tajapuru", km: 150 },
    "pid.tracuateua": { mun: "Bragança", nome: "Tracuateua", km: 45 },
    "pid.santacruz": { mun: "Cachoeira do Arari", nome: "Santa Cruz do Arari", km: 90 },
    "pid.stamariabarreiras": { mun: "Conceição do Araguaia", nome: "Santa Maria das Barreiras", km: 190 },
    "pid.saojoaodaponta": { mun: "Castanhal", nome: "São João da Ponta", km: 85 },
    "pid.serrapelada": { mun: "Curionópolis", nome: "Serra Pelada", km: 75 },
    "pid.terraalta": { mun: "Curuçá", nome: "Terra Alta", km: 65 },
    "pid.vilabelavista": { mun: "Dom Eliseu", nome: "Vila Bela Vista", km: 70 },
    "pid.carrazedo": { mun: "Gurupá", nome: "Vila Carrazedo", km: 110 },
    "pid.itapua": { mun: "Gurupá", nome: "Comunidade Itatupã", km: 95 },
    "pid.irituia": { mun: "Irituia", nome: "Irituia (Vila Patrimônio)", km: 55 },
    "pid.aveiro": { mun: "Itaituba", nome: "Aveiro", km: 220 },
    "pid.trairao": { mun: "Itaituba", nome: "Trairão", km: 260 },
    "pid.cruzeirodosul": { mun: "Itupiranga", nome: "Cruzeiro do Sul (Vila)", km: 85 },
    "pid.comsaosebastiao": { mun: "Itupiranga", nome: "São Sebastião", km: 95 },
    "pid.bomjesus": { mun: "Marabá", nome: "Bom Jesus do Tocantins", km: 110 },
    "pid.novaipixuna": { mun: "Marabá", nome: "Nova Ipixuna", km: 90 },
    "pid.melgaco": { mun: "Melgaço", nome: "Melgaço", km: 80 },
    "pid.tajapuru": { mun: "Melgaço", nome: "Tajapuru", km: 110 },
    "pid.saojose": { mun: "Melgaço", nome: "Comunidade São José", km: 95 },
    "pid.vilavaleria": { mun: "Muaná", nome: "Vila Valéria", km: 75 },
    "pid.pistaciex": { mun: "Novo Repartimento", nome: "Vila Pista da Ciex", km: 110 },
    "pid.vconquista": { mun: "Novo Repartimento", nome: "Vitória da Conquista", km: 130 },
    "pid.belomonte": { mun: "Novo Repartimento", nome: "Belo Monte", km: 150 },
    "pid.flexal": { mun: "Óbidos", nome: "Flexal", km: 120 },
    "pid.cporteira": { mun: "Oriximiná", nome: "Cachoeira da Porteira", km: 240 },
    "pid.boavista": { mun: "Oriximiná", nome: "Quilombo Boa Vista", km: 110 },
    "pid.jauari": { mun: "Oriximiná", nome: "Comunidade Jauari", km: 135 },
    "pid.serrinha": { mun: "Oriximiná", nome: "Comunidade Serrinha", km: 95 },
    "pid.altorioguama": { mun: "Paragominas", nome: "Alto Rio Guamá", km: 140 },
    "pid.arari": { mun: "Ponta de Pedras", nome: "Santana do Arari", km: 85 },
    "pid.acutipereira": { mun: "Portel", nome: "Comunidade Acutipereira", km: 120 },
    "pid.portel": { mun: "Portel", nome: "PID Flutuante Portel", km: 60 },
    "pid.acangata": { mun: "Portel", nome: "Comunidade Acangatá", km: 110 },
    "pid.bjesus": { mun: "Porto de Moz", nome: "Comunidade Bom Jesus", km: 105 },
    "pid.primavera": { mun: "Porto de Moz", nome: "Comunidade Primavera", km: 125 },
    "pid.pid.abelfigueiredo": { mun: "Rondon do Pará", nome: "Abel Figueiredo", km: 55 },
    "pid.cumaru": { mun: "Redenção", nome: "Cumaru do Norte", km: 210 },
    "pid.paudarco": { mun: "Redenção", nome: "Pau D'Arco", km: 140 },
    "pid.bannach": { mun: "Rio Maria", nome: "Bannach", km: 70 },
    "pid.divinopolis": { mun: "Rurópolis", nome: "Vila Divinópolis", km: 85 },
    "pid.curuai": { mun: "Santarém", nome: "Vila Curuai", km: 130 },
    "pid.belterra": { mun: "Santarém", nome: "Belterra", km: 50 },
    "pid.mojuidoscampos": { mun: "Santarém", nome: "Mojuí dos Campos", km: 65 },
    "pid.boaesperanca": { mun: "Santarém", nome: "Boa Esperança", km: 95 },
    "pid.paraua": { mun: "Santarém", nome: "Comunidade Paraurá", km: 115 },
    "pid.piria": { mun: "Santa Luzia do Pará", nome: "Cachoeira do Piriá", km: 85 },
    "pid.saofelix": { mun: "São Félix do Xingu", nome: "São Félix do Xingu (Taboca)", km: 120 },
    "pid.picarra": { mun: "São Geraldo do Araguaia", nome: "Piçarra", km: 75 },
    "pid.brejogrande": { mun: "São João do Araguaia", nome: "Brejo Grande do Araguaia", km: 65 },
    "pid.palestina": { mun: "São João do Araguaia", nome: "Palestina do Pará", km: 90 },
    "pid.placas": { mun: "Uruará", nome: "Placas", km: 60 },
    "pid.barreta": { mun: "Vigia", nome: "Bom Jardim Barreta", km: 45 },
    "pid.portosalvo": { mun: "Vigia", nome: "Porto Salvo", km: 35 },
    "pid.nazare": { mun: "Viseu", nome: "Vila Nazaré", km: 55 },
    "pid.fbelo": { mun: "Viseu", nome: "Fernandes Belo", km: 40 },
    "pid.aguaazul": { mun: "Xinguara", nome: "Água Azul do Norte", km: 65 }
  };

  window.biSt = window.biSt || { page: 1 };
  window.biRaw = window.biRaw || [];
  window.biAllLoaded = window.biAllLoaded || false;

  var _biSeenIds = {};
  var _biMaxId = 0;
  var _biDeltaTimer = null;

  function isDarkMode() {
    var app = document.getElementById("pidBiApp");
    return !!(app && app.getAttribute("data-dark") === "1");
  }

  function injectDarkStyles() {
    if (document.getElementById("pidBiDarkCss")) return;
    var style = document.createElement("style");
    style.id = "pidBiDarkCss";
    style.textContent = [
      '#pidBiApp[data-dark="1"] { background: #020617 !important; color: #f8fafc !important; }',
      '#pidBiApp[data-dark="1"] #biShell { background: #0f172a !important; border-color: #1e293b !important; color: #f8fafc !important; }',
      '#pidBiApp[data-dark="1"] #biShell > div { background-color: transparent !important; border-color: #1e293b !important; }',
      '#pidBiApp[data-dark="1"] #biFilterBar, #pidBiApp[data-dark="1"] #biChipsWrap { background: #1e293b !important; border-color: #334155 !important; }',
      '#pidBiApp[data-dark="1"] #biKpiTotal, #pidBiApp[data-dark="1"] #biKpiCo2, #pidBiApp[data-dark="1"] #biKpiPids, #pidBiApp[data-dark="1"] #biKpiParceria, #pidBiApp[data-dark="1"] #biKpiTopPid { color: #f8fafc !important; }',
      '#pidBiApp[data-dark="1"] #biShell [style*="background:#fff"], #pidBiApp[data-dark="1"] #biShell [style*="background: #fff"], #pidBiApp[data-dark="1"] #biShell [style*="background:#ffffff"], #pidBiApp[data-dark="1"] #biShell [style*="background: #ffffff"], #pidBiApp[data-dark="1"] #biShell [style*="background:#f8fafc"], #pidBiApp[data-dark="1"] #biShell [style*="background: #f8fafc"] { background: #1e293b !important; border-color: #334155 !important; color: #f1f5f9 !important; }',
      '#pidBiApp[data-dark="1"] select, #pidBiApp[data-dark="1"] input { background: #0f172a !important; color: #f8fafc !important; border-color: #475569 !important; color-scheme: dark; }',
      '#pidBiApp[data-dark="1"] #biBtnTheme, #pidBiApp[data-dark="1"] #biBtnPrevPage, #pidBiApp[data-dark="1"] #biBtnNextPage { background: #1e293b !important; color: #f8fafc !important; border-color: #475569 !important; }',
      '#pidBiApp[data-dark="1"] #biFilterBar button { background: #0f172a !important; color: #e2e8f0 !important; border-color: #475569 !important; }',
      '#pidBiApp[data-dark="1"] #biFilterBar button[data-active="1"] { background: #0284c7 !important; color: #ffffff !important; border-color: #0284c7 !important; }',
      '#pidBiApp[data-dark="1"] #biFilterBar button[data-clear="1"] { background: #450a0a !important; color: #fecaca !important; border-color: #991b1b !important; }',
      '#pidBiApp[data-dark="1"] #biBtnPdf { background: #450a0a !important; color: #fecaca !important; border-color: #991b1b !important; }',
      '#pidBiApp[data-dark="1"] table { color: #e2e8f0 !important; }',
      '#pidBiApp[data-dark="1"] thead, #pidBiApp[data-dark="1"] thead tr, #pidBiApp[data-dark="1"] th { background: #0f172a !important; color: #94a3b8 !important; border-color: #334155 !important; }',
      '#pidBiApp[data-dark="1"] tbody tr { background: #1e293b !important; border-bottom-color: #334155 !important; }',
      '#pidBiApp[data-dark="1"] tbody tr:hover { background: #263549 !important; }',
      '#pidBiApp[data-dark="1"] td { color: #e2e8f0 !important; border-color: #334155 !important; }'
    ].join("\n");
    document.head.appendChild(style);
  }

  function normDate(v) {
    if (!v) return "";
    var s = String(v).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
    var m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
    if (m) return m[3] + "-" + m[2] + "-" + m[1];
    var d = new Date(s);
    if (!isNaN(d.getTime())) return d.toISOString().slice(0, 10);
    return s.slice(0, 10);
  }

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMeta(pidCode) {
    var key = String(pidCode || "").trim().toLowerCase();
    return PID_META[key] || { mun: "Não informado", nome: pidCode || "Sem PID", km: 0 };
  }

  function extractArray(d) {
    if (Array.isArray(d)) return d;
    if (typeof d === "string") {
      try {
        return extractArray(JSON.parse(d));
      } catch (e) {
        return [];
      }
    }
    if (d && Array.isArray(d.registros)) return d.registros;
    if (d && typeof d.registros === "string") {
      try {
        var parsedReg = JSON.parse(d.registros);
        if (Array.isArray(parsedReg)) return parsedReg;
      } catch (e2) {}
    }
    if (d && Array.isArray(d.value)) return d.value;
    return [];
  }

  function mapRecord(item) {
    var pid = item.PID || item.Title || "";
    var meta = getMeta(pid);
    var dt = normDate(item.DataAtendimento || item.Data_x0020_Atendimento || "");
    var kmRound = (meta.km || 0) * 2;
    var co2Kg = kmRound * 0.12;
    return {
      pid: pid,
      pidNome: meta.nome,
      mun: meta.mun,
      kmRound: kmRound,
      co2Kg: co2Kg,
      data: dt,
      solicitante: item.Solicitante || "",
      telefone: item.Telefone || "",
      parceria: item.Parceria || "Não informada",
      servico: item.TipoServico || item.Tipo_x0020_Servi_x00e7_o || "Não informado"
    };
  }

  function getBaseUrl() {
    var app = document.getElementById("pidBiApp");
    var fromAttr = app ? (app.getAttribute("data-url") || "").trim() : "";
    return fromAttr || (window.PID_CACHE_URL || "").trim();
  }

  function getDeltaUrl() {
    var app = document.getElementById("pidBiApp");
    var fromAttr = app ? (app.getAttribute("data-delta-url") || "").trim() : "";
    return fromAttr || (window.PID_DELTA_URL || "").trim();
  }

  function appendMappedRecords(rawItems) {
    if (!Array.isArray(rawItems) || !rawItems.length) return 0;
    var added = 0;

    for (var i = 0; i < rawItems.length; i++) {
      var raw = rawItems[i];
      if (!raw || typeof raw !== "object") continue;

      var id = Number(raw.ID != null ? raw.ID : raw.id) || 0;
      if (id > 0 && _biSeenIds[id]) continue;

      if (id > 0) {
        _biSeenIds[id] = true;
        if (id > _biMaxId) _biMaxId = id;
      }

      var mapped = mapRecord(raw);
      mapped._id = id;
      window.biRaw.push(mapped);
      added++;
    }

    return added;
  }

  function fetchDelta(deltaUrl, silent) {
    if (!deltaUrl || _biMaxId <= 0) return Promise.resolve(0);

    return fetch(deltaUrl, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ultimoId: _biMaxId })
    })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (d) {
        var deltaArr = extractArray(d);
        return appendMappedRecords(deltaArr);
      })
      .catch(function (err) {
        if (!silent && window.console) {
          console.warn("Falha ao consultar delta:", err);
        }
        return 0;
      });
  }

  function setStatusLoaded(st) {
    if (!st) return;
    st.textContent = "● " + window.biRaw.length.toLocaleString("pt-BR") + " registros";
    st.style.background = "#dcfce7";
    st.style.color = "#15803d";
    st.style.borderColor = "#86efac";
  }

  function startDeltaPolling() {
    if (_biDeltaTimer) clearInterval(_biDeltaTimer);
    _biDeltaTimer = setInterval(function () {
      if (document.hidden || window.biLock || !window.biAllLoaded) return;
      var deltaUrl = getDeltaUrl();
      if (!deltaUrl || _biMaxId <= 0) return;

      fetchDelta(deltaUrl, true).then(function (added) {
        if (added > 0) {
          var st = document.getElementById("biStatus");
          setStatusLoaded(st);
          if (window.biRun) window.biRun();
        }
      });
    }, 15000);
  }

  window.biLoadData = function () {
    if (window.biLock) return;
    var st = document.getElementById("biStatus");
    if (!st) return;

    var url = getBaseUrl();
    var deltaUrl = getDeltaUrl();

    if (window.biAllLoaded && deltaUrl && _biMaxId > 0) {
      window.biLock = true;
      st.textContent = "Atualizando...";
      st.style.background = "#e0f2fe";
      st.style.color = "#0369a1";
      st.style.borderColor = "#7dd3fc";

      fetchDelta(deltaUrl, false).then(function (added) {
        window.biLock = false;
        setStatusLoaded(st);
        if (added > 0 && window.biRun) window.biRun();
      });
      return;
    }

    if (!url) return;

    window.biLock = true;
    st.textContent = "Carregando...";
    st.style.background = "#e0f2fe";
    st.style.color = "#0369a1";
    st.style.borderColor = "#7dd3fc";

    var sep = url.indexOf("?") === -1 ? "?" : "&";
    var cacheBustUrl = url + sep + "_ts=" + Date.now();

    fetch(cacheBustUrl, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (d) {
        window.biLock = false;
        window.biAllLoaded = true;
        _biSeenIds = {};
        _biMaxId = 0;
        window.biRaw = [];

        var arr = extractArray(d);
        appendMappedRecords(arr);

        var finishRender = function () {
          window.biSt.page = 1;
          setStatusLoaded(st);
          if (window.biRun) window.biRun();
          startDeltaPolling();
        };

        if (deltaUrl && _biMaxId > 0) {
          fetchDelta(deltaUrl, true).then(finishRender);
        } else {
          finishRender();
        }
      })
      .catch(function (e) {
        window.biLock = false;
        st.textContent = "Erro: " + e.message;
        st.style.background = "#fee2e2";
        st.style.color = "#b91c1c";
        st.style.borderColor = "#fca5a5";
      });
  };

  function getFiltered() {
    var st = window.biSt || {};
    var raw = window.biRaw || [];
    var q = (st.q || "").trim().toLowerCase();
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var r = raw[i];
      if (st.pid && r.pid !== st.pid) continue;
      if (st.dia && r.data !== st.dia) continue;
      if (st.ini && (!r.data || r.data < st.ini)) continue;
      if (st.fim && (!r.data || r.data > st.fim)) continue;
      if (st.parceria && r.parceria !== st.parceria) continue;
      if (st.servico && r.servico !== st.servico) continue;
      if (st.mun && r.mun !== st.mun) continue;
      if (q

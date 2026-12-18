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

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function localIsoDate(offsetDays) {
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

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
    if (!isNaN(d.getTime())) {
      return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
    }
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
      if (q) {
        var hay = (r.solicitante + " " + r.pid + " " + r.pidNome + " " + r.mun + " " + r.servico + " " + r.parceria).toLowerCase();
        if (hay.indexOf(q) === -1) continue;
      }
      out.push(r);
    }
    return out;
  }

  function updateInactiveTooltip() {
    var elTip = document.getElementById("biInactiveTooltip");
    var elPidsSub = document.getElementById("biKpiPidsSub");
    if (!elTip && !elPidsSub) return;

    var all = window.biRaw || [];
    var allMetaKeys = Object.keys(PID_META);

    if (!all.length) {
      if (elTip) elTip.innerHTML = "Carregando ou sem dados...";
      return;
    }

    var filtered = getFiltered();
    var activeKeys = {};
    for (var i = 0; i < filtered.length; i++) {
      var p = filtered[i].pid;
      if (p) activeKeys[String(p).trim().toLowerCase()] = true;
    }

    var inactiveList = [];
    for (var m = 0; m < allMetaKeys.length; m++) {
      var mk = allMetaKeys[m];
      if (!activeKeys[mk.toLowerCase()]) {
        var metaIn = PID_META[mk];
        inactiveList.push({
          key: mk,
          mun: metaIn.mun,
          nome: metaIn.nome
        });
      }
    }

    inactiveList.sort(function (a, b) {
      var c = a.mun.localeCompare(b.mun, "pt-BR");
      return c !== 0 ? c : a.nome.localeCompare(b.nome, "pt-BR");
    });

    if (elPidsSub) {
      elPidsSub.textContent =
        "de " + allMetaKeys.length + " unidades (" + inactiveList.length + " sem registro)";
    }

    if (elTip) {
      if (!inactiveList.length) {
        elTip.innerHTML =
          '<div style="font-weight:700;color:#4ade80;">Todas as unidades registraram atendimentos neste período.</div>';
      } else {
        var tipRows = [
          '<div style="font-weight:800;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #334155;color:#f8fafc;">' +
            "Sem registros (" + inactiveList.length + "):" +
          "</div>"
        ];
        for (var n = 0; n < inactiveList.length; n++) {
          var it = inactiveList[n];
          tipRows.push(
            '<div style="margin-bottom:5px;">' +
              '<span style="color:#f8fafc;font-weight:700;">' + esc(it.mun) + "</span> — " +
              esc(it.nome) +
              ' <span style="color:#94a3b8;">(' + esc(it.key) + ")</span>" +
            "</div>"
          );
        }
        elTip.innerHTML = tipRows.join("");
      }
    }
  }

  function renderBars(containerId, mapObj, stateKey, unitSuffix) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var dark = isDarkMode();
    var keys = Object.keys(mapObj);
    if (!keys.length) {
      el.innerHTML = "Sem dados para o filtro atual.";
      return;
    }
    keys.sort(function (a, b) { return mapObj[b] - mapObj[a]; });
    var maxVal = mapObj[keys[0]] || 1;
    var activeVal = (window.biSt && window.biSt[stateKey]) || "";
    el.innerHTML = "";

    for (var i = 0; i < keys.length; i++) {
      (function (k, val) {
        var pct = Math.max(2, Math.round((val / maxVal) * 100));
        var isSel = activeVal === k;

        var row = document.createElement("div");
        row.style.cssText = "cursor:pointer;margin-bottom:8px;padding:4px 6px;border-radius:6px;" + (isSel ? (dark ? "background:#0c4a6e;" : "background:#e0f2fe;") : "");
        row.addEventListener("click", function () {
          window.biSt = window.biSt || {};
          window.biSt[stateKey] = window.biSt[stateKey] === k ? "" : k;
          window.biSt.page = 1;
          if (window.biRun) window.biRun();
        });

        var top = document.createElement("div");
        top.style.cssText = "display:flex;justify-content:space-between;font-size:11px;font-weight:600;margin-bottom:3px;color:" + (dark ? "#e2e8f0" : "#1e293b") + ";";
        var lbl = document.createElement("span");
        lbl.style.cssText = "white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:75%;";
        lbl.textContent = k;
        var num = document.createElement("span");
        num.textContent = typeof val === "number" && unitSuffix ? val.toFixed(1).replace(".", ",") + unitSuffix : val;
        top.appendChild(lbl);
        top.appendChild(num);

        var track = document.createElement("div");
        track.style.cssText = "height:7px;background:" + (dark ? "#334155" : "#e2e8f0") + ";border-radius:999px;overflow:hidden;";
        var fill = document.createElement("div");
        fill.style.cssText = "height:100%;width:" + pct + "%;background:" + (isSel ? "#38bdf8" : "#0284c7") + ";border-radius:999px;";
        track.appendChild(fill);

        row.appendChild(top);
        row.appendChild(track);
        el.appendChild(row);
      })(keys[i], mapObj[keys[i]]);
    }
  }

  function renderCombo(filtered) {
    var canvas = document.getElementById("biComboCanvas");
    if (!canvas) return;
    var dark = isDarkMode();
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    var byDay = {};
    for (var i = 0; i < filtered.length; i++) {
      var d = filtered[i].data || "Sem data";
      byDay[d] = (byDay[d] || 0) + 1;
    }
    var days = Object.keys(byDay).sort();
    if (!days.length) {
      ctx.fillStyle = dark ? "#94a3b8" : "#64748b";
      ctx.font = "12px sans-serif";
      ctx.fillText("Sem registros no período selecionado.", 20, 40);
      canvas.onclick = null;
      return;
    }

    var maxV = 1;
    for (var j = 0; j < days.length; j++) {
      if (byDay[days[j]] > maxV) maxV = byDay[days[j]];
    }

    var padL = 42, padR = 20, padT = 18, padB = 34;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;
    var slotW = plotW / days.length;
    var barW = Math.max(3, Math.min(26, slotW * 0.65));
    var rects = [];

    for (var k = 0; k < days.length; k++) {
      var day = days[k];
      var cnt = byDay[day];
      var bh = Math.max(2, (cnt / maxV) * plotH);
      var bx = padL + k * slotW + (slotW - barW) / 2;
      var by = padT + plotH - bh;
      var isSelected = window.biSt && window.biSt.dia === day;
      ctx.fillStyle = isSelected ? "#0284c7" : "#38bdf8";
      ctx.fillRect(bx, by, barW, bh);
      rects.push({ x: padL + k * slotW, w: slotW, day: day });

      if (days.length <= 35 || k % Math.ceil(days.length / 18) === 0) {
        ctx.fillStyle = dark ? "#94a3b8" : "#64748b";
        ctx.font = "10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(day.slice(5), padL + k * slotW + slotW / 2, h - 12);
      }
    }

    ctx.beginPath();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2;
    for (var m = 0; m < days.length; m++) {
      var px = padL + m * slotW + slotW / 2;
      var py = padT + plotH - (byDay[days[m]] / maxV) * plotH;
      if (m === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    canvas.onclick = function (ev) {
      var rect = canvas.getBoundingClientRect();
      var scaleX = canvas.width / (rect.width || 1);
      var cx = (ev.clientX - rect.left) * scaleX;
      for (var r = 0; r < rects.length; r++) {
        if (cx >= rects[r].x && cx <= rects[r].x + rects[r].w) {
          var chosen = rects[r].day;
          window.biSt = window.biSt || {};
          window.biSt.dia = window.biSt.dia === chosen ? "" : chosen;
          window.biSt.page = 1;
          if (window.biRun) window.biRun();
          break;
        }
      }
    };
  }

  function renderDonut(byParceria) {
    var canvas = document.getElementById("biDonutCanvas");
    var legend = document.getElementById("biDonutLegend");
    if (!canvas || !legend) return;
    var dark = isDarkMode();
    var ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    var keys = Object.keys(byParceria).sort(function (a, b) { return byParceria[b] - byParceria[a]; });
    var total = 0;
    for (var i = 0; i < keys.length; i++) total += byParceria[keys[i]];

    if (!total) {
      legend.textContent = "Sem dados.";
      return;
    }

    var palette = ["#0284c7", "#059669", "#f59e0b", "#8b5cf6", "#ec4899", "#64748b"];
    var cx = canvas.width / 2;
    var cy = canvas.height / 2;
    var rOuter = Math.min(cx, cy) - 8;
    var rInner = rOuter * 0.58;
    var startAngle = -Math.PI / 2;
    legend.innerHTML = "";

    for (var j = 0; j < keys.length; j++) {
      (function (k, val, color) {
        var slice = (val / total) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, rOuter, startAngle, startAngle + slice);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        startAngle += slice;

        var pct = ((val / total) * 100).toFixed(1).replace(".", ",");
        var isSel = window.biSt && window.biSt.parceria === k;

        var item = document.createElement("div");
        item.style.cssText = "cursor:pointer;display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;padding:3px 6px;border-radius:6px;color:" + (dark ? "#e2e8f0" : "#1e293b") + ";" + (isSel ? (dark ? "background:#0c4a6e;" : "background:#e0f2fe;") : "");
        item.addEventListener("click", function () {
          window.biSt = window.biSt || {};
          window.biSt.parceria = window.biSt.parceria === k ? "" : k;
          window.biSt.page = 1;
          if (window.biRun) window.biRun();
        });

        var left = document.createElement("span");
        left.style.cssText = "display:inline-flex;align-items:center;gap:6px;";
        var dot = document.createElement("span");
        dot.style.cssText = "width:9px;height:9px;border-radius:50%;background:" + color + ";display:inline-block;";
        left.appendChild(dot);
        left.appendChild(document.createTextNode(k));

        var right = document.createElement("strong");
        right.style.marginLeft = "8px";
        right.textContent = val + " (" + pct + "%)";

        item.appendChild(left);
        item.appendChild(right);
        legend.appendChild(item);
      })(keys[j], byParceria[keys[j]], palette[j % palette.length]);
    }

    ctx.beginPath();
    ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
    ctx.fillStyle = dark ? "#1e293b" : "#ffffff";
    ctx.fill();
  }

  function renderChips() {
    var st = window.biSt || {};
    var wrap = document.getElementById("biChipsWrap");
    var list = document.getElementById("biChipsList");
    if (!wrap || !list) return;
    var chips = [];
    if (st.pid) chips.push({ label: "PID: " + st.pid, key: "pid" });
    if (st.dia) chips.push({ label: "Dia: " + st.dia, key: "dia" });
    if (st.ini) chips.push({ label: "De: " + st.ini, key: "ini" });
    if (st.fim) chips.push({ label: "Até: " + st.fim, key: "fim" });
    if (st.parceria) chips.push({ label: "Parceria: " + st.parceria, key: "parceria" });
    if (st.servico) chips.push({ label: "Serviço: " + st.servico, key: "servico" });
    if (st.mun) chips.push({ label: "Município: " + st.mun, key: "mun" });
    if (st.q) chips.push({ label: "Busca: " + st.q, key: "q" });

    if (!chips.length) {
      wrap.style.display = "none";
      list.innerHTML = "";
      return;
    }
    wrap.style.display = "flex";
    list.innerHTML = "";
    chips.forEach(function (c) {
      var chip = document.createElement("span");
      chip.style.cssText = "cursor:pointer;background:#dbeafe;color:#1e40af;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;";
      chip.textContent = c.label + " ×";
      chip.addEventListener("click", function () {
        window.biSt[c.key] = "";
        window.biSt.page = 1;
        if (window.biRun) window.biRun();
      });
      list.appendChild(chip);
    });
  }

  function renderTable(filtered) {
    var tbody = document.getElementById("biTableBody");
    var countEl = document.getElementById("biTableCount");
    var pageInfo = document.getElementById("biPageInfo");
    var btnPrev = document.getElementById("biBtnPrevPage");
    var btnNext = document.getElementById("biBtnNextPage");
    if (!tbody) return;
    var dark = isDarkMode();

    var total = filtered.length;
    var totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    var page = Math.min(Math.max(1, (window.biSt && window.biSt.page) || 1), totalPages);
    window.biSt.page = page;

    if (!total) {
      tbody.innerHTML = '<tr><td colspan="8" style="padding:18px;text-align:center;color:#64748b;">Nenhum registro encontrado para os filtros aplicados.</td></tr>';
      if (countEl) countEl.textContent = "Exibindo 0 registros";
      if (pageInfo) pageInfo.textContent = "Pág. 1/1";
      if (btnPrev) btnPrev.disabled = true;
      if (btnNext) btnNext.disabled = true;
      return;
    }

    var startIdx = (page - 1) * PAGE_SIZE;
    var endIdx = Math.min(total, startIdx + PAGE_SIZE);
    var rows = [];
    var rowBorder = dark ? "#334155" : "#e2e8f0";

    for (var i = startIdx; i < endIdx; i++) {
      var r = filtered[i];
      rows.push(
        '<tr style="border-bottom:1px solid ' + rowBorder + ';">' +
          '<td style="padding:8px 12px;white-space:nowrap;">' + esc(r.data) + "</td>" +
          '<td style="padding:8px 12px;">' + esc(r.mun) + "</td>" +
          '<td style="padding:8px 12px;">' + esc(r.pidNome) + "</td>" +
          '<td style="padding:8px 12px;">' + esc(r.solicitante) + "</td>" +
          '<td style="padding:8px 12px;white-space:nowrap;">' + esc(r.telefone) + "</td>" +
          '<td style="padding:8px 12px;">' + esc(r.parceria) + "</td>" +
          '<td style="padding:8px 12px;">' + esc(r.servico) + "</td>" +
          '<td style="padding:8px 12px;white-space:nowrap;">' + r.co2Kg.toFixed(2).replace(".", ",") + " kg</td>" +
        "</tr>"
      );
    }

    tbody.innerHTML = rows.join("");
    if (countEl) countEl.textContent = "Exibindo " + (startIdx + 1) + "–" + endIdx + " de " + total.toLocaleString("pt-BR") + " registros";
    if (pageInfo) pageInfo.textContent = "Pág. " + page + "/" + totalPages;
    if (btnPrev) btnPrev.disabled = page <= 1;
    if (btnNext) btnNext.disabled = page >= totalPages;
  }

  window.biChangePage = function (delta) {
    window.biSt = window.biSt || { page: 1 };
    window.biSt.page = (window.biSt.page || 1) + delta;
    if (window.biRun) window.biRun();
  };

  window.biToggleTheme = function () {
    injectDarkStyles();
    var app = document.getElementById("pidBiApp");
    var shell = document.getElementById("biShell");
    var btnTheme = document.getElementById("biBtnTheme");
    if (!app || !shell) return;
    var isDark = app.getAttribute("data-dark") === "1";
    if (isDark) {
      app.setAttribute("data-dark", "0");
      app.style.background = "#f1f5f9";
      app.style.color = "#0f172a";
      shell.style.background = "#ffffff";
      shell.style.borderColor = "#e2e8f0";
      if (btnTheme) btnTheme.textContent = "Modo Escuro";
    } else {
      app.setAttribute("data-dark", "1");
      app.style.background = "#020617";
      app.style.color = "#f8fafc";
      shell.style.background = "#0f172a";
      shell.style.borderColor = "#1e293b";
      if (btnTheme) btnTheme.textContent = "Modo Claro";
    }
    if (window.biRun) window.biRun();
  };

  window.biExportPdf = function () {
    window.print();
  };

  window.biRun = function () {
    renderChips();
    var all = window.biRaw || [];
    var filtered = getFiltered();

    var totalCo2 = 0, totalKm = 0;
    var pidSet = {}, byParceria = {}, byServico = {}, byMun = {}, byCo2Mun = {}, byPid = {};

    for (var i = 0; i < filtered.length; i++) {
      var r = filtered[i];
      totalCo2 += r.co2Kg;
      totalKm += r.kmRound;
      if (r.pid) {
        pidSet[r.pid] = true;
        byPid[r.pid] = (byPid[r.pid] || 0) + 1;
      }
      byParceria[r.parceria] = (byParceria[r.parceria] || 0) + 1;
      byServico[r.servico] = (byServico[r.servico] || 0) + 1;
      byMun[r.mun] = (byMun[r.mun] || 0) + 1;
      byCo2Mun[r.mun] = (byCo2Mun[r.mun] || 0) + r.co2Kg;
    }

    var topParceria = "—", topParceriaVal = 0;
    Object.keys(byParceria).forEach(function (k) {
      if (byParceria[k] > topParceriaVal) { topParceriaVal = byParceria[k]; topParceria = k; }
    });

    var topPid = "—", topPidVal = 0;
    Object.keys(byPid).forEach(function (k) {
      if (byPid[k] > topPidVal) { topPidVal = byPid[k]; topPid = getMeta(k).nome + " (" + k + ")"; }
    });

    var elTotal = document.getElementById("biKpiTotal");
    var elTotalSub = document.getElementById("biKpiTotalSub");
    var elCo2 = document.getElementById("biKpiCo2");
    var elKm = document.getElementById("biKpiKmSub");
    var elPids = document.getElementById("biKpiPids");
    var elParc = document.getElementById("biKpiParceria");
    var elParcSub = document.getElementById("biKpiParceriaSub");
    var elTopPid = document.getElementById("biKpiTopPid");
    var elTopPidSub = document.getElementById("biKpiTopPidSub");

    if (elTotal) elTotal.textContent = filtered.length.toLocaleString("pt-BR");
    if (elTotalSub) elTotalSub.textContent = "de " + all.length.toLocaleString("pt-BR") + " no geral";
    if (elCo2) elCo2.textContent = totalCo2.toFixed(1).replace(".", ",") + " kg";
    if (elKm) elKm.textContent = Math.round(totalKm).toLocaleString("pt-BR") + " km poupados";
    if (elPids) elPids.textContent = Object.keys(pidSet).length;
    if (elParc) elParc.textContent = topParceria;
    if (elParcSub) elParcSub.textContent = topParceriaVal.toLocaleString("pt-BR") + " atendimentos";
    if (elTopPid) elTopPid.textContent = topPid;
    if (elTopPidSub) elTopPidSub.textContent = topPidVal.toLocaleString("pt-BR") + " atendimentos";

    updateInactiveTooltip();

    renderCombo(filtered);
    renderDonut(byParceria);
    renderBars("biBoxServico", byServico, "servico", "");
    renderBars("biBoxMunicipio", byMun, "mun", "");
    renderBars("biBoxCo2", byCo2Mun, "mun", " kg");
    renderBars("biBoxPid", byPid, "pid", "");
    renderTable(filtered);
  };

  function bindUi() {
    var app = document.getElementById("pidBiApp");
    if (!app) return false;
    if (app.getAttribute("data-bi-bound") === "1") return true;
    app.setAttribute("data-bi-bound", "1");
    window.biBound = true;
    injectDarkStyles();

    var pidsCard = document.getElementById("biKpiPidsCard");
    if (pidsCard) {
      pidsCard.addEventListener("mouseenter", updateInactiveTooltip);
    }

    var btnStatus = document.getElementById("biStatus");
    if (btnStatus) btnStatus.addEventListener("click", window.biLoadData);

    var btnTheme = document.getElementById("biBtnTheme");
    if (btnTheme) btnTheme.addEventListener("click", window.biToggleTheme);

    var btnPdf = document.getElementById("biBtnPdf");
    if (btnPdf) btnPdf.addEventListener("click", window.biExportPdf);

    var btnPrev = document.getElementById("biBtnPrevPage");
    if (btnPrev) btnPrev.addEventListener("click", function () { window.biChangePage(-1); });

    var btnNext = document.getElementById("biBtnNextPage");
    if (btnNext) btnNext.addEventListener("click", function () { window.biChangePage(1); });

    var selPid = document.getElementById("biSelectPid");
    if (selPid) selPid.addEventListener("change", function () {
      window.biSt.pid = this.value;
      window.biSt.page = 1;
      if (window.biRun) window.biRun();
    });

    var inpBusca = document.getElementById("biBusca");
    if (inpBusca) inpBusca.addEventListener("input", function () {
      window.biSt.q = this.value;
      window.biSt.page = 1;
      if (window.biRun) window.biRun();
    });

    var inpIni = document.getElementById("biDataIni");
    if (inpIni) inpIni.addEventListener("change", function () {
      window.biSt.ini = this.value;
      window.biSt.dia = "";
      window.biSt.page = 1;
      if (window.biAllLoaded) window.biRun();
      else window.biLoadData();
    });

    var inpFim = document.getElementById("biDataFim");
    if (inpFim) inpFim.addEventListener("change", function () {
      window.biSt.fim = this.value;
      window.biSt.dia = "";
      window.biSt.page = 1;
      if (window.biAllLoaded) window.biRun();
      else window.biLoadData();
    });

    var bar = document.getElementById("biFilterBar");
    if (bar) {
      var btns = bar.querySelectorAll("button");
      btns.forEach(function (b) {
        var t = (b.textContent || "").trim();
        if (t === "Tudo") b.setAttribute("data-active", "1");
        if (t === "Limpar Tudo") b.setAttribute("data-clear", "1");
        b.addEventListener("click", function () {
          var hoje = localIsoDate(0);
          window.biSt = window.biSt || {};
          window.biSt.dia = "";
          window.biSt.page = 1;

          if (t !== "Limpar Tudo") {
            btns.forEach(function (other) {
              var ot = (other.textContent || "").trim();
              if (ot === "Limpar Tudo") return;
              other.removeAttribute("data-active");
              other.style.background = "#ffffff";
              other.style.color = "#334155";
              other.style.borderColor = "#cbd5e1";
            });
            b.setAttribute("data-active", "1");
            b.style.background = "#0284c7";
            b.style.color = "#ffffff";
            b.style.borderColor = "#0284c7";
          }

          if (t === "Tudo") {
            window.biSt.ini = "";
            window.biSt.fim = "";
          } else if (t === "Hoje") {
            window.biSt.ini = hoje;
            window.biSt.fim = hoje;
          } else if (t === "Últimos 7 dias") {
            window.biSt.ini = localIsoDate(-6);
            window.biSt.fim = hoje;
          } else if (t === "Este Mês") {
            window.biSt.ini = hoje.slice(0, 8) + "01";
            window.biSt.fim = hoje;
          } else if (t === "2026") {
            window.biSt.ini = "2026-01-01";
            window.biSt.fim = "2026-12-31";
          } else if (t === "2025") {
            window.biSt.ini = "2025-01-01";
            window.biSt.fim = "2025-12-31";
          } else if (t === "Limpar Tudo") {
            window.biSt = { page: 1 };
            if (selPid) selPid.value = "";
            if (inpBusca) inpBusca.value = "";
          }
          if (inpIni) inpIni.value = window.biSt.ini || "";
          if (inpFim) inpFim.value = window.biSt.fim || "";

          if (window.biAllLoaded) window.biRun();
          else window.biLoadData();
        });
      });
    }
    return true;
  }

  window.biBoot = function () {
    if (!bindUi()) return false;
    window.biReady = true;
    if (window.biRaw && window.biRaw.length) {
      window.biRun();
    } else if (!window.biLock && !window.biAllLoaded) {
      window.biLoadData();
    }
    return true;
  };

  function watchAndBoot() {
    if (window.biBoot()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (window.biBoot() || tries > 60) clearInterval(timer);
    }, 250);

    if (typeof MutationObserver !== "undefined" && document.body) {
      var obs = new MutationObserver(function () {
        if (window.biBoot()) obs.disconnect();
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchAndBoot);
  } else {
    watchAndBoot();
  }
})();

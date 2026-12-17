  var _biSeenIds = {};
  var _biMaxId = 0;
  var _biDeltaTimer = null;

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
      var id = Number(raw && (raw.ID != null ? raw.ID : raw.id)) || 0;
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
    var app = document.getElementById("pidBiApp");
    var st = document.getElementById("biStatus");
    if (!app || !st) return;

    var url = (app.getAttribute("data-url") || "").trim();
    var deltaUrl = getDeltaUrl();

    // Se a base já foi carregada, clicar em atualizar consulta só o delta leve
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
      method: "GET",
      cache: "no-store"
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

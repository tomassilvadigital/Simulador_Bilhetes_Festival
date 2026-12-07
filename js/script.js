/* FESTIVALSIM — simulador, métricas e gráficos */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const slider = $("priceSlider");
  const input = $("priceInput");
  if (!slider || !input) return;

  const MIN_PRICE = 20;
  const MAX_PRICE = 60;
  const OPTIMAL_PRICE = 30;
  const MAX_REVENUE = 90000;
  const money = (value) => `${Math.round(value).toLocaleString("pt-PT")} €`;
  const integer = (value) => Math.round(value).toLocaleString("pt-PT");

  // x representa o aumento relativamente ao preço inicial de 20 €.
  function calculate(price) {
    const x = price - 20;
    const quantity = Math.max(0, 4000 - 100 * x);
    const revenue = price * quantity;
    return { price, x, quantity, revenue, percentage: revenue / MAX_REVENUE * 100 };
  }

  const prices = Array.from({ length: MAX_PRICE - MIN_PRICE + 1 }, (_, i) => MIN_PRICE + i);
  const quantityData = prices.map(price => ({ x: price, y: calculate(price).quantity }));
  const revenueData = prices.map(price => ({ x: price, y: calculate(price).revenue }));
  let quantityChart = null;
  let revenueChart = null;

  const commonOptions = (yMax, isRevenue) => ({
    responsive: true, maintainAspectRatio: false,
    interaction: { intersect: false, mode: "nearest", axis: "x" },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#151b30", titleColor: "#f5f6ff", bodyColor: "#c5cde4",
        borderColor: "rgba(177,190,255,.2)", borderWidth: 1, padding: 11,
        callbacks: {
          title: items => `Preço: ${items[0].parsed.x} €`,
          label: item => isRevenue ? ` Receita: ${money(item.parsed.y)}` : ` Quantidade: ${integer(item.parsed.y)} bilhetes`
        }
      }
    },
    scales: {
      x: { type: "linear", min: MIN_PRICE, max: MAX_PRICE, grid: { color: "rgba(177,190,255,.07)" },
        ticks: { color: "#8995b2", stepSize: 10, callback: value => `${value} €`, font: { size: 10 } },
        title: { display: true, text: "Preço do bilhete", color: "#8995b2", font: { size: 10 } } },
      y: { min: 0, max: yMax, grid: { color: "rgba(177,190,255,.07)" },
        ticks: { color: "#8995b2", font: { size: 10 }, callback: value => isRevenue ? `${value / 1000}k €` : integer(value) },
        title: { display: true, text: isRevenue ? "Receita (€)" : "Bilhetes", color: "#8995b2", font: { size: 10 } } }
    }
  });

  function createCharts() {
    if (!window.Chart) {
      document.querySelectorAll(".chart-wrap").forEach(el => {
        const warning = document.createElement("p");
        warning.className = "chart-fallback";
        warning.textContent = "Não foi possível carregar os gráficos. Verifica a ligação à Internet e atualiza a página.";
        el.appendChild(warning);
      });
      return;
    }
    const qCanvas = $("quantityChart");
    const rCanvas = $("revenueChart");
    if (!qCanvas || !rCanvas) return;

    quantityChart = new Chart(qCanvas, {
      type: "line",
      data: { datasets: [
        { label: "Procura estimada", data: quantityData, parsing: false, borderColor: "#a48aff",
          backgroundColor: "rgba(164,138,255,.12)", fill: true, tension: .25, borderWidth: 2.5,
          pointRadius: 0, pointHoverRadius: 5 },
        { label: "Cenário selecionado", data: [], parsing: false, showLine: false,
          pointRadius: 6, pointHoverRadius: 8, pointBackgroundColor: "#53e0bb",
          pointBorderColor: "#f4f6ff", pointBorderWidth: 2 },
        { label: "Preço ótimo", data: [{ x: 30, y: 3000 }], parsing: false, showLine: false,
          pointRadius: 5, pointBackgroundColor: "#fff", pointBorderColor: "#53e0bb", pointBorderWidth: 3 }
      ] },
      options: commonOptions(4200, false)
    });
    revenueChart = new Chart(rCanvas, {
      type: "line",
      data: { datasets: [
        { label: "Receita", data: revenueData, parsing: false, borderColor: "#68b6ff",
          backgroundColor: "rgba(91,174,255,.12)", fill: true, tension: .25, borderWidth: 2.5,
          pointRadius: 0, pointHoverRadius: 5 },
        { label: "Cenário selecionado", data: [], parsing: false, showLine: false,
          pointRadius: 6, pointHoverRadius: 8, pointBackgroundColor: "#53e0bb",
          pointBorderColor: "#f4f6ff", pointBorderWidth: 2 },
        { label: "Máximo", data: [{ x: 30, y: 90000 }], parsing: false, showLine: false,
          pointRadius: 5, pointBackgroundColor: "#fff", pointBorderColor: "#53e0bb", pointBorderWidth: 3 }
      ] },
      options: commonOptions(100000, true)
    });
  }

  function setPrice(rawValue) {
    const value = Number(rawValue);
    if (!Number.isFinite(value)) {
      input.setAttribute("aria-invalid", "true");
      input.setCustomValidity("Introduz um preço válido entre 20 € e 60 €.");
      input.reportValidity();
      return;
    }
    const price = Math.min(MAX_PRICE, Math.max(MIN_PRICE, Math.round(value)));
    input.setCustomValidity("");
    input.removeAttribute("aria-invalid");
    slider.value = String(price);
    input.value = String(price);
    update();
  }

  function update() {
    const price = Number(slider.value);
    const result = calculate(price);
    const optimal = price === OPTIMAL_PRICE;
    $("resultPrice").textContent = money(price);
    $("resultTickets").textContent = integer(result.quantity);
    $("resultRevenue").textContent = money(result.revenue);
    $("resultPercent").textContent = `${result.percentage.toFixed(1).replace(".", ",")}%`;
    $("differenceText").textContent = optimal
      ? "Receita máxima alcançada"
      : `${money(MAX_REVENUE - result.revenue)} abaixo do máximo`;
    $("maxProgress").style.width = `${Math.max(0, Math.min(100, result.percentage))}%`;
    $("quantityChartValue").textContent = `${integer(result.quantity)} bilhetes`;
    $("revenueChartValue").textContent = money(result.revenue);

    const banner = $("statusBanner");
    banner.classList.toggle("optimal", optimal);
    $("statusTitle").textContent = optimal ? "Preço ótimo encontrado" : price < OPTIMAL_PRICE ? "Preço abaixo do valor ótimo" : "Preço acima do valor ótimo";
    $("statusDescription").textContent = optimal
      ? "Aos 30 €, o modelo prevê 3 000 bilhetes e uma receita de 90 000 €."
      : `Este cenário gera ${money(result.revenue)}, ou seja, ${money(MAX_REVENUE - result.revenue)} menos do que a receita máxima.`;
    $("statusTag").textContent = optimal ? "ÓTIMO" : price < OPTIMAL_PRICE ? "ABAIXO" : "ACIMA";

    slider.style.setProperty("--range-progress", `${((price - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100}%`);
    document.querySelectorAll("[data-price]").forEach(button => {
      const active = Number(button.dataset.price) === price;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (quantityChart && revenueChart) {
      quantityChart.data.datasets[1].data = [{ x: price, y: result.quantity }];
      revenueChart.data.datasets[1].data = [{ x: price, y: result.revenue }];
      quantityChart.update("none");
      revenueChart.update("none");
    }
  }

  slider.addEventListener("input", () => setPrice(slider.value));
  input.addEventListener("change", () => setPrice(input.value));
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") { event.preventDefault(); setPrice(input.value); input.blur(); }
  });
  document.querySelectorAll("[data-price]").forEach(button => {
    button.addEventListener("click", () => setPrice(button.dataset.price));
  });
  $("resetBtn").addEventListener("click", () => setPrice(20));
  $("presentationBtn")?.addEventListener("click", async () => {
    document.body.classList.toggle("presentation-mode");
    const active = document.body.classList.contains("presentation-mode");
    $("presentationBtn").innerHTML = active
      ? '<i class="fa-solid fa-compress me-2"></i>Sair da apresentação'
      : '<i class="fa-solid fa-expand me-2"></i>Modo apresentação';
    if (active && document.documentElement.requestFullscreen) {
      try { await document.documentElement.requestFullscreen(); } catch (_) { /* O modo visual continua ativo. */ }
    } else if (!active && document.fullscreenElement && document.exitFullscreen) {
      try { await document.exitFullscreen(); } catch (_) { /* Ignorar bloqueio do navegador. */ }
    }
  });
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && document.body.classList.contains("presentation-mode")) {
      document.body.classList.remove("presentation-mode");
      $("presentationBtn").innerHTML = '<i class="fa-solid fa-expand me-2"></i>Modo apresentação';
    }
  });
  $("currentYear").textContent = String(new Date().getFullYear());
  createCharts();
  setPrice(30);
})();

/* FESTIVAL SIMULATOR — INTERAÇÃO E GRÁFICOS */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const slider = $("priceSlider");
  if (!slider) return;

  const money = (n) => `${Math.round(n).toLocaleString("pt-PT")} €`;
  const number = (n) => Math.round(n).toLocaleString("pt-PT");
  const calculate = (price) => {
    const x = price - 20;
    const tickets = Math.max(0, 4000 - 100 * x);
    return { price, tickets, revenue: price * tickets };
  };

  const quantityData = [];
  const revenueData = [];
  for (let price = 20; price <= 60; price++) {
    const result = calculate(price);
    quantityData.push({ x: price, y: result.tickets });
    revenueData.push({ x: price, y: result.revenue });
  }

  let quantityChart = null;
  let revenueChart = null;
  const chartOptions = (max) => ({
    responsive: true, maintainAspectRatio: false,
    interaction: { intersect: false, mode: "index" },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#171d2d", titleColor: "#f5f6fb", bodyColor: "#c5c9d6",
        borderColor: "rgba(255,255,255,.12)", borderWidth: 1,
        callbacks: { title: (items) => `Preço: ${items[0].parsed.x} €`,
          label: (item) => ` ${number(item.parsed.y)}${max === 90000 ? " €" : " bilhetes"}` }
      }
    },
    scales: {
      x: { type: "linear", min: 20, max: 60, grid: { color: "rgba(255,255,255,.06)" },
        ticks: { color: "#929aaf", stepSize: 10, callback: (v) => `${v} €` } },
      y: { beginAtZero: true, grid: { color: "rgba(255,255,255,.06)" },
        ticks: { color: "#929aaf", callback: (v) => max === 90000 ? `${v / 1000}k` : number(v) } }
    }
  });

  if (window.Chart) {
    const qctx = $("quantityChart");
    const rctx = $("revenueChart");
    quantityChart = new Chart(qctx, { type: "line", data: { datasets: [
      { data: quantityData, parsing: false, borderColor: "#9675ff", backgroundColor: "#9675ff22",
        fill: true, tension: .25, pointRadius: 0, pointHoverRadius: 5 },
      { data: [{x:30,y:3000}], parsing: false, showLine: false, pointRadius: 6,
        pointBackgroundColor: "#32d6a0", pointBorderColor: "#fff", pointBorderWidth: 2 }
    ] }, options: chartOptions(4000) });
    revenueChart = new Chart(rctx, { type: "line", data: { datasets: [
      { data: revenueData, parsing: false, borderColor: "#55a9ff", backgroundColor: "#55a9ff22",
        fill: true, tension: .25, pointRadius: 0, pointHoverRadius: 5 },
      { data: [{x:30,y:90000}], parsing: false, showLine: false, pointRadius: 6,
        pointBackgroundColor: "#32d6a0", pointBorderColor: "#fff", pointBorderWidth: 2 }
    ] }, options: chartOptions(90000) });
  }

  function update() {
    const price = Number(slider.value);
    const result = calculate(price);
    const isOptimal = price === 30;
    $("priceValue").textContent = price;
    $("resultPrice").textContent = money(price);
    $("resultTickets").textContent = number(result.tickets);
    $("resultRevenue").textContent = money(result.revenue);
    $("comparisonPrice").textContent = money(price);
    $("comparisonTickets").textContent = number(result.tickets);
    $("comparisonRevenue").textContent = money(result.revenue);
    $("comparisonNote").textContent = isOptimal ? "Receita máxima alcançada" :
      `${money(90000 - result.revenue)} abaixo da receita máxima`;
    $("bannerTitle").textContent = isOptimal ? "Encontraste o preço ótimo!" : "Continua a explorar os preços";
    $("bannerText").textContent = isOptimal
      ? "A receita é máxima quando o bilhete custa 30 €."
      : `A receita atual é ${money(result.revenue)}. O máximo do modelo é 90 000 €, aos 30 €.`;
    $("bannerState").textContent = isOptimal ? "ÓTIMO" : "EM SIMULAÇÃO";
    $("optimalBanner").style.borderColor = isOptimal ? "#32d6a044" : "rgba(255,255,255,.085)";
    $("optimalBanner").style.background = isOptimal ? "#32d6a00c" : "rgba(255,255,255,.018)";
    const progress = ((price - 20) / 40) * 100;
    slider.style.setProperty("--range-progress", `${progress}%`);
    if (quantityChart) {
      quantityChart.data.datasets[1].data = [{ x: price, y: result.tickets }];
      quantityChart.update("none");
      revenueChart.data.datasets[1].data = [{ x: price, y: result.revenue }];
      revenueChart.update("none");
    }
  }

  slider.addEventListener("input", update);
  $("presentationBtn")?.addEventListener("click", async () => {
    document.body.classList.toggle("presentation-mode");
    const active = document.body.classList.contains("presentation-mode");
    $("presentationBtn").innerHTML = active
      ? '<i class="fa-solid fa-compress"></i><span>Sair da apresentação</span>'
      : '<i class="fa-solid fa-expand"></i><span>Modo apresentação</span>';
    if (active && document.documentElement.requestFullscreen) {
      try { await document.documentElement.requestFullscreen(); } catch (_) {}
    } else if (!active && document.fullscreenElement && document.exitFullscreen) {
      try { await document.exitFullscreen(); } catch (_) {}
    }
  });
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && document.body.classList.contains("presentation-mode")) {
      document.body.classList.remove("presentation-mode");
      $("presentationBtn").innerHTML = '<i class="fa-solid fa-expand"></i><span>Modo apresentação</span>';
    }
  });
  update();
})();
/* FESTIVAL SIMULATOR — BANCO DE PERGUNTAS */
(() => {
  "use strict";
  const QUESTIONS_PER_ROUND = 10;
  const STORAGE_KEY = "festivalsim-last-question-ids-v2";

  // 24 perguntas sobre o modelo, as funções, a receita e a otimização.
  const questionBank = [
    {id:"q01",category:"Fundamentos",question:"Qual é o preço inicial de cada bilhete?",options:["15 €","20 €","25 €","30 €"],answer:1,explanation:"O modelo começa com um preço inicial de 20 € por bilhete."},
    {id:"q02",category:"Fundamentos",question:"Quantos bilhetes se estimam vender ao preço inicial de 20 €?",options:["2 000","3 000","4 000","5 000"],answer:2,explanation:"A quantidade inicial é de 4 000 bilhetes."},
    {id:"q03",category:"Fundamentos",question:"Por cada aumento de 1 € no preço, quantos bilhetes deixam de ser procurados?",options:["50","100","150","200"],answer:1,explanation:"O modelo considera uma redução de 100 bilhetes por cada euro adicional."},
    {id:"q04",category:"Variáveis",question:"O que representa a variável x neste problema?",options:["O número de bilhetes vendidos","A receita total","O aumento do preço em euros","O preço final em cêntimos"],answer:2,explanation:"x representa o aumento, em euros, relativamente ao preço inicial de 20 €."},
    {id:"q05",category:"Função preço",question:"Qual é a expressão que representa o preço de cada bilhete?",options:["P(x) = 20 − x","P(x) = 4000 + x","P(x) = 20 + x","P(x) = 100x"],answer:2,explanation:"Ao preço inicial de 20 € adiciona-se o aumento x: P(x) = 20 + x."},
    {id:"q06",category:"Função quantidade",question:"Qual é a expressão da quantidade de bilhetes em função de x?",options:["Q(x) = 4000 − 100x","Q(x) = 4000 + 100x","Q(x) = 100x − 20","Q(x) = 20 + 4000x"],answer:0,explanation:"Partimos de 4 000 bilhetes e subtraímos 100 por cada euro de aumento."},
    {id:"q07",category:"Função quantidade",question:"Se o preço aumentar 5 €, quantos bilhetes se estimam vender?",options:["3 000","3 500","3 900","4 500"],answer:1,explanation:"Q(5) = 4000 − 100 × 5 = 3 500 bilhetes."},
    {id:"q08",category:"Função quantidade",question:"Se x = 10, qual é a quantidade estimada de bilhetes vendidos?",options:["1 000","2 000","3 000","4 000"],answer:2,explanation:"Q(10) = 4000 − 100 × 10 = 3 000 bilhetes."},
    {id:"q09",category:"Função receita",question:"Como se calcula a receita total?",options:["Preço + quantidade","Preço × quantidade","Preço − quantidade","Quantidade ÷ preço"],answer:1,explanation:"A receita é o produto do preço de cada bilhete pela quantidade vendida."},
    {id:"q10",category:"Função receita",question:"Qual é a expressão inicial da função receita?",options:["R(x) = (20 + x) + (4000 − 100x)","R(x) = (20 + x)(4000 − 100x)","R(x) = 20x + 4000","R(x) = 4000 − 100x"],answer:1,explanation:"Multiplicamos o preço P(x) pela quantidade Q(x)."},
    {id:"q11",category:"Álgebra",question:"Qual é a forma desenvolvida da função receita?",options:["−100x² + 2000x + 80000","100x² − 2000x + 80000","−100x² + 4000x + 20","−200x² + 1000x + 80000"],answer:0,explanation:"Ao desenvolver (20 + x)(4000 − 100x), obtemos −100x² + 2000x + 80000."},
    {id:"q12",category:"Álgebra",question:"Qual é o coeficiente de x² na função receita desenvolvida?",options:["−200","−100","100","2000"],answer:1,explanation:"Na expressão R(x) = −100x² + 2000x + 80000, o coeficiente de x² é −100."},
    {id:"q13",category:"Derivada",question:"Qual é a derivada de R(x) = −100x² + 2000x + 80000?",options:["−100x + 2000","−200x + 2000","−200x² + 2000","−100x² + 2000"],answer:1,explanation:"A derivada de −100x² é −200x, a de 2000x é 2000 e a constante tem derivada zero."},
    {id:"q14",category:"Derivada",question:"Para determinar os pontos críticos da função, que equação resolvemos?",options:["R(x) = 0","R'(x) = 0","R''(x) = 0","P(x) = Q(x)"],answer:1,explanation:"Os pontos críticos interiores são encontrados igualando a derivada a zero."},
    {id:"q15",category:"Otimização",question:"Qual é o valor de x que torna a receita máxima?",options:["5","10","20","30"],answer:1,explanation:"Resolvendo −200x + 2000 = 0, obtemos x = 10."},
    {id:"q16",category:"Otimização",question:"Se x = 10, qual é o preço final de cada bilhete?",options:["10 €","20 €","30 €","40 €"],answer:2,explanation:"P(10) = 20 + 10 = 30 €."},
    {id:"q17",category:"Otimização",question:"Qual é a receita máxima prevista pelo modelo?",options:["80 000 €","85 000 €","90 000 €","100 000 €"],answer:2,explanation:"Aos 30 €, vendem-se 3 000 bilhetes: 30 × 3 000 = 90 000 €."},
    {id:"q18",category:"Otimização",question:"Quantos bilhetes são vendidos no cenário de receita máxima?",options:["2 500","3 000","3 500","4 000"],answer:1,explanation:"No ponto ótimo x = 10, Q(10) = 3 000 bilhetes."},
    {id:"q19",category:"Interpretação",question:"Porque é que a função receita tem um máximo?",options:["Porque é uma função quadrática com concavidade voltada para baixo","Porque a quantidade é sempre constante","Porque o preço nunca varia","Porque a derivada é sempre positiva"],answer:0,explanation:"O coeficiente de x² é negativo (−100), pelo que a parábola abre para baixo e tem um máximo."},
    {id:"q20",category:"Interpretação",question:"O que representa o vértice da parábola da receita?",options:["A receita mínima","O preço inicial","O ponto de receita máxima neste modelo","A quantidade inicial"],answer:2,explanation:"Como a parábola tem concavidade voltada para baixo, o vértice corresponde ao máximo da receita."},
    {id:"q21",category:"Aplicação",question:"Qual é a receita se o preço for 20 € e forem vendidos 4 000 bilhetes?",options:["60 000 €","70 000 €","80 000 €","90 000 €"],answer:2,explanation:"20 × 4 000 = 80 000 €."},
    {id:"q22",category:"Aplicação",question:"Se o preço for 40 €, qual é a quantidade prevista pelo modelo?",options:["1 000","2 000","3 000","4 000"],answer:1,explanation:"Um preço de 40 € corresponde a x = 20. Q(20) = 4000 − 2000 = 2 000."},
    {id:"q23",category:"Aplicação",question:"Com preço de 40 € e 2 000 bilhetes vendidos, qual é a receita?",options:["60 000 €","70 000 €","80 000 €","90 000 €"],answer:2,explanation:"40 × 2 000 = 80 000 €."},
    {id:"q24",category:"Conclusão",question:"Qual é a melhor conclusão para o modelo estudado?",options:["Aumentar sempre o preço aumenta a receita","O preço de 20 € garante a receita máxima","O preço de 30 € maximiza a receita estimada","Vender menos bilhetes significa sempre ganhar mais"],answer:2,explanation:"O modelo indica um máximo de 90 000 € quando o preço é 30 € e a quantidade é 3 000."}
  ];

  const $ = (id) => document.getElementById(id);
  let round = [];
  let current = 0;
  let score = 0;
  let locked = false;

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadPreviousIds() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) { return []; }
  }

  function createRound() {
    const previousIds = loadPreviousIds();
    let available = questionBank.filter(q => !previousIds.includes(q.id));
    if (available.length < QUESTIONS_PER_ROUND) available = questionBank;
    const selected = shuffle(available).slice(0, QUESTIONS_PER_ROUND);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selected.map(q => q.id)));
    return selected;
  }

  function renderQuestion() {
    locked = false;
    const q = round[current];
    $("questionCounter").textContent = `PERGUNTA ${current + 1} DE ${QUESTIONS_PER_ROUND}`;
    $("scoreCounter").textContent = `${score} ${score === 1 ? "PONTO" : "PONTOS"}`;
    $("questionNumber").textContent = String(current + 1).padStart(2, "0");
    $("questionCategory").textContent = q.category.toUpperCase();
    $("questionText").textContent = q.question;
    $("progressFill").style.width = `${(current / QUESTIONS_PER_ROUND) * 100}%`;
    $("feedback").hidden = true;
    $("feedback").className = "feedback";
    $("nextButton").disabled = true;
    $("nextButton").innerHTML = current === QUESTIONS_PER_ROUND - 1
      ? 'Ver resultados <i class="fa-solid fa-flag-checkered"></i>'
      : 'Próxima pergunta <i class="fa-solid fa-arrow-right"></i>';

    const grid = $("answersGrid");
    grid.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    q.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-option";
      button.innerHTML = `<span class="answer-letter">${letters[index]}</span><span class="answer-label"></span>`;
      button.querySelector(".answer-label").textContent = option;
      button.addEventListener("click", () => chooseAnswer(index));
      grid.appendChild(button);
    });
  }

  function chooseAnswer(selected) {
    if (locked) return;
    locked = true;
    const q = round[current];
    const buttons = [...$("answersGrid").querySelectorAll("button")];
    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === q.answer) button.classList.add("correct");
      if (index === selected && selected !== q.answer) button.classList.add("incorrect");
    });
    const correct = selected === q.answer;
    if (correct) score++;
    $("scoreCounter").textContent = `${score} ${score === 1 ? "PONTO" : "PONTOS"}`;
    const feedback = $("feedback");
    feedback.hidden = false;
    feedback.className = `feedback ${correct ? "good" : "bad"}`;
    const heading = document.createElement("strong");
    heading.textContent = correct ? "Muito bem! Resposta certa." : "Não é essa a resposta.";
    feedback.replaceChildren(heading, document.createTextNode(q.explanation));
    $("nextButton").disabled = false;
    $("progressFill").style.width = `${((current + 1) / QUESTIONS_PER_ROUND) * 100}%`;
  }

  function showResults() {
    $("quizActive").hidden = true;
    $("resultsScreen").hidden = false;
    const percent = Math.round((score / QUESTIONS_PER_ROUND) * 100);
    $("finalScore").textContent = `${score}/${QUESTIONS_PER_ROUND}`;
    $("finalPercent").textContent = `${percent}% de aproveitamento`;
    $("finalProgressFill").style.width = `${percent}%`;
    let title = "Continua a praticar!";
    let message = "Rever o modelo e experimentar novamente vai ajudar-te a consolidar os conceitos.";
    if (score >= 9) { title = "Excelente trabalho!"; message = "Dominas muito bem o modelo matemático e a otimização da receita."; }
    else if (score >= 7) { title = "Muito bom!"; message = "Tens uma boa compreensão do problema. Estás quase a dominar todos os conceitos."; }
    else if (score >= 5) { title = "Bom esforço!"; message = "Já tens algumas bases. Revê as perguntas e volta a tentar."; }
    $("finalTitle").textContent = title;
    $("finalMessage").textContent = message;
  }

  function startRound() {
    round = createRound();
    current = 0;
    score = 0;
    $("quizActive").hidden = false;
    $("resultsScreen").hidden = true;
    renderQuestion();
  }

  $("nextButton").addEventListener("click", () => {
    if (!locked) return;
    if (current < QUESTIONS_PER_ROUND - 1) {
      current++;
      renderQuestion();
    } else showResults();
  });
  $("restartButton").addEventListener("click", startRound);
  startRound();
})();
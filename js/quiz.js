/* FESTIVALSIM — banco de perguntas e motor do quiz */
(() => {
  "use strict";
  const QUESTIONS_PER_ROUND = 10;
  const ROUND_KEY = "festivalsim-previous-round-v3";
  const BEST_KEY = "festivalsim-best-score-v3";
  const questionBank = [{"id": "q01", "category": "Fundamentos", "question": "Qual é o preço inicial de cada bilhete?", "options": ["15 €", "20 €", "25 €", "30 €"], "answer": 1, "explanation": "O modelo começa com um preço inicial de 20 € por bilhete."}, {"id": "q02", "category": "Fundamentos", "question": "Quantos bilhetes se estimam vender ao preço inicial?", "options": ["2 000", "3 000", "4 000", "5 000"], "answer": 2, "explanation": "A quantidade inicial definida no modelo é de 4 000 bilhetes."}, {"id": "q03", "category": "Fundamentos", "question": "Por cada euro adicional, quantos bilhetes deixam de ser procurados?", "options": ["50", "100", "150", "200"], "answer": 1, "explanation": "A quantidade diminui 100 bilhetes por cada euro de aumento."}, {"id": "q04", "category": "Variáveis", "question": "O que representa x neste problema?", "options": ["O número de bilhetes", "A receita total", "O aumento do preço em euros", "O preço em cêntimos"], "answer": 2, "explanation": "x representa o aumento, em euros, relativamente ao preço inicial de 20 €."}, {"id": "q05", "category": "Função preço", "question": "Qual é a expressão da função preço?", "options": ["P(x) = 20 − x", "P(x) = 4000 + x", "P(x) = 20 + x", "P(x) = 100x"], "answer": 2, "explanation": "O preço final é o preço inicial mais o aumento: P(x) = 20 + x."}, {"id": "q06", "category": "Função quantidade", "question": "Qual é a expressão da quantidade de bilhetes?", "options": ["Q(x) = 4000 − 100x", "Q(x) = 4000 + 100x", "Q(x) = 100x − 20", "Q(x) = 20 + 4000x"], "answer": 0, "explanation": "Partimos de 4 000 bilhetes e retiramos 100 por cada euro de aumento."}, {"id": "q07", "category": "Função quantidade", "question": "Se x = 5, quantos bilhetes se estimam vender?", "options": ["3 000", "3 500", "3 900", "4 500"], "answer": 1, "explanation": "Q(5) = 4000 − 100 × 5 = 3 500 bilhetes."}, {"id": "q08", "category": "Função quantidade", "question": "Se x = 10, qual é a quantidade estimada?", "options": ["1 000", "2 000", "3 000", "4 000"], "answer": 2, "explanation": "Q(10) = 4000 − 100 × 10 = 3 000 bilhetes."}, {"id": "q09", "category": "Função receita", "question": "Como se calcula a receita total?", "options": ["Preço + quantidade", "Preço × quantidade", "Preço − quantidade", "Quantidade ÷ preço"], "answer": 1, "explanation": "A receita é o produto do preço de cada bilhete pela quantidade vendida."}, {"id": "q10", "category": "Função receita", "question": "Qual é a expressão inicial da função receita?", "options": ["R(x) = (20 + x) + (4000 − 100x)", "R(x) = (20 + x)(4000 − 100x)", "R(x) = 20x + 4000", "R(x) = 4000 − 100x"], "answer": 1, "explanation": "Multiplicamos a função preço pela função quantidade."}, {"id": "q11", "category": "Álgebra", "question": "Qual é a forma desenvolvida da função receita?", "options": ["−100x² + 2000x + 80000", "100x² − 2000x + 80000", "−100x² + 4000x + 20", "−200x² + 1000x + 80000"], "answer": 0, "explanation": "Ao desenvolver o produto, obtemos −100x² + 2000x + 80000."}, {"id": "q12", "category": "Álgebra", "question": "Qual é o coeficiente de x² na função receita?", "options": ["−200", "−100", "100", "2000"], "answer": 1, "explanation": "O coeficiente de x² é −100."}, {"id": "q13", "category": "Derivada", "question": "Qual é a derivada de R(x) = −100x² + 2000x + 80000?", "options": ["−100x + 2000", "−200x + 2000", "−200x² + 2000", "−100x² + 2000"], "answer": 1, "explanation": "A derivada de −100x² é −200x, a de 2000x é 2000 e a constante tem derivada zero."}, {"id": "q14", "category": "Derivada", "question": "Que equação resolvemos para encontrar o ponto crítico?", "options": ["R(x) = 0", "R'(x) = 0", "R''(x) = 0", "P(x) = Q(x)"], "answer": 1, "explanation": "Os pontos críticos interiores são encontrados igualando a derivada a zero."}, {"id": "q15", "category": "Otimização", "question": "Qual é o valor de x que maximiza a receita?", "options": ["5", "10", "20", "30"], "answer": 1, "explanation": "Resolvendo −200x + 2000 = 0, obtemos x = 10."}, {"id": "q16", "category": "Otimização", "question": "Se x = 10, qual é o preço final?", "options": ["10 €", "20 €", "30 €", "40 €"], "answer": 2, "explanation": "P(10) = 20 + 10 = 30 €."}, {"id": "q17", "category": "Otimização", "question": "Qual é a receita máxima prevista pelo modelo?", "options": ["80 000 €", "85 000 €", "90 000 €", "100 000 €"], "answer": 2, "explanation": "Aos 30 €, vendem-se 3 000 bilhetes: 30 × 3 000 = 90 000 €."}, {"id": "q18", "category": "Otimização", "question": "Quantos bilhetes são vendidos no cenário ótimo?", "options": ["2 500", "3 000", "3 500", "4 000"], "answer": 1, "explanation": "Q(10) = 3 000 bilhetes."}, {"id": "q19", "category": "Interpretação", "question": "Porque é que a função receita tem um máximo?", "options": ["É quadrática com concavidade voltada para baixo", "A quantidade é constante", "O preço nunca varia", "A derivada é sempre positiva"], "answer": 0, "explanation": "O coeficiente de x² é negativo, pelo que a parábola abre para baixo e tem um máximo."}, {"id": "q20", "category": "Interpretação", "question": "O que representa o vértice da parábola da receita?", "options": ["A receita mínima", "O preço inicial", "O ponto de receita máxima", "A quantidade inicial"], "answer": 2, "explanation": "Como a parábola abre para baixo, o vértice corresponde ao máximo."}, {"id": "q21", "category": "Aplicação", "question": "Qual é a receita ao preço de 20 € e 4 000 bilhetes?", "options": ["60 000 €", "70 000 €", "80 000 €", "90 000 €"], "answer": 2, "explanation": "20 × 4 000 = 80 000 €."}, {"id": "q22", "category": "Aplicação", "question": "Se o preço for 40 €, qual é a quantidade prevista?", "options": ["1 000", "2 000", "3 000", "4 000"], "answer": 1, "explanation": "Um preço de 40 € corresponde a x = 20. Q(20) = 2 000."}, {"id": "q23", "category": "Aplicação", "question": "Com preço de 40 € e 2 000 bilhetes, qual é a receita?", "options": ["60 000 €", "70 000 €", "80 000 €", "90 000 €"], "answer": 2, "explanation": "40 × 2 000 = 80 000 €."}, {"id": "q24", "category": "Conclusão", "question": "Qual é a melhor conclusão para o modelo?", "options": ["Aumentar sempre o preço aumenta a receita", "20 € garante a receita máxima", "30 € maximiza a receita estimada", "Vender menos bilhetes significa sempre ganhar mais"], "answer": 2, "explanation": "O preço de 30 € maximiza a receita prevista: 90 000 € com 3 000 bilhetes."}, {"id": "q25", "category": "Função preço", "question": "Se x = 0, qual é o preço do bilhete?", "options": ["0 €", "10 €", "20 €", "30 €"], "answer": 2, "explanation": "P(0) = 20 + 0 = 20 €, o preço inicial."}, {"id": "q26", "category": "Função quantidade", "question": "Qual é Q(0)?", "options": ["0", "100", "3 000", "4 000"], "answer": 3, "explanation": "Q(0) = 4000 − 100 × 0 = 4 000."}, {"id": "q27", "category": "Álgebra", "question": "Qual é o termo independente de R(x)?", "options": ["−100", "2000", "20", "80000"], "answer": 3, "explanation": "O termo independente da função desenvolvida é 80000."}, {"id": "q28", "category": "Derivada", "question": "Qual é o valor de R'(10)?", "options": ["−2000", "0", "1000", "2000"], "answer": 1, "explanation": "R'(10) = −200 × 10 + 2000 = 0."}, {"id": "q29", "category": "Derivada", "question": "Qual é a derivada de uma constante?", "options": ["A própria constante", "1", "0", "Depende de x"], "answer": 2, "explanation": "A derivada de uma constante é zero."}, {"id": "q30", "category": "Otimização", "question": "O que indica R'(x) = 0 no ponto encontrado?", "options": ["A receita é necessariamente zero", "A inclinação da função é zero", "A quantidade é zero", "O preço é 20 €"], "answer": 1, "explanation": "Num ponto estacionário, a derivada é zero e a tangente ao gráfico é horizontal."}, {"id": "q31", "category": "Otimização", "question": "Quanto aumenta o preço no cenário ótimo?", "options": ["5 €", "10 €", "20 €", "30 €"], "answer": 1, "explanation": "x = 10 representa um aumento de 10 € face ao preço inicial."}, {"id": "q32", "category": "Interpretação", "question": "O que acontece à quantidade quando o preço aumenta neste modelo?", "options": ["Aumenta 100", "Diminui 100 por euro", "Mantém-se constante", "Duplica"], "answer": 1, "explanation": "A função Q(x) tem declive −100: perde 100 bilhetes por cada euro adicional."}, {"id": "q33", "category": "Interpretação", "question": "Qual é a concavidade do gráfico da receita?", "options": ["Voltada para cima", "Voltada para baixo", "Uma reta crescente", "Uma reta horizontal"], "answer": 1, "explanation": "O coeficiente quadrático −100 é negativo, logo a parábola tem concavidade voltada para baixo."}, {"id": "q34", "category": "Interpretação", "question": "Se a receita for inferior a 90 000 €, o que podemos concluir?", "options": ["É superior ao máximo", "É igual ao máximo", "Não atingiu o máximo do modelo", "A quantidade é necessariamente zero"], "answer": 2, "explanation": "A receita máxima do modelo é 90 000 €; qualquer valor inferior fica abaixo desse máximo."}, {"id": "q35", "category": "Aplicação", "question": "Qual é a receita no cenário inicial?", "options": ["20 000 €", "40 000 €", "80 000 €", "90 000 €"], "answer": 2, "explanation": "No preço inicial, a receita é 20 × 4 000 = 80 000 €."}, {"id": "q36", "category": "Aplicação", "question": "Se x = 15, qual é o preço?", "options": ["25 €", "30 €", "35 €", "40 €"], "answer": 2, "explanation": "P(15) = 20 + 15 = 35 €."}, {"id": "q37", "category": "Aplicação", "question": "Se x = 15, quantos bilhetes são previstos?", "options": ["1 500", "2 000", "2 500", "3 500"], "answer": 2, "explanation": "Q(15) = 4000 − 1500 = 2 500 bilhetes."}, {"id": "q38", "category": "Aplicação", "question": "Para x = 15, qual é a receita?", "options": ["75 000 €", "80 000 €", "87 500 €", "90 000 €"], "answer": 2, "explanation": "O preço é 35 € e a quantidade 2 500; 35 × 2 500 = 87 500 €."}, {"id": "q39", "category": "Conceitos", "question": "Qual é a variável dependente na função receita?", "options": ["x", "R(x)", "O número 20", "O número 100"], "answer": 1, "explanation": "A receita R(x) depende do valor escolhido para x."}, {"id": "q40", "category": "Conceitos", "question": "Que informação fornece o modelo Q(x) = 4000 − 100x?", "options": ["O preço final", "A receita máxima", "A quantidade estimada em função do aumento do preço", "A derivada da receita"], "answer": 2, "explanation": "A função Q associa a cada aumento x a quantidade estimada de bilhetes vendidos."}];

  const $ = id => document.getElementById(id);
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
  function readStorage(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value === null ? fallback : value;
    } catch (_) { return fallback; }
  }
  function createRound() {
    const previousIds = readStorage(ROUND_KEY, []);
    let pool = questionBank.filter(question => !previousIds.includes(question.id));
    if (pool.length < QUESTIONS_PER_ROUND) pool = questionBank;
    const selected = shuffle(pool).slice(0, QUESTIONS_PER_ROUND);
    try { localStorage.setItem(ROUND_KEY, JSON.stringify(selected.map(q => q.id))); }
    catch (_) { /* O quiz continua funcional sem armazenamento. */ }
    return selected;
  }
  function renderQuestion() {
    locked = false;
    const question = round[current];
    $("questionCounter").textContent = `PERGUNTA ${current + 1} DE ${QUESTIONS_PER_ROUND}`;
    $("scoreCounter").textContent = `${score} ${score === 1 ? "PONTO" : "PONTOS"}`;
    $("questionNumber").textContent = String(current + 1).padStart(2, "0");
    $("questionCategory").textContent = question.category.toUpperCase();
    $("questionText").textContent = question.question;
    $("progressFill").style.width = `${(current / QUESTIONS_PER_ROUND) * 100}%`;
    $("progressFill").parentElement.setAttribute("aria-valuenow", String(current));
    $("feedback").hidden = true;
    $("feedback").className = "feedback";
    $("nextButton").disabled = true;
    $("nextButton").innerHTML = current === QUESTIONS_PER_ROUND - 1
      ? 'Ver resultados <i class="fa-solid fa-flag-checkered ms-2"></i>'
      : 'Próxima pergunta <i class="fa-solid fa-arrow-right ms-2"></i>';

    const grid = $("answersGrid");
    grid.replaceChildren();
    const letters = ["A", "B", "C", "D"];
    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-option";
      const letter = document.createElement("span");
      letter.className = "answer-letter";
      letter.textContent = letters[index];
      const label = document.createElement("span");
      label.textContent = option;
      button.append(letter, label);
      button.addEventListener("click", () => chooseAnswer(index));
      grid.appendChild(button);
    });
  }
  function chooseAnswer(selected) {
    if (locked) return;
    locked = true;
    const question = round[current];
    const buttons = [...$("answersGrid").querySelectorAll("button")];
    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === question.answer) button.classList.add("correct");
      if (index === selected && selected !== question.answer) button.classList.add("incorrect");
    });
    const correct = selected === question.answer;
    if (correct) score++;
    $("scoreCounter").textContent = `${score} ${score === 1 ? "PONTO" : "PONTOS"}`;
    const feedback = $("feedback");
    feedback.hidden = false;
    feedback.className = `feedback ${correct ? "good" : "bad"}`;
    const heading = document.createElement("strong");
    heading.textContent = correct ? "Muito bem! Resposta certa." : "Resposta incorreta.";
    feedback.replaceChildren(heading, document.createTextNode(question.explanation));
    $("nextButton").disabled = false;
    $("progressFill").style.width = `${((current + 1) / QUESTIONS_PER_ROUND) * 100}%`;
    $("progressFill").parentElement.setAttribute("aria-valuenow", String(current + 1));
  }
  function bestScore() {
    const stored = readStorage(BEST_KEY, null);
    return stored && Number.isFinite(stored.score) ? stored : null;
  }
  function showResults() {
    $("quizActive").hidden = true;
    $("resultsScreen").hidden = false;
    const percent = Math.round(score / QUESTIONS_PER_ROUND * 100);
    $("finalScore").textContent = `${score}/${QUESTIONS_PER_ROUND}`;
    $("finalPercent").textContent = `${percent}% de aproveitamento`;
    $("finalProgressFill").style.width = `${percent}%`;
    let title = "Continua a praticar!";
    let message = "Rever o modelo e experimentar novamente vai ajudar-te a consolidar os conceitos.";
    if (score >= 9) { title = "Excelente trabalho!"; message = "Dominas muito bem o modelo matemático e a otimização da receita."; }
    else if (score >= 7) { title = "Muito bom!"; message = "Tens uma boa compreensão do problema e dos conceitos principais."; }
    else if (score >= 5) { title = "Bom esforço!"; message = "Já tens algumas bases. Revê as explicações e volta a tentar."; }
    $("finalTitle").textContent = title;
    $("finalMessage").textContent = message;

    const previousBest = bestScore();
    if (!previousBest || score > previousBest.score) {
      try { localStorage.setItem(BEST_KEY, JSON.stringify({ score, percent, date: new Date().toISOString() })); }
      catch (_) { /* Sem armazenamento disponível. */ }
    }
    const best = bestScore();
    $("bestScore").textContent = best
      ? `Melhor resultado guardado: ${best.score}/10 (${best.percent}%).`
      : "O navegador não permitiu guardar o melhor resultado.";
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
    if (current < QUESTIONS_PER_ROUND - 1) { current++; renderQuestion(); }
    else showResults();
  });
  $("restartButton").addEventListener("click", startRound);
  $("currentYear").textContent = String(new Date().getFullYear());
  startRound();
})();

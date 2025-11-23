// Assume que bancoDeQuestoes já contém as 70 questões
let questoesSelecionadas = [];

const quizContainer = document.getElementById("quiz");
const submitButton = document.getElementById("submit");
const resultadoContainer = document.getElementById("resultado");
const quantidadeSelect = document.getElementById("quantidade");

function sortearQuestoes(qtd) {
  const copia = [...bancoDeQuestoes];
  const selecionadas = [];

  while (selecionadas.length < qtd) {
    const indice = Math.floor(Math.random() * copia.length);
    selecionadas.push(copia.splice(indice, 1)[0]);
  }

  return selecionadas;
}

function carregarQuiz() {
  const qtdSelecionada = parseInt(quantidadeSelect.value);

  questoesSelecionadas = sortearQuestoes(qtdSelecionada);

  const output = [];

  questoesSelecionadas.forEach((questao, numero) => {
    const alternativas = questao.alternativas.map((alternativa, index) => {
      return `<label class="alternativa">
                <input type="radio" name="questao${numero}" value="${index}">
                ${alternativa}
              </label>`;
    });

    output.push(
      `<div class="question-container">
         <div class="question">${questao.pergunta}</div>
         <div class="alternativas">${alternativas.join("")}</div>
       </div>`
    );
  });

  quizContainer.innerHTML = output.join("");
  resultadoContainer.innerHTML = "";
}

function mostrarResultado() {
  const respostas = quizContainer.querySelectorAll("input[type=radio]:checked");
  let acertos = 0;
  let gabaritoOutput = [];

  questoesSelecionadas.forEach((questao, numero) => {
    const respostaUsuario = respostas[numero] ? parseInt(respostas[numero].value) : -1;
    const acertou = respostaUsuario === questao.correta;

    if (acertou) acertos++;

    gabaritoOutput.push(
      `<div class="gabarito">
        <strong>${questao.pergunta}</strong><br>
        ${
          acertou
            ? `✅ Resposta correta: ${questao.alternativas[questao.correta]}`
            : `❌ Você escolheu: ${
                respostaUsuario >= 0
                  ? questao.alternativas[respostaUsuario]
                  : "Nenhuma"
              }<br>
               ✅ Resposta correta: ${questao.alternativas[questao.correta]}`
        }
        <br>📖 Explicação: ${questao.explicacao}
      </div>`
    );
  });

  resultadoContainer.innerHTML = `
    <h2>Você acertou ${acertos} de ${questoesSelecionadas.length}</h2>
    ${gabaritoOutput.join("")}
  `;
}

quantidadeSelect.addEventListener("change", carregarQuiz);
submitButton.addEventListener("click", mostrarResultado);

carregarQuiz();

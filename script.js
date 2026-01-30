// ===== CAPTURA DOS ELEMENTOS =====

// Inputs
const inputAmount = document.querySelector(".input-group:nth-child(1) input");
const inputMin = document.querySelector(".input-group:nth-child(2) input");
const inputMax = document.querySelector(".input-group:nth-child(3) input");

// Checkbox
const checkboxNoRepeat = document.querySelector(".checkbox input");

// Botões
const btnSortear = document.getElementById("btnSortear");
const btnAgain = document.getElementById("btnAgain");

// Estados do card
const cardDraw = document.querySelector(".card-draw");
const cardResult = document.querySelector(".card-result");

// Área dos números
const resultNumbers = document.querySelector(".result-numbers");

// ===== LÓGICA DO SORTEIO =====
btnSortear.addEventListener("click", () => {
  const amount = Number(inputAmount.value);
  const min = Number(inputMin.value);
  const max = Number(inputMax.value);
  const noRepeat = checkboxNoRepeat.checked;

  // Validações básicas
  if (!amount || !min || !max) {
    alert("Preencha todos os campos.");
    return;
  }

  if (max <= min) {
    alert("O valor máximo deve ser maior que o mínimo.");
    return;
  }

  // Sorteio (simples por enquanto)
  const numbers = [];
  const intervaloDisponivel = max - min + 1;

  if (noRepeat && amount > intervaloDisponivel) {
    alert("A quantidade de números é maior que o intervalo disponível.");
    return;
  }

  while (numbers.length < amount) {
    const random = Math.floor(Math.random() * (max - min + 1)) + min;

    if (noRepeat) {
      // só adiciona se ainda não existir
      if (!numbers.includes(random)) {
        numbers.push(random);
      }
    } else {
      // permite repetição
      numbers.push(random);
    }
  }

  // Mostrar resultado
  showResult(numbers);
});

function showResult(numbers) {
  resultNumbers.innerHTML = "";

  numbers.forEach((number) => {
    const span = document.createElement("span");
    span.classList.add("number");
    span.textContent = number;
    resultNumbers.appendChild(span);
  });

  // Troca de estado do card
  cardDraw.classList.remove("active");
  cardResult.classList.add("active");
}

btnAgain.addEventListener("click", () => {
  cardResult.classList.remove("active");
  cardDraw.classList.add("active");
  resultNumbers.innerHTML = "";
});

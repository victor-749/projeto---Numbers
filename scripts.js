// função pra gerar um número aleatório
function numberGenerator(min, max) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}
// captura o input de permitir números duplicados
const enableDuplicate = document.getElementById("enable-duplicate");
let duplicateNumbers = true;

enableDuplicate.addEventListener("click", function () {
	enableDuplicate.classList.toggle("on");
	if (enableDuplicate.classList.contains("on")) {
		duplicateNumbers = false;
		console.log(duplicateNumbers);
	} else {
		duplicateNumbers = true;
		console.log(duplicateNumbers);
		return;
	}
});

// captura os dados dos inputs

const shuffleButton = document.getElementById("shuffle-button");
shuffleButton.addEventListener("click", function shuffle() {
	const amount = parseInt(document.getElementById("shuffle-size").value);
	const min = parseInt(document.getElementById("shuffle-min").value);
	const max = parseInt(document.getElementById("shuffle-max").value);
	const resultDisplay = document.getElementById("results-display");

	// validações de segurança

	if (min >= max) {
		resultDisplay.innerHTML =
			"<span class='error-message'>O número inicial deve ser menor que o máximo, favor inserir um número válido</span>";
		console.log("erro");
		return;
	}

	if (amount <= 0) {
		resultDisplay.innerHTML =
			"<span class='error-message'>A quantidade de números deve ser ao menos 1. Por favor, insira um número válido</span>";
		return;
	}

	const availableAmount = max - min + 1;
	if ((duplicateNumbers = false && amount > availableAmount)) {
		resultDisplay.innerHTML =
			"<span class='error-message'>A quantidade de números sorteados precisa ser maior que o intervalo mínimo/máximo para que os números não se repitam</span>";
		return;
	}



	// lógica do sorteio
	const shuffledNumbers = [];
	

	while (shuffledNumbers.length < amount) {
		const randomNumber = numberGenerator(min, max);

		if ((duplicateNumbers = false)) {
			// se permite repetir, adiciona direto
			shuffledNumbers.push(randomNumber);
		} else {
			// caso contrário, verifica se o número já está no array
			if (!shuffledNumbers.includes(randomNumber)) {
				shuffledNumbers.push(randomNumber);
			}
		}
		shuffledNumbers.sort((a, b) => a - b);
		const number = document.createElement("span");
		number.classList.add("result");
		number.innerText = randomNumber;
		resultDisplay.appendChild(number);
	}

	// exibindo os resultados (de forma ordenada)
});

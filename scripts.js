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

// função que impede alterar valores com rolagem do mouse (scroll)
const shuffleOption = document.querySelectorAll('input[type="number"]');
shuffleOption.forEach((input) => {
	input.addEventListener("wheel", function () {
		this.blur();
	});
});

// função que apaga o valor inicial do input ao digitar
shuffleOption.forEach((input) => {
	input.addEventListener("focus", function () {
		// O setTimeout garante que a seleção ocorra logo após o navegador renderizar o foco
		setTimeout(() => {
			this.select();
		}, 0);
	});
});

const shuffleSection = document.getElementById("shuffle");
const shuffleResults = document.getElementById("shuffle-results");
const resultDisplay = document.getElementById("results-display");
const shuffleButton = document.getElementById("shuffle-button");
const again = document.getElementById("again");
const againButton = document.getElementById("again-button");
const buttons = [shuffleButton, againButton];

const errorMessage = document.createElement("span");

buttons.forEach((button) => {
	button.addEventListener("click", async function shuffle() {
		const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
		// limpa o campo de resultado ao iniciar a função
		resultDisplay.replaceChildren();
		again.classList.remove("visible");

		// captura os dados dos inputs
		const amount = parseInt(document.getElementById("shuffle-size").value);
		const min = parseInt(document.getElementById("shuffle-min").value);
		const max = parseInt(document.getElementById("shuffle-max").value);

		// validações de segurança

		if (min >= max) {
			errorMessage.classList.add("error-message");
			errorMessage.innerText =
				"O número inicial deve ser menor que o máximo, favor inserir um número válido";
			shuffleSection.appendChild(errorMessage);

			return;
		}

		if (amount <= 0) {
			errorMessage.classList.add("error-message");
			errorMessage.innerText =
				"A quantidade de números sorteados deve ser maior que 0. Favor inserir um número válido";
			shuffleSection.appendChild(errorMessage);
			return;
		}

		const availableAmount = max - min + 1;
		if (!duplicateNumbers && amount > availableAmount) {
			errorMessage.classList.add("error-message");
			errorMessage.innerText =
				"A quantidade de números sorteados precisa ser maior que o intervalo mínimo/máximo para que os números não se repitam";
			shuffleSection.appendChild(errorMessage);
			return;
		}

		// torna a seção shuffle invisível durante o sorteio
		shuffleSection.classList.remove("visible");
		shuffleResults.classList.add("visible");

		// lógica do sorteio
		let shuffledNumbers = [];

		while (shuffledNumbers.length < amount) {
			const randomNumber = numberGenerator(min, max);

			if (duplicateNumbers) {
				// se permite repetir, adiciona direto
				shuffledNumbers.push(randomNumber);
			} else {
				// caso contrário, verifica se o número já está no array
				if (!shuffledNumbers.includes(randomNumber)) {
					shuffledNumbers.push(randomNumber);
				} else {
					continue;
				}
			}
			shuffledNumbers.sort((a, b) => a - b);

			const number = document.createElement("span");
			number.classList.add("result");
			number.innerText = randomNumber;
			resultDisplay.appendChild(number);

			await wait(4000);
		}

		again.classList.add("visible");
	});
});

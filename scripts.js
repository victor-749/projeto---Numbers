const repeatButton = document.getElementById("shuffle-repeat-toggle");
repeatButton.addEventListener("click", function (event) {
	event.preventDefault();
	repeatButton.classList.toggle("on");
});
repeatButton.focus();
repeatButton.setSelectionRange(start, end);

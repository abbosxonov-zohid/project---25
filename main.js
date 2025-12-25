const rollBtn = document.getElementById("rollBtn");
const diceEl = document.getElementById("dice");
const resultEl = document.getElementById("result");

const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

rollBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * 6);
  diceEl.textContent = diceFaces[randomIndex];
  resultEl.textContent = `You rolled: ${randomIndex + 1}`;
});

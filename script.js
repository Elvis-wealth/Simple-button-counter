const counter = document.getElementById("count");
const btn = document.getElementById("increment");

let count = 0;
btn.addEventListener("click", () => {
  count++;
  counter.textContent = count;
});

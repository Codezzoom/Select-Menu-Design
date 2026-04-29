const arrowImage = document.getElementById("arrowImage");
const options = document.querySelector(".options");
const input = document.querySelector("input");
const ul = document.querySelector("ul");
let show = false;

arrowImage.addEventListener("click", () => {
  arrowImage.classList.toggle("rotateIcon");
  show = !show;

  if (show) {
    options.style.display = "block";
  } else {
    options.style.display = "none";
  }
});

ul.addEventListener("click", (e) => {
  input.value = e.target.innerText;
});

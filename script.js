const slider = document.querySelector(".slider");
const dots = document.querySelectorAll(".dots span");

function goPage(index) {
  slider.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

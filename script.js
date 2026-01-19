let current = 1;

function showSlide(n) {
  document.querySelectorAll(".slide").forEach(slide => {
    slide.classList.remove("active");
  });
  document.getElementById("slide" + n).classList.add("active");
}

function nextSlide() {
  current++;
  showSlide(current);
}

function openEnvelope() {
  document.querySelector(".envelope").classList.add("open");
  setTimeout(() => {
    nextSlide();
  }, 1200);
}

function cutCake() {
  document.querySelector(".cake").classList.add("cut");
  setTimeout(() => {
    nextSlide();
  }, 1200);
}

function restart() {
  current = 1;
  showSlide(current);
}

showSlide(current);
// 🎂 Countdown Target
const birthdayDate = new Date("February 20, 2026 00:00:00").getTime();

const countdownFunction = setInterval(() => {

  const now = new Date().getTime();
  const distance = birthdayDate - now;

  if (distance <= 0) {
    clearInterval(countdownFunction);

    document.getElementById("countdown").style.display = "none";
    document.getElementById("lockCard").style.display = "none";

    const message = document.getElementById("birthdayMessage");
    message.style.display = "block";
    message.style.fontSize = "60px";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;

}, 1000);


// 🔐 Passcode Check (200203)
function checkPassword() {
  const inputs = document.querySelectorAll(".otp-input");
  let enteredCode = "";

  inputs.forEach(input => {
    enteredCode += input.value;
  });

  if (enteredCode === "200203") {
  document.getElementById("errorMessage").textContent = "Access Granted 🎀";
  
  setTimeout(() => {
    window.location.href = "birthday.html";
  }, 800);
}
}


// Auto move between inputs
const otpInputs = document.querySelectorAll(".otp-input");

otpInputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    if (input.value.length === 1 && index < otpInputs.length - 1) {
      otpInputs[index + 1].focus();
    }
  });
});
// 🎂 Floating Birthday Cakes

function createCake() {
  const cake = document.createElement("div");
  cake.classList.add("cake");
  cake.innerHTML = "🎂";

  // Random horizontal position
  cake.style.left = Math.random() * 100 + "vw";

  // Random animation duration
  const duration = Math.random() * 5 + 5;
  cake.style.animationDuration = duration + "s";

  // Random size variation
  cake.style.fontSize = Math.random() * 20 + 25 + "px";

  document.body.appendChild(cake);

  // Remove after animation
  setTimeout(() => {
    cake.remove();
  }, duration * 1000);
}

// Create cakes repeatedly
setInterval(createCake, 800);
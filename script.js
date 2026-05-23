// ---------- Dynamic Greeting ----------
function setGreeting() {
  const greetingElement = document.getElementById("greeting");

  if (!greetingElement) return;

  const hour = new Date().getHours();
  let message = "";

  if (hour < 12) {
    message = "Good Morning, have a good day ☀️";
  } else if (hour < 18) {
    message = "Good Afternoon, have a good day 🌤️";
  } else {
    message = "Good Evening, enjoy your time 🌙";
  }

  greetingElement.textContent = message;
}


// ---------- Gallery Modal ----------
function openImage(img) {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");

  if (!modal || !modalImg) return;

  modal.style.display = "flex";
  modalImg.src = img.src;
  modalImg.alt = img.alt;
}

function closeModal() {
  const modal = document.getElementById("imageModal");
  if (modal) {
    modal.style.display = "none";
  }
}


// ---------- Contact Form Validation + Captcha ----------
let captchaNum1 = 0;
let captchaNum2 = 0;

function generateCaptcha() {
  const captchaQuestion = document.getElementById("captcha-question");

  if (!captchaQuestion) return;

  captchaNum1 = Math.floor(Math.random() * 10) + 1;
  captchaNum2 = Math.floor(Math.random() * 10) + 1;

  captchaQuestion.textContent = `Captcha: What is ${captchaNum1} + ${captchaNum2}?`;
}

function validateForm(event) {
  event.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const captcha = document.getElementById("captcha");
  const formMessage = document.getElementById("form-message");

  if (!name || !email || !subject || !message || !captcha || !formMessage) return;

  const nameValue = name.value.trim();
  const emailValue = email.value.trim();
  const subjectValue = subject.value.trim();
  const messageValue = message.value.trim();
  const captchaValue = captcha.value.trim();

  formMessage.className = "form-popup show error";

  if (nameValue === "") {
    formMessage.textContent = "Please fill in the Name field first.";
    name.focus();
    return;
  }

  if (emailValue === "") {
    formMessage.textContent = "Please fill in the Email field.";
    email.focus();
    return;
  }

  if (!emailValue.includes("@") || !emailValue.includes(".")) {
    formMessage.textContent = "Please enter a valid email address.";
    email.focus();
    return;
  }

  if (subjectValue === "") {
    formMessage.textContent = "Please fill in the Subject field.";
    subject.focus();
    return;
  }

  if (messageValue === "") {
    formMessage.textContent = "Please fill in the Message field.";
    message.focus();
    return;
  }

  if (captchaValue === "") {
    formMessage.textContent = "Please answer the captcha question.";
    captcha.focus();
    return;
  }

  if (parseInt(captchaValue) !== captchaNum1 + captchaNum2) {
    formMessage.textContent = "Incorrect captcha answer. Please try again.";
    captcha.value = "";
    captcha.focus();
    generateCaptcha();
    return;
  }

  formMessage.className = "form-popup show success";
  formMessage.textContent = "Message sent successfully!";

  document.getElementById("contactForm").reset();
  generateCaptcha();
}

// ---------- Page Load ----------
window.onload = function () {
  setGreeting();
  generateCaptcha();
};
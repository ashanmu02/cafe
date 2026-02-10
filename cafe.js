// NAV TOGGLE
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  nav.classList.toggle('show');
});

// SCROLL REVEAL
const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
  reveals.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.classList.add('active');
    }
  });
});

// FORM VALIDATION
const form = document.getElementById('reserveForm');
const error = document.querySelector('.error');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  if (name === "" || email === "" || date === "" || time === "") {
    error.textContent = "All fields are required!";
  } else {
    error.textContent = "";
    alert("Reservation Successful!");
    form.reset();
  }
});

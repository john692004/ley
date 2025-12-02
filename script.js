// Smooth Scrolling
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
    if (window.innerWidth <= 768) {
      document.querySelector('.nav-links').classList.remove('active');
    }
  });
});

// Mobile Menu Toggle
document.querySelector('.hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('active');
});

// Project Modal
const projects = {
  project1: {
    title: "Task Manager App",
    desc: "A responsive to-do list app with add, edit, delete, and local storage functionality.",
    tech: "HTML, CSS, JavaScript",
    link: "#"
  },
  project2: {
    title: "Weather Dashboard",
    desc: "Fetches real-time weather data using OpenWeather API with search and 5-day forecast.",
    tech: "HTML, CSS, JavaScript, API",
    link: "#"
  },
  project3: {
    title: "E-Commerce Landing Page",
    desc: "Fully responsive product showcase with cart simulation and smooth animations.",
    tech: "HTML, CSS, JavaScript",
    link: "#"
  }
};

function openModal(id) {
  const modal = document.getElementById('projectModal');
  const body = document.getElementById('modal-body');
  const project = projects[id];

  body.innerHTML = `
    <h3>${project.title}</h3>
    <p><strong>Description:</strong> ${project.desc}</p>
    <p><strong>Technologies:</strong> ${project.tech}</p>
    <a href="${project.link}" class="btn" target="_blank">View Live</a>
  `;
  modal.style.display = 'flex';
}

function closeModal() {
  document.getElementById('projectModal').style.display = 'none';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  const modal = document.getElementById('projectModal');
  if (e.target === modal) {
    closeModal();
  }
});

// Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  let valid = true;

  // Reset errors
  document.querySelectorAll('.error').forEach(err => err.textContent = '');

  if (name === '') {
    document.getElementById('nameError').textContent = 'Name is required';
    valid = false;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    document.getElementById('emailError').textContent = 'Valid email is required';
    valid = false;
  }

  if (message.length < 10) {
    document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
    valid = false;
  }

  if (valid) {
    document.getElementById('formMessage').style.color = 'green';
    document.getElementById('formMessage').textContent = 'Message sent successfully!';
    this.reset();
  } else {
    document.getElementById('formMessage').textContent = '';
  }
});
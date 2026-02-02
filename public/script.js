// Typewriter Effect
const typewriterEl = document.querySelector('.typewriter');
const text = typewriterEl.getAttribute('data-text');
let i = 0;

function typeWriter() {
  if (i < text.length) {
    typewriterEl.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}

// Particles Animation
function createParticles() {
  const particles = document.getElementById('particles');
  for (let i = 0; i < 100; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.background = 'rgba(0, 212, 255, 0.6)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`;
    particle.style.animationDelay = Math.random() * 4 + 's';
    particles.appendChild(particle);
  }
}

// Contact Form
document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    const result = await response.json();
    if (result.success) {
      alert('✅ Message sent! Check MongoDB Compass!');
      document.getElementById('contactForm').reset();
    }
  } catch (error) {
    alert('❌ Error sending message');
  }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(255,255,255,0.1)';
  } else {
    navbar.style.background = 'rgba(255,255,255,0.05)';
  }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Add CSS animations
  document.head.insertAdjacentHTML('beforeend', `
    <style>
      @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(180deg); }
      }
      .about-card, .project-card {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.6s ease;
      }
    </style>
  `);
  
  // Observe cards
  document.querySelectorAll('.about-card, .project-card').forEach(card => {
    observer.observe(card);
  });
  
  // Start typewriter after 500ms
  setTimeout(typeWriter, 500);
  
  // Create particles
  createParticles();
});

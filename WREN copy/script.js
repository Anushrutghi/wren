const slides = [...document.querySelectorAll('.slide')];
const dotsWrap = document.getElementById('heroDots');
const prevSlideBtn = document.getElementById('prevSlide');
const nextSlideBtn = document.getElementById('nextSlide');
let currentSlide = 0;
let autoSlide;

function renderDots() {
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'dot-btn touchable';
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    dotsWrap.appendChild(dot);
  });
}

function updateSlides() {
  slides.forEach((slide, index) => slide.classList.toggle('active', index === currentSlide));
  [...dotsWrap.children].forEach((dot, index) => dot.classList.toggle('active', index === currentSlide));
}

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  updateSlides();
}
function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }
function startAutoSlide() {
  clearInterval(autoSlide);
  autoSlide = setInterval(nextSlide, 5200);
}
renderDots();
updateSlides();
startAutoSlide();
nextSlideBtn.addEventListener('click', () => { nextSlide(); startAutoSlide(); });
prevSlideBtn.addEventListener('click', () => { prevSlide(); startAutoSlide(); });

const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
siteNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

const blogPosts = [
  {
    title: 'Community conservation campaign reaches more students',
    date: 'April 2026',
    tag: 'Awareness',
    text: 'A dynamic news card showing how WREN activities can be presented with fresher updates and stronger homepage storytelling.',
    link: '#contact'
  },
  {
    title: 'Wildlife research and monitoring spotlight',
    date: 'March 2026',
    tag: 'Research',
    text: 'This JavaScript-powered section can later load real reports, field notes, and event stories without changing the layout.',
    link: '#publications'
  },
  {
    title: 'Education and outreach activities open for volunteers',
    date: 'February 2026',
    tag: 'Volunteer',
    text: 'The redesign adds a direct path for students and supporters to engage with WREN through a clear volunteer experience.',
    link: '#volunteer'
  }
];

const blogContainer = document.getElementById('blogContainer');
blogPosts.forEach(post => {
  const article = document.createElement('article');
  article.className = 'card publication-card';
  article.innerHTML = `
    <span class="pill">${post.tag}</span>
    <h3>${post.title}</h3>
    <p><strong>${post.date}</strong></p>
    <p>${post.text}</p>
    <a href="${post.link}" class="text-link touchable">Read more</a>
  `;
  blogContainer.appendChild(article);
});

const amountButtons = document.querySelectorAll('.amount-btn');
const customAmount = document.getElementById('customAmount');
const donateNow = document.getElementById('donateNow');
const donationMessage = document.getElementById('donationMessage');
const qrModal = document.getElementById('qrModal');
const closeQrModal = document.getElementById('closeQrModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const qrAmountText = document.getElementById('qrAmountText');
let selectedAmount = 1000;

amountButtons.forEach(button => {
  button.addEventListener('click', () => {
    amountButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    selectedAmount = Number(button.dataset.amount);
    customAmount.value = '';
  });
});
customAmount.addEventListener('input', () => {
  amountButtons.forEach(btn => btn.classList.remove('active'));
  selectedAmount = Number(customAmount.value || 0);
});
function openQrModal() {
  qrAmountText.textContent = `Selected amount: NPR ${selectedAmount.toLocaleString()}`;
  qrModal.classList.add('open');
  qrModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function hideQrModal() {
  qrModal.classList.remove('open');
  qrModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

donateNow.addEventListener('click', () => {
  if (!selectedAmount || selectedAmount < 100) {
    donationMessage.textContent = 'Please choose or enter an amount of at least NPR 100.';
    donationMessage.style.color = '#b42318';
    return;
  }
  donationMessage.textContent = `Donation selected successfully. QR popup opened for NPR ${selectedAmount.toLocaleString()}.`;
  donationMessage.style.color = '#1f5c33';
  openQrModal();
});
closeQrModal.addEventListener('click', hideQrModal);
modalBackdrop.addEventListener('click', hideQrModal);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hideQrModal();
});

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
function clearErrors(form) {
  form.querySelectorAll('.error').forEach(error => error.textContent = '');
}
function setError(input, message) {
  const error = input.parentElement.querySelector('.error');
  if (error) error.textContent = message;
}
function validateForm(form, fields) {
  let valid = true;
  clearErrors(form);
  fields.forEach(field => {
    const input = form.querySelector(`[name="${field.name}"]`);
    const value = input.value.trim();
    if (field.required && !value) {
      setError(input, `${field.label} is required.`);
      valid = false;
      return;
    }
    if (field.type === 'email' && value && !validateEmail(value)) {
      setError(input, 'Enter a valid email address.');
      valid = false;
      return;
    }
    if (field.min && value.length < field.min) {
      setError(input, `${field.label} must be at least ${field.min} characters.`);
      valid = false;
    }
  });
  return valid;
}

const contactForm = document.getElementById('contactForm');
const contactMessage = document.getElementById('contactMessage');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const valid = validateForm(contactForm, [
    { name: 'name', label: 'Name', required: true, min: 2 },
    { name: 'email', label: 'Email', required: true, type: 'email' },
    { name: 'subject', label: 'Subject', required: true, min: 3 },
    { name: 'message', label: 'Message', required: true, min: 10 }
  ]);
  contactMessage.textContent = valid ? 'Message validated successfully. In a real site this would be sent to the server.' : '';
  if (valid) contactForm.reset();
});

const volunteerForm = document.getElementById('volunteerForm');
const volunteerMessage = document.getElementById('volunteerMessage');
volunteerForm.addEventListener('submit', event => {
  event.preventDefault();
  const valid = validateForm(volunteerForm, [
    { name: 'name', label: 'Full Name', required: true, min: 2 },
    { name: 'email', label: 'Email', required: true, type: 'email' },
    { name: 'interest', label: 'Area of Interest', required: true, min: 2 },
    { name: 'message', label: 'Message', required: true, min: 10 }
  ]);
  volunteerMessage.textContent = valid ? 'Volunteer form validated successfully. Thank you for your interest.' : '';
  if (valid) volunteerForm.reset();
});

const mapPins = document.querySelectorAll('.map-pin');
const mapInfo = document.getElementById('mapInfo');
mapPins.forEach(pin => {
  pin.addEventListener('click', () => {
    mapInfo.innerHTML = `<h3>${pin.dataset.region}</h3><p>${pin.dataset.detail}</p>`;
  });
});

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
revealItems.forEach(item => revealObserver.observe(item));

function drawImpactChart() {
  const canvas = document.getElementById('impactChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const data = [78, 92, 84, 66];
  const labels = ['Education', 'Research', 'Campaigns', 'Partnerships'];
  const colors = ['#2d7a46', '#4d8f57', '#79af6f', '#c8a63b'];
  const width = canvas.width;
  const height = canvas.height;
  const padding = 54;
  const chartHeight = height - padding * 2;
  const chartWidth = width - padding * 2;
  const barWidth = 120;
  const gap = (chartWidth - barWidth * data.length) / (data.length - 1);

  ctx.clearRect(0, 0, width, height);
  ctx.font = '14px Inter';
  ctx.fillStyle = '#5a7262';

  for (let i = 0; i <= 5; i++) {
    const y = padding + (chartHeight / 5) * i;
    ctx.strokeStyle = 'rgba(32, 102, 58, 0.10)';
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
    ctx.fillText(String(100 - i * 20), 16, y + 5);
  }

  data.forEach((value, index) => {
    const barHeight = (value / 100) * chartHeight;
    const x = padding + index * (barWidth + gap);
    const y = height - padding - barHeight;
    ctx.fillStyle = colors[index];
    ctx.fillRect(x, y, barWidth, barHeight);
    ctx.fillStyle = '#173321';
    ctx.fillText(`${value}%`, x + 40, y - 10);
    ctx.fillStyle = '#5a7262';
    ctx.fillText(labels[index], x + 18, height - 20);
  });
}

drawImpactChart();
window.addEventListener('resize', drawImpactChart);

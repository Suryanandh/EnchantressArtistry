// Smooth scroll for in-page links only
document.querySelectorAll('nav ul li a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    alert("Form submitted! We'll contact you shortly.");
    this.reset();
    // Hide the modal
    const modalEl = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
    if(modalEl) modalEl.hide();
  });
}


const images = [
  "assets/images/img1.jpg",
  "assets/images/img2.jpg",
  "assets/images/img3.jpg",
  "assets/images/img4.jpg",
  "assets/images/img5.jpg",
  "assets/images/img6.jpg",
  "assets/images/img7.jpg",
  "assets/images/img8.jpg"
];

let currentIndex = 0;

function openModal(index) {
  currentIndex = index;
  document.getElementById("modalImage").src = images[currentIndex];
  document.getElementById("imageModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("imageModal").style.display = "none";
}

function changeSlide(direction) {
  currentIndex += direction;
  if (currentIndex < 0) currentIndex = images.length - 1;
  if (currentIndex >= images.length) currentIndex = 0;
  document.getElementById("modalImage").src = images[currentIndex];
}

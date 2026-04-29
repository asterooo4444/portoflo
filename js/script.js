/* 
====================================================================
   THEME TOGGLE
==================================================================== 
*/
const themeButton = document.getElementById('theme-button');
const html = document.documentElement;
const icon = themeButton.querySelector('i');

// Check for saved user preference
const savedTheme = localStorage.getItem('selected-theme');
const savedIcon = localStorage.getItem('selected-icon');

// Apply saved theme if exists
if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
    if (savedIcon) {
        icon.className = savedIcon;
    }
} else {
    // Default is dark, so if no save, ensure we are clean (CSS defaults to dark)
    // But update icon to match default dark state (Sun icon to switch to light)
    icon.className = 'bx bx-sun';
}

themeButton.addEventListener('click', () => {
    // Toggle theme
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    
    // Toggle Icon
    if (newTheme === 'light') {
        icon.className = 'bx bx-moon';
    } else {
        icon.className = 'bx bx-sun';
    }

    // Save preference
    localStorage.setItem('selected-theme', newTheme);
    localStorage.setItem('selected-icon', icon.className);
});

/* 
====================================================================
   MOBILE MENU
==================================================================== 
*/
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/* 
====================================================================
   SCROLL SECTIONS ACTIVE LINK
==================================================================== 
*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100; // Offset for header
        const sectionId = current.getAttribute('id');
        const sectionLink = document.querySelector('.nav-menu a[href*=' + sectionId + ']');

        if (sectionLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                sectionLink.classList.add('active');
            } else {
                sectionLink.classList.remove('active');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);

/* 
====================================================================
   SCROLL REVEAL ANIMATION
==================================================================== 
*/
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

const revealSections = document.querySelectorAll('.section');
revealSections.forEach((section) => {
    observer.observe(section);
});

/* 
====================================================================
   BACK TO TOP BUTTON
==================================================================== 
*/
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* 
====================================================================
   CERTIFICATE MODAL
==================================================================== 
*/
const certModal = document.getElementById('certModal');
const modalImg = document.getElementById('modalImg');

function openCertModal(imgSrc) {
    modalImg.src = imgSrc;
    certModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Disable scroll
}

function closeCertModal() {
    certModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Enable scroll
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal.classList.contains('active')) {
        closeCertModal();
    }
});

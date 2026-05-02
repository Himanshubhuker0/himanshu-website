// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(5, 5, 5, 0.95)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(5, 5, 5, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

// Car Data for Modal
const carData = {
    1: {
        title: 'Silver Phantom',
        desc: 'The Silver Phantom represents the pinnacle of aerodynamic design and silent power. Engineered for those who demand absolute luxury without compromising on breathtaking performance.',
        image: 'https://images.unsplash.com/photo-1611016186353-9af58c69a533?q=80&w=2071&auto=format&fit=crop',
        specs: {
            '0-60': '2.1s',
            'top-speed': '210 mph',
            'range': '450 miles'
        }
    },
    2: {
        title: 'Nightstalker V8',
        desc: 'Aggressive, bold, and unapologetic. The Nightstalker V8 combines a menacing matte black exterior with a revolutionary hybrid powertrain that dominates both the track and the streets.',
        image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=2071&auto=format&fit=crop',
        specs: {
            '0-60': '1.9s',
            'top-speed': '230 mph',
            'range': '380 miles'
        }
    },
    3: {
        title: 'Neon Cruiser',
        desc: 'Step into the future with the Neon Cruiser. Featuring a 100% electric drivetrain, glowing ambient bodylines, and an interior that feels like a spaceship command center.',
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=2070&auto=format&fit=crop',
        specs: {
            '0-60': '2.4s',
            'top-speed': '190 mph',
            'range': '520 miles'
        }
    }
};

// Modal Logic
const modal = document.getElementById('car-modal');
const closeBtn = document.querySelector('.close-modal');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modal0to60 = document.getElementById('modal-0-60');
const modalTopSpeed = document.getElementById('modal-top-speed');
const modalRange = document.getElementById('modal-range');

document.querySelectorAll('.view-details').forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.car-card');
        const carId = card.getAttribute('data-id');
        const data = carData[carId];

        if (data) {
            modalImage.src = data.image;
            modalTitle.textContent = data.title;
            modalDesc.textContent = data.desc;
            modal0to60.textContent = data.specs['0-60'];
            modalTopSpeed.textContent = data.specs['top-speed'];
            modalRange.textContent = data.specs['range'];
            
            modal.style.display = 'flex';
        }
    });
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Form Validation
const form = document.getElementById('contact-form');
const successMessage = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const model = document.getElementById('model');

    // Reset errors
    document.querySelectorAll('.error-message').forEach(el => {
        el.style.display = 'none';
        el.textContent = '';
    });

    if (name.value.trim() === '') {
        showError(name, 'Name is required');
        isValid = false;
    }

    if (email.value.trim() === '') {
        showError(email, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email');
        isValid = false;
    }

    if (model.value === '') {
        showError(model, 'Please select a model');
        isValid = false;
    }

    if (isValid) {
        // Simulate API call
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            successMessage.style.display = 'block';
            form.reset();
            btn.textContent = originalText;
            btn.disabled = false;
            
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 3000);
        }, 1500);
    }
});

function showError(input, message) {
    const errorDiv = input.nextElementSibling;
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

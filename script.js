// ========================================
// DOM ELEMENTS
// ========================================
const preloader = document.getElementById('preloader');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('theme-toggle');
const backToTop = document.getElementById('back-to-top');

// ========================================
// PRELOADER
// ========================================
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1000);
});

// ========================================
// THEME TOGGLE
// ========================================
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        backToTop.classList.add('show');
    } else {
        navbar.classList.remove('scrolled');
        backToTop.classList.remove('show');
    }
    
    // Scroll Spy
    updateActiveNavLink();
});

// ========================================
// MOBILE MENU
// ========================================
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ========================================
// SCROLL SPY
// ========================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ========================================
// BACK TO TOP
// ========================================
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// HERO STATS ANIMATION
// ========================================
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
    if (statsAnimated) return;
    
    const homeSection = document.getElementById('home');
    const sectionTop = homeSection.offsetTop;
    const sectionHeight = homeSection.offsetHeight;
    
    if (window.scrollY + window.innerHeight >= sectionTop + 100) {
        statsAnimated = true;
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    stat.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCount);
                } else {
                    stat.textContent = target.toLocaleString() + '+';
                }
            };
            
            updateCount();
        });
    }
}

window.addEventListener('scroll', animateStats);

// ========================================
// CALCULATOR TABS
// ========================================
const tabBtns = document.querySelectorAll('.tab-btn');
const calculatorPanels = document.querySelectorAll('.calculator-panel');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        calculatorPanels.forEach(panel => {
            panel.classList.remove('active');
            if (panel.id === `${tab}-panel`) {
                panel.classList.add('active');
            }
        });
    });
});

// ========================================
// WATER CALCULATOR
// ========================================
const waterForm = document.getElementById('water-form');
const waterResult = document.getElementById('water-result');
const waterReset = document.getElementById('water-reset');

const cropWaterUsage = {
    corn: 2500,
    wheat: 1800,
    vegetables: 3500,
    cotton: 2800,
    rice: 4500,
    soybeans: 2000
};

const irrigationEfficiency = {
    flood: 0.60,
    sprinkler: 0.75,
    drip: 0.90
};

const regionMultiplier = {
    arid: 1.3,
    temperate: 1.0,
    tropical: 0.8
};

waterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const acres = parseFloat(document.getElementById('water-acres').value);
    const crop = document.getElementById('water-crop').value;
    const method = document.getElementById('water-method').value;
    const region = document.getElementById('water-region').value;
    
    if (!acres || acres <= 0) {
        document.getElementById('water-acres').classList.add('error');
        return;
    }
    
    document.getElementById('water-acres').classList.remove('error');
    
    // Calculate water savings
    const baseUsage = acres * cropWaterUsage[crop];
    const adjustedUsage = baseUsage * regionMultiplier[region];
    const currentEfficiency = irrigationEfficiency[method];
    const dripEfficiency = irrigationEfficiency.drip;
    
    const waterSaved = adjustedUsage * (dripEfficiency - currentEfficiency);
    const moneySaved = waterSaved * 0.005; // $0.005 per gallon
    const poolsFilled = waterSaved / 20000;
    
    // Update results
    document.getElementById('water-saved').textContent = Math.round(waterSaved).toLocaleString();
    document.getElementById('money-saved').textContent = '$' + moneySaved.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0});
    document.getElementById('pools-filled').textContent = poolsFilled.toFixed(1);
    
    // Progress bar
    const impactScore = Math.min(100, (waterSaved / 100000) * 100);
    document.getElementById('water-progress').style.width = `${impactScore}%`;
    
    waterResult.classList.add('show');
    waterResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

waterReset.addEventListener('click', () => {
    waterForm.reset();
    waterResult.classList.remove('show');
    document.getElementById('water-acres').classList.remove('error');
    document.getElementById('water-progress').style.width = '0%';
});

// ========================================
// CARBON CALCULATOR
// ========================================
const carbonForm = document.getElementById('carbon-form');
const carbonResult = document.getElementById('carbon-result');
const carbonReset = document.getElementById('carbon-reset');

carbonForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const acres = parseFloat(document.getElementById('carbon-acres').value) || 0;
    const livestock = parseFloat(document.getElementById('carbon-livestock').value) || 0;
    const fuel = parseFloat(document.getElementById('carbon-fuel').value) || 0;
    const fertilizer = parseFloat(document.getElementById('carbon-fertilizer').value) || 0;
    
    // Calculate carbon footprint (simplified estimates)
    const acresCarbon = acres * 0.5; // tons CO2 per acre
    const livestockCarbon = livestock * 2.5; // tons CO2 per animal
    const fuelCarbon = fuel * 0.01; // tons CO2 per gallon
    const fertilizerCarbon = fertilizer * 4.5; // tons CO2 per ton
    
    const totalCarbon = acresCarbon + livestockCarbon + fuelCarbon + fertilizerCarbon;
    const treesNeeded = totalCarbon * 50; // 50 trees to offset 1 ton CO2
    const carsEquivalent = totalCarbon / 4.6; // 4.6 tons CO2 per car per year
    
    document.getElementById('carbon-total').textContent = totalCarbon.toFixed(1);
    document.getElementById('trees-needed').textContent = Math.round(treesNeeded).toLocaleString();
    document.getElementById('cars-equivalent').textContent = carsEquivalent.toFixed(1);
    
    carbonResult.classList.add('show');
    carbonResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

carbonReset.addEventListener('click', () => {
    carbonForm.reset();
    carbonResult.classList.remove('show');
});

// ========================================
// SOIL HEALTH QUIZ
// ========================================
const quizQuestions = [
    {
        question: "How often do you rotate your crops?",
        options: [
            { text: "Every season", score: 10 },
            { text: "Every year", score: 7 },
            { text: "Every 2-3 years", score: 4 },
            { text: "Rarely or never", score: 1 }
        ]
    },
    {
        question: "Do you use cover crops?",
        options: [
            { text: "Yes, always", score: 10 },
            { text: "Sometimes", score: 6 },
            { text: "Rarely", score: 3 },
            { text: "No", score: 0 }
        ]
    },
    {
        question: "What tillage method do you use?",
        options: [
            { text: "No-till", score: 10 },
            { text: "Reduced tillage", score: 7 },
            { text: "Conventional tillage", score: 3 },
            { text: "Intensive tillage", score: 0 }
        ]
    },
    {
        question: "How do you manage soil nutrients?",
        options: [
            { text: "Organic compost only", score: 10 },
            { text: "Mix of organic and synthetic", score: 6 },
            { text: "Mostly synthetic fertilizers", score: 3 },
            { text: "Only synthetic fertilizers", score: 1 }
        ]
    },
    {
        question: "Do you test your soil regularly?",
        options: [
            { text: "Yes, annually", score: 10 },
            { text: "Every 2-3 years", score: 7 },
            { text: "Occasionally", score: 4 },
            { text: "Never", score: 0 }
        ]
    }
];

let currentQuestion = 0;
let quizScore = 0;
let quizAnswers = [];

const quizQuestion = document.getElementById('quiz-question');
const quizOptions = document.getElementById('quiz-options');
const quizResult = document.getElementById('quiz-result');
const quizProgress = document.getElementById('quiz-progress');
const questionText = document.getElementById('question-text');
const scorePercentage = document.getElementById('score-percentage');
const scoreDetails = document.getElementById('score-details');
const quizRestart = document.getElementById('quiz-restart');

function loadQuestion() {
    const question = quizQuestions[currentQuestion];
    questionText.textContent = `${currentQuestion + 1}. ${question.question}`;
    
    quizOptions.innerHTML = '';
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        button.textContent = option.text;
        button.addEventListener('click', () => selectOption(index, option.score));
        quizOptions.appendChild(button);
    });
    
    // Update progress
    const progress = ((currentQuestion) / quizQuestions.length) * 100;
    quizProgress.style.width = `${progress}%`;
}

function selectOption(index, score) {
    quizAnswers.push(score);
    quizScore += score;
    
    // Highlight selected
    const options = quizOptions.querySelectorAll('.quiz-option');
    options.forEach((opt, i) => {
        if (i === index) {
            opt.classList.add('selected');
        }
    });
    
    // Next question or result
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizQuestions.length) {
            loadQuestion();
        } else {
            showQuizResult();
        }
    }, 500);
}

function showQuizResult() {
    quizQuestion.style.display = 'none';
    quizResult.classList.add('show');
    
    const maxScore = quizQuestions.length * 10;
    const percentage = Math.round((quizScore / maxScore) * 100);
    
    scorePercentage.textContent = `${percentage}%`;
    scorePercentage.parentElement.style.background = `conic-gradient(var(--primary-green) ${percentage}%, var(--bg-tertiary) ${percentage}%)`;
    
    // Generate feedback
    let feedback = '';
    if (percentage >= 80) {
        feedback = 'Excellent! Your soil health practices are outstanding.';
    } else if (percentage >= 60) {
        feedback = 'Good job! There\'s room for improvement.';
    } else if (percentage >= 40) {
        feedback = 'Fair. Consider implementing more sustainable practices.';
    } else {
        feedback = 'Needs improvement. Start with basic soil conservation techniques.';
    }
    
    scoreDetails.innerHTML = `
        <h5>Your Score: ${quizScore}/${maxScore}</h5>
        <p style="margin-bottom: 1rem; color: var(--text-secondary);">${feedback}</p>
        <h5>Recommendations:</h5>
        <ul>
            <li>Implement crop rotation if not already doing so</li>
            <li>Consider no-till or reduced tillage practices</li>
            <li>Add cover crops during off-seasons</li>
            <li>Test soil annually for nutrient management</li>
        </ul>
    `;
}

quizRestart.addEventListener('click', () => {
    currentQuestion = 0;
    quizScore = 0;
    quizAnswers = [];
    quizQuestion.style.display = 'block';
    quizResult.classList.remove('show');
    loadQuestion();
});

// Initialize quiz
loadQuestion();

// ========================================
// DAILY TIP
// ========================================
const tips = [
    "Cover crops like clover can fix nitrogen in the soil naturally, reducing fertilizer needs by up to 50%.",
    "Drip irrigation can save 30-60% more water compared to traditional flood irrigation methods.",
    "No-till farming helps sequester carbon in the soil, combating climate change while improving soil health.",
    "Crop rotation breaks pest cycles naturally, reducing the need for chemical pesticides.",
    "Mulching retains soil moisture, suppresses weeds, and regulates soil temperature.",
    "Planting hedgerows and windbreaks can reduce soil erosion by up to 80%.",
    "Integrated Pest Management (IPM) combines biological, cultural, and chemical tools for sustainable pest control.",
    "Precision agriculture using GPS technology can optimize fertilizer application and reduce waste.",
    "Composting farm waste creates nutrient-rich soil amendments and reduces landfill contributions.",
    "Agroforestry integrates trees into farming systems, providing shade, windbreaks, and additional income."
];

const dailyTip = document.getElementById('daily-tip');
const tipRefresh = document.getElementById('tip-refresh');

function loadRandomTip() {
    const randomIndex = Math.floor(Math.random() * tips.length);
    dailyTip.textContent = tips[randomIndex];
}

loadRandomTip();

tipRefresh.addEventListener('click', () => {
    tipRefresh.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        loadRandomTip();
        tipRefresh.style.transform = 'rotate(0deg)';
    }, 300);
});

// ========================================
// CONTACT FORM
// ========================================
const contactForm = document.getElementById('contact-form');
const contactSubmit = document.getElementById('contact-submit');
const formStatus = document.getElementById('form-status');
const btnText = contactSubmit.querySelector('.btn-text');
const spinner = contactSubmit.querySelector('.fa-spinner');

const contactInputs = {
    name: document.getElementById('contact-name'),
    email: document.getElementById('contact-email'),
    subject: document.getElementById('contact-subject'),
    message: document.getElementById('contact-message')
};

// Real-time validation
Object.values(contactInputs).forEach(input => {
    if (input) {
        input.addEventListener('blur', () => validateContactInput(input));
        input.addEventListener('input', () => {
            if (input.value.trim()) {
                input.classList.remove('error');
            }
        });
    }
});

function validateContactInput(input) {
    if (!input) return false;
    
    let isValid = true;
    
    if (!input.value.trim()) {
        input.classList.add('error');
        isValid = false;
    } else if (input.type === 'email' && !input.value.includes('@')) {
        input.classList.add('error');
        isValid = false;
    } else {
        input.classList.remove('error');
    }
    
    return isValid;
}

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    Object.values(contactInputs).forEach(input => {
        if (!validateContactInput(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        formStatus.textContent = 'Please fix the errors above.';
        formStatus.className = 'form-status error';
        return;
    }
    
    // Simulate sending
    btnText.classList.add('hidden');
    spinner.classList.remove('hidden');
    contactSubmit.disabled = true;
    
    setTimeout(() => {
        btnText.classList.remove('hidden');
        spinner.classList.add('hidden');
        contactSubmit.disabled = false;
        
        formStatus.textContent = 'Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.';
        formStatus.className = 'form-status success';
        contactForm.reset();
        
        setTimeout(() => {
            formStatus.textContent = '';
            formStatus.className = 'form-status';
        }, 5000);
    }, 2000);
});

// ========================================
// NEWSLETTER FORM
// ========================================
const newsletterForm = document.getElementById('newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input[type="email"]').value;
    
    if (email && email.includes('@')) {
        alert(`Thank you for subscribing! We'll send conservation tips to ${email}`);
        newsletterForm.reset();
    }
});

// ========================================
// TESTIMONIAL SLIDER (Simple Version)
// ========================================
const testimonialPrev = document.getElementById('testimonial-prev');
const testimonialNext = document.getElementById('testimonial-next');
const testimonialCards = document.querySelectorAll('.testimonial-card');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.style.display = i === index ? 'block' : 'none';
    });
}

// Show first testimonial initially
showTestimonial(0);

testimonialNext.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
});

testimonialPrev.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
});

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-slideUp');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.about-card, .service-card, .testimonial-card, .contact-card').forEach(el => {
    observer.observe(el);
});

// ========================================
// LOCAL STORAGE FOR FORM DATA
// ========================================
// Save contact form data to localStorage
contactForm.addEventListener('input', () => {
    const formData = {
        name: contactInputs.name?.value || '',
        email: contactInputs.email?.value || '',
        phone: document.getElementById('contact-phone')?.value || '',
        subject: contactInputs.subject?.value || '',
        message: contactInputs.message?.value || ''
    };
    localStorage.setItem('contactFormData', JSON.stringify(formData));
});

// Load saved contact form data
window.addEventListener('load', () => {
    const savedData = localStorage.getItem('contactFormData');
    if (savedData) {
        const formData = JSON.parse(savedData);
        if (contactInputs.name) contactInputs.name.value = formData.name || '';
        if (contactInputs.email) contactInputs.email.value = formData.email || '';
        if (document.getElementById('contact-phone')) document.getElementById('contact-phone').value = formData.phone || '';
        if (contactInputs.subject) contactInputs.subject.value = formData.subject || '';
        if (contactInputs.message) contactInputs.message.value = formData.message || '';
    }
});

// Clear saved data on successful submit
contactForm.addEventListener('submit', () => {
    localStorage.removeItem('contactFormData');
});

console.log('🌱 EcoHarvest initialized successfully!');
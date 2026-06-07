// ============================
// MKisan Login - Main Script
// ============================

document.addEventListener('DOMContentLoaded', () => {
    // ---- Element References ----
    const roleCards = document.querySelectorAll('.role-card');
    const primaryInput = document.getElementById('primaryInput');
    const primaryIcon = document.getElementById('primaryIcon');
    const secondaryInput = document.getElementById('secondaryInput');
    const secondaryIcon = document.getElementById('secondaryIcon');
    const togglePassword = document.getElementById('togglePassword');
    const eyeIcon = document.getElementById('eyeIcon');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const loginForm = document.getElementById('loginForm');
    const welcomeTitle = document.getElementById('welcomeTitle');
    const welcomeSubtitle = document.getElementById('welcomeSubtitle');
    const forgotLink = document.getElementById('forgotLink');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const langBtns = document.querySelectorAll('.lang-btn');
    const primaryInputGroup = document.getElementById('primaryInputGroup');
    const secondaryInputGroup = document.getElementById('secondaryInputGroup');

    let currentRole = 'farmer';
    let currentLang = 'en';

    // ---- Role Configurations ----
    const roleConfig = {
        farmer: {
            welcome: { en: 'Welcome, Kisan!', hi: 'स्वागत है, किसान!' },
            subtitle: { en: 'Login with your mobile number', hi: 'अपने मोबाइल नंबर से लॉगिन करें' },
            primaryType: 'tel',
            primaryPlaceholder: { en: 'Enter Mobile Number', hi: 'मोबाइल नंबर दर्ज करें' },
            primaryIcon: 'fas fa-mobile-alt',
            secondaryPlaceholder: { en: 'Enter Password', hi: 'पासवर्ड दर्ज करें' },
            secondaryIcon: 'fas fa-lock',
            buttonText: { en: 'Continue as Farmer', hi: 'किसान के रूप में जारी रखें' },
            forgotText: { en: 'Forgot Password?', hi: 'पासवर्ड भूल गए?' }
        },
        consumer: {
            welcome: { en: 'Welcome Back!', hi: 'वापसी पर स्वागत!' },
            subtitle: { en: 'Login with your email address', hi: 'अपने ईमेल से लॉगिन करें' },
            primaryType: 'email',
            primaryPlaceholder: { en: 'Enter Email Address', hi: 'ईमेल पता दर्ज करें' },
            primaryIcon: 'fas fa-envelope',
            secondaryPlaceholder: { en: 'Enter Password', hi: 'पासवर्ड दर्ज करें' },
            secondaryIcon: 'fas fa-lock',
            buttonText: { en: 'Continue as Consumer', hi: 'उपभोक्ता के रूप में जारी रखें' },
            forgotText: { en: 'Forgot Password?', hi: 'पासवर्ड भूल गए?' }
        },
        delivery: {
            welcome: { en: 'Hello, Partner!', hi: 'नमस्ते, पार्टनर!' },
            subtitle: { en: 'Login with your mobile number', hi: 'अपने मोबाइल नंबर से लॉगिन करें' },
            primaryType: 'tel',
            primaryPlaceholder: { en: 'Enter Mobile Number', hi: 'मोबाइल नंबर दर्ज करें' },
            primaryIcon: 'fas fa-mobile-alt',
            secondaryPlaceholder: { en: 'Enter Password', hi: 'पासवर्ड दर्ज करें' },
            secondaryIcon: 'fas fa-lock',
            buttonText: { en: 'Continue as Delivery Partner', hi: 'डिलीवरी पार्टनर के रूप में जारी रखें' },
            forgotText: { en: 'Forgot Password?', hi: 'पासवर्ड भूल गए?' }
        },
        officer: {
            welcome: { en: 'Officer Login', hi: 'अधिकारी लॉगिन' },
            subtitle: { en: 'Login with your official email', hi: 'अपने आधिकारिक ईमेल से लॉगिन करें' },
            primaryType: 'email',
            primaryPlaceholder: { en: 'Enter Official Email', hi: 'आधिकारिक ईमेल दर्ज करें' },
            primaryIcon: 'fas fa-building',
            secondaryPlaceholder: { en: 'Enter Password', hi: 'पासवर्ड दर्ज करें' },
            secondaryIcon: 'fas fa-lock',
            buttonText: { en: 'Continue as Officer', hi: 'अधिकारी के रूप में जारी रखें' },
            forgotText: { en: 'Forgot Password?', hi: 'पासवर्ड भूल गए?' }
        }
    };

    // ---- Role Selection Handler ----
    function selectRole(role) {
        currentRole = role;
        const config = roleConfig[role];

        // Update active state
        roleCards.forEach(card => card.classList.remove('active'));
        document.querySelector(`[data-role="${role}"]`).classList.add('active');

        // Animate form fields
        primaryInputGroup.classList.add('transitioning');
        secondaryInputGroup.classList.add('transitioning');

        setTimeout(() => {
            // Update welcome text
            welcomeTitle.textContent = config.welcome[currentLang];
            welcomeSubtitle.textContent = config.subtitle[currentLang];

            // Update primary input
            primaryInput.type = config.primaryType;
            primaryInput.placeholder = config.primaryPlaceholder[currentLang];
            primaryInput.value = '';
            primaryIcon.className = config.primaryIcon + ' input-icon';

            // Set autocomplete
            if (config.primaryType === 'tel') {
                primaryInput.setAttribute('autocomplete', 'tel');
                primaryInput.setAttribute('inputmode', 'numeric');
                primaryInput.setAttribute('pattern', '[0-9]*');
            } else {
                primaryInput.setAttribute('autocomplete', 'email');
                primaryInput.removeAttribute('inputmode');
                primaryInput.removeAttribute('pattern');
            }

            // Update secondary input (always password)
            secondaryInput.value = '';
            secondaryInput.type = 'password';
            secondaryInput.placeholder = config.secondaryPlaceholder[currentLang];
            secondaryIcon.className = config.secondaryIcon + ' input-icon';
            eyeIcon.className = 'fas fa-eye';

            // Update button text
            btnText.textContent = config.buttonText[currentLang];

            // Update forgot link
            forgotLink.textContent = config.forgotText[currentLang];

            primaryInputGroup.classList.remove('transitioning');
            secondaryInputGroup.classList.remove('transitioning');
        }, 50);
    }

    // ---- Role Card Click Handlers ----
    roleCards.forEach(card => {
        card.addEventListener('click', () => {
            const role = card.dataset.role;
            selectRole(role);

            // Haptic-like visual feedback
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        });

        // Keyboard accessibility
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Login as ${card.querySelector('.role-name').textContent}`);

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

    // ---- Password Toggle ----
    togglePassword.addEventListener('click', () => {
        if (secondaryInput.type === 'password') {
            secondaryInput.type = 'text';
            eyeIcon.className = 'fas fa-eye-slash';
        } else {
            secondaryInput.type = 'password';
            eyeIcon.className = 'fas fa-eye';
        }
    });

    // ---- Form Submission ----
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const primary = primaryInput.value.trim();
        const secondary = secondaryInput.value.trim();

        if (!primary) {
            shakeElement(primaryInput);
            primaryInput.focus();
            return;
        }

        if (!secondary) {
            shakeElement(secondaryInput);
            secondaryInput.focus();
            return;
        }

        // Validate based on role
        const config = roleConfig[currentRole];
        if (config.primaryType === 'tel' && primary.length < 10) {
            shakeElement(primaryInput);
            showToast('Please enter a valid mobile number', 'error');
            return;
        }

        if (config.primaryType === 'email' && !isValidEmail(primary)) {
            shakeElement(primaryInput);
            showToast('Please enter a valid email address', 'error');
            return;
        }

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate login
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;

            const roleName = document.querySelector(`[data-role="${currentRole}"] .role-name`).textContent;
            showToast(`Welcome! Logged in as ${roleName}`, 'success');
        }, 2000);
    });

    // ---- Language Switch ----
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLang = btn.dataset.lang;

            switchLanguage(currentLang);
        });
    });

    function switchLanguage(lang) {
        // Update all translatable elements
        document.querySelectorAll('[data-en]').forEach(el => {
            el.textContent = el.dataset[lang] || el.dataset.en;
        });

        // Update role-specific texts
        const config = roleConfig[currentRole];
        welcomeTitle.textContent = config.welcome[lang];
        welcomeSubtitle.textContent = config.subtitle[lang];
        primaryInput.placeholder = config.primaryPlaceholder[lang];
        secondaryInput.placeholder = config.secondaryPlaceholder[lang];
        btnText.textContent = config.buttonText[lang];
        forgotLink.textContent = config.forgotText[lang];

        // Update section labels
        document.getElementById('roleLabel').textContent = lang === 'hi' ? 'के रूप में लॉगिन करें' : 'Login As';
        document.getElementById('tagline').textContent = lang === 'hi' ? 'स्मार्ट कृषि इकोसिस्टम' : 'Smart Farming Ecosystem';
    }

    // ---- Utility Functions ----
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function shakeElement(element) {
        element.style.animation = 'none';
        element.offsetHeight; // Force reflow
        element.style.animation = 'shake 0.5s ease';
        element.parentElement.style.borderColor = '#ef5350';

        setTimeout(() => {
            element.style.animation = '';
            element.parentElement.style.borderColor = '';
        }, 1000);
    }

    function showToast(message, type = 'success') {
        toastMessage.textContent = message;

        const icon = toast.querySelector('i');
        if (type === 'error') {
            toast.style.background = '#ef5350';
            icon.className = 'fas fa-exclamation-circle';
        } else {
            toast.style.background = '';
            icon.className = 'fas fa-check-circle';
        }

        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // ---- Animated Counter (Stats on left panel) ----
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const startTime = performance.now();

            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Easing function
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);

                if (target >= 1000) {
                    counter.textContent = (current / 1000).toFixed(current >= 10000 ? 0 : 1) + 'K';
                } else {
                    counter.textContent = current;
                }

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    if (target >= 1000) {
                        counter.textContent = (target / 1000) + 'K';
                    } else {
                        counter.textContent = target;
                    }
                }
            }

            requestAnimationFrame(update);
        });
    }

    // ---- Intersection Observer for counter animation ----
    const statsRow = document.querySelector('.stats-row');
    if (statsRow) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(statsRow);
    }

    // ---- Initialize with default role (farmer) ----
    selectRole('farmer');

    // ---- Add shake animation CSS dynamically ----
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
            20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
    `;
    document.head.appendChild(shakeStyle);

    // ---- Google Login Handler (Demo) ----
    document.getElementById('googleBtn').addEventListener('click', () => {
        showToast('Redirecting to Google...', 'success');
    });

    // ---- Create Account Handler ----
    document.getElementById('createAccountLink').addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Redirecting to registration...', 'success');
    });

    // ---- Input Formatting for Phone Numbers ----
    primaryInput.addEventListener('input', function () {
        if (this.type === 'tel') {
            this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10);
        }
    });

    // ---- Preload animations on desktop ----
    if (window.innerWidth >= 1024) {
        setTimeout(animateCounters, 1000);
    }

    console.log('🌾 MKisan Login Interface Loaded Successfully');
});

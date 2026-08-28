/**
 * Materiale de Construcție RUVILIM - Ungheni
 * Main Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initProductFilters();
    initCalculator();
    initFAQ();
    initQuickOrderForms();
});

/* ==========================================================================
   NAVIGATION & MOBILE MENU
   ========================================================================== */
function initNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-xmark');
                }
            });
        });
    }

    // Sticky header shadow change on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.04)';
        }
    });
}

/* ==========================================================================
   PRODUCT FILTERING
   ========================================================================== */
function initProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (!filterButtons.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active from all
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const selectedCategory = button.getAttribute('data-filter');

            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (selectedCategory === 'all' || cardCategory === selectedCategory || cardCategory.includes(selectedCategory)) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });
}

/* ==========================================================================
   INTERACTIVE MATERIAL CALCULATOR
   ========================================================================== */
function initCalculator() {
    const materialSelect = document.getElementById('calcMaterial');
    const lengthInput = document.getElementById('calcLength');
    const widthInput = document.getElementById('calcWidth');
    const depthInput = document.getElementById('calcDepth');
    const resultVolume = document.getElementById('calcResultVolume');
    const resultWeight = document.getElementById('calcResultWeight');

    if (!materialSelect || !lengthInput || !widthInput || !depthInput) return;

    // Density in tons per cubic meter (aprox)
    const densities = {
        'nisip': 1.55,
        'pgs': 1.65,
        'pietris': 1.50,
        'piatra': 1.45,
        'meluza': 1.35,
        'beton': 2.30
    };

    function calculate() {
        const length = parseFloat(lengthInput.value) || 0;
        const width = parseFloat(widthInput.value) || 0;
        const depth = parseFloat(depthInput.value) || 0;
        const selectedMat = materialSelect.value;

        const volumeM3 = length * width * depth;
        const density = densities[selectedMat] || 1.5;
        const totalTons = volumeM3 * density;

        if (volumeM3 > 0) {
            resultVolume.textContent = volumeM3.toFixed(2) + ' m³';
            resultWeight.textContent = '≈ ' + totalTons.toFixed(2) + ' Tone necesare';
        } else {
            resultVolume.textContent = '0.00 m³';
            resultWeight.textContent = 'Introduceți dimensiunile mai sus';
        }
    }

    [materialSelect, lengthInput, widthInput, depthInput].forEach(el => {
        el.addEventListener('input', calculate);
        el.addEventListener('change', calculate);
    });

    calculate();
}

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        questionBtn.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');

            // Close other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current
            if (!isOpen) {
                item.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   QUICK ORDER FORMS & TOAST NOTIFICATION
   ========================================================================== */
function initQuickOrderForms() {
    const quickForm = document.getElementById('heroQuickForm');

    if (quickForm) {
        quickForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const material = document.getElementById('quickMaterial').value;
            const phone = document.getElementById('quickPhone').value;
            const location = document.getElementById('quickLocation').value;

            if (!phone) {
                showToast('⚠️ Vă rugăm să introduceți un număr de telefon!');
                return;
            }

            // Direct call prompt or WhatsApp message
            const message = `Bună ziua! Doresc o comandă de ${material} în localitatea: ${location || 'Ungheni'}. Numărul meu de contact este: ${phone}.`;
            const whatsappUrl = `https://wa.me/37369994313?text=${encodeURIComponent(message)}`;
            
            showToast('✅ Comanda a fost inițiată! Vă redirecționăm...');

            // Open WhatsApp after 1s
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
            }, 1000);
        });
    }
}

// Global Toast utility
function showToast(message) {
    let toast = document.getElementById('toastNotice');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toastNotice';
        toast.className = 'toast-notice';
        document.body.appendChild(toast);
    }

    toast.innerHTML = `<i class="fas fa-info-circle" style="color: var(--primary);"></i> <span>${message}</span>`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

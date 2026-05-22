document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize AOS Animation Library
    AOS.init({
        once: true,
        offset: 100,
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Modal Logic
    const modal = document.getElementById('reservationModal');
    const bookBtnNav = document.getElementById('bookBtnNav');
    const bookBtnHero = document.getElementById('bookBtnHero');
    const closeBtn = document.querySelector('.close-modal');

    // Open Modal
    const openModal = () => {
        modal.classList.add('show');
    };

    if(bookBtnNav) bookBtnNav.addEventListener('click', openModal);
    if(bookBtnHero) bookBtnHero.addEventListener('click', openModal);

    // Close Modal
    const closeModal = () => {
        modal.classList.remove('show');
    };

    if(closeBtn) closeBtn.addEventListener('click', closeModal);

    // Close Modal when clicking outside of it
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Form submission mock
    const form = document.querySelector('.reservation-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            
            btn.innerText = 'Confirming...';
            btn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                btn.innerText = 'Table Reserved! ✓';
                btn.style.backgroundColor = '#d4af37'; // gold
                btn.style.color = '#121212';
                
                setTimeout(() => {
                    closeModal();
                    // Reset form
                    form.reset();
                    btn.innerText = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    btn.disabled = false;
                }, 2000);
            }, 1000);
        });
    }
});

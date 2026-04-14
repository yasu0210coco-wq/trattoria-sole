document.addEventListener('DOMContentLoaded', () => {
    // Current page link highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Form Validation for Reserve Page
    const form = document.getElementById('reserveForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Required inputs validation
            const requiredFields = ['date', 'time', 'people', 'name', 'phone', 'email', 'course'];
            
            requiredFields.forEach(field => {
                const el = document.getElementById(field);
                if (el) {
                    const parent = el.parentElement;
                    if (el.value.trim() === '') {
                        parent.classList.add('error');
                        isValid = false;
                    } else {
                        parent.classList.remove('error');
                    }
                }
            });

            // Email format validation
            const email = document.getElementById('email');
            if (email && email.value.trim() !== '') {
                if (!isValidEmail(email.value)) {
                    email.parentElement.classList.add('error');
                    isValid = false;
                }
            }

            if (isValid) {
                alert('ご予約リクエストを送信しました。\n店舗からの確認連絡をもって、ご予約確定となります。\nご来店を心よりお待ちしております。');
                form.reset();
            } else {
                // Scroll to the first error
                const firstError = document.querySelector('.form-group.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
        
        // Remove error class on input/change
        form.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('input', () => {
                input.parentElement.classList.remove('error');
            });
            input.addEventListener('change', () => {
                input.parentElement.classList.remove('error');
            });
        });
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
});

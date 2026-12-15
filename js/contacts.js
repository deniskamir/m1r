const form = document.getElementById('contactForm');

if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        let isValid = true;

        const nameInput = document.getElementById('user-name');
        const nameError = document.getElementById('nameError');
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Введите ваше имя';
            nameInput.classList.add('contact-form__input_error');
            isValid = false;
        } else {
            nameError.textContent = '';
            nameInput.classList.remove('contact-form__input_error');
        }

        const emailInput = document.getElementById('user-email');
        const emailError = document.getElementById('emailError');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Введите ваш email';
            emailInput.classList.add('contact-form__input_error');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            emailError.textContent = 'Введите корректный email (user@example.com)';
            emailInput.classList.add('contact-form__input_error');
            isValid = false;
        } else {
            emailError.textContent = '';
            emailInput.classList.remove('contact-form__input_error');
        }

        const messageInput = document.getElementById('user-message');
        const messageError = document.getElementById('messageError');
        if (messageInput.value.trim() === '') {
            messageError.textContent = 'Введите ваше сообщение';
            messageInput.classList.add('contact-form__textarea_error');
            isValid = false;
        } else {
            messageError.textContent = '';
            messageInput.classList.remove('contact-form__textarea_error');
        }

        if (isValid) {
            alert('Спасибо! Ваше сообщение успешно отправлено.');
            form.reset();
        }
    });

    const inputs = form.querySelectorAll('.contact-form__input, .contact-form__textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            this.classList.remove('contact-form__input_error', 'contact-form__textarea_error');
            this.nextElementSibling.textContent = '';
        });
    });
}
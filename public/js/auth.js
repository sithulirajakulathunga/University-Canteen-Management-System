
// Login Form
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        const message = document.getElementById('message');

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            message.textContent = data.message;
            message.className = response.ok
                ? 'mt-3 text-center text-success'
                : 'mt-3 text-center text-danger';

            if (response.ok) {
                localStorage.setItem('user', JSON.stringify(data.user));
            }

        } catch (error) {
            message.textContent = 'Server connection failed';
            message.className = 'mt-3 text-center text-danger';
        }
    });
}


// Registration Form
const registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const full_name = document.getElementById('full_name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirm_password = document.getElementById('confirm_password').value;

        const message = document.getElementById('message');

        if (password !== confirm_password) {
            message.textContent = 'Passwords do not match!';
            message.className = 'mt-3 text-center text-danger';
            return;
        }

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ full_name, email, password })
            });

            const data = await response.json();

            message.textContent = data.message;
            message.className = response.ok
                ? 'mt-3 text-center text-success'
                : 'mt-3 text-center text-danger';

            if (response.ok) {
                registerForm.reset();
            }

        } catch (error) {
            message.textContent = 'Server connection failed';
            message.className = 'mt-3 text-center text-danger';
        }
    });
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.querySelector('.eye-icon i');
    
    if (!passwordInput || !eyeIcon) return;

    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    eyeIcon.classList.toggle('fa-eye', !isHidden);
    eyeIcon.classList.toggle('fa-eye-slash', isHidden);
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');

    // If already authenticated, go to home
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (isAuthenticated) {
        window.location.href = '../index.html';
        return;
    }

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email')?.value.trim().toLowerCase();
        const password = document.getElementById('password')?.value;

        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            Swal.fire({
                icon: 'warning',
                title: 'يرجى إنشاء حساب أولاً',
                confirmButtonText: 'التسجيل الآن'
            }).then(() => {
                window.location.href = './register.html';
            });
            return;
        }

        const user = JSON.parse(storedUser);
        const isValid = user.email === email && user.password === password;

        if (!isValid) {
            Swal.fire({
                icon: 'error',
                title: 'بيانات غير صحيحة',
                text: 'تأكد من البريد الإلكتروني أو كلمة المرور'
            });
            return;
        }

        localStorage.setItem('isAuthenticated', 'true');
        Swal.fire({
            icon: 'success',
            title: `أهلاً ${user.name || ''}`,
            text: 'تم تسجيل الدخول بنجاح',
            confirmButtonText: 'استمرار'
        }).then(() => {
            window.location.href = '../index.html';
        });
    });
});

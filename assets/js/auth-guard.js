(function () {
    const path = window.location.pathname;
    const isLoginPage = path.endsWith('/login.html');
    const isRegisterPage = path.endsWith('/register.html');

    if (isLoginPage || isRegisterPage) return;

    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (!isAuthenticated) {
        window.location.href = './pages/login.html';
    }
})();



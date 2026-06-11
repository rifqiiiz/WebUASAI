function getUsers() {
    const users = localStorage.getItem('fuzzy_users');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('fuzzy_users', JSON.stringify(users));
}

function login(username, password) {
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        localStorage.setItem('fuzzy_current_user', JSON.stringify({
            username: user.username,
            loginTime: new Date().toISOString()
        }));
        return true;
    }
    return false;
}

function register(username, password) {
    const users = getUsers();
    
    if (users.find(u => u.username === username)) {
        return { success: false, message: 'Username sudah terdaftar!' };
    }
    
    if (username.length < 3) {
        return { success: false, message: 'Username minimal 3 karakter!' };
    }
    
    if (password.length < 4) {
        return { success: false, message: 'Password minimal 4 karakter!' };
    }
    
    users.push({ username, password });
    saveUsers(users);
    
    return { success: true, message: 'Registrasi berhasil! Silakan login.' };
}

function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    errorEl.textContent = message;
    errorEl.classList.add('show');
    
    setTimeout(() => {
        errorEl.classList.remove('show');
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    const welcomeSection = document.getElementById('welcomeSection');
    const authSection = document.getElementById('authSection');
    const startBtn = document.getElementById('startBtn');
    const backToWelcomeBtn = document.getElementById('backToWelcomeBtn');
    
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    
    startBtn.addEventListener('click', () => {
        welcomeSection.classList.add('hidden');
        authSection.classList.remove('hidden');
    });
    
    backToWelcomeBtn.addEventListener('click', () => {
        authSection.classList.add('hidden');
        welcomeSection.classList.remove('hidden');
        document.getElementById('loginUsername').value = '';
        document.getElementById('loginPassword').value = '';
        document.getElementById('regUsername').value = '';
        document.getElementById('regPassword').value = '';
        document.getElementById('regConfirmPassword').value = '';
    });
    
    loginTab.addEventListener('click', () => {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    });
    
    registerTab.addEventListener('click', () => {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    });
    
    loginBtn.addEventListener('click', () => {
        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value.trim();
        
        if (!username || !password) {
            showError('loginError', 'Username dan password tidak boleh kosong!');
            return;
        }
        
        if (login(username, password)) {
            window.location.href = 'index.html';
        } else {
            showError('loginError', 'Username atau password salah!');
        }
    });
    
    registerBtn.addEventListener('click', () => {
        const username = document.getElementById('regUsername').value.trim();
        const password = document.getElementById('regPassword').value.trim();
        const confirmPassword = document.getElementById('regConfirmPassword').value.trim();
        
        if (!username || !password || !confirmPassword) {
            showError('registerError', 'Semua field harus diisi!');
            return;
        }
        
        if (password !== confirmPassword) {
            showError('registerError', 'Password dan konfirmasi password tidak cocok!');
            return;
        }
        
        const result = register(username, password);
        
        if (result.success) {
            alert(result.message);
            document.getElementById('regUsername').value = '';
            document.getElementById('regPassword').value = '';
            document.getElementById('regConfirmPassword').value = '';
            loginTab.click();
        } else {
            showError('registerError', result.message);
        }
    });
    
    const loginPassword = document.getElementById('loginPassword');
    loginPassword.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') loginBtn.click();
    });
    
    const regConfirm = document.getElementById('regConfirmPassword');
    regConfirm.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') registerBtn.click();
    });
});
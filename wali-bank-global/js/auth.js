// =============================================
// WALI BANK - AUTHENTICATION SYSTEM
// Login, Signup e autenticação com Google
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🔐 Auth.js carregado');
    
    initLoginForm();
    initSignupForm();
    initGoogleLogin();
    checkAuthStatus();
});

// =============================================
// LOGIN FORM
// =============================================
function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email')?.value;
        const password = document.getElementById('password')?.value;
        
        if (!email || !password) {
            showNotification('Preencha todos os campos', 'error');
            return;
        }
        
        // Simulação de login
        showNotification('Entrando...', 'info');
        
        setTimeout(() => {
            // Credenciais de teste
            if (email === 'demo@walibank.com' && password === 'demo123') {
                const userData = {
                    name: 'Maria Santos',
                    email: email,
                    plan: 'wali-one',
                    ibans: {
                        eur: 'DE12 3456 7890 1234 5678 90',
                        gbp: 'GB12 3456 7890 1234 5678 90'
                    }
                };
                
                localStorage.setItem('wali_user', JSON.stringify(userData));
                localStorage.setItem('wali_auth', 'true');
                
                showNotification('Login realizado!', 'success');
                
                setTimeout(() => {
                    window.location.href = '../client/dashboard.html';
                }, 1000);
            } else {
                showNotification('Email ou senha inválidos', 'error');
            }
        }, 1500);
    });
}

// =============================================
// SIGNUP FORM
// =============================================
function initSignupForm() {
    const signupForm = document.getElementById('signupForm');
    if (!signupForm) return;
    
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const password = document.getElementById('password')?.value;
        const confirmPassword = document.getElementById('confirmPassword')?.value;
        
        if (!name || !email || !password || !confirmPassword) {
            showNotification('Preencha todos os campos', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showNotification('As senhas não coincidem', 'error');
            return;
        }
        
        if (password.length < 8) {
            showNotification('A senha deve ter pelo menos 8 caracteres', 'error');
            return;
        }
        
        showNotification('Criando sua conta...', 'info');
        
        setTimeout(() => {
            const userData = {
                name: name,
                email: email,
                plan: 'wali-zero',
                createdAt: new Date().toISOString()
            };
            
            localStorage.setItem('wali_user', JSON.stringify(userData));
            localStorage.setItem('wali_auth', 'true');
            
            showNotification('Conta criada com sucesso!', 'success');
            
            setTimeout(() => {
                window.location.href = '../client/dashboard.html';
            }, 1000);
        }, 2000);
    });
}

// =============================================
// GOOGLE LOGIN
// =============================================
function initGoogleLogin() {
    const googleBtn = document.getElementById('googleLoginBtn');
    if (!googleBtn) return;
    
    googleBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        showNotification('Conectando com Google...', 'info');
        
        // Simular login com Google
        setTimeout(() => {
            const userData = {
                name: 'Google User',
                email: 'user@gmail.com',
                picture: 'https://ui-avatars.com/api/?name=Google+User&background=C9A45B&color=fff',
                googleId: '123456789',
                plan: 'wali-zero'
            };
            
            localStorage.setItem('wali_user', JSON.stringify(userData));
            localStorage.setItem('wali_auth', 'true');
            
            showNotification('Login com Google realizado!', 'success');
            
            setTimeout(() => {
                window.location.href = '../client/dashboard.html';
            }, 1000);
        }, 1500);
    });
}

// =============================================
// CHECK AUTH STATUS
// =============================================
function checkAuthStatus() {
    const isAuth = localStorage.getItem('wali_auth') === 'true';
    const currentPath = window.location.pathname;
    
    // Proteger rotas que precisam de autenticação
    const protectedPaths = ['/pages/client/', '/pages/admin/', '/pages/employee/'];
    const isProtected = protectedPaths.some(path => currentPath.includes(path));
    
    if (isProtected && !isAuth) {
        window.location.href = '/pages/auth/login.html?redirect=' + encodeURIComponent(currentPath);
    }
    
    if (isAuth) {
        updateUIForLoggedUser();
    }
}

// =============================================
// UPDATE UI FOR LOGGED USER
// =============================================
function updateUIForLoggedUser() {
    const user = JSON.parse(localStorage.getItem('wali_user') || '{}');
    
    document.querySelectorAll('.user-name').forEach(el => {
        el.textContent = user.name || 'Usuário';
    });
    
    document.querySelectorAll('.logged-out-only').forEach(el => {
        el.style.display = 'none';
    });
    
    document.querySelectorAll('.logged-in-only').forEach(el => {
        el.style.display = 'block';
    });
}

// =============================================
// LOGOUT
// =============================================
window.logout = function() {
    showNotification('Saindo...', 'info');
    
    setTimeout(() => {
        localStorage.removeItem('wali_auth');
        localStorage.removeItem('wali_user');
        window.location.href = '/index.html';
    }, 1000);
};

// =============================================
// NOTIFICATION SYSTEM (reutilizado do main.js)
// =============================================
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#00ff87' : type === 'error' ? '#ff4444' : '#C9A45B'};
        color: #030014;
        padding: 15px 30px;
        border-radius: 30px;
        font-weight: 600;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// =============================================
// GET CURRENT USER
// =============================================
window.getCurrentUser = function() {
    return JSON.parse(localStorage.getItem('wali_user') || 'null');
};

// =============================================
// IS AUTHENTICATED
// =============================================
window.isAuthenticated = function() {
    return localStorage.getItem('wali_auth') === 'true';
};
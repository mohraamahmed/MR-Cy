// Global Variables
let currentUser = null;
let registeredUsers = [];
let onlineUsers = [];
let totalVisits = 0;
let activityLog = [];
let sessionTimeout = null;

// Admin Credentials
const ADMIN_USERNAME = 'Ahmed';
const ADMIN_PASSWORD = 'Mohram@01005209667';

// Session timeout duration (30 minutes)
const SESSION_TIMEOUT = 30 * 60 * 1000;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadStoredData();
});

// Initialize the application
function initializeApp() {
    // Show loading screen first
    function showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
            loadingScreen.style.display = 'flex';
            // temporarily lock body scroll only while loading-screen visible
            document.documentElement.style.overflow = 'hidden';
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Start the loading sequence
    startLoadingSequence();
    
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        // Check if session is still valid
        const sessionTime = localStorage.getItem('sessionTime');
        if (sessionTime && (Date.now() - parseInt(sessionTime)) < SESSION_TIMEOUT) {
            // Session is still valid
            setTimeout(() => {
                hideLoadingScreen();
                showMainWebsite();
                startSessionTimeout();
            }, 6000); // Faster loading sequence
            return;
        } else {
            // Session expired, clear saved data
            localStorage.removeItem('currentUser');
            localStorage.removeItem('sessionTime');
        }
    }
    
    // After loading sequence, show login screen
    setTimeout(() => {
        hideLoadingScreen();
        showLoginScreen();
    }, 6000); // Faster loading sequence
    
    // Initialize total visits
    totalVisits = parseInt(localStorage.getItem('totalVisits')) || 0;
    totalVisits++;
    localStorage.setItem('totalVisits', totalVisits);
    
    // Load stored data
    registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    onlineUsers = JSON.parse(localStorage.getItem('onlineUsers')) || [];
    activityLog = JSON.parse(localStorage.getItem('activityLog')) || [];
}

// Start the enhanced loading sequence
function startLoadingSequence() {
    // Phase 1: Initial loading (0-2 seconds) - FASTER
    setTimeout(() => {
        // Numbers and progress bar animation
        animateLoadingNumbers();
    }, 200);
    
    // Phase 2: Logo reveal (2-4 seconds) - FASTER
    setTimeout(() => {
        showLogoReveal();
    }, 2000);
    
    // Phase 3: Blood transition (4-5.5 seconds) - FASTER
    setTimeout(() => {
        showBloodTransition();
    }, 4000);
    
    // Phase 4: Final transition (5.5-6 seconds) - MUCH FASTER
    setTimeout(() => {
        hideLoadingScreen();
    }, 5500);
}

// Animate loading numbers
function animateLoadingNumbers() {
    const numbers = document.querySelectorAll('.number');
    numbers.forEach((number, index) => {
        setTimeout(() => {
            number.style.animation = 'numberGlow 0.5s ease-in-out infinite alternate';
        }, index * 100);
    });
}

// Show logo reveal
function showLogoReveal() {
    const logoReveal = document.getElementById('logo-reveal');
    const loadingContainer = document.querySelector('.loading-container');
    
    if (logoReveal && loadingContainer) {
        loadingContainer.style.opacity = '0';
        logoReveal.classList.remove('hidden');
        
        // Add 3D effect to logo
        const logo = document.querySelector('.main-logo-3d');
        if (logo) {
            logo.style.animation = 'logo3DPulse 2s ease-in-out infinite';
        }
    }
}

// Show blood transition
function showBloodTransition() {
    const bloodTransition = document.getElementById('blood-transition');
    
    if (bloodTransition) {
        bloodTransition.classList.remove('hidden');
        
        // Add blood effect
        const bloodOverlay = document.querySelector('.blood-overlay');
        if (bloodOverlay) {
            bloodOverlay.style.animation = 'bloodOverlay 2s ease-in-out forwards';
        }
    }
}

// Setup event listeners (augment tab buttons binding to use currentTarget)
function setupEventListeners() {
    // Login and register forms
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Tab switching
    // Ensure tab buttons are wired once
    (function ensureTabBinding(){
        document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const button = e.currentTarget;
                    const tabType = button.getAttribute('data-tab');
                    if (!tabType) return;
                    if (button.classList.contains('active')) return;
                    const formContainers = document.querySelectorAll('.form-container');
                    const tabButtons = document.querySelectorAll('.tab-btn');
                    tabButtons.forEach(b => b.classList.remove('active'));
                    button.classList.add('active');
                    formContainers.forEach(c => c.classList.remove('active'));
                    const target = document.getElementById(`${tabType}-form-container`);
                    if (target) {
                        target.classList.add('active');
                        const input = target.querySelector('input');
                        input && setTimeout(()=>input.focus(), 50);
                    }
                }, { passive: false });
            });
        });
    })();
    
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Admin link
    const adminLink = document.querySelector('.admin-link');
    if (adminLink) {
        adminLink.addEventListener('click', handleAdminAccess);
    }
    
    // Logout link
    const logoutLink = document.querySelector('.logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', handleLogout);
    }
    
    // Tool tabs
    const toolTabs = document.querySelectorAll('.tool-tab');
    toolTabs.forEach(tab => {
        tab.addEventListener('click', handleToolTabSwitch);
    });
    
    // Tool buttons
    setupToolEventListeners();
    
    // Admin controls
    const addSectionBtn = document.getElementById('add-section');
    const addVideoBtn = document.getElementById('add-video');
    
    if (addSectionBtn) {
        addSectionBtn.addEventListener('click', handleAddSection);
    }
    
    if (addVideoBtn) {
        addVideoBtn.addEventListener('click', handleAddVideo);
    }
    
    // Mobile navigation toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Terminal input effects
    const terminalInputs = document.querySelectorAll('.terminal-input');
    terminalInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const form = input.closest('form');
                if (form) {
                    form.dispatchEvent(new Event('submit'));
                }
            }
        });
        
        // Simple click and focus events
        input.addEventListener('click', (e) => {
            e.target.focus();
            e.target.select();
        });
        
        input.addEventListener('focus', (e) => {
            e.target.select();
        });
    });
    
    // Password length slider
    const passwordLength = document.getElementById('password-length');
    if (passwordLength) {
        passwordLength.addEventListener('input', function() {
            document.getElementById('length-value').textContent = this.value;
        });
    }
}

// Show loading screen
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.remove('hidden');
    }
}

// Hide loading screen
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        // fallback: set display none to be 100% sure
        loadingScreen.style.display = 'none';
        // and allow body to scroll again (restore)
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
    }
}

// Show login screen
function showLoginScreen() {
    const loginScreen = document.getElementById('login-screen');
    if (loginScreen) {
        loginScreen.classList.remove('hidden');
        // Simple focus on username input
        setTimeout(() => {
            const usernameInput = document.getElementById('username');
            if (usernameInput) {
                usernameInput.focus();
                usernameInput.select();
            }
        }, 500);
    }
}

// Hide login screen
function hideLoginScreen() {
    const loginScreen = document.getElementById('login-screen');
    if (loginScreen) {
        loginScreen.classList.add('hidden');
    }
}

// Show main website
function showMainWebsite() {
    const mainWebsite = document.getElementById('main-website');
    if (mainWebsite) {
        mainWebsite.classList.remove('hidden');
        updateAdminStats();
        updateActivityLog();
        initialize3DEffects();
        updateAdminVisibility();
        renderAdminUsers();
    }
}

// Handle tab switching (defensive)
function handleTabSwitch(e) {
    e.preventDefault();
    const btn = e.currentTarget || e.target;
    const tabType = btn.getAttribute('data-tab');
    if (!tabType) return;
    
    const tabBtns = document.querySelectorAll('.tab-btn');
    const formContainers = document.querySelectorAll('.form-container');
    
    // No-op if already active
    if (btn.classList.contains('active')) return;

    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    formContainers.forEach(c => c.classList.remove('active'));
    const target = document.getElementById(`${tabType}-form-container`);
    if (target) {
        target.classList.add('active');
        setTimeout(() => {
            const input = target.querySelector('input');
            if (input) { input.focus(); }
        }, 50);
    }
}

// Handle tool tab switching
function handleToolTabSwitch(e) {
    e.preventDefault();
    
    const toolType = e.target.getAttribute('data-tool');
    const toolTabs = e.target.parentElement.querySelectorAll('.tool-tab');
    const toolPanels = e.target.parentElement.parentElement.querySelectorAll('.tool-panel');
    
    // Update tool tabs
    toolTabs.forEach(tab => tab.classList.remove('active'));
    e.target.classList.add('active');
    
    // Update tool panels
    toolPanels.forEach(panel => panel.classList.remove('active'));
    document.getElementById(`${toolType}-tool`).classList.add('active');
}

// Handle register
const ROLES_ORDER = ['admin','moderator','user'];

function getRole(user){ return user && user.isAdmin ? 'admin' : (user.role || 'user'); }

function ensureUserRoles() {
    registeredUsers = (registeredUsers || []).map(u => ({ ...u, role: u.role || 'user' }));
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
}

document.addEventListener('DOMContentLoaded', () => {
    ensureUserRoles();
});

// After login/register, set role
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('register-name').value.trim();
    const username = document.getElementById('register-username').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm').value;
    const errorMessage = document.getElementById('register-error');
    if (errorMessage) { errorMessage.classList.add('hidden'); }
    if (!name || !username || !email || !password || !confirmPassword) { showRegisterError('يرجى ملء جميع الحقول'); return; }
    if (password !== confirmPassword) { showRegisterError('كلمة المرور غير متطابقة'); return; }
    if (password.length < 6) { showRegisterError('كلمة المرور يجب أن تكون 6 أحرف على الأقل'); return; }
    const existingUser = registeredUsers.find(u => u.username === username);
    if (existingUser) { showRegisterError('اسم المستخدم موجود بالفعل'); return; }
    const existingEmail = registeredUsers.find(u => u.email === email);
    if (existingEmail) { showRegisterError('البريد الإلكتروني موجود بالفعل'); return; }
    const newUser = { name, username, email, password, role: 'user', registeredAt: new Date().toISOString() };
    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    currentUser = { username, name, isAdmin: false, role: 'user' };
    saveUserSession();
    logActivity(`تسجيل مستخدم جديد: ${name} (${username})`);
    showMainWebsite();
    hideLoginScreen();
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('login-error');
    
    // Clear previous errors
    if (errorMessage) {
        errorMessage.classList.add('hidden');
    }
    
    // Validate credentials
    if (!username || !password) {
        showLoginError('يرجى إدخال اسم المستخدم وكلمة المرور');
        return;
    }
    
    // Check admin credentials
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        currentUser = { username, isAdmin: true };
        saveUserSession();
        logActivity(`تسجيل دخول إداري: ${username}`);
        showMainWebsite();
        hideLoginScreen();
        return;
    }
    
    // Check regular user credentials
    const user = registeredUsers.find(u => u.username === username && u.password === password);
    if (user) {
        currentUser = { username, name: user.name, isAdmin: false };
        saveUserSession();
        logActivity(`تسجيل دخول: ${user.name} (${username})`);
        showMainWebsite();
        hideLoginScreen();
        return;
    }
    
    showLoginError('اسم المستخدم أو كلمة المرور غير صحيحة');
}

// Handle logout
function handleLogout(e) {
    e.preventDefault();
    
    if (currentUser) {
        logActivity(`تسجيل خروج: ${currentUser.name || currentUser.username}`);
    }
    
    // Clear session
    currentUser = null;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('sessionTime');
    
    // Clear session timeout
    if (sessionTimeout) {
        clearTimeout(sessionTimeout);
        sessionTimeout = null;
    }
    
    // Show login screen
    hideMainWebsite();
    showLoginScreen();
}

// Save user session
function saveUserSession() {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('sessionTime', Date.now().toString());
    startSessionTimeout();
    populateRoleUsers();
}

// Start session timeout
function startSessionTimeout() {
    if (sessionTimeout) {
        clearTimeout(sessionTimeout);
    }
    
    sessionTimeout = setTimeout(() => {
        if (currentUser) {
            logActivity(`انتهت جلسة المستخدم: ${currentUser.name || currentUser.username}`);
            handleLogout({ preventDefault: () => {} });
        }
    }, SESSION_TIMEOUT);
}

// Show error messages
function showLoginError(message) {
    const errorMessage = document.getElementById('login-error');
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
        
        // Hide error after 5 seconds
        setTimeout(() => {
            errorMessage.classList.add('hidden');
        }, 5000);
    }
}

function showRegisterError(message) {
    const errorMessage = document.getElementById('register-error');
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
        
        // Hide error after 5 seconds
        setTimeout(() => {
            errorMessage.classList.add('hidden');
        }, 5000);
    }
}

// Hide main website
function hideMainWebsite() {
    const mainWebsite = document.getElementById('main-website');
    if (mainWebsite) {
        mainWebsite.classList.add('hidden');
    }
}

// Handle navigation
function handleNavigation(e) {
    e.preventDefault();
    
    const targetId = e.target.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Close mobile menu if open
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.remove('active');
    }
}

// Handle admin access
function handleAdminAccess(e) {
    e.preventDefault();
    
    if (!currentUser || !currentUser.isAdmin) {
        alert('ليس لديك صلاحية للوصول إلى لوحة التحكم');
        return;
    }
    
    const adminSection = document.getElementById('admin');
    if (adminSection) {
        adminSection.classList.remove('hidden');
        adminSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Handle encryption
function handleEncryption() {
    const text = document.getElementById('encrypt-text').value;
    const key = document.getElementById('encrypt-key').value;
    const result = document.getElementById('encrypted-result');
    
    if (!text || !key) {
        alert('يرجى إدخال النص ومفتاح التشفير');
        return;
    }
    
    const encrypted = encryptText(text, key);
    result.value = encrypted;
    
    logActivity(`تشفير نص بطول ${text.length} حرف`);
}

// Handle decryption
function handleDecryption() {
    const text = document.getElementById('decrypt-text').value;
    const key = document.getElementById('decrypt-key').value;
    const result = document.getElementById('decrypted-result');
    
    if (!text || !key) {
        alert('يرجى إدخال النص المشفر ومفتاح فك التشفير');
        return;
    }
    
    const decrypted = decryptText(text, key);
    result.value = decrypted;
    
    logActivity(`فك تشفير نص بطول ${text.length} حرف`);
}

// Simple encryption function (Caesar cipher with key)
function encryptText(text, key) {
    let encrypted = '';
    const keyNum = key.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % 26;
    
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        let code = char.charCodeAt(0);
        
        if (code >= 65 && code <= 90) { // A-Z
            encrypted += String.fromCharCode(((code - 65 + keyNum) % 26) + 65);
        } else if (code >= 97 && code <= 122) { // a-z
            encrypted += String.fromCharCode(((code - 97 + keyNum) % 26) + 97);
        } else if (code >= 1570 && code <= 1610) { // Arabic letters
            encrypted += String.fromCharCode(((code - 1570 + keyNum) % 40) + 1570);
        } else {
            encrypted += char;
        }
    }
    
    return encrypted;
}

// Simple decryption function
function decryptText(text, key) {
    let decrypted = '';
    const keyNum = key.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % 26;
    
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        let code = char.charCodeAt(0);
        
        if (code >= 65 && code <= 90) { // A-Z
            decrypted += String.fromCharCode(((code - 65 - keyNum + 26) % 26) + 65);
        } else if (code >= 97 && code <= 122) { // a-z
            decrypted += String.fromCharCode(((code - 97 - keyNum + 26) % 26) + 97);
        } else if (code >= 1570 && code <= 1610) { // Arabic letters
            decrypted += String.fromCharCode(((code - 1570 - keyNum + 40) % 40) + 1570);
        } else {
            decrypted += char;
        }
    }
    
    return decrypted;
}

// Handle add section
function handleAddSection() {
    const sectionName = document.getElementById('new-section').value.trim();
    
    if (!sectionName) {
        alert('يرجى إدخال اسم القسم');
        return;
    }
    
    // Add section to the page (simplified)
    alert(`تم إضافة القسم: ${sectionName}`);
    document.getElementById('new-section').value = '';
    
    logActivity(`إضافة قسم جديد: ${sectionName}`);
}

// Handle add video
function handleAddVideo() {
    const videoUrl = document.getElementById('new-video').value.trim();
    const section = document.getElementById('section-select').value;
    
    if (!videoUrl) {
        alert('يرجى إدخال رابط الفيديو');
        return;
    }
    
    // Add video to the specified section (simplified)
    alert(`تم إضافة الفيديو إلى قسم ${section}`);
    document.getElementById('new-video').value = '';
    
    logActivity(`إضافة فيديو جديد إلى قسم ${section}`);
}

// Update admin stats
function updateAdminStats() {
    const registeredUsersElement = document.getElementById('registered-users');
    const onlineUsersElement = document.getElementById('online-users');
    const totalVisitsElement = document.getElementById('total-visits');
    
    if (registeredUsersElement) {
        registeredUsersElement.textContent = registeredUsers.length;
    }
    
    if (onlineUsersElement) {
        onlineUsersElement.textContent = onlineUsers.length;
    }
    
    if (totalVisitsElement) {
        totalVisitsElement.textContent = totalVisits;
    }
}

// Update activity log
function updateActivityLog() {
    const activityLogElement = document.getElementById('activity-log');
    
    if (activityLogElement) {
        activityLogElement.innerHTML = activityLog
            .slice(-20) // Show last 20 activities
            .map(activity => `<div class="activity-item">${activity.timestamp} - ${activity.message}</div>`)
            .join('');
    }
}

// Log activity
function logActivity(message) {
    const activity = {
        timestamp: new Date().toLocaleString('ar-SA'),
        message: message
    };
    
    activityLog.push(activity);
    localStorage.setItem('activityLog', JSON.stringify(activityLog));
    
    // Update activity log if admin panel is visible
    updateActivityLog();
}

// Load stored data
function loadStoredData() {
    // Load from localStorage
    const storedUsers = localStorage.getItem('registeredUsers');
    const storedOnlineUsers = localStorage.getItem('onlineUsers');
    const storedActivityLog = localStorage.getItem('activityLog');
    
    if (storedUsers) {
        registeredUsers = JSON.parse(storedUsers);
    }
    
    if (storedOnlineUsers) {
        onlineUsers = JSON.parse(storedOnlineUsers);
    }
    
    if (storedActivityLog) {
        activityLog = JSON.parse(storedActivityLog);
    }
}

// Add some visual effects
function addVisualEffects() {
    // Add matrix rain effect
    createMatrixRain();
    
    // Add electric effects
    createElectricEffects();
    
    // Add code scrolling effect
    createCodeScrolling();
}

// Create matrix rain effect
function createMatrixRain() {
    const matrixContainer = document.querySelector('.matrix-rain');
    if (!matrixContainer) return;
    
    const characters = '01010101';
    const columns = 50;
    
    for (let i = 0; i < columns; i++) {
        const column = document.createElement('div');
        column.style.position = 'absolute';
        column.style.left = `${(i * 100) / columns}%`;
        column.style.top = '-100px';
        column.style.color = '#00ff00';
        column.style.fontSize = '12px';
        column.style.fontFamily = 'monospace';
        column.style.opacity = '0.3';
        column.style.animation = `matrixFall ${Math.random() * 3 + 2}s linear infinite`;
        column.style.animationDelay = `${Math.random() * 2}s`;
        
        let text = '';
        for (let j = 0; j < 20; j++) {
            text += characters[Math.floor(Math.random() * characters.length)] + '<br>';
        }
        column.innerHTML = text;
        
        matrixContainer.appendChild(column);
    }
}

// Create electric effects
function createElectricEffects() {
    const electricContainer = document.querySelector('.electric-effects');
    if (!electricContainer) return;
    
    // Add electric sparks
    for (let i = 0; i < 10; i++) {
        const spark = document.createElement('div');
        spark.style.position = 'absolute';
        spark.style.width = '2px';
        spark.style.height = '20px';
        spark.style.background = 'linear-gradient(to bottom, #00ff00, transparent)';
        spark.style.left = `${Math.random() * 100}%`;
        spark.style.top = `${Math.random() * 100}%`;
        spark.style.animation = `electricPulse ${Math.random() * 2 + 1}s ease-in-out infinite`;
        spark.style.animationDelay = `${Math.random() * 2}s`;
        
        electricContainer.appendChild(spark);
    }
}

// Create code scrolling effect
function createCodeScrolling() {
    const codeMatrix = document.querySelector('.code-matrix');
    if (!codeMatrix) return;
    
    const codeLines = [
        '01010101 11001100 10101010',
        '01110111 10001000 11110000',
        '01011010 10100101 11001100',
        '01111111 10000000 11111111'
    ];
    
    let currentLine = 0;
    setInterval(() => {
        codeMatrix.innerHTML = codeLines[currentLine];
        currentLine = (currentLine + 1) % codeLines.length;
    }, 2000);
}

// Initialize visual effects when page loads
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addVisualEffects, 1000);
});

// Add some terminal-like typing effect
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Add terminal typing effect to login screen
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const terminalOutputs = document.querySelectorAll('.terminal-line .output');
        terminalOutputs.forEach((output, index) => {
            setTimeout(() => {
                typeWriter(output, output.textContent, 30);
            }, index * 1000);
        });
    }, 1000);
});

// Add some random hacker-like messages
const hackerMessages = [
    'تم اختراق النظام بنجاح...',
    'جاري تحليل البيانات...',
    'تم اكتشاف ثغرة أمنية...',
    'جاري تشفير الاتصال...',
    'تم الوصول إلى الخادم...',
    'جاري تحليل الشبكة...',
    'تم تثبيت البرنامج الضار...',
    'جاري جمع المعلومات...'
];

// Show random hacker messages
function showHackerMessage() {
    const message = hackerMessages[Math.floor(Math.random() * hackerMessages.length)];
    console.log(`[MR HACKER] ${message}`);
}

// Show hacker messages periodically
setInterval(showHackerMessage, 10000);

// Add some 3D effects using CSS transforms
function add3DEffects() {
    const cards = document.querySelectorAll('.programming-card, .cybersecurity-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'perspective(1000px) rotateY(5deg) rotateX(5deg) translateZ(20px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
        });
    });
}

// Initialize 3D effects
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(add3DEffects, 2000);
});

// Add some particle effects
function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.position = 'fixed';
    particleContainer.style.top = '0';
    particleContainer.style.left = '0';
    particleContainer.style.width = '100%';
    particleContainer.style.height = '100%';
    particleContainer.style.pointerEvents = 'none';
    particleContainer.style.zIndex = '1';
    particleContainer.style.willChange = 'transform';
    particleContainer.style.transform = 'translateZ(0)';
    
    document.body.appendChild(particleContainer);
    
    // Create more particles for better effect
    for (let i = 0; i < 100; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = `${Math.random() * 4 + 1}px`;
        particle.style.height = `${Math.random() * 4 + 1}px`;
        particle.style.background = `hsl(${Math.random() * 60 + 120}, 100%, 50%)`;
        particle.style.borderRadius = '50%';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animation = `electricPulse ${Math.random() * 3 + 1}s ease-in-out infinite`;
        particle.style.animationDelay = `${Math.random() * 2}s`;
        particle.style.willChange = 'transform, opacity';
        particle.style.transform = 'translateZ(0)';
        
        particleContainer.appendChild(particle);
    }
}

// Initialize particles
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(createParticles, 3000);
});

// Create 3D background effects
function create3DBackgroundEffects() {
    createFloatingCubes();
    createHackerSymbols();
    createDataStreams();
    createSecurityParticles();
    createHackerWaves();
    createCyberRings();
}

// Create floating cubes
function createFloatingCubes() {
    const cubesContainer = document.querySelector('.floating-cubes');
    if (!cubesContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const cube = document.createElement('div');
        cube.style.position = 'absolute';
        cube.style.width = `${Math.random() * 30 + 10}px`;
        cube.style.height = `${Math.random() * 30 + 10}px`;
        cube.style.background = `linear-gradient(45deg, hsl(${Math.random() * 60 + 300}, 100%, 50%), hsl(${Math.random() * 60 + 300}, 100%, 30%))`;
        cube.style.left = `${Math.random() * 100}%`;
        cube.style.top = `${Math.random() * 100}%`;
        cube.style.animation = `floatingCubes ${Math.random() * 10 + 15}s linear infinite`;
        cube.style.animationDelay = `${Math.random() * 5}s`;
        cube.style.opacity = '0.2';
        cube.style.transform = 'perspective(1000px) rotateX(45deg) rotateY(45deg)';
        cube.style.willChange = 'transform, opacity';
        cube.style.boxShadow = '0 0 20px rgba(255, 0, 0, 0.5)';
        
        cubesContainer.appendChild(cube);
    }
}

// Create hacker symbols
function createHackerSymbols() {
    const symbolsContainer = document.querySelector('.hacker-symbols');
    if (!symbolsContainer) return;
    
    const symbols = ['HACK', 'MR', 'CYBER', 'SECURITY', 'PROTOCOL', 'MATRIX', 'CODE', 'SYSTEM', 'ACCESS', 'BREACH'];
    
    for (let i = 0; i < 30; i++) {
        const symbol = document.createElement('div');
        symbol.style.position = 'absolute';
        symbol.style.color = `hsl(${Math.random() * 60 + 120}, 100%, 50%)`;
        symbol.style.fontSize = `${Math.random() * 8 + 8}px`;
        symbol.style.fontFamily = 'monospace';
        symbol.style.fontWeight = 'bold';
        symbol.style.left = `${Math.random() * 100}%`;
        symbol.style.top = `${Math.random() * 100}%`;
        symbol.style.animation = `hackerSymbols ${Math.random() * 8 + 12}s linear infinite`;
        symbol.style.animationDelay = `${Math.random() * 3}s`;
        symbol.style.opacity = '0.1';
        symbol.style.textShadow = '0 0 10px currentColor';
        symbol.style.willChange = 'transform, opacity';
        symbol.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        
        symbolsContainer.appendChild(symbol);
    }
}

// Create data streams
function createDataStreams() {
    const streamsContainer = document.querySelector('.data-streams');
    if (!streamsContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const stream = document.createElement('div');
        stream.style.position = 'absolute';
        stream.style.width = `${Math.random() * 4 + 2}px`;
        stream.style.height = `${Math.random() * 200 + 100}px`;
        stream.style.background = `linear-gradient(to bottom, hsl(${Math.random() * 60 + 300}, 100%, 50%), transparent)`;
        stream.style.left = `${Math.random() * 100}%`;
        stream.style.top = `${Math.random() * 100}%`;
        stream.style.animation = `dataStreams ${Math.random() * 15 + 20}s linear infinite`;
        stream.style.animationDelay = `${Math.random() * 5}s`;
        stream.style.opacity = '0.2';
        stream.style.willChange = 'transform, opacity';
        stream.style.boxShadow = '0 0 20px currentColor';
        
        streamsContainer.appendChild(stream);
    }
}

// Create security particles
function createSecurityParticles() {
    const particlesContainer = document.querySelector('.security-particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = `${Math.random() * 6 + 2}px`;
        particle.style.height = `${Math.random() * 6 + 2}px`;
        particle.style.background = `hsl(${Math.random() * 60 + 120}, 100%, 50%)`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animation = `floatingCubes ${Math.random() * 20 + 25}s linear infinite`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.opacity = '0.1';
        particle.style.borderRadius = '50%';
        particle.style.willChange = 'transform, opacity';
        particle.style.boxShadow = '0 0 10px currentColor';
        
        particlesContainer.appendChild(particle);
    }
}

// Create hacker waves
function createHackerWaves() {
    const wavesContainer = document.querySelector('.hacker-waves');
    if (!wavesContainer) return;
    
    for (let i = 0; i < 25; i++) {
        const wave = document.createElement('div');
        wave.style.position = 'absolute';
        wave.style.width = `${Math.random() * 200 + 100}px`;
        wave.style.height = `${Math.random() * 4 + 2}px`;
        wave.style.background = `linear-gradient(90deg, transparent, hsl(${Math.random() * 60 + 300}, 100%, 50%), transparent)`;
        wave.style.left = `${Math.random() * 100}%`;
        wave.style.top = `${Math.random() * 100}%`;
        wave.style.animation = `hackerSymbols ${Math.random() * 15 + 20}s linear infinite`;
        wave.style.animationDelay = `${Math.random() * 8}s`;
        wave.style.opacity = '0.1';
        wave.style.transform = `rotate(${Math.random() * 180}deg)`;
        wave.style.willChange = 'transform, opacity';
        wave.style.boxShadow = '0 0 20px currentColor';
        
        wavesContainer.appendChild(wave);
    }
}

// Create cyber rings
function createCyberRings() {
    const ringsContainer = document.querySelector('.cyber-rings');
    if (!ringsContainer) return;
    
    for (let i = 0; i < 30; i++) {
        const ring = document.createElement('div');
        ring.style.position = 'absolute';
        ring.style.width = `${Math.random() * 100 + 50}px`;
        ring.style.height = `${Math.random() * 100 + 50}px`;
        ring.style.border = `2px solid hsl(${Math.random() * 60 + 300}, 100%, 50%)`;
        ring.style.borderRadius = '50%';
        ring.style.left = `${Math.random() * 100}%`;
        ring.style.top = `${Math.random() * 100}%`;
        ring.style.animation = `cyberGrid ${Math.random() * 25 + 30}s linear infinite`;
        ring.style.animationDelay = `${Math.random() * 12}s`;
        ring.style.opacity = '0.1';
        ring.style.willChange = 'transform, opacity';
        ring.style.boxShadow = '0 0 20px currentColor';
        
        ringsContainer.appendChild(ring);
    }
}

// Initialize 3D background effects when main website loads
function initialize3DEffects() {
    setTimeout(create3DBackgroundEffects, 1000);
    setTimeout(createDynamicBackground, 2000);
}

// Create dynamic background effects
function createDynamicBackground() {
    const mainWebsite = document.getElementById('main-website');
    if (!mainWebsite) return;
    
    // Add dynamic color shifting
    setInterval(() => {
        const hue = Math.random() * 60 + 300; // Red to orange range
        mainWebsite.style.background = `linear-gradient(135deg, hsl(${hue}, 100%, 5%) 0%, hsl(${hue + 20}, 100%, 10%) 50%, hsl(${hue}, 100%, 5%) 100%)`;
    }, 5000);
    
    // Add dynamic particle bursts
    setInterval(() => {
        createParticleBurst();
    }, 3000);
}

// Create particle burst effect
function createParticleBurst() {
    const burstContainer = document.createElement('div');
    burstContainer.style.position = 'fixed';
    burstContainer.style.top = '50%';
    burstContainer.style.left = '50%';
    burstContainer.style.transform = 'translate(-50%, -50%)';
    burstContainer.style.pointerEvents = 'none';
    burstContainer.style.zIndex = '1000';
    
    document.body.appendChild(burstContainer);
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = `hsl(${Math.random() * 60 + 300}, 100%, 50%)`;
        particle.style.borderRadius = '50%';
        particle.style.animation = `particleBurst 2s ease-out forwards`;
        particle.style.animationDelay = `${Math.random() * 0.5}s`;
        particle.style.boxShadow = '0 0 10px currentColor';
        
        const angle = (Math.PI * 2 * i) / 20;
        const distance = 100 + Math.random() * 50;
        particle.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
        
        burstContainer.appendChild(particle);
    }
    
    setTimeout(() => {
        document.body.removeChild(burstContainer);
    }, 2000);
}

// Setup tool event listeners
function setupToolEventListeners() {
    // Encryption/Decryption
    const encryptBtn = document.getElementById('encrypt-btn');
    const decryptBtn = document.getElementById('decrypt-btn');
    
    if (encryptBtn) {
        encryptBtn.addEventListener('click', handleEncryption);
    }
    
    if (decryptBtn) {
        decryptBtn.addEventListener('click', handleDecryption);
    }
    
    // Password Generator
    const generatePasswordBtn = document.getElementById('generate-password');
    const copyPasswordBtn = document.getElementById('copy-password');
    
    if (generatePasswordBtn) {
        generatePasswordBtn.addEventListener('click', handleGeneratePassword);
    }
    
    if (copyPasswordBtn) {
        copyPasswordBtn.addEventListener('click', handleCopyPassword);
    }
    
    // Hash Generator
    const generateHashBtn = document.getElementById('generate-hash');
    if (generateHashBtn) {
        generateHashBtn.addEventListener('click', handleGenerateHash);
    }
    
    // IP Scanner
    const startScanBtn = document.getElementById('start-scan');
    if (startScanBtn) {
        startScanBtn.addEventListener('click', handleStartScan);
    }
    
    // Text Analyzer
    const analyzeTextBtn = document.getElementById('analyze-text-btn');
    if (analyzeTextBtn) {
        analyzeTextBtn.addEventListener('click', handleAnalyzeText);
    }
    
    // Base64 Encoder/Decoder
    const encodeBtn = document.getElementById('encode-btn');
    const decodeBtn = document.getElementById('decode-btn');
    
    if (encodeBtn) {
        encodeBtn.addEventListener('click', handleBase64Encode);
    }
    
    if (decodeBtn) {
        decodeBtn.addEventListener('click', handleBase64Decode);
    }
}

// Handle password generation
function handleGeneratePassword() {
    const length = parseInt(document.getElementById('password-length').value);
    const includeUppercase = document.getElementById('include-uppercase').checked;
    const includeLowercase = document.getElementById('include-lowercase').checked;
    const includeNumbers = document.getElementById('include-numbers').checked;
    const includeSymbols = document.getElementById('include-symbols').checked;
    
    const password = generatePassword(length, includeUppercase, includeLowercase, includeNumbers, includeSymbols);
    document.getElementById('generated-password').value = password;
    
    logActivity(`توليد كلمة مرور بطول ${length} حرف`);
}

// Generate password
function generatePassword(length, uppercase, lowercase, numbers, symbols) {
    let charset = '';
    if (uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (numbers) charset += '0123456789';
    if (symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    if (charset === '') {
        return 'يرجى اختيار نوع واحد على الأقل';
    }
    
    let password = '';
    for (let i = 0; i < length; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    
    return password;
}

// Handle copy password
function handleCopyPassword() {
    const passwordField = document.getElementById('generated-password');
    passwordField.select();
    document.execCommand('copy');
    
    // Show feedback
    const copyBtn = document.getElementById('copy-password');
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'تم النسخ!';
    copyBtn.style.background = '#00ff00';
    
    setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.style.background = '';
    }, 2000);
}

// Handle hash generation
function handleGenerateHash() {
    const text = document.getElementById('hash-text').value;
    const algorithm = document.getElementById('hash-algorithm').value;
    const result = document.getElementById('hash-result');
    
    if (!text) {
        alert('يرجى إدخال النص المراد تجزئته');
        return;
    }
    
    const hash = generateHash(text, algorithm);
    result.value = hash;
    
    logActivity(`توليد ${algorithm.toUpperCase()} hash للنص`);
}

// Generate hash
function generateHash(text, algorithm) {
    // Simple hash implementation (for demo purposes)
    // In a real application, you would use a proper crypto library
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
        const char = text.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32-bit integer
    }
    
    // Convert to hex
    let hexHash = Math.abs(hash).toString(16);
    
    // Pad with zeros to match expected length
    const lengths = { md5: 32, sha1: 40, sha256: 64, sha512: 128 };
    const targetLength = lengths[algorithm] || 32;
    
    while (hexHash.length < targetLength) {
        hexHash = '0' + hexHash;
    }
    
    return hexHash;
}

// Handle IP scan
function handleStartScan() {
    const ipRange = document.getElementById('ip-range').value;
    const ports = document.getElementById('scan-ports').value;
    const results = document.getElementById('scan-results');
    
    if (!ipRange) {
        alert('يرجى إدخال نطاق IP');
        return;
    }
    
    results.innerHTML = 'جاري فحص الشبكة...<br>';
    
    // Simulate network scan
    setTimeout(() => {
        const portList = ports.split(',').map(p => p.trim());
        let scanResults = `نتائج فحص ${ipRange}:<br><br>`;
        
        // Simulate some results
        for (let i = 1; i <= 5; i++) {
            const ip = ipRange.replace('1-254', i);
            scanResults += `IP: ${ip}<br>`;
            portList.forEach(port => {
                const isOpen = Math.random() > 0.7;
                scanResults += `  Port ${port}: ${isOpen ? 'OPEN' : 'CLOSED'}<br>`;
            });
            scanResults += '<br>';
        }
        
        results.innerHTML = scanResults;
        logActivity(`فحص شبكة: ${ipRange}`);
    }, 2000);
}

// Handle text analysis
function handleAnalyzeText() {
    const text = document.getElementById('analyze-text').value;
    const results = document.getElementById('text-analysis');
    
    if (!text) {
        alert('يرجى إدخال النص المراد تحليله');
        return;
    }
    
    const analysis = analyzeText(text);
    results.innerHTML = analysis;
    
    logActivity(`تحليل نص بطول ${text.length} حرف`);
}

// Analyze text
function analyzeText(text) {
    const words = text.split(/\s+/).filter(word => word.length > 0);
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const lines = text.split('\n').length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    
    // Count character types
    const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length;
    const englishChars = (text.match(/[a-zA-Z]/g) || []).length;
    const numbers = (text.match(/[0-9]/g) || []).length;
    const symbols = (text.match(/[^a-zA-Z0-9\u0600-\u06FF\s]/g) || []).length;
    
    return `
        <strong>إحصائيات النص:</strong><br>
        عدد الكلمات: ${words.length}<br>
        عدد الأحرف (مع المسافات): ${chars}<br>
        عدد الأحرف (بدون مسافات): ${charsNoSpaces}<br>
        عدد الأسطر: ${lines}<br>
        عدد الجمل: ${sentences}<br><br>
        
        <strong>توزيع الأحرف:</strong><br>
        أحرف عربية: ${arabicChars}<br>
        أحرف إنجليزية: ${englishChars}<br>
        أرقام: ${numbers}<br>
        رموز خاصة: ${symbols}<br><br>
        
        <strong>متوسط طول الكلمة:</strong> ${(charsNoSpaces / words.length).toFixed(2)} حرف
    `;
}

// Handle Base64 encoding
function handleBase64Encode() {
    const text = document.getElementById('encode-text').value;
    const result = document.getElementById('encoded-result');
    
    if (!text) {
        alert('يرجى إدخال النص المراد تشفيره');
        return;
    }
    
    const encoded = btoa(unescape(encodeURIComponent(text)));
    result.value = encoded;
    
    logActivity(`تشفير Base64 للنص`);
}

// Handle Base64 decoding
function handleBase64Decode() {
    const text = document.getElementById('decode-text').value;
    const result = document.getElementById('decoded-result');
    
    if (!text) {
        alert('يرجى إدخال النص المشفر');
        return;
    }
    
    try {
        const decoded = decodeURIComponent(escape(atob(text)));
        result.value = decoded;
        logActivity(`فك تشفير Base64`);
    } catch (e) {
        result.value = 'خطأ: النص المدخل ليس Base64 صحيح';
    }
}

function safeTry(fn, fallback = '') { try { return fn(); } catch { return fallback; } }

document.addEventListener('DOMContentLoaded', function() {
    // URL tools
    const urlEncBtn = document.getElementById('url-encode-btn');
    const urlDecBtn = document.getElementById('url-decode-btn');
    urlEncBtn && urlEncBtn.addEventListener('click', () => {
        const txt = (document.getElementById('url-encode-text')||{}).value || '';
        const out = document.getElementById('url-encoded-result');
        if (out) out.value = encodeURIComponent(txt);
    });
    urlDecBtn && urlDecBtn.addEventListener('click', () => {
        const txt = (document.getElementById('url-decode-text')||{}).value || '';
        const out = document.getElementById('url-decoded-result');
        if (out) out.value = safeTry(()=>decodeURIComponent(txt), 'نص غير صالح');
    });

    // JWT tools (demo only, not secure signing)
    const jwtEncBtn = document.getElementById('jwt-encode-btn');
    const jwtDecBtn = document.getElementById('jwt-decode-btn');
    jwtEncBtn && jwtEncBtn.addEventListener('click', () => {
        const headerTxt = (document.getElementById('jwt-header')||{}).value || '{"alg":"HS256","typ":"JWT"}';
        const payloadTxt = (document.getElementById('jwt-payload')||{}).value || '{}';
        const secret = (document.getElementById('jwt-secret')||{}).value || '';
        const base64url = (s)=> btoa(unescape(encodeURIComponent(s))).replace(/=+$/,'').replace(/\+/g,'-').replace(/\//g,'_');
        const headerB64 = safeTry(()=>base64url(headerTxt), '');
        const payloadB64 = safeTry(()=>base64url(payloadTxt), '');
        // demo signature (NOT SECURE): just base64url of secret length
        const sig = base64url(String(secret.length));
        const token = `${headerB64}.${payloadB64}.${sig}`;
        const out = document.getElementById('jwt-result');
        if (out) out.value = token;
    });
    jwtDecBtn && jwtDecBtn.addEventListener('click', () => {
        const token = (document.getElementById('jwt-input')||{}).value || '';
        const parts = token.split('.');
        if (parts.length < 2) {
            const out = document.getElementById('jwt-decoded');
            if (out) out.value = 'JWT غير صالح';
            return;
        }
        const b64ToStr = (b)=> decodeURIComponent(escape(atob(b.replace(/-/g,'+').replace(/_/g,'/'))));
        const header = safeTry(()=>b64ToStr(parts[0]), '');
        const payload = safeTry(()=>b64ToStr(parts[1]), '');
        const out = document.getElementById('jwt-decoded');
        if (out) out.value = `Header:\n${header}\n\nPayload:\n${payload}`;
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const regForm = document.getElementById('register-form');
    if (regForm) {
        regForm.addEventListener('click', (e) => {
            const input = e.target.closest('input, textarea');
            if (input) {
                input.focus();
                input.select && input.select();
            }
        });
    }
});

function resetFormAnimation(formEl){
    if (!formEl) return;
    // Force reflow to restart CSS animations
    formEl.classList.remove('active');
    // small frame delay
    void formEl.offsetWidth;
    formEl.classList.add('active');
}

function switchToTab(tabType) {
    if (!tabType) return;
    const tabBtns = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.form-container');
    const btn = document.querySelector(`.tab-btn[data-tab="${tabType}"]`);
    const target = document.getElementById(`${tabType}-form-container`);
    if (!btn || !target) return;
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    forms.forEach(f => f.classList.remove('active'));
    target.classList.add('active');
    resetFormAnimation(target);
    const input = target.querySelector('input');
    input && setTimeout(()=>input.focus(), 2200); // after staged reveal
}

// Fallback explicit bindings
document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.querySelector('.tab-btn[data-tab="login"]');
    const registerBtn = document.querySelector('.tab-btn[data-tab="register"]');
    loginBtn && loginBtn.addEventListener('click', (e) => { e.preventDefault(); switchToTab('login'); }, { passive:false });
    registerBtn && registerBtn.addEventListener('click', (e) => { e.preventDefault(); switchToTab('register'); }, { passive:false });
});

const hackerFeed = [
    'Scanning ports: 22, 80, 443, 3306... OK',
    'Bruteforce module loaded... standby',
    'Decrypting payload... success',
    'Establishing secure tunnel... established',
    'Enumerating users... 5 found',
    'Escalating privileges... root',
    'Injecting shellcode... done',
    'Exfiltrating data packets... 3.2MB',
    'WAF bypass detected... routed',
    'Finalizing ops... complete'
];

function startCinematicLoading() {
    const textEl = document.querySelector('.loading-subtitle');
    if (!textEl) return;
    let line = 0;
    const tick = () => {
        const msg = hackerFeed[line % hackerFeed.length];
        typeWriter(textEl, msg, 20);
        line++;
    };
    tick();
    const interval = setInterval(tick, 600);
    // stop after ~6s
    setTimeout(()=> clearInterval(interval), 6000);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(startCinematicLoading, 400);
});

function enhanceMobileFocus() {
    const forms = document.querySelectorAll('#login-form, #register-form');
    forms.forEach(f => {
        f.addEventListener('focusin', (e) => {
            const el = e.target;
            if (el && el.scrollIntoView) {
                setTimeout(()=> el.scrollIntoView({ behavior:'smooth', block:'center' }), 50);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', enhanceMobileFocus);

function populateRoleUsers() {
    const sel = document.getElementById('role-user-select');
    if (!sel) return;
    sel.innerHTML = registeredUsers.map(u => `<option value="${u.username}">${u.username} (${u.role||'user'})</option>`).join('');
}

function bindRoleActions() {
    const setBtn = document.getElementById('set-role-btn');
    if (!setBtn) return;
    setBtn.addEventListener('click', () => {
        if (getRole(currentUser) !== 'admin') { alert('صلاحيات غير كافية'); return; }
        const userSel = document.getElementById('role-user-select');
        const roleSel = document.getElementById('role-select');
        const uname = userSel && userSel.value;
        const role = roleSel && roleSel.value;
        if (!uname || !role) return;
        const u = registeredUsers.find(x => x.username === uname);
        if (!u) return;
        u.role = role;
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
        logActivity(`تغيير دور ${uname} إلى ${role}`);
        populateRoleUsers();
        renderAdminUsers();
        updateAdminVisibility();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    populateRoleUsers();
    bindRoleActions();
});

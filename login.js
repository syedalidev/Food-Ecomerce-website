// Login Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initLoginForm();
    initPasswordToggle();
    initSocialButtons();
    initFormAnimations();
});

// Initialize Login Form
function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.querySelector('.login-btn');
    const btnText = loginBtn.querySelector('.btn-text');
    const spinner = loginBtn.querySelector('.fa-spinner');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;
            
            // Show loading state
            btnText.style.display = 'none';
            spinner.style.display = 'inline-block';
            loginBtn.disabled = true;
            
            // Simulate login process (replace with actual API call)
            setTimeout(() => {
                // Check if credentials are valid (demo validation)
                if (email && password) {
                    // Success
                    showNotification('Login successful! Redirecting...', 'success');
                    
                    // Store login state
                    if (remember) {
                        localStorage.setItem('userLoggedIn', 'true');
                        localStorage.setItem('userEmail', email);
                    } else {
                        sessionStorage.setItem('userLoggedIn', 'true');
                        sessionStorage.setItem('userEmail', email);
                    }
                    
                    // Redirect to main page after delay
                    setTimeout(() => {
                        window.location.href = 'main.page.html';
                    }, 1500);
                } else {
                    // Error
                    showNotification('Please fill in all fields correctly.', 'error');
                    
                    // Reset button state
                    btnText.style.display = 'inline';
                    spinner.style.display = 'none';
                    loginBtn.disabled = false;
                }
            }, 2000);
        });
    }
}

// Initialize Password Toggle
function initPasswordToggle() {
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle icon
            const icon = this.querySelector('i');
            if (type === 'password') {
                icon.className = 'fa-solid fa-eye';
            } else {
                icon.className = 'fa-solid fa-eye-slash';
            }
            
            // Add animation
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    }
}

// Initialize Social Login Buttons
function initSocialButtons() {
    const googleBtn = document.querySelector('.google-btn');
    const facebookBtn = document.querySelector('.facebook-btn');
    
    if (googleBtn) {
        googleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Google login coming soon!', 'info');
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }
    
    if (facebookBtn) {
        facebookBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Facebook login coming soon!', 'info');
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }
}

// Initialize Form Animations
function initFormAnimations() {
    const inputs = document.querySelectorAll('.form-group input');
    const labels = document.querySelectorAll('.form-group label');
    
    // Add focus animations
    inputs.forEach((input, index) => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-5px)';
            labels[index].style.color = 'var(--primary-color)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
            if (!this.value) {
                labels[index].style.color = 'var(--text-color)';
            }
        });
        
        // Add input animation
        input.addEventListener('input', function() {
            if (this.value) {
                this.style.borderColor = 'var(--primary-color)';
            } else {
                this.style.borderColor = '#e1e8ed';
            }
        });
    });
}

// Show Notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        font-weight: 500;
        max-width: 300px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Add floating label effect
function initFloatingLabels() {
    const inputs = document.querySelectorAll('.form-group input');
    
    inputs.forEach(input => {
        // Check if input has value on load
        if (input.value) {
            input.parentElement.classList.add('has-value');
        }
        
        input.addEventListener('input', function() {
            if (this.value) {
                this.parentElement.classList.add('has-value');
            } else {
                this.parentElement.classList.remove('has-value');
            }
        });
    });
}

// Initialize floating labels
document.addEventListener('DOMContentLoaded', initFloatingLabels);

// Add form validation
function validateForm() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    let isValid = true;
    
    // Email validation
    if (!email || !isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    } else {
        clearFieldError('email');
    }
    
    // Password validation
    if (!password || password.length < 6) {
        showFieldError('password', 'Password must be at least 6 characters');
        isValid = false;
    } else {
        clearFieldError('password');
    }
    
    return isValid;
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show field error
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorDiv = field.parentElement.querySelector('.field-error') || 
                    document.createElement('div');
    
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #e74c3c;
        font-size: 0.8rem;
        margin-top: 0.5rem;
        animation: fadeIn 0.3s ease;
    `;
    
    if (!field.parentElement.querySelector('.field-error')) {
        field.parentElement.appendChild(errorDiv);
    }
    
    field.style.borderColor = '#e74c3c';
}

// Clear field error
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorDiv = field.parentElement.querySelector('.field-error');
    
    if (errorDiv) {
        errorDiv.remove();
    }
    
    field.style.borderColor = '#e1e8ed';
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); }
        to { transform: translateX(0); }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .form-group.has-value label {
        color: var(--primary-color);
        transform: translateY(-2px);
    }
    
    .field-error {
        color: #e74c3c;
        font-size: 0.8rem;
        margin-top: 0.5rem;
        animation: fadeIn 0.3s ease;
    }
    
    .login-btn:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }
    
    .form-group input:invalid {
        border-color: #e74c3c;
    }
    
    .form-group input:valid {
        border-color: var(--primary-color);
    }
`;

document.head.appendChild(style);

// Check if user is already logged in
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('userLoggedIn') || sessionStorage.getItem('userLoggedIn');
    
    if (isLoggedIn) {
        // User is already logged in, redirect to main page
        window.location.href = 'main.page.html';
    }
}

// Check login status on page load
document.addEventListener('DOMContentLoaded', checkLoginStatus);

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Enter key submits form
    if (e.key === 'Enter' && document.activeElement.tagName === 'INPUT') {
        const form = document.getElementById('loginForm');
        if (form) {
            form.dispatchEvent(new Event('submit'));
        }
    }
    
    // Escape key clears form
    if (e.key === 'Escape') {
        const form = document.getElementById('loginForm');
        if (form) {
            form.reset();
            // Clear any error messages
            document.querySelectorAll('.field-error').forEach(error => error.remove());
            // Reset input borders
            document.querySelectorAll('.form-group input').forEach(input => {
                input.style.borderColor = '#e1e8ed';
            });
        }
    }
});

// Add form reset functionality
function resetForm() {
    const form = document.getElementById('loginForm');
    if (form) {
        form.reset();
        // Clear errors
        document.querySelectorAll('.field-error').forEach(error => error.remove());
        // Reset styles
        document.querySelectorAll('.form-group input').forEach(input => {
            input.style.borderColor = '#e1e8ed';
            input.parentElement.classList.remove('has-value');
        });
        // Reset button
        const loginBtn = document.querySelector('.login-btn');
        const btnText = loginBtn.querySelector('.btn-text');
        const spinner = loginBtn.querySelector('.fa-spinner');
        
        btnText.style.display = 'inline';
        spinner.style.display = 'none';
        loginBtn.disabled = false;
    }
}

// Add reset button (optional)
function addResetButton() {
    const form = document.getElementById('loginForm');
    if (form) {
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'reset-btn';
        resetBtn.textContent = 'Reset Form';
        resetBtn.style.cssText = `
            background: #95a5a6;
            color: white;
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 10px;
            cursor: pointer;
            margin-top: 1rem;
            transition: all 0.3s ease;
        `;
        
        resetBtn.addEventListener('click', resetForm);
        resetBtn.addEventListener('mouseenter', function() {
            this.style.background = '#7f8c8d';
            this.style.transform = 'translateY(-2px)';
        });
        resetBtn.addEventListener('mouseleave', function() {
            this.style.background = '#95a5a6';
            this.style.transform = 'translateY(0)';
        });
        
        form.appendChild(resetBtn);
    }
}

// Initialize reset button
document.addEventListener('DOMContentLoaded', addResetButton); 
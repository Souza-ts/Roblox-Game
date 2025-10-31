// Authentication Component
class AuthComponent {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.getElementById('loginBtn')?.addEventListener('click', () => {
            this.openLoginModal();
        });

        document.getElementById('signupBtn')?.addEventListener('click', () => {
            this.openSignupModal();
        });
    }

    openLoginModal() {
        this.showAuthModal('login');
    }

    openSignupModal() {
        this.showAuthModal('signup');
    }

    showAuthModal(type) {
        const title = type === 'login' ? 'Entrar na Conta' : 'Criar Conta';
        const buttonText = type === 'login' ? 'Entrar' : 'Cadastrar';
        const switchText = type === 'login' ? 'Não tem uma conta? Cadastre-se' : 'Já tem uma conta? Entre';
        const switchAction = type === 'login' ? 'signup' : 'login';

        const modalHTML = `
            <div class="auth-modal-overlay">
                <div class="auth-modal">
                    <div class="auth-modal-header">
                        <h2>${title}</h2>
                        <button class="auth-modal-close">&times;</button>
                    </div>
                    <div class="auth-modal-body">
                        <form class="auth-form">
                            ${type === 'signup' ? `
                                <div class="form-group">
                                    <label>Nome de Usuário</label>
                                    <input type="text" placeholder="Seu nome de usuário" required>
                                </div>
                            ` : ''}
                            <div class="form-group">
                                <label>E-mail</label>
                                <input type="email" placeholder="seu@email.com" required>
                            </div>
                            <div class="form-group">
                                <label>Senha</label>
                                <input type="password" placeholder="Sua senha" required>
                            </div>
                            <button type="submit" class="btn btn-primary btn-block">${buttonText}</button>
                        </form>
                        <div class="auth-modal-switch">
                            <a href="#" class="auth-switch-link" data-action="${switchAction}">${switchText}</a>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Remove existing modal if any
        this.removeExistingModal();

        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Add event listeners to modal
        this.setupModalEvents(type);
    }

    setupModalEvents(type) {
        const overlay = document.querySelector('.auth-modal-overlay');
        const closeBtn = document.querySelector('.auth-modal-close');
        const form = document.querySelector('.auth-form');
        const switchLink = document.querySelector('.auth-switch-link');

        // Close modal events
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.removeExistingModal();
            }
        });

        closeBtn.addEventListener('click', () => {
            this.removeExistingModal();
        });

        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAuthSubmit(type, form);
        });

        // Switch between login/signup
        switchLink.addEventListener('click', (e) => {
            e.preventDefault();
            this.removeExistingModal();
            if (type === 'login') {
                this.openSignupModal();
            } else {
                this.openLoginModal();
            }
        });
    }

    handleAuthSubmit(type, form) {
        const formData = new FormData(form);
        const email = form.querySelector('input[type="email"]').value;
        const password = form.querySelector('input[type="password"]').value;
        
        // Simulate API call
        setTimeout(() => {
            if (type === 'login') {
                alert(`Login realizado com sucesso!\nE-mail: ${email}`);
            } else {
                alert(`Conta criada com sucesso!\nE-mail: ${email}`);
            }
            this.removeExistingModal();
        }, 1000);
    }

    removeExistingModal() {
        const existingModal = document.querySelector('.auth-modal-overlay');
        if (existingModal) {
            existingModal.remove();
        }
    }
}

// Initialize auth component
document.addEventListener('DOMContentLoaded', () => {
    new AuthComponent();
});
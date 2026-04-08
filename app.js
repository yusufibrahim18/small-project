const app = {
    init() {
        this.cacheDOM();
        this.bindEvents();
        // Start by showing login section
        this.switchView('login-section');
    },

    cacheDOM() {
        // Nav Links
        this.navLinks = document.querySelectorAll('.nav-link');
        
        // Sections
        this.sections = document.querySelectorAll('.view-section');
        
        // Switch Links (like "Create an account")
        this.switchLinks = document.querySelectorAll('.switch-link');
        
        // Forms
        this.loginForm = document.getElementById('loginForm');
        this.registerForm = document.getElementById('registerForm');
    },

    bindEvents() {
        // Navigation clicks
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('data-target');
                this.switchView(targetId);
            });
        });

        // Inline switch links
        this.switchLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('data-target');
                this.switchView(targetId);
            });
        });

        // Form submissions (Mock logic)
        if(this.loginForm) {
            this.loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                // Mock authentication success
                // Simulate loading state on button
                const btn = this.loginForm.querySelector('button');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Authenticating...';
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    this.switchView('dashboard-section');
                }, 1000);
            });
        }

        if(this.registerForm) {
            this.registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                // Mock Registration success
                const btn = this.registerForm.querySelector('button');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Setting up account...';
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    // Automatically redirect to login or dashboard
                    this.switchView('login-section');
                    // Alert or toast would normally go here
                }, 1500);
            });
        }
    },

    switchView(sectionId) {
        // Hide all sections
        this.sections.forEach(sec => {
            sec.classList.remove('active');
        });

        // Deactivate all nav links
        this.navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            // Little delay for smoother transition
            setTimeout(() => {
                targetSection.classList.add('active');
            }, 50);
        }

        // Activate corresponding nav link if it exists
        const targetLink = document.querySelector(`.nav-link[data-target="${sectionId}"]`);
        if (targetLink) {
            targetLink.classList.add('active');
        } else {
            // If going to dashboard, we might not have a direct nav link for it initially, 
            // but we can manage active states here if needed.
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

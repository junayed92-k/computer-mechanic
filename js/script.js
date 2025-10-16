
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    // Close mobile menu if open
                    mobileMenu.classList.add('hidden');
                }
            });
        });

        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fadeInUp');
                    entry.target.classList.remove('hidden-initially');
                }
            });
        }, observerOptions);

        // Observe all elements with hidden-initially class
        document.querySelectorAll('.hidden-initially').forEach(el => {
            observer.observe(el);
        });

        // Contact form handling
        const contactForm = document.getElementById('contact-form');
        const formSuccess = document.getElementById('form-success');

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const service = formData.get('service');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !message) {
                // Show inline error message
                const errorDiv = document.createElement('div');
                errorDiv.className = 'mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg';
                errorDiv.textContent = 'Please fill in all required fields.';
                
                // Remove existing error messages
                const existingError = contactForm.querySelector('.bg-red-100');
                if (existingError) {
                    existingError.remove();
                }
                
                contactForm.appendChild(errorDiv);
                
                // Remove error message after 5 seconds
                setTimeout(() => {
                    errorDiv.remove();
                }, 5000);
                
                return;
            }
            
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Reset form
                contactForm.reset();
                
                // Show success message
                formSuccess.classList.remove('hidden');
                
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                }, 5000);
                
                // Remove any error messages
                const existingError = contactForm.querySelector('.bg-red-100');
                if (existingError) {
                    existingError.remove();
                }
            }, 1500);
        });

        // Add scroll effect to navigation
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 100) {
                nav.classList.add('bg-white/95', 'backdrop-blur-sm');
            } else {
                nav.classList.remove('bg-white/95', 'backdrop-blur-sm');
            }
        });

        // Add staggered animation delays to service cards
        document.querySelectorAll('#services .card-hover').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });

        // Add staggered animation delays to portfolio cards
        document.querySelectorAll('#portfolio .card-hover').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;
        });

        // Add staggered animation delays to testimonial cards
        document.querySelectorAll('#testimonials .card-hover').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.15}s`;
        });

 // Mobile Navigation Toggle
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        const closeBtn = document.getElementById('closeBtn');
        const mobileNav = document.getElementById('mobileNav');

        // Open Mobile Menu
        hamburgerBtn.addEventListener('click', () => {
            mobileNav.classList.add('open');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });

        // Close Mobile Menu
        closeBtn.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            document.body.style.overflow = 'auto'; // Restore scrolling
        });

        // Close menu when clicking a link inside it
        const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
                document.body.style.overflow = 'auto';
            });
        });

        // Form Submission Handling
        const contactForm = document.getElementById('contactForm');

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default page reload

            // Get values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simple validation visual feedback
            const btn = this.querySelector('button');
            const originalText = btn.textContent;
            
            btn.textContent = 'Sending...';
            btn.disabled = true;
            btn.style.opacity = '0.7';

            // Simulate API call delay
            setTimeout(() => {
                alert(`Thank you, ${name}! We have received your message. We will contact you at ${email} shortly.`);
                
                // Reset form
                contactForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
                btn.style.opacity = '1';
            }, 1000);
        });

        // Smooth Scroll for Navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if(target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
  // Resume download functionality
        document.getElementById('downloadBtn').addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create a temporary link element
            const link = document.createElement('a');
            
            // Set the href to the path of your resume PDF
            link.href = 'RESUME.pdf';
            
            // Set the download attribute with the desired filename
            link.download = 'DHINESH_K_Resume.pdf';
            
            // Append to the body, click, and remove
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Add a visual feedback for the download
            const originalText = this.textContent;
            this.textContent = 'Resume Downloaded!';
            this.style.background = '#4CAF50';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '#7cf03d';
            }, 2000);
        });

        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(31, 36, 45, 0.95)';
                navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(31, 36, 45, 0.9)';
                navbar.style.boxShadow = 'none';
            }
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('nav a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                if (this.getAttribute('href').startsWith('#')) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });

        // Text animation for the rotating skills
        const textSpans = document.querySelectorAll('.home-info h2 span');
        textSpans.forEach(span => {
            const text = span.getAttribute('data-text');
            span.textContent = text;
        });

        // Create floating particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 30;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                // Random properties
                const size = Math.random() * 10 + 5;
                const posX = Math.random() * 100;
                const delay = Math.random() * 15;
                const duration = Math.random() * 10 + 15;
                
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${posX}vw`;
                particle.style.animationDelay = `${delay}s`;
                particle.style.animationDuration = `${duration}s`;
                
                particlesContainer.appendChild(particle);
            }
        }

        // Initialize particles
        createParticles();

        // Add typing effect to the description
        const descriptionText = "I'm a passionate frontend developer with expertise in  HTML, CSS, and JavaScript. I create responsive and interactive web experiences that engage users and deliver results.";
      
        const descriptionElement = document.querySelector('.home-info p');
        
        function typeWriter(text, element, speed = 50) {
            element.textContent = '';
            let i = 0;
            
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            
            type();
        }

        // Start typing animation when page loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                typeWriter(descriptionText, descriptionElement);
            }, 1000);
        });
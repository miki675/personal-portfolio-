    const statusTexts = [
            'Seeking new challenges',
            'Available for projects',
            'Open to opportunities'
        ];
        let statusIndex = 0;
        const statusElement = document.getElementById('statusText');

        function changeStatus() {
            statusIndex = (statusIndex + 1) % statusTexts.length;
            statusElement.style.opacity = '0';
            
            setTimeout(() => {
                statusElement.textContent = statusTexts[statusIndex];
                statusElement.style.opacity = '1';
            }, 300);
        }

        statusElement.style.transition = 'opacity 0.3s ease';
        setInterval(changeStatus, 3000);

        // Typing animation for hero text
        const roles = [
            'Web Developer',
            'WordPress Developer',
            'QA Engineer'
        ];
        
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typingElement = document.getElementById('typingText');
        const typingSpeed = 100;
        const deletingSpeed = 50;
        const pauseTime = 2000;

        function typeText() {
            const currentRole = roles[roleIndex];
            
            if (!isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                
                if (charIndex === currentRole.length) {
                    isDeleting = true;
                    setTimeout(typeText, pauseTime);
                    return;
                }
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                
                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(typeText, 500);
                    return;
                }
            }
            
            setTimeout(typeText, isDeleting ? deletingSpeed : typingSpeed);
        }

        typeText();

        // Modal functions
        function openModal() {
            document.getElementById('modalOverlay').classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            document.getElementById('modalOverlay').classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        function closeModalOnOverlay(event) {
            if (event.target.id === 'modalOverlay') {
                closeModal();
            }
        }

        // Close modal with Escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeModal();
            }
        });
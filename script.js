// SILICA NEXUS: Logic Interface
// Strict adherence to 2D manipulation, no 3D scrolling utilized.

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Terminal Boot Sequence Array
    const bootSequence = [
        "INITIALIZING SILICA NEXUS KERNEL v4.8.2...",
        "BYPASSING NEURAL FIREWALLS...",
        "CONNECTING TO BIOMETRIC DATABANK...",
        "DECRYPTING CORPORATE MANIFESTO...",
        "SYSTEM OVERRIDE COMPLETE.",
        "WELCOME TO THE NEW FLESH."
    ];

    const bootTextElement = document.getElementById('boot-text');
    const bootScreen = document.getElementById('boot-screen');
    let lineIndex = 0;

    function typeWriterEffect() {
        if (lineIndex < bootSequence.length) {
            bootTextElement.innerHTML += bootSequence[lineIndex] + "<br>";
            lineIndex++;
            setTimeout(typeWriterEffect, 400); // Speed of line generation
        } else {
            setTimeout(() => {
                bootScreen.style.opacity = '0';
                setTimeout(() => {
                    bootScreen.style.display = 'none';
                    initScrollReveal(); // Trigger reveals after boot
                }, 800);
            }, 1000);
        }
    }

    // Initiate boot sequence
    setTimeout(typeWriterEffect, 500);

    // 2. Floating Central Hub Logic
    const nexusHub = document.getElementById('nexus-hub');
    const hubToggle = document.getElementById('hub-toggle');
    const hubLinks = document.querySelectorAll('.hub-links a');

    // Toggle expansion
    hubToggle.addEventListener('click', () => {
        nexusHub.classList.toggle('collapsed');
        nexusHub.classList.toggle('expanded');
    });

    // Auto-collapse hub when a link is clicked
    hubLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(window.innerWidth < 900) {
                nexusHub.classList.add('collapsed');
                nexusHub.classList.remove('expanded');
            }
        });
    });

    // 3. Flat-Axis Scroll Reveal (Intersection Observer)
    const sections = document.querySelectorAll('.section-container');

    function initScrollReveal() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15 // Triggers when 15% of section is visible
        };

        const sectionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Run once per section
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    // 4. Secure Uplink Form Submission Simulation
    const form = document.getElementById('nexus-form');
    const formResponse = document.getElementById('form-response');
    const submitBtn = document.querySelector('.form-submit');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload
        
        // Button UI change to simulate processing
        submitBtn.textContent = 'TRANSMITTING...';
        submitBtn.style.backgroundColor = 'var(--accent-color)';
        submitBtn.style.color = 'var(--text-primary)';
        submitBtn.disabled = true;

        setTimeout(() => {
            formResponse.classList.remove('hidden');
            submitBtn.textContent = 'TRANSMIT_DATA';
            submitBtn.style.backgroundColor = 'transparent';
            submitBtn.disabled = false;
            form.reset(); // Clear form

            // Hide response after a few seconds
            setTimeout(() => {
                formResponse.classList.add('hidden');
            }, 5000);

        }, 2000); // 2 second mock delay
    });
});
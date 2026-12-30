document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // IMAGE CAROUSEL LOGIC
    // ==========================================
    const track = document.querySelector('.slide-track');
    const slides = Array.from(document.querySelectorAll('.slide'));
    const dots = Array.from(document.querySelectorAll('.dot'));
    const nextBtn = document.querySelector('.carousel-btn.next');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    
    let currentIndex = 0;

    // Guard clause: ensure layout components exist before executing
    if (!track || slides.length === 0) return;

    // Core function to move slides smoothly
    const updateSlider = (index) => {
        // Dynamically get the width of one slide block
        const slideWidth = slides[0].getBoundingClientRect().width;
        
        // Slide the entire track using a CSS transformation matrix
        track.style.transform = `translateX(-${slideWidth * index}px)`;
        track.style.transition = 'transform 0.5s ease-in-out';
        
        // Update active indicator dot highlight
        dots.forEach(dot => dot.classList.remove('active'));
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentIndex = index;
    };

    // Next Button Click Trigger
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentIndex < slides.length - 1) {
                updateSlider(currentIndex + 1);
            } else {
                updateSlider(0); // Optional: loops back to the first slide
            }
        });
    }

    // Previous Button Click Trigger
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                updateSlider(currentIndex - 1);
            } else {
                updateSlider(slides.length - 1); // Optional: loops to the last slide
            }
        });
    }

    // Indicator Dot Click Triggers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateSlider(index);
        });
    });

    // Auto-recalculate slide layout when rotating tablet or resizing desktop viewports
    window.addEventListener('resize', () => {
        // Temporarily kill transitions during snap updates
        track.style.transition = 'none';
        updateSlider(currentIndex);
    });
});

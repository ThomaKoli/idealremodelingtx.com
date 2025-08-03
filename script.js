document.addEventListener('DOMContentLoaded', function() {
    // Testimonial Carousel Logic
    const testimonials = document.querySelectorAll('.testimonial');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentIndex = 0;

    function showTestimonial(index) {
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        // Show the correct one
        testimonials[index].classList.add('active');
    }

    function showNext() {
        currentIndex++;
        if (currentIndex >= testimonials.length) {
            currentIndex = 0; // Loop back to the first one
        }
        showTestimonial(currentIndex);
    }

    function showPrev() {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = testimonials.length - 1; // Loop to the last one
        }
        showTestimonial(currentIndex);
    }

    // Event Listeners for carousel buttons
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', showNext);
        prevBtn.addEventListener('click', showPrev);
    }

    // Initially show the first testimonial
    if (testimonials.length > 0) {
        showTestimonial(currentIndex);
    }
});
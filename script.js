
window.slideReviews = function (direction) {
    const slider = document.getElementById("reviewsSlider");
    if (!slider) return;

    const cards = slider.querySelectorAll(".review-card");
    if (!cards.length) return;

    const gap = parseFloat(getComputedStyle(slider).gap) || 20;
    const cardWidth = cards[0].getBoundingClientRect().width;
    const visibleCards = window.innerWidth <= 600 ? 1 :
                         window.innerWidth <= 1000 ? 2 : 4;

    const moveDistance = (cardWidth + gap) * visibleCards;

    slider.scrollBy({
        left: direction * moveDistance,
        behavior: "smooth"
    });
};

// HOME GALLERY SCROLL ANIMATION

const galleryImages = document.querySelectorAll(".home-gallery-grid img");

const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-gallery");
            galleryObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

galleryImages.forEach((img) => {
    img.classList.add("gallery-reveal");
    galleryObserver.observe(img);
});

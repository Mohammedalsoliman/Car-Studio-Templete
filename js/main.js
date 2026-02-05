let navToglle = document.getElementById('nav-tog');
let ul = document.querySelector('nav ul');
navToglle.addEventListener("click", function () {
    ul.classList.toggle("active");
})

const fadeUp = document.querySelectorAll(".fadeInUp");
const appearOnScroll = new IntersectionObserver(
    function (entries) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate");
                appearOnScroll.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.10 }
);
fadeUp.forEach((element) => {
    appearOnScroll.observe(element);
});

// gallery Filtering
document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            // Remove active class from all buttons
            filterButtons.forEach((btn) => btn.classList.remove("active"));
            // Add active class to clicked button
            button.classList.add("active");
            const filterValue = button.getAttribute("data-filter");
            portfolioItems.forEach((item) => {
                if (
                    filterValue === "all" ||
                    item.getAttribute("data-category") === filterValue
                ) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
}); 
document.addEventListener("DOMContentLoaded", () => {
    // Automatically update the copyright year.
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Get the project elements and controls.
    const projectCards = [
        ...document.querySelectorAll(".project-card")
    ];

    const searchInput = document.getElementById("project-search");
    const filterButtons = [
        ...document.querySelectorAll(".filter-btn")
    ];
    const projectCount = document.getElementById("project-count");

    let activeCategory = "all";

    function filterProjects() {
        const searchTerm = searchInput.value
            .trim()
            .toLowerCase();

        let visibleCount = 0;

        projectCards.forEach((card) => {
            const text = card.textContent.toLowerCase();
            const category = card.dataset.category;

            const matchesSearch = text.includes(searchTerm);
            const matchesCategory =
                activeCategory === "all" ||
                category === activeCategory;

            const isVisible = matchesSearch && matchesCategory;

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }
        });

        projectCount.textContent =
            `Showing ${visibleCount} of ${projectCards.length} projects`;
    }

    // Search projects as the user types.
    searchInput.addEventListener("input", filterProjects);

    // Filter projects by category.
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeCategory = button.dataset.category;

            filterButtons.forEach((item) => {
                const isActive = item === button;

                item.classList.toggle("active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });

            filterProjects();
        });

        button.setAttribute(
            "aria-pressed",
            String(button.classList.contains("active"))
        );
    });

    // Show the initial project count.
    filterProjects();
});
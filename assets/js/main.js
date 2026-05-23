document.addEventListener("DOMContentLoaded", () => {
    // === SCROLLSPY В САЙДБАРЕ РАСТЕНИЙ ===
    const sections = document.querySelectorAll('.ed-section');
    const navItems = document.querySelectorAll('.ed-sidebar li');

    if (sections.length > 0 && navItems.length > 0) {
        // Опции Intersection Observer
        const options = {
            root: null,
            // Срабатывает, когда секция доходит до 150px от верха экрана (ниже хедера)
            // И ограничивает нижнюю зону (чтобы длинные секции не перебивали)
            rootMargin: '-150px 0px -60% 0px', 
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    if (id) {
                        // Убираем active у всех
                        navItems.forEach(item => item.classList.remove('active'));
                        
                        // Добавляем active к текущему
                        const activeLink = document.querySelector(`.ed-sidebar a[href="#${id}"]`);
                        if (activeLink && activeLink.parentElement) {
                            activeLink.parentElement.classList.add('active');
                        }
                    }
                }
            });
        }, options);

        sections.forEach(section => {
            observer.observe(section);
        });
    }
});

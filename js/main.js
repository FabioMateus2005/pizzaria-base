(function () {
    "use strict";

    function initMobileNav() {
        var toggle = document.getElementById("nav-toggle");
        var panel = document.getElementById("nav-mobile-panel");
        if (!toggle || !panel) return;

        function setOpen(open) {
            panel.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            panel.setAttribute("aria-hidden", open ? "false" : "true");
            toggle.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
            toggle.textContent = open ? "close" : "menu";
        }

        toggle.addEventListener("click", function () {
            setOpen(!panel.classList.contains("is-open"));
        });

        panel.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                setOpen(false);
            });
        });
    }

    function initMenuFilters() {
        var section = document.getElementById("our-menu");
        if (!section) return;

        var cards = section.querySelectorAll(".menu-card");
        var filterBtns = section.querySelectorAll("[data-menu-filter]");
        var searchInput = section.querySelector("#menu-search");
        var activeCategory = "all";

        function normalize(s) {
            return (s || "").toLowerCase().trim();
        }

        function applyFilter() {
            var q = searchInput ? normalize(searchInput.value) : "";

            cards.forEach(function (card) {
                var cat = normalize(card.getAttribute("data-category"));
                var title = normalize(card.getAttribute("data-title"));
                var desc = normalize(card.getAttribute("data-desc"));

                var catOk =
                    activeCategory === "all" || cat === activeCategory;
                var searchOk =
                    !q ||
                    title.indexOf(q) !== -1 ||
                    desc.indexOf(q) !== -1;

                card.classList.toggle("is-hidden", !(catOk && searchOk));
            });
        }

        filterBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                activeCategory = normalize(btn.getAttribute("data-menu-filter"));

                filterBtns.forEach(function (b) {
                    var isActive =
                        normalize(b.getAttribute("data-menu-filter")) ===
                        activeCategory;
                    b.classList.toggle("bg-secondary-container", isActive);
                    b.classList.toggle("text-on-secondary-container", isActive);
                    b.classList.toggle("bg-surface-container-highest", !isActive);
                    b.classList.toggle("text-on-surface", !isActive);
                });

                applyFilter();
            });
        });

        if (searchInput) {
            searchInput.addEventListener("input", applyFilter);
        }
    }

    function initAddToCartFeedback() {
        document.querySelectorAll("[data-add-to-cart]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                btn.disabled = true;
                var prev = btn.textContent;
                btn.textContent = "Adicionado!";
                window.setTimeout(function () {
                    btn.textContent = prev;
                    btn.disabled = false;
                }, 1200);
            });
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        initMobileNav();
        initMenuFilters();
        initAddToCartFeedback();
    });
})();

(function() {
    const offcanvasEl = document.getElementById('offcanvasNavbar');
    if (!offcanvasEl) return;

    const links = offcanvasEl.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // ...
        });
    });
})();

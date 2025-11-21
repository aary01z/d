// Fix viewport scaling only on mobile
(function() {
    if(window.innerWidth <= 1024) {
        const viewport = document.querySelector('meta[name=viewport]');
        if(viewport) {
            viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
        }
        document.body.style.overflowX = 'hidden';
    }
})();

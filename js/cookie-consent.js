(function () {
    const banner = document.getElementById('cookie-preferences');
    const settings = document.getElementById('cookie-settings');
    const key = 'cookie-consent';
    banner.hidden = cookieChoice === 'accepted' || cookieChoice === 'rejected';

    // Keep the footer reachable as the fixed banner wraps or disappears.
    const spacer = document.createElement('div');
    spacer.setAttribute('aria-hidden', 'true');
    banner.before(spacer);
    function reserveSpace() {
        spacer.style.height = banner.hidden ? '0px' : Math.ceil(banner.getBoundingClientRect().height + 1) + 'px';
    }
    reserveSpace();
    if ('ResizeObserver' in window) {
        new ResizeObserver(reserveSpace).observe(banner);
    } else {
        window.addEventListener('resize', reserveSpace);
    }

    settings.addEventListener('click', function (event) {
        event.preventDefault();
        try {
            localStorage.removeItem(key);
        } catch (error) { /* Storage may be blocked. */ }
        gtag('consent', 'update', {analytics_storage: 'denied'});
        banner.hidden = false;
        reserveSpace();
        document.getElementById('cookie-title').focus({preventScroll: true});
    });

    banner.querySelectorAll('button').forEach(function (button) {
        button.addEventListener('click', function () {
            gtag('consent', 'update', {
                analytics_storage: button.value === 'accepted' ? 'granted' : 'denied'
            });
            try {
                localStorage.setItem(key, button.value);
            } catch (error) { /* The choice applies only to this page. */ }
            banner.hidden = true;
            reserveSpace();
            settings.focus({preventScroll: true});
        });
    });
})();

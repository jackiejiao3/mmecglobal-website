(function () {
    const banner = document.getElementById('cookie-preferences');
    const settings = document.getElementById('cookie-settings');
    const key = 'cookie-consent';
    banner.hidden = cookieChoice === 'accepted' || cookieChoice === 'rejected';

    settings.addEventListener('click', function (event) {
        event.preventDefault();
        try {
            localStorage.removeItem(key);
        } catch (error) { /* Storage may be blocked. */ }
        gtag('consent', 'update', {analytics_storage: 'denied'});
        banner.hidden = false;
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
            settings.focus({preventScroll: true});
        });
    });
})();

function getCookie(name) {
    var v = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
    return v ? v[2] : null;
}
function setCookie(name, value, days) {
    var d = new Date();
    d.setTime(d.getTime() + 24 * 60 * 60 * 1000 * (days || 365));
    document.cookie = name + "=" + value + ";path=/;SameSite=strict;expires=" + d.toUTCString();
}
function toggleDarkMode() {
    var dark = document.documentElement.classList.toggle('dark');
    setCookie('theme', dark ? 'dark' : 'light');
}
(function () {
    var theme = getCookie('theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (theme === 'dark' || (theme === null && prefersDark)) {
        document.documentElement.classList.add('dark');
    }
})();

// Initialize AOS and Icons
AOS.init({ duration: 1000, once: true });
lucide.createIcons();

// Dark Mode Toggle
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

themeBtn.addEventListener('click', () => {
    const isDark = body.getAttribute('data-theme') === 'dark';
    body.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeBtn.innerHTML = isDark ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>';
    lucide.createIcons();
});

// Terminal Tabs Logic
function openTab(evt, tabName) {
    const bodies = document.querySelectorAll('.terminal-body');
    const tabs = document.querySelectorAll('.tab-link');

    bodies.forEach(body => body.classList.add('hidden'));
    tabs.forEach(tab => tab.classList.remove('active'));

    document.getElementById(tabName).classList.remove('hidden');
    evt.currentTarget.classList.add('active');
}
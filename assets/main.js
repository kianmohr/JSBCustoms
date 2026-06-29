/* JSB Customs — Shared JavaScript */

// Mobile menu
const hbtn  = document.getElementById('hbtn');
const mmenu = document.getElementById('mmenu');
if (hbtn) hbtn.addEventListener('click', () => mmenu.classList.toggle('open'));
function mm() { if (mmenu) mmenu.classList.remove('open'); }

// FAQ accordion — works for both home page (.fi) and full FAQ page (.faq-item)
function toggleFaq(btn) {
    const item = btn.parentElement;
    const open = item.classList.contains('open');
    document.querySelectorAll('.fi.open, .faq-item.open').forEach(el => el.classList.remove('open'));
    if (!open) item.classList.add('open');
}

// Home page gallery tabs (.g-tab)
document.querySelectorAll('.g-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.g-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// Full gallery page tab filtering (.gtab + data-cat)
function switchTab(btn, cat) {
    document.querySelectorAll('.gtab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#gallery-grid .gi').forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
    });
}

// Quote / Contact form: show inline success message
function submitQuote(e) {
    e.preventDefault();
    const form = e.target;
    const success = form.querySelector('.form-success') || document.getElementById('form-success');
    form.reset();
    if (success) success.style.display = 'block';
    const fileText = document.getElementById('file-text');
    if (fileText) fileText.textContent = '📎 Click to upload photos (JPG, PNG, HEIC)';
}

// File upload label update
function updateFileLabel(input) {
    const n = input.files.length;
    const label = document.getElementById('file-text');
    if (label) label.textContent = n > 0
        ? `${n} file${n > 1 ? 's' : ''} selected`
        : '📎 Click to upload photos (JPG, PNG, HEIC)';
}

// Scroll reveal
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); }
    });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Navbar shadow on scroll
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) nav.style.boxShadow = window.scrollY > 20 ? '0 2px 20px rgba(0,0,0,.6)' : '';
});

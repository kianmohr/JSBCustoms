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

// Gallery lightbox — opens full story text for .gi tiles with a data-story attribute
function openGiModal(el) {
    const story = el.dataset.story;
    if (!story) return;
    const modal = document.getElementById('giModal');
    const img = el.querySelector('img');
    document.getElementById('giModalImg').src = img ? img.src : '';
    document.getElementById('giModalImg').alt = img ? img.alt : '';
    document.getElementById('giModalText').textContent = story;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeGiModal(e) {
    if (e && e.target.closest('.gi-modal-inner') && !e.target.closest('.gi-modal-close')) return;
    document.getElementById('giModal').classList.remove('open');
    document.body.style.overflow = '';
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeGiModal();
});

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

// About page — keep owner photo vertically centred in viewport while sticky
const aboutImg = document.querySelector('.about-img');
if (aboutImg) {
    const NAV_H = 68;
    const setAboutImgOffset = () => {
        const offset = Math.max(NAV_H + 16, (window.innerHeight - aboutImg.offsetHeight) / 2);
        aboutImg.style.top = offset + 'px';
    };
    setAboutImgOffset();
    window.addEventListener('resize', setAboutImgOffset);
}

// Navbar shadow on scroll
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) nav.style.boxShadow = window.scrollY > 20 ? '0 2px 20px rgba(0,0,0,.6)' : '';
});

// Brand strip — magnetic hover pull on each logo housing box (desktop/mouse only)
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.brand-chip').forEach(chip => {
        chip.addEventListener('mousemove', (e) => {
            const rect = chip.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            chip.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
        });
        chip.addEventListener('mouseleave', () => { chip.style.transform = ''; });
    });
}

// Brand strip — continuous marquee driven by rAF, eases speed to 0 on hover
// instead of hard-pausing, and eases back up to cruise speed on mouse-leave.
(function () {
    const strip = document.querySelector('.brand-strip');
    const track = document.querySelector('.brand-track');
    if (!strip || !track) return;

    let half = track.scrollWidth / 2;
    let cruiseSpeed = 1;
    let speed = 0;
    let targetSpeed = 0;
    let x = 0;

    function recalc() {
        half = track.scrollWidth / 2;
        const seconds = window.matchMedia('(max-width:480px)').matches ? 50 : 40;
        cruiseSpeed = half / (seconds * 60);
        if (targetSpeed !== 0) targetSpeed = cruiseSpeed;
    }
    recalc();
    targetSpeed = cruiseSpeed;
    window.addEventListener('resize', recalc);
    window.addEventListener('load', recalc);

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        strip.addEventListener('mouseenter', () => { targetSpeed = 0; });
        strip.addEventListener('mouseleave', () => { targetSpeed = cruiseSpeed; });
    }

    function frame() {
        speed += (targetSpeed - speed) * 0.045;
        x -= speed;
        if (half > 0 && Math.abs(x) >= half) x += half;
        track.style.transform = `translateX(${x}px)`;
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
})();

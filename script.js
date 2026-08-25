// =========================================
// 1. Inisialisasi SVG Icons (Lucide Icons)
// =========================================
function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
}

// Inline SVG Icon Helper (Bebas Emoji)
const SVG_ICONS = {
    sun: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    moon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    externalLink: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    checkCircle: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>`
};

// =========================================
// 2. Dark/Light Mode Switcher (SVG Only)
// =========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIconContainer = document.getElementById('theme-icon');
const body = document.body;

function updateThemeUI(isDark) {
    if (isDark) {
        body.classList.add('dark-mode');
        body.classList.remove('light-mode');
        themeToggleBtn.setAttribute('title', 'Ganti ke Mode Terang');
        themeToggleBtn.innerHTML = SVG_ICONS.sun;
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeToggleBtn.setAttribute('title', 'Ganti ke Mode Gelap');
        themeToggleBtn.innerHTML = SVG_ICONS.moon;
    }
}

// Cek simpanan tema di localStorage atau preferensi sistem
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    updateThemeUI(true);
} else {
    updateThemeUI(false);
}

themeToggleBtn.addEventListener('click', () => {
    const isDark = body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeUI(isDark);
});


// =========================================
// 3. Efek Typewriter Dinamis di Hero
// =========================================
const typewriterElement = document.getElementById('typewriter');
const phrases = [
    "Web Developer",
    "AI & Machine Learning Enthusiast",
    "Back-End Developer",
    "Frontend UI/UX Learner"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000; // Jeda saat kalimat lengkap
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Jeda sebelum mengetik kalimat berikutnya
    }

    setTimeout(typeEffect, typeSpeed);
}

if (typewriterElement) {
    setTimeout(typeEffect, 1000);
}


// =========================================
// 4. Data & Filter Proyek Dinamis
// =========================================
const projectsData = [
    {
        id: 1,
        title: "Project Noctura",
        category: "web",
        categoryLabel: "Web Dev",
        description: "Aplikasi web baca komik interaktif modern dengan fitur pembaca terstruktur, manajemen bookmark, dan UI/UX responsif berbasis JSON lokal.",
        techStack: "HTML5, Modern CSS, JavaScript (ES6)",
        link: "#"
    },
    {
        id: 2,
        title: "Klasifikasi Citra K-NN vs SVM",
        category: "ai",
        categoryLabel: "AI & ML",
        description: "Riset dan implementasi perbandingan kinerja algoritma K-Nearest Neighbors (K-NN) dan Support Vector Machine (SVM) dalam klasifikasi citra.",
        techStack: "Python, Scikit-Learn, Machine Learning",
        link: "#"
    },
    {
        id: 3,
        title: "Katalog Buku Digital Smart",
        category: "web",
        categoryLabel: "Web Dev",
        description: "Website katalog buku digital interaktif dengan fitur filter kategori cepat, pencarian real-time, dan persistent storage.",
        techStack: "JavaScript, HTML5, CSS Grid",
        link: "#"
    },
    {
        id: 4,
        title: "Model Prediksi Visualisasi Data",
        category: "ai",
        categoryLabel: "AI & ML",
        description: "Dashboard eksplorasi dan pemodelan visualisasi data berbasis statistik untuk analisis tren interaktif.",
        techStack: "Python, Pandas, Data Analytics",
        link: "#"
    }
];

const projectsContainer = document.getElementById('projects-container');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderProjects(filter = 'all') {
    if (!projectsContainer) return;
    
    projectsContainer.innerHTML = '';
    
    const filteredProjects = filter === 'all' 
        ? projectsData 
        : projectsData.filter(p => p.category === filter);

    if (filteredProjects.length === 0) {
        projectsContainer.innerHTML = `<p style="text-align:center; grid-column: 1/-1; color: var(--text-muted);">Tidak ada proyek dalam kategori ini.</p>`;
        return;
    }

    filteredProjects.forEach(project => {
        const article = document.createElement('article');
        article.className = 'project-card';
        
        article.innerHTML = `
            <div>
                <div class="project-header">
                    <h3 class="project-title">${project.title}</h3>
                    <span class="project-tag">${project.categoryLabel}</span>
                </div>
                <p class="project-desc">${project.description}</p>
            </div>
            <div class="project-footer">
                <span class="tech-stack">${project.techStack}</span>
                <a href="${project.link}" class="project-link">
                    <span>Detail</span>
                    ${SVG_ICONS.arrowRight}
                </a>
            </div>
        `;
        
        projectsContainer.appendChild(article);
    });
}

// Event Listeners Filter Kategori
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        renderProjects(filterValue);
    });
});

// Render Awal Proyek
renderProjects('all');


// =========================================
// 5. Mobile Nav Toggle & Scrollspy
// =========================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');
const navItems = document.querySelectorAll('.nav-item');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // Tutup menu saat link diklik
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });
}

// Active Nav Scrollspy
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let currentSection = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentSection}`) {
            item.classList.add('active');
        }
    });
});


// =========================================
// 6. Form Kontak & Notifikasi Toast
// =========================================
const contactForm = document.getElementById('contact-form');
const toastContainer = document.getElementById('toast-container');

function showToast(message) {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast toast-success';
    toast.innerHTML = `
        <span class="toast-icon">${SVG_ICONS.checkCircle}</span>
        <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 4000);
}

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        showToast(`Terima kasih ${name}! Pesan Anda telah terkirim.`);
        
        contactForm.reset();
    });
}

// Inisialisasi ikon Lucide jika library sudah termuat dari CDN
document.addEventListener('DOMContentLoaded', () => {
    initIcons();
});


// =========================================
// 7. Data & Render Sertifikasi Dinamis + Modal
// =========================================
const certificatesData = [
    {
        id: 1,
        title: "Build Your First AI Project: Creating a Smart Chatbot",
        issuer: "HIMTI FTKI Universitas Nasional",
        date: "24 Januari 2026",
        credentialId: "020/FTKI/HIMTI/WORKSHOP/I/2026",
        description: "Sertifikat penghargaan atas partisipasi dan kontribusi aktif dalam penyelenggaraan Workshop pengembangan AI Chatbot pintar di FTKI Universitas Nasional.",
        link: "sertifikasi/Serti Bph, psrta& Panitia.pdf"
    },
    {
        id: 2,
        title: "Level Up Your QA Career: Mastering Automation with Katalon",
        issuer: "BINAR Academy x Katalon",
        date: "26 Oktober 2024",
        credentialId: "BINAR-KATALON-2024",
        description: "Sertifikat penyelesaian Joint Webinar BINAR x Katalon dalam menguasai otomatisasi pengujian perangkat lunak (QA Automation).",
        link: "sertifikasi/BINAR x Katalon Webinar Certificate - Muhammad Akmal.pdf"
    },
    {
        id: 3,
        title: "Empower Roadshow: Driving Sustainable Energy Transition",
        issuer: "LPPM Universitas Nasional x PLN Indonesia Power",
        date: "25 September 2025",
        credentialId: "UNAS-PLNIP-2025",
        description: "Sertifikat keikutsertaan dalam seminar nasional transisi energi berkelanjutan dan teknologi energi masa depan.",
        link: "sertifikasi/UNAS PG_PLN-IP_Empower Roadshow.pdf"
    },
    {
        id: 4,
        title: "Pengenalan Lingkungan & Budaya Akademik (PLBA)",
        issuer: "Universitas Nasional (UNAS)",
        date: "19 - 21 September 2024",
        credentialId: "001/PLBA/UNAS/IX/2024",
        description: "Sertifikat resmi kelulusan kegiatan orientasi dan pengenalan akademik mahasiswa baru Universitas Nasional.",
        link: "sertifikasi/E-certificate PLBA MUHAMMAD AKMAL.pdf"
    },
    {
        id: 5,
        title: "Webinar Kepemimpinan Digital: Personal Branding & Etika Media Sosial",
        issuer: "Fakultas FTKI Universitas Nasional",
        date: "30 November 2025",
        credentialId: "DIGITAL-BRANDING-2025",
        description: "Sertifikat peserta webinar kepemimpinan digital dalam membangun identitas profesional dan etika di platform media sosial.",
        link: "sertifikasi/Muhammad Akmal.pdf"
    },
    {
        id: 6,
        title: "Polri Goes To Campus Universitas Nasional",
        issuer: "POLRI x Universitas Nasional",
        date: "2025",
        credentialId: "POLRI-UNAS-2025",
        description: "Sertifikat partisipasi dalam program edukasi dan sosialisasi kebangsaan Polri Goes To Campus di Universitas Nasional.",
        link: "sertifikasi/Sertifikat Polri Goes To Campus Universitas Nasional.pdf"
    },
    {
        id: 7,
        title: "Sertifikat Program Kemahasiswaan & Workshop Informatika",
        issuer: "HIMTI Universitas Nasional",
        date: "2025",
        credentialId: "INF-UNAS-150",
        description: "Sertifikat partisipasi peserta dalam alur pelatihan dan kegiatan pengembangan kapasitas mahasiswa Informatika UNAS.",
        link: "sertifikasi/Sertifikat Peserta-150.pdf"
    },
    {
        id: 8,
        title: "Dokumentasi & Sertifikat Kepengurusan Organisasi",
        issuer: "Universitas Nasional",
        date: "2025 / 2026",
        credentialId: "DOC-AKMAL-2025",
        description: "Dokumentasi dan lisensi sertifikat kegiatan akademis serta keorganisasian Muhammad Akmal.",
        link: "sertifikasi/Muhammad Akmal.jpg"
    }
];

const certificatesContainer = document.getElementById('certificates-container');
const certModal = document.getElementById('cert-modal');
const modalCloseBtn = document.getElementById('modal-close');
const modalIssuer = document.getElementById('modal-issuer');
const modalTitle = document.getElementById('modal-title');
const modalDate = document.getElementById('modal-date');
const modalId = document.getElementById('modal-id');
const modalDesc = document.getElementById('modal-desc');
const modalLink = document.getElementById('modal-link');

function renderCertificates() {
    if (!certificatesContainer) return;
    certificatesContainer.innerHTML = '';

    certificatesData.forEach(cert => {
        const article = document.createElement('article');
        article.className = 'cert-card';
        article.setAttribute('data-id', cert.id);

        article.innerHTML = `
            <div>
                <span class="cert-badge">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                    ${cert.issuer}
                </span>
                <h3 class="cert-title">${cert.title}</h3>
                <p class="cert-issuer">ID: ${cert.credentialId}</p>
            </div>
            <div class="cert-footer">
                <span class="cert-date">${cert.date}</span>
                <button class="project-link open-cert-btn" style="background:none; border:none; cursor:pointer;">
                    <span>Detail</span>
                    ${SVG_ICONS.arrowRight}
                </button>
            </div>
        `;

        // Klik di mana saja pada kartu untuk membuka pratinjau sertifikat secara langsung
        article.addEventListener('click', () => {
            openCertModal(cert);
        });

        certificatesContainer.appendChild(article);
    });
}

function openCertModal(cert) {
    if (!certModal) return;
    modalIssuer.textContent = cert.issuer;
    modalTitle.textContent = cert.title;
    modalDate.textContent = `Dikeluarkan: ${cert.date}`;
    modalId.textContent = `ID: ${cert.credentialId}`;
    modalDesc.textContent = cert.description;

    // Pratinjau Dokumen Langsung (PDF / Gambar) di dalam Modal
    const previewContainer = document.getElementById('modal-preview-container');
    if (previewContainer) {
        const fileUrl = encodeURI(cert.link);
        if (cert.link.toLowerCase().endsWith('.pdf')) {
            previewContainer.innerHTML = `<iframe src="${fileUrl}#toolbar=0" class="cert-iframe-preview" title="${cert.title}"></iframe>`;
        } else if (cert.link.toLowerCase().match(/\.(jpg|jpeg|png|webp)$/)) {
            previewContainer.innerHTML = `<img src="${fileUrl}" class="cert-img-preview" alt="${cert.title}">`;
        } else {
            previewContainer.innerHTML = `<p style="color:var(--text-muted); text-align:center;">Pratinjau tidak tersedia.</p>`;
        }
    }

    modalLink.setAttribute('href', cert.link || '#');
    certModal.classList.add('active');
}

function closeCertModal() {
    if (certModal) {
        certModal.classList.remove('active');
    }
}

if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeCertModal);
}

if (certModal) {
    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) {
            closeCertModal();
        }
    });
}

renderCertificates();
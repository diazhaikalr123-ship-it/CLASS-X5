
// Navigasi smooth scroll
document.querySelectorAll('.navbar a, .explore-btn').forEach(link => {
    link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Efek navbar saat halaman digulir
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(2, 6, 23, 0.96)';
    } else {
        navbar.style.background = 'rgba(3, 7, 18, 0.85)';
    }
});

function toggleExplore() {
    const menu = document.getElementById("explore-menu");

    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
    }
}

// Menampilkan section Sok
document.querySelector('a[href="#sok"]').addEventListener("click", function() {
    document.getElementById("sok").style.display = "block";
});

function bukaGaleri() {
    document.getElementById("galeri").style.display = "block";
}

document.querySelectorAll('a[href="#galeri"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const galeri = document.getElementById("galeri");
        galeri.style.display = "block";

        galeri.scrollIntoView({
            behavior: "smooth"
        });
    });
});

function bukaJadwal() {
    document.getElementById("jadwal-mapel").style.display = "block";
}

document.querySelectorAll('a[href="#jadwal-mapel"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const jadwal = document.getElementById("jadwal-mapel");
        jadwal.style.display = "block";

        jadwal.scrollIntoView({
            behavior: "smooth"
        });
    });
});

function bukaJadwal() {
    document.getElementById("jadwal-piket").style.display = "block";
}

document.querySelectorAll('a[href="#jadwal-piket"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const jadwal = document.getElementById("jadwal-piket");
        jadwal.style.display = "block";

        jadwal.scrollIntoView({
            behavior: "smooth"
        });
    });
});

function bukaJadwal() {
    document.getElementById("jadwal-mapel").style.display = "block";
}

document.querySelectorAll('a[href="#jadwal-mapel"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const jadwal = document.getElementById("jadwal-mapel");
        jadwal.style.display = "block";

        jadwal.scrollIntoView({
            behavior: "smooth"
        });
    });
});

function bukaanggota() {
    document.getElementById("anggota").style.display = "block";
}

document.querySelectorAll('a[href="#anggota"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const jadwal = document.getElementById("anggota");
        jadwal.style.display = "block";

        jadwal.scrollIntoView({
            behavior: "smooth"
        });
    });
});
// Inisialisasi Ikon Lucide
lucide.createIcons();

// Kontrol Navbar saat Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Inisialisasi Slider Kategori
const swiper = new Swiper('.productSwiper', {
    slidesPerView: 1.2,
    spaceBetween: 30,
    speed: 800,
    loop: true,
    autoplay: { delay: 3000 },
    navigation: {
        nextEl: '.swiper-button-next-custom',
        prevEl: '.swiper-button-prev-custom',
    },
    breakpoints: {
        768: { slidesPerView: 2.5 },
        1024: { slidesPerView: 3.5 }
    }
});

// Animasi klik chat (Sederhana)
document.querySelector('.chat-float').addEventListener('click', () => {
    alert("Hubungi kami melalui WhatsApp: +62 812 XXXX XXXX");
});


document.addEventListener('DOMContentLoaded', () => {
    // Inisialisasi Ikon Lucide
    lucide.createIcons();

    // Inisialisasi Swiper (Jika belum ada)
    const swiper = new Swiper('.productSwiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        navigation: {
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        }
    });
});




document.addEventListener('DOMContentLoaded', () => {
    // Memastikan semua link produk yang mengarah ke Shopee aman
    const productLinks = document.querySelectorAll('.product-link');
    
    productLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Opsional: Tambahkan log analytics di sini jika diperlukan
            console.log("Mengarahkan pelanggan ke Shopee...");
        });
    });
});



document.addEventListener('DOMContentLoaded', () => {
    // Inisialisasi Ikon Lucide
    lucide.createIcons();

    // Inisialisasi Swiper
    const swiper = new Swiper('.productSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        }
    });
});

// Inisialisasi Swiper untuk Koleksi Produk
var productSwiper = new Swiper(".productCollectionSwiper", {
    slidesPerView: 1, // Tampilan mobile 1 produk
    spaceBetween: 20,
    loop: true, // Bisa digeser terus menerus
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: ".swiper-button-next-product",
        prevEl: ".swiper-button-prev-product",
    },
    breakpoints: {
        640: {
            slidesPerView: 2, // Tablet kecil 2 produk
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 3, // Tablet 3 produk
            spaceBetween: 30,
        },
        1024: {
            slidesPerView: 4, // Laptop/PC 4 produk sekaligus
            spaceBetween: 30,
        },
    },
});




document.addEventListener('DOMContentLoaded', () => {
    // 1. Inisialisasi Icon Lucide
    if (window.lucide) {
        lucide.createIcons();
    }

    // --- BAGIAN PENCARIAN ---
    const searchBox = document.querySelector('.search-box');
    const searchContainer = document.createElement('div');
    searchContainer.id = 'dynamic-search-bar';
    searchContainer.innerHTML = `
        <div style="position: fixed; top: 70px; left: 0; width: 100%; background: #fff; padding: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); z-index: 1000; display: none; border-bottom: 2px solid #bfa480;">
            <div class="container" style="max-width: 1200px; margin: 0 auto; display: flex; gap: 10px;">
                <input type="text" id="product-search-input" placeholder="Cari nama produk (contoh: Kursi)..." style="flex: 1; padding: 12px; border: 1px solid #ddd; border-radius: 5px; outline: none;">
                <button id="close-search" style="background: #333; color: #fff; border: none; padding: 0 15px; border-radius: 5px; cursor: pointer;">Tutup</button>
            </div>
        </div>
    `;
    document.body.appendChild(searchContainer);

    const searchBar = searchContainer.querySelector('div');
    const searchInput = document.getElementById('product-search-input');

    searchBox.addEventListener('click', () => {
        searchBar.style.display = searchBar.style.display === 'none' ? 'block' : 'none';
        if (searchBar.style.display === 'block') searchInput.focus();
    });

    // Fungsi Filter Produk agar tidak merusak tampilan Swiper
    searchInput.addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase();
        const slides = document.querySelectorAll('.productCollectionSwiper .swiper-slide');
        
        slides.forEach(slide => {
            const title = slide.querySelector('h3').innerText.toLowerCase();
            if (title.includes(keyword)) {
                slide.style.display = ''; // Tampilkan kembali
            } else {
                slide.style.display = 'none'; // Sembunyikan
            }
        });
        
        // Memaksa Swiper menghitung ulang posisi setelah filter
        if (window.productSwiper) {
            window.productSwiper.update();
            window.productSwiper.slideTo(0);
        }
    });

    // --- BAGIAN MENU ---
    const menuToggle = document.querySelector('.menu-toggle');
    const menuOverlay = document.createElement('div');
    menuOverlay.id = 'dynamic-menu-dropdown';
    menuOverlay.innerHTML = `
        <div style="position: fixed; top: 70px; right: 20px; width: 220px; background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.15); border-radius: 8px; z-index: 1001; display: none; overflow: hidden; font-family: 'Plus Jakarta Sans', sans-serif;">
            <ul style="list-style: none; margin: 0; padding: 0;">
                <li><a href="#" class="menu-link" style="display: block; padding: 15px 20px; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">Beranda</a></li>
                <li><a href="#produk" class="menu-link" style="display: block; padding: 15px 20px; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">Produk Pilihan</a></li>
                <li><a href="#lokasi" class="menu-link" style="display: block; padding: 15px 20px; color: #333; text-decoration: none;">Jadwal & Lokasi</a></li>
            </ul>
        </div>
    `;
    document.body.appendChild(menuOverlay);

    const dropdown = menuOverlay.querySelector('div');

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    });

    // Fungsi Scroll Halus saat menu diklik
    document.querySelectorAll('.menu-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            dropdown.style.display = 'none';
            const targetId = link.getAttribute('href');
            
            if(targetId === '#produk') {
                document.querySelector('.product-collection-section').scrollIntoView({ behavior: 'smooth' });
            } else if(targetId === '#lokasi') {
                document.querySelector('.opening-hours').scrollIntoView({ behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // Tutup jika klik di luar
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
        if (e.target.id === 'close-search') {
            searchBar.style.display = 'none';
        }
    });

    // --- INISIALISASI SWIPER ---
    // Pastikan library Swiper sudah terload di HTML
    window.productSwiper = new Swiper('.productCollectionSwiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: false, // Ubah ke false agar filter lebih akurat
        navigation: {
            nextEl: '.swiper-button-next-product',
            prevEl: '.swiper-button-prev-product',
        },
        breakpoints: {
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
});




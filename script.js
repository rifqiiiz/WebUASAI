function fuzzyPermintaan(x) {
    let turun, naik;
    
    if (x <= 30) {
        turun = 1;
    } else if (x >= 70) {
        turun = 0;
    } else {
        turun = (70 - x) / 40;
    }
    
    if (x <= 30) {
        naik = 0;
    } else if (x >= 70) {
        naik = 1;
    } else {
        naik = (x - 30) / 40;
    }
    
    return {
        turun: Math.min(1, Math.max(0, turun)),
        naik: Math.min(1, Math.max(0, naik))
    };
}

function fuzzyPersediaan(y) {
    let sedikit, banyak;
    
    if (y <= 30) {
        sedikit = 1;
    } else if (y >= 70) {
        sedikit = 0;
    } else {
        sedikit = (70 - y) / 40;
    }
    
    if (y <= 30) {
        banyak = 0;
    } else if (y >= 70) {
        banyak = 1;
    } else {
        banyak = (y - 30) / 40;
    }
    
    return {
        sedikit: Math.min(1, Math.max(0, sedikit)),
        banyak: Math.min(1, Math.max(0, banyak))
    };
}

function hitungTsukamoto(intensitas, materi) {
    const { turun, naik } = fuzzyPermintaan(intensitas);
    const { sedikit, banyak } = fuzzyPersediaan(materi);
    
    const rules = [
        { alpha: Math.min(turun, banyak), output: 40 },
        { alpha: Math.min(turun, sedikit), output: 20 },
        { alpha: Math.min(naik, banyak), output: 100 },
        { alpha: Math.min(naik, sedikit), output: 60 }
    ];
    
    let totalAlpha = 0;
    let totalAlphaZ = 0;
    
    rules.forEach(rule => {
        totalAlpha += rule.alpha;
        totalAlphaZ += rule.alpha * rule.output;
    });
    
    let kepuasan = totalAlpha > 0 ? totalAlphaZ / totalAlpha : 0;
    kepuasan = Math.min(100, Math.max(0, kepuasan));
    
    return kepuasan;
}

function getStatus(kepuasan) {
    if (kepuasan >= 80) return { teks: "SANGAT PUAS", warna: "#28a745" };
    if (kepuasan >= 60) return { teks: "PUAS", warna: "#17a2b8" };
    if (kepuasan >= 40) return { teks: "CUKUP", warna: "#ffc107" };
    return { teks: "KURANG PUAS", warna: "#dc3545" };
}

function generateSaran(intensitas, materi, kepuasan) {
    const saran = [];
    
    if (intensitas < 40) {
        saran.push("Tingkatkan intensitas belajar Anda. Coba belajar minimal 2-3 jam setiap hari atau ikuti jadwal belajar yang konsisten.");
    } else if (intensitas < 70) {
        saran.push("Intensitas belajar Anda sudah cukup, tapi masih bisa ditingkatkan. Tambah waktu belajar atau cari metode belajar yang lebih efektif.");
    } else {
        saran.push("Intensitas belajar Anda sudah baik. Pertahankan konsistensi ini.");
    }
    
    if (materi < 40) {
        saran.push("Lengkapi materi belajar Anda. Cari sumber belajar tambahan seperti video, modul, atau diskusi dengan teman atau dosen.");
    } else if (materi < 70) {
        saran.push("Kelengkapan materi Anda sudah cukup. Identifikasi bagian materi yang masih kurang dan fokus untuk melengkapinya.");
    } else {
        saran.push("Materi belajar Anda sudah lengkap. Manfaatkan dengan maksimal.");
    }
    
    if (kepuasan < 40) {
        saran.push("Hasil kepuasan Anda masih rendah. Jangan menyerah. Coba evaluasi metode belajar Anda dan cari teman belajar.");
    } else if (kepuasan < 60) {
        saran.push("Kepuasan Anda cukup. Fokus pada saran di atas untuk meningkatkan kualitas belajar.");
    } else if (kepuasan < 80) {
        saran.push("Anda sudah puas. Terus pertahankan dan tingkatkan lagi ke level sangat puas.");
    } else {
        saran.push("Selamat. Anda sangat puas. Bagikan tips belajar Anda kepada teman-teman.");
    }
    
    return saran;
}

function renderResult(intensitas, materi) {
    const kepuasan = hitungTsukamoto(intensitas, materi);
    const status = getStatus(kepuasan);
    const saran = generateSaran(intensitas, materi, kepuasan);
    
    let html = `
        <div class="result-card">
            <div class="kepuasan-circle">
                <div class="kepuasan-angka">${kepuasan.toFixed(1)}<span style="font-size: 20px;">%</span></div>
                <div class="kepuasan-label">Tingkat Kepuasan</div>
            </div>
            
            <div class="status-large" style="color: ${status.warna}">
                ${status.teks}
            </div>
            
            <div class="divider"></div>
            
            <div class="saran-box">
                <h4>Rekomendasi & Saran</h4>
                <ul>
                    ${saran.map(s => `<li>${s}</li>`).join('')}
                </ul>
            </div>
            
            <div style="margin-top: 15px; font-size: 12px; color: #888;">
                Dihitung dengan metode Fuzzy Tsukamoto
            </div>
        </div>
    `;
    
    document.getElementById("resultContainer").innerHTML = html;
}

function checkAuthAndLoadUser() {
    const currentUser = localStorage.getItem('fuzzy_current_user');
    if (!currentUser) {
        window.location.href = 'login.html';
        return null;
    }
    return JSON.parse(currentUser);
}

function setupLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('fuzzy_current_user');
            window.location.href = 'login.html';
        });
    }
}

function displayUserName() {
    const currentUser = JSON.parse(localStorage.getItem('fuzzy_current_user') || '{}');
    const userNameDisplay = document.getElementById('userNameDisplay');
    if (userNameDisplay && currentUser.username) {
        userNameDisplay.textContent = 'Selamat datang, ' + currentUser.username;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuthAndLoadUser();
    if (!user) return;
    
    displayUserName();
    setupLogout();
    
    const intensitasInput = document.getElementById("intensitas");
    const intensitasSlider = document.getElementById("intensitasSlider");
    const materiInput = document.getElementById("materi");
    const materiSlider = document.getElementById("materiSlider");
    const hitungBtn = document.getElementById("hitungBtn");
    
    function syncIntensitas(value) {
        intensitasInput.value = value;
        intensitasSlider.value = value;
    }
    
    function syncMateri(value) {
        materiInput.value = value;
        materiSlider.value = value;
    }
    
    intensitasSlider.addEventListener("input", (e) => syncIntensitas(e.target.value));
    intensitasInput.addEventListener("input", (e) => {
        let val = Math.min(100, Math.max(0, parseInt(e.target.value) || 0));
        syncIntensitas(val);
    });
    
    materiSlider.addEventListener("input", (e) => syncMateri(e.target.value));
    materiInput.addEventListener("input", (e) => {
        let val = Math.min(100, Math.max(0, parseInt(e.target.value) || 0));
        syncMateri(val);
    });
    
    hitungBtn.addEventListener("click", () => {
        const intensitas = parseInt(intensitasInput.value);
        const materi = parseInt(materiInput.value);
        renderResult(intensitas, materi);
    });
});
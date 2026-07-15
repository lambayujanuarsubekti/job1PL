document.addEventListener("DOMContentLoaded", function() {
    // Jalankan pengecekan halaman saat ini
    if (document.getElementById('loginForm')) {
        initLoginLogic();
    }
    
    if (document.getElementById('userStatus')) {
        checkDashboardAuth();
    }

    if (document.getElementById('commentForm')) {
        initCommentLogic();
    }
});

// --- LOGIKA HALAMAN LOGIN ---
function initLoginLogic() {
    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault();
        const userInput = document.getElementById('username').value;
        const passInput = document.getElementById('password').value;

        if (userInput === 'ADMIN' && passInput === 'ADMIN') {
            localStorage.setItem("isLoggedIn", "true"); // Simpan status sukses login
            alert('Login Berhasil! Selamat datang Admin.');
            window.location.href = "dashboard.html";
        } else {
            alert('Login Gagal! Username atau Password salah.');
        }
    });
}

// --- LOGIKA OTORISASI DASHBOARD ---
function checkDashboardAuth() {
    const isLogin = localStorage.getItem("isLoggedIn");
    const userStatus = document.getElementById("userStatus");
    const authBtn = document.getElementById("authBtn");
    const lockMessage = document.getElementById("lockMessage");
    const actuatorButtons = document.querySelectorAll(".btn-actuator");

    if (isLogin === "true") {
        userStatus.textContent = "Mode: ADMIN (Full Access)";
        userStatus.className = "status-badge admin";
        authBtn.textContent = "Logout";
        authBtn.style.backgroundColor = "#e74c3c";
        authBtn.style.color = "white";
        if(lockMessage) lockMessage.style.display = "none";

        actuatorButtons.forEach(button => {
            button.removeAttribute("disabled");
            button.addEventListener("click", toggleActuator);
        });
    } else {
        userStatus.textContent = "Mode: Tamu (Read-Only)";
        userStatus.className = "status-badge guest";
        authBtn.textContent = "Login";
        authBtn.style.backgroundColor = "white";
        authBtn.style.color = "#1e3c72";
        if(lockMessage) lockMessage.style.display = "block";

        actuatorButtons.forEach(button => {
            button.setAttribute("disabled", "true");
        });
    }

    // Aksi tombol Auth di Navbar
    authBtn.onclick = function() {
        if (isLogin === "true") {
            localStorage.removeItem("isLoggedIn"); // Hapus session login
            alert("Anda telah keluar. Kembali ke mode tamu.");
            window.location.href = "index.html"; // Kembali ke halaman login utama
        } else {
            window.location.href = "index.html";
        }
    };
}

// --- LOGIKA KENDALI TOMBOL AKTUATOR ---
function toggleActuator(event) {
    const device = event.target.getAttribute("data-device");
    const state = event.target.textContent;

    if (state === "Nyalakan") {
        event.target.textContent = "Matikan";
        event.target.style.backgroundColor = "#e74c3c";
        addLog(`ADMIN menghidupkan ${device}`);
    } else {
        event.target.textContent = "Nyalakan";
        event.target.style.backgroundColor = "#2ecc71";
        addLog(`ADMIN mematikan ${device}`);
    }
}

function addLog(message) {
    const logList = document.getElementById("logList");
    if (!logList) return;
    const time = new Date().toLocaleTimeString('id-ID');
    const li = document.createElement("li");
    li.innerHTML = `<span class="log-time">[${time}]</span> ${message}`;
    logList.appendChild(li);
}

// --- LOGIKA MINI KOLOM KOMENTAR FOOTER ---
function initCommentLogic() {
    document.getElementById('commentForm').addEventListener('submit', function(event) {
        event.preventDefault();
        const user = document.getElementById('commentUser').value;
        const text = document.getElementById('commentText').value;
        const commentList = document.getElementById('commentList');

        const li = document.createElement('li');
        li.innerHTML = `<strong>${user}:</strong> ${text}`;
        commentList.appendChild(li);

        // Reset text area komentar saja
        document.getElementById('commentText').value = "";
        
        // Auto scroll ke bawah di kotak komentar kecil
        const scrollBox = document.querySelector('.mini-comment-list');
        scrollBox.scrollTop = scrollBox.scrollHeight;
    });
}
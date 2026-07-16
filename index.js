// ===========================
// NAVBAR LINK CLICK ALERT
// ===========================
/*document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        alert('እንኳን ደህና መጡ! / You are welcome!');
    });
});
*/

// ===========================
// HAMBURGER MENU (Mobile)
// ===========================
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('navLinks');

if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // prevent document click from closing immediately
        navLinks.classList.toggle('open');

        // Change icon between ☰ and ✕
        hamburgerBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    // Close menu when a nav link is clicked (mobile)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburgerBtn.textContent = '☰';
        });
    });

    // Close menu when clicking outside navbar
    document.addEventListener('click', (e) => {
        if (!hamburgerBtn.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('open');
            hamburgerBtn.textContent = '☰';
        }
    });
}


// ===========================
// LOGIN FUNCTION
// ===========================
function login() {
    let user = document.getElementById("username") ? document.getElementById("username").value : "";
    let pass = document.getElementById("password") ? document.getElementById("password").value : "";

    if (user === "admin" && pass === "1234") {
        window.location.href = "index.html";
    } else {
        alert("Wrong username or password. Please try again.");
    }
}


// ===========================
// RESPONSIVE RESIZE HANDLER
// ===========================
function handleResize() {
    if (window.innerWidth > 768 && navLinks) {
        // On desktop, always show nav links and reset hamburger
        navLinks.classList.remove('open');
        if (hamburgerBtn) hamburgerBtn.textContent = '☰';
    }
}

window.addEventListener('resize', handleResize);


// ===========================
// TOUCH SWIPE SUPPORT
// (e.g. swipe to open/close menu)
// ===========================
let touchStartX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
});

document.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;

    // Swipe left (open menu)
    if (diff > 60 && navLinks) {
        navLinks.classList.add('open');
        if (hamburgerBtn) hamburgerBtn.textContent = '✕';
    }

    // Swipe right (close menu)
    if (diff < -60 && navLinks) {
        navLinks.classList.remove('open');
        if (hamburgerBtn) hamburgerBtn.textContent = '☰';
    }
});
document.getElementById("triggerBtn").addEventListener("click", () => {
    document.getElementById("myLink").click();
});

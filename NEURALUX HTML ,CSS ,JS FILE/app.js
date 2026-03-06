// HERO PAGE JS TEXT 
const titleText = "ARCHITECTING THE NEURAL FUTURE";
const descText = "Empowering the next generation of digital evolution with localized AI models and extreme data processing.";
const btn1Text = "GET STARTED";
const btn2Text = "EXPLORE";

function typeWriter(text, elementId, speed, callback) {
    let i = 0;
    const element = document.getElementById(elementId);
    
    if (!element) {
        if (callback) callback();
        return;
    }

    element.innerHTML = ""; 

    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        } else if (callback) {
            // Thora sa pause transition se pehle
            setTimeout(callback, 200); 
        }
    }
    typing();
}

document.addEventListener("DOMContentLoaded", () => {
    const btnContainer = document.getElementById("hero-btns");
    
    // Mobile par animations aur smooth karne ke liye
    if(btnContainer) {
        btnContainer.style.opacity = "0";
        btnContainer.style.transform = "translateY(20px)";
        btnContainer.style.transition = "all 0.8s cubic-bezier(0.2, 1, 0.3, 1)";
    }

    // 1. Title Typing (Speed: 50 - Thora fast for mobile)
    typeWriter(titleText, "typewriter-title", 50, () => {
        
        // 2. Description Typing
        typeWriter(descText, "typewriter-desc", 25, () => {
            
            // 3. Buttons Box Reveal
            if(btnContainer) {
                btnContainer.style.visibility = "visible";
                btnContainer.style.opacity = "1";
                btnContainer.style.transform = "translateY(0)";
            }
            
            // 4. Buttons typing (Inko thora late start karo taake box animation dikhe)
            setTimeout(() => {
                typeWriter(btn1Text, "btn-prime-text", 40, () => {
                    typeWriter(btn2Text, "btn-phantom-text", 40);
                });
            }, 300);
        });
    });
});
// CUSTOM DATA UPLOAD SECTION 
function handleFiles(files) {
    if (files.length > 0) {
        const file = files[0];
        const progressFill = document.querySelector('.progress-fill');
        const percentText = document.querySelector('.percent');

        console.log("File Selected: " + file.name);
        
        // Fake Progress Animation
        let progress = 0;
        let interval = setInterval(() => {
            progress += 5;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                alert("SYSTEM_SYNC_COMPLETE: " + file.name);
            }
            if(progressFill) progressFill.style.width = progress + '%';
            if(percentText) percentText.innerText = progress + '%';
        }, 100);
    }
}
// HEADER RESPONSIVENESS 
const burger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const overlay = document.getElementById('nav-overlay');

function toggleMenu() {
    // 1. Toggle Active Classes
    burger.classList.toggle('active');
    navLinks.classList.toggle('active');
    overlay.classList.toggle('active');
    
    // 2. Scroll Lock (Optional but pro)
    if (navLinks.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Hamburger Click
burger.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
});

// Parda (Overlay) par click kare to menu band ho jaye
overlay.addEventListener('click', toggleMenu);

// Links par click hote hi menu band ho aur rasta saaf ho
document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            toggleMenu();
        }
    });
});
// HEADER RESPOSIVNESS ENDS 

// CHECKOUT  FOR BACKEND DATA
const updateSummary = (plan, price) => {
    document.querySelector('.highlight').innerText = plan;
    document.querySelector('.total-price').innerText = `$${price}`;
};

// AFTER PAYMENT SUCCES PAGE 
document.addEventListener('DOMContentLoaded', function() {
    const payBtn = document.querySelector('.ch-final-btn');
    
    if(payBtn) {
        payBtn.onclick = function() {
            console.log("Button Clicked!"); // Ye check karne ke liye ke click ho raha hai
            window.location.href = "success.html";
        };
    } else {
        console.error("Button nahi mila! Class check karo.");
    }
});

// AI MODELS  HERO BUTTON
document.querySelector('.btn-Ai_hero').addEventListener('click', () => {
    document.getElementById('lab-section').scrollIntoView({ behavior: 'smooth' });
});
// AI MODELS TERMINAL 
const logs = [
    "NEURAL_MAP_UPDATED: NODE_7",
    "ENCRYPTION_KEY_ROTATED",
    "LATENCY_STABILIZED: 12ms",
    "NEW_CONNECTION_ESTABLISHED: 0x221B"
];

setInterval(() => {
    const body = document.getElementById('terminal-body');
    const newLine = document.createElement('p');
    newLine.className = 'log-line';
    newLine.innerHTML = `<span class="timestamp">[${new Date().toLocaleTimeString()}]</span> <span class="prefix">></span> ${logs[Math.floor(Math.random()*logs.length)]}`;
    body.appendChild(newLine);
    if(body.childNodes.length > 10) body.removeChild(body.firstChild);
}, 3000);


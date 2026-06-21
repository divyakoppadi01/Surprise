// ===============================
// LOADER → START SCREEN
// ===============================

setTimeout(() => {

    document.getElementById("loader").style.display = "none";

    document.getElementById("startScreen").style.display = "flex";

}, 3000);


// ===============================
// MESSAGE FOR TYPEWRITER
// ===============================

const message = `Dear Nanna,

Today, we just want to say thank you.

Thank you for every sacrifice you made,
every lesson you taught us,
and every moment you stood by our side.

Your love, strength, and support have shaped us into the people we are today.

You are not only our father but also our first hero,
our guide, and our greatest inspiration.

No matter how old we grow,
we will always look up to you with love and respect.

We may not say it often,
but we are truly grateful for everything you do for our family.

Thank you for believing in us,
encouraging us,
and loving us unconditionally.

Your hard work, patience, and care mean more to us than words can ever express.

We are blessed to have a father like you.

Wishing you a very Happy Father's Day.

We love you so much, Nanna ❤️

With Love,

Your Loving Daughter & Son`;


// ===============================
// HEARTS
// ===============================

function startHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.classList.add("floating-heart");

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            Math.random() * 15 + 15 + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);

    }, 500);

}


// ===============================
// START BUTTON
// ===============================

document.getElementById("startBtn").addEventListener("click", () => {

    document.getElementById("startScreen").style.display = "none";

    document.getElementById("mainContent").style.display = "block";

    const music = document.getElementById("music");

    music.play().catch((err) => {
        console.log("Music Error:", err);
    });

    startHearts();

});


// ===============================
// TYPEWRITER
// ===============================

function typeWriter() {

    let i = 0;

    const target = document.getElementById("letterText");

    target.innerHTML = "";

    const typing = setInterval(() => {

        target.innerHTML += message.charAt(i);

        i++;

        if (i >= message.length) {
            clearInterval(typing);
        }

    }, 60);

}


// ===============================
// MESSAGE BUTTON
// ===============================

function showMessage() {

    const box = document.getElementById("messageBox");

    box.style.display = "block";

    typeWriter();

    box.scrollIntoView({
        behavior: "smooth"
    });

}


// ===============================
// PHOTO POPUP
// ===============================

const popup = document.getElementById("popup");

const popupImg = document.getElementById("popupImg");

const images = document.querySelectorAll(".gallery-grid img");

images.forEach((img) => {

    img.addEventListener("click", () => {

        popup.style.display = "flex";

        popupImg.src = img.src;

    });

});

document.getElementById("closePopup").onclick = () => {

    popup.style.display = "none";

};


// ===============================
// CONFETTI
// ===============================

let confettiStarted = false;

function launchConfetti() {

    for (let i = 0; i < 50; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        const items = ["🎉", "✨", "❤️", "🎈"];

        confetti.innerHTML =
            items[Math.floor(Math.random() * items.length)];

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.animationDuration =
            Math.random() * 3 + 2 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 5000);

    }

}


// ===============================
// FINAL SECTION CONFETTI
// ===============================

window.addEventListener("scroll", () => {

    const finalSection =
        document.getElementById("finalSection");

    if (!finalSection) return;

    const top =
        finalSection.getBoundingClientRect().top;

    if (
        top < window.innerHeight - 150 &&
        !confettiStarted
    ) {

        confettiStarted = true;

        launchConfetti();

    }

});


// ===============================
// CLOSE POPUP CLICK OUTSIDE
// ===============================

popup.addEventListener("click", (e) => {

    if (e.target === popup) {

        popup.style.display = "none";

    }

});

const galleryImages =
document.querySelectorAll(".gallery-grid img");

window.addEventListener("scroll", () => {

galleryImages.forEach((img) => {

const top = img.getBoundingClientRect().top;

if(top < window.innerHeight - 120){

img.classList.add("show");

}

});

});
// 🎯 Set Birthday Target
const targetDate = new Date("2025-11-19T00:00:00");

function updateCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    const countdown = document.getElementById("countdown");
    const message = document.getElementById("message");
    const confetti = document.getElementById("confetti");

    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        countdown.innerHTML = `
            <h2>⏳ Countdown Begins! ⏳</h2>
            <h2>${days} days ${hours} hours ${mins} minutes ${secs} seconds left! 🎂</h2>
            <h3>💝 Get ready to celebrate the most Pyaaaariiiii Riiiiitttttsss 💝</h3>
        `;

        message.innerHTML = `<h2>🎈🎉 Countdown running... The excitement is real! 🎉🎈</h2>`;

        confetti.innerHTML =
            `<div class='confetti'>${smallSparkles(20)}</div>`;

    } else if (diff <= 0 && diff > -86400000) {
        // 🎂 ON BIRTHDAY
        countdown.innerHTML = `
            <h1>🎊 HAPPY BIRTHDAY RIIIIITTTTTSSS!!! 🎊</h1>
            <h2>💖 You’re the sparkle in everyone’s world 💖</h2>
            <h2>🌸 Keep smiling and shining, Pyaaaariiiii! 🌸</h2>
        `;

        message.innerHTML = `<h2>🎂 Make a wish, blow the candles, and shine bright! 🎂</h2>`;

        confetti.innerHTML =
            `<div class='confetti'>${bigConfetti(60)}</div>`;

    } else {
        // 🎀 AFTER BIRTHDAY
        countdown.innerHTML = `
            <h1>💫 Hope your birthday was as magical as you are! 💫</h1>
            <h2>🎀 Let's celebrate Riiiiitttttsss every day! 🎀</h2>
        `;

        message.innerHTML = `<h2>💖 Keep glowing, our birthday star! 💖</h2>`;

        confetti.innerHTML =
            `<div class='confetti'>${smallSparkles(20)}</div>`;
    }
}

// ✨ Small sparkles
function smallSparkles(n) {
    const icons = ["✨", "💫", "🌸", "🌈"];
    return Array.from({ length: n }, () =>
        icons[Math.floor(Math.random() * icons.length)]
    ).join(" ");
}

// 🎊 Full confetti blast
function bigConfetti(n) {
    const icons = ["🎊", "🎉", "💖", "✨", "🎈", "💫"];
    return Array.from({ length: n }, () =>
        icons[Math.floor(Math.random() * icons.length)]
    ).join(" ");
}

// 🔄 Update every second
setInterval(updateCountdown, 1000);
updateCountdown();
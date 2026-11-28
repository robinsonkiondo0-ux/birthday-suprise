function showMessage() {
    function showMessage() {
    launchConfetti();
}
    document.getElementById("surprise").innerHTML =
        "🎉 Happy Birthday, my dear friend! ❤️<br><br>" +
        "May your life be filled with happiness, success, " +
        "love and beautiful memories. Keep shining! ✨🎂";
    const musi = document.getElementById("birthdayMusic");
    music.play();
}
function toggleMusic() {
    const music = document.getElementById("birthdayMusic");
    const button = document.getElementById("musicBtn");

    if (music.paused) {
        music.play();
        button.innerHTML = "⏸ Pause Music";
    } else {
        music.pause();
        button.innerHTML = "🎵 Play Birthday Music";
    }
}
function launchConfetti() {
    const colors = ["#ff4d6d", "#ffd60a", "#00bbf9", "#70e000", "#9d4edd"];

    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement("div");

        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDelay = Math.random() * 2 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }
}

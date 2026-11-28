function showMessage() {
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

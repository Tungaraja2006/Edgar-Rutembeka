function setColor(color) {
    document.body.style.backgroundColor = color;

    const descriptions = {
        red: "Red resembles energy, power, and alertness.",
        blue: "Blue resembles calmness, stability, and trust.",
        yellow: "Yellow resembles happiness, creativity, and optimism."
    };

    document.getElementById("colorInfo").innerText = descriptions[color];
}

function setRandomColor() {
    const colors = [
        { value: "green", desc: "Green resembles nature, growth, and balance." },
        { value: "purple", desc: "Purple resembles royalty, wisdom, and creativity." },
        { value: "orange", desc: "Orange resembles enthusiasm, warmth, and energy." }
    ];

    const randomIndex = Math.floor(Math.random() * colors.length);
    const selected = colors[randomIndex];

    document.body.style.backgroundColor = selected.value;
    document.getElementById("colorInfo").innerText = selected.desc;
}
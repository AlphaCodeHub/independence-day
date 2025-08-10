(function () {
    // --- Styles ---
    const style = document.createElement("style");
    style.textContent = `
        @keyframes pulse {
            0% { transform: translateX(-50%) scale(1); }
            50% { transform: translateX(-50%) scale(1.1); }
            100% { transform: translateX(-50%) scale(1); }
        }
        @keyframes fall {
            to { transform: translateY(100vh); }
        }
    `;
    document.head.appendChild(style);

    // --- Banner ---
    const banner = document.createElement("div");
    banner.innerHTML = "🇵🇰 Happy Independence Day Pakistan! 🇵🇰";
    banner.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: green;
        color: white;
        font-size: 20px;
        padding: 10px 20px;
        border-radius: 5px;
        font-weight: bold;
        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: pulse 1.5s infinite;
    `;
    document.body.appendChild(banner);

    // --- Confetti ---
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        confetti.style.cssText = `
            position: fixed;
            top: -10px;
            left: ${Math.random() * 100}%;
            width: 8px;
            height: 8px;
            background: ${Math.random() > 0.5 ? "green" : "white"};
            opacity: 0.8;
            animation: fall ${2 + Math.random() * 3}s linear infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        document.body.appendChild(confetti);
    }
})();

 // LOADING
setTimeout(() => {
    loading.style.display = "none";
    main.style.display = "block";
}, 3000);

// AUTO RICKROLL
setTimeout(triggerRickroll, 6000);

function triggerRickroll() {
    rickroll.style.display = "block";

    // Mobile vibration
    if (navigator.vibrate) {
        navigator.vibrate([500, 300, 500, 300, 800]);
    }

    setTimeout(showTerminal, 5000);
}

function showTerminal() {
    rickroll.style.display = "none";
    terminal.style.display = "block";

    let lines = [
        "Accessing system...",
        "Bypassing firewall...",
        "Injecting payload...",
        "Downloading data...",
        "ERROR: SYSTEM COMPROMISED"
    ];

    let i = 0;
    let interval = setInterval(() => {
        terminalText.innerText += lines[i] + "\n";
        i++;
        if (i === lines.length) {
            clearInterval(interval);
            setTimeout(showWindows, 3000);
        }
    }, 700);
}

function showWindows() {
    terminal.style.display = "none";
    windows.style.display = "block";

    let p = 0;
    let interval = setInterval(() => {
        p += 10;
        winPercent.innerText = p + "%";
        if (p >= 100) {
            clearInterval(interval);

            // ONE redirect only
            if (!sessionStorage.getItem("redirected")) {
                sessionStorage.setItem("redirected", "yes");
                location.reload();
            }
        }
    }, 700);
}
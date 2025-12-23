function diamond() {
    for (let i = 1; i <= 5; i++) {
        console.log(" ".repeat(5 - i) + "*".repeat(2 * i - 1));
    }
    for (let i = 4; i >= 1; i--) {
        console.log(" ".repeat(5 - i) + "*".repeat(2 * i - 1));
    }
}

diamond();

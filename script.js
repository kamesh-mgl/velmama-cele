document.addEventListener('DOMContentLoaded', () => {
    const mainTrigger = document.getElementById('main-trigger');
    const startScreen = document.getElementById('start-screen');
    const celebrationContent = document.getElementById('celebration-content');
    const replayBtn = document.getElementById('replay-btn');

    const colors = ['#FFD700', '#FF0000', '#00FF00', '#0000FF', '#FF00FF', '#FFFFFF'];

    mainTrigger.addEventListener('click', () => {
        startScreen.style.display = 'none';
        celebrationContent.classList.remove('hidden');
        celebrationContent.classList.add('fade-in');
        
        // Immediate Big Explosion
        massiveConfetti();
    });

    replayBtn.addEventListener('click', () => {
        massiveConfetti();
    });

    function massiveConfetti() {
        // Main Burst
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: colors
        });

        // Continuous Side Cannons for 3 seconds
        const end = Date.now() + 3000;

        (function frame() {
            confetti({
                particleCount: 3,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.8 },
                colors: colors
            });
            confetti({
                particleCount: 3,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.8 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
});
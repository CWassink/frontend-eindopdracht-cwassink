import confetti from 'canvas-confetti';

export function celebrate() {
    confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        disableForReducedMotion: true,
    });
}
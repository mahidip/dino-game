/**
 * Main Game Entry Point
 */

window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    // Set canvas size
    canvas.width = 800;
    canvas.height = 400;

    const game = new Game(canvas);

    // Handle Restart Button
    document.getElementById('restart-btn').addEventListener('click', () => {
        game.restart();
    });
});

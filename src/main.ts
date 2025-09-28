import { GameBoard } from '@/core/GameBoard';
import './style.css';

document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode") || "pro";

    // Map modes to functions that initialize the game
    const modeMap: Record<string, () => Promise<void>> = {
        // normal: async () => {
        //     const game = new GameRenderPro("renderGame");
        //     await game.runGameScene();
        // },
        pro: async () => {
            const gameboard = new GameBoard("renderGame");
            await gameboard.start();
        },
        // hardcore: async () => { ... },
    };

    if (modeMap[mode]) {
        await modeMap[mode]();
    } else {
        console.warn(`Mode "${mode}" not found, defaulting to normal.`);
        await modeMap["normal"]();
    }

});

import { BootScene    } from './scenes/BootScene.js';
import { MenuScene    } from './scenes/MenuScene.js';
import { GameScene    } from './scenes/GameScene.js';
import { VictoryScene } from './scenes/VictoryScene.js';
import { GameOverScene} from './scenes/GameOverScene.js';

const config = {
    type: Phaser.AUTO,
    title: 'Star Wars: X-Wing vs Caza TIE',
    parent: 'game-container',
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    physics: {
        default: 'arcade',
        arcade: { gravity: { y: 0 }, debug: false }
    },
    // BootScene va primero: carga el MP3 y lanza MenuScene.
    // Las demás escenas se registran aquí pero BootScene las activa.
    scene: [BootScene, MenuScene, GameScene, VictoryScene, GameOverScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
};

new Phaser.Game(config);

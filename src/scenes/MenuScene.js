import { AudioManager } from '../utils/AudioManager.js';

export class MenuScene extends Phaser.Scene {

    constructor() {
        super('MenuScene');
    }

    preload() {
        this.load.image('space', 'assets/space.png');
    }

    create() {
        // Solo efectos de sonido; la música la gestiona BootScene de forma global
        this.audio = new AudioManager();

        // Fondo estrellado con scroll
        this.fondo = this.add.tileSprite(640, 360, 1280, 720, 'space');

        // Título principal estilo Star Wars
        const titulo = this.add.text(640, 120, 'STAR WARS', {
            fontSize: '88px',
            fontFamily: '"Courier New", monospace',
            fill: '#ffe81f',
            stroke: '#000000',
            strokeThickness: 8,
        }).setOrigin(0.5);

        // Efecto de parpadeo suave en el título
        this.tweens.add({
            targets: titulo,
            alpha: { from: 0.85, to: 1 },
            duration: 1800,
            yoyo: true,
            loop: -1,
            ease: 'Sine.easeInOut'
        });

        this.add.text(640, 210, 'X-WING  vs  CAZA TIE', {
            fontSize: '30px',
            fontFamily: '"Courier New", monospace',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4,
        }).setOrigin(0.5);

        // Descripción animada
        const desc = this.add.text(640, 270,
            '¡Destruye la Estrella de la Muerte!', {
            fontSize: '18px',
            fontFamily: '"Courier New", monospace',
            fill: '#ff6600',
        }).setOrigin(0.5);

        this.tweens.add({
            targets: desc,
            alpha: { from: 0.2, to: 1 },
            duration: 900,
            yoyo: true,
            loop: -1
        });

        // Separador
        this.add.rectangle(640, 318, 600, 2, 0x334466);

        // Botones
        this.crearBoton(640, 380, '  ► 1 JUGADOR  ', 0x1a2255, 0x4466ff, () => {
            this.scene.start('GameScene', { mode: '1p' });
        });

        this.crearBoton(640, 460, '  ► 2 JUGADORES  ', 0x1a2255, 0x4466ff, () => {
            this.scene.start('GameScene', { mode: '2p' });
        });

        // Instrucciones de controles
        this.add.rectangle(640, 570, 700, 100, 0x000000, 0.5);

        this.add.text(640, 545, 'CONTROLES', {
            fontSize: '14px', fontFamily: '"Courier New", monospace',
            fill: '#4488ff'
        }).setOrigin(0.5);

        this.add.text(400, 575, 'P1  X-WING:\n← → ↑ ↓  mover   ESPACIO  disparar', {
            fontSize: '13px', fontFamily: '"Courier New", monospace',
            fill: '#aaaaff', lineSpacing: 4
        }).setOrigin(0.5);

        this.add.text(880, 575, 'P2  CAZA TIE:\nA D W S  mover       F  disparar', {
            fontSize: '13px', fontFamily: '"Courier New", monospace',
            fill: '#aaffaa', lineSpacing: 4
        }).setOrigin(0.5);

        // Activar contexto de audio para efectos de sonido
        this.input.once('pointerdown', () => this.audio.resume());
        this.input.keyboard.once('keydown', () => this.audio.resume());
    }

    crearBoton(x, y, texto, bgColor, borderColor, callback) {
        const bg = this.add.rectangle(x, y, 320, 56, bgColor)
            .setInteractive({ useHandCursor: true });

        this.add.rectangle(x, y, 322, 58, borderColor).setDepth(-1);

        const label = this.add.text(x, y, texto, {
            fontSize: '26px',
            fontFamily: '"Courier New", monospace',
            fill: '#ffffff',
        }).setOrigin(0.5);

        bg.on('pointerover', () => {
            bg.setFillColor(0x2a3a88);
            label.setStyle({ fill: '#ffe81f' });
        });
        bg.on('pointerout', () => {
            bg.setFillColor(bgColor);
            label.setStyle({ fill: '#ffffff' });
        });
        bg.on('pointerdown', callback);

        return bg;
    }

    update() {
        this.fondo.tilePositionX += 0.3;
        this.fondo.tilePositionY -= 0.8;
    }
}

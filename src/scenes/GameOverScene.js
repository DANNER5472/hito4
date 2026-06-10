export class GameOverScene extends Phaser.Scene {

    constructor() {
        super('GameOverScene');
    }

    init(data) {
        this.finalScore = data.score || 0;
        this.mode       = data.mode  || '1p';
    }

    preload() {
        this.load.image('space', 'assets/space.png');
    }

    create() {
        this.fondo = this.add.tileSprite(640, 360, 1280, 720, 'space');

        // Líneas de escaneo (efecto CRT)
        for (let y = 0; y < 720; y += 4) {
            this.add.rectangle(640, y, 1280, 2, 0x000000, 0.12);
        }

        const titulo = this.add.text(640, 180, 'GAME  OVER', {
            fontSize: '86px',
            fontFamily: '"Courier New", monospace',
            fill: '#ff1111',
            stroke: '#000000',
            strokeThickness: 8,
        }).setOrigin(0.5);

        this.tweens.add({
            targets: titulo,
            alpha: { from: 0.6, to: 1 },
            duration: 600, yoyo: true, loop: -1
        });

        this.add.text(640, 300, 'EL X-WING FUE DESTRUIDO...', {
            fontSize: '22px', fontFamily: '"Courier New", monospace', fill: '#aaaaaa'
        }).setOrigin(0.5);

        this.add.text(640, 365, 'DISTANCIA: ' + this.finalScore + 'm', {
            fontSize: '30px', fontFamily: '"Courier New", monospace', fill: '#ff6600'
        }).setOrigin(0.5);

        this.crearBoton(640, 460, '  INTENTAR DE NUEVO  ', 0xff2200, () => {
            this.scene.start('GameScene', { mode: this.mode });
        });
        this.crearBoton(640, 540, '  MENÚ PRINCIPAL  ', 0xaa0000, () => {
            this.scene.start('MenuScene');
        });
    }

    crearBoton(x, y, texto, borderColor, callback) {
        const bg = this.add.rectangle(x, y, 360, 54, 0x1a0000)
            .setInteractive({ useHandCursor: true });
        this.add.rectangle(x, y, 362, 56, borderColor).setDepth(-1);
        const label = this.add.text(x, y, texto, {
            fontSize: '24px', fontFamily: '"Courier New", monospace', fill: '#ffffff'
        }).setOrigin(0.5);

        bg.on('pointerover', () => { bg.setFillColor(0x440000); label.setStyle({ fill: '#ff4444' }); });
        bg.on('pointerout',  () => { bg.setFillColor(0x1a0000); label.setStyle({ fill: '#ffffff' }); });
        bg.on('pointerdown', callback);
    }

    update() {
        this.fondo.tilePositionY -= 0.5;
    }
}

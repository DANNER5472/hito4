export class VictoryScene extends Phaser.Scene {

    constructor() {
        super('VictoryScene');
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

        // Estrellas doradas animadas
        for (let i = 0; i < 24; i++) {
            const s = this.add.text(
                Phaser.Math.Between(50, 1230),
                Phaser.Math.Between(50, 670),
                '★',
                { fontSize: Phaser.Math.Between(14, 38) + 'px', fill: '#ffe81f' }
            );
            this.tweens.add({
                targets: s,
                y: s.y - Phaser.Math.Between(80, 260),
                alpha: { from: 1, to: 0 },
                duration: Phaser.Math.Between(1400, 3000),
                delay: Phaser.Math.Between(0, 1200),
                repeat: -1
            });
        }

        const titulo = this.add.text(640, 170, '¡ VICTORIA !', {
            fontSize: '90px',
            fontFamily: '"Courier New", monospace',
            fill: '#ffe81f',
            stroke: '#000000',
            strokeThickness: 8,
        }).setOrigin(0.5);

        this.tweens.add({
            targets: titulo,
            scaleX: { from: 0.95, to: 1.05 },
            scaleY: { from: 0.95, to: 1.05 },
            duration: 700, yoyo: true, loop: -1, ease: 'Sine.easeInOut'
        });

        this.add.text(640, 295, '¡ LA ESTRELLA DE LA MUERTE HA SIDO DESTRUIDA !', {
            fontSize: '19px', fontFamily: '"Courier New", monospace', fill: '#ffffff'
        }).setOrigin(0.5);

        this.add.text(640, 360, 'DISTANCIA RECORRIDA: ' + this.finalScore + 'm', {
            fontSize: '30px', fontFamily: '"Courier New", monospace', fill: '#00ff88'
        }).setOrigin(0.5);

        this.crearBoton(640, 460, '  JUGAR DE NUEVO  ', () => {
            this.scene.start('GameScene', { mode: this.mode });
        });
        this.crearBoton(640, 540, '  MENÚ PRINCIPAL  ', () => {
            this.scene.start('MenuScene');
        });
    }

    crearBoton(x, y, texto, callback) {
        const bg = this.add.rectangle(x, y, 340, 54, 0x1a2255)
            .setInteractive({ useHandCursor: true });
        this.add.rectangle(x, y, 342, 56, 0xffe81f).setDepth(-1);
        const label = this.add.text(x, y, texto, {
            fontSize: '26px', fontFamily: '"Courier New", monospace', fill: '#ffffff'
        }).setOrigin(0.5);

        bg.on('pointerover', () => { bg.setFillColor(0x2a3a88); label.setStyle({ fill: '#ffe81f' }); });
        bg.on('pointerout',  () => { bg.setFillColor(0x1a2255); label.setStyle({ fill: '#ffffff' }); });
        bg.on('pointerdown', callback);
    }

    update() {
        this.fondo.tilePositionY -= 0.8;
    }
}

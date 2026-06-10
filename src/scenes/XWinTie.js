export class XWinTie extends Phaser.Scene {

    constructor() {
        super('XWinTie');
    }

    preload() {
        this.textures.addCanvas('espacio', crearGraficoEspacio());
        this.textures.addCanvas('xwing', crearGraficoXWing());
        this.textures.addCanvas('tie', crearGraficoTie());
        this.textures.addCanvas('asteroide', crearGraficoAsteroide());
    }

    create() {
        this.fondo = this.add.tileSprite(640, 360, 1280, 720, 'espacio');

        this.xWing = this.physics.add.sprite(640, 560, 'xwing');
        this.xWing.setCollideWorldBounds(true);
        this.xWing.setBodySize(40, 40);

        this.tieFighter = this.physics.add.sprite(640, 680, 'tie');
        this.tieFighter.setCollideWorldBounds(true);

        this.asteroides = this.physics.add.group();

        this.time.addEvent({
            delay: 1000,
            callback: this.generarAsteroide,
            callbackScope: this,
            loop: true
        });

        this.cursores = this.input.keyboard.createCursorKeys();

        this.puntuacion = 0;
        this.juegoTerminado = false;
        this.velocidadFondo = 3;

        this.textoPuntuacion = this.add.text(16, 16, 'Distancia: 0m', {
            fontSize: '24px', fill: '#fff', fontFamily: 'Courier'
        });

        this.textoGameOver = this.add.text(640, 360,
            'GAME OVER\nPresiona ESPACIO para reiniciar', {
                fontSize: '32px', fill: '#ff0000', align: 'center', fontFamily: 'Courier'
            }
        ).setOrigin(0.5).setVisible(false);

        this.physics.add.collider(this.xWing, this.asteroides, this.chocarFrenazo, null, this);
        this.physics.add.overlap(this.tieFighter, this.xWing, this.atraparJugador, null, this);
    }

    update() {
        if (this.juegoTerminado) {
            if (this.cursores.space.isDown) {
                this.reiniciarJuego();
            }
            return;
        }

        this.fondo.tilePositionY -= this.velocidadFondo;

        this.puntuacion += 1;
        this.textoPuntuacion.setText('Distancia: ' + this.puntuacion + 'm');

        this.xWing.setVelocity(0);

        if (this.cursores.left.isDown) {
            this.xWing.setVelocityX(-300);
        } else if (this.cursores.right.isDown) {
            this.xWing.setVelocityX(300);
        }

        if (this.cursores.up.isDown) {
            this.xWing.setVelocityY(-200);
        } else if (this.cursores.down.isDown) {
            this.xWing.setVelocityY(200);
        }

        if (this.tieFighter.x < this.xWing.x - 10) {
            this.tieFighter.setVelocityX(150);
        } else if (this.tieFighter.x > this.xWing.x + 10) {
            this.tieFighter.setVelocityX(-150);
        } else {
            this.tieFighter.setVelocityX(0);
        }

        let distanciaY = this.xWing.y - this.tieFighter.y;
        if (distanciaY > 80) {
            this.tieFighter.setVelocityY(-50);
        } else {
            this.tieFighter.setVelocityY(this.xWing.body.velocity.y);
        }

        this.asteroides.children.iterate(function (asteroide) {
            if (asteroide && asteroide.y > 780) {
                asteroide.destroy();
            }
        });
    }

    generarAsteroide() {
        if (this.juegoTerminado) return;

        let x = Phaser.Math.Between(50, 1230);
        let asteroide = this.asteroides.create(x, -50, 'asteroide');
        asteroide.setVelocityY(Phaser.Math.Between(200, 400));
        asteroide.setAngularVelocity(Phaser.Math.Between(-100, 100));
        asteroide.setCircle(20);
    }

    chocarFrenazo(jugador, asteroide) {
        asteroide.destroy();
        jugador.setY(jugador.y + 40);
        this.cameras.main.shake(200, 0.02);
    }

    atraparJugador() {
        this.physics.pause();
        this.juegoTerminado = true;
        this.textoGameOver.setVisible(true);
    }

    reiniciarJuego() {
        this.juegoTerminado = false;
        this.textoGameOver.setVisible(false);
        this.puntuacion = 0;
        this.xWing.setPosition(640, 560);
        this.tieFighter.setPosition(640, 680);
        this.asteroides.clear(true, true);
        this.physics.resume();
    }

}

function crearGraficoEspacio() {
    let canvas = document.createElement('canvas');
    canvas.width = 1280; canvas.height = 720;
    let ctx = canvas.getContext('2d');
    ctx.fillStyle = '#050510'; ctx.fillRect(0, 0, 1280, 720);
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 150; i++) {
        ctx.fillRect(Math.random() * 1280, Math.random() * 720, Math.random() * 2 + 1, Math.random() * 2 + 1);
    }
    return canvas;
}

function crearGraficoXWing() {
    let canvas = document.createElement('canvas');
    canvas.width = 60; canvas.height = 60;
    let ctx = canvas.getContext('2d');
    ctx.fillStyle = '#dcdcdc';
    ctx.fillRect(26, 5, 8, 50);
    ctx.fillStyle = '#ff4500';
    ctx.fillRect(5, 25, 50, 4);
    ctx.fillStyle = '#a9a9a9';
    ctx.fillRect(2, 15, 6, 25); ctx.fillRect(52, 15, 6, 25);
    ctx.fillStyle = '#00ffff'; ctx.fillRect(28, 20, 4, 8);
    return canvas;
}

function crearGraficoTie() {
    let canvas = document.createElement('canvas');
    canvas.width = 60; canvas.height = 60;
    let ctx = canvas.getContext('2d');
    ctx.fillStyle = '#4a5568';
    ctx.fillRect(5, 5, 6, 50); ctx.fillRect(49, 5, 6, 50);
    ctx.fillStyle = '#718096';
    ctx.fillRect(11, 27, 38, 6);
    ctx.beginPath(); ctx.arc(30, 30, 10, 0, Math.PI * 2); ctx.fillStyle = '#718096'; ctx.fill();
    ctx.beginPath(); ctx.arc(30, 30, 5, 0, Math.PI * 2); ctx.fillStyle = '#00ff00'; ctx.fill();
    return canvas;
}

function crearGraficoAsteroide() {
    let canvas = document.createElement('canvas');
    canvas.width = 50; canvas.height = 50;
    let ctx = canvas.getContext('2d');
    ctx.fillStyle = '#5a4d41';
    ctx.beginPath();
    ctx.moveTo(25, 5); ctx.lineTo(42, 12); ctx.lineTo(45, 32); ctx.lineTo(32, 45);
    ctx.lineTo(12, 40); ctx.lineTo(5, 22); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#3c332a';
    ctx.beginPath(); ctx.arc(20, 20, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(32, 32, 4, 0, Math.PI * 2); ctx.fill();
    return canvas;
}

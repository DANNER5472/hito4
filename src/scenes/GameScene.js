import { AudioManager } from '../utils/AudioManager.js';
import {
    crearXWing, crearTIE, crearLaserXW, crearLaserTIE,
    crearAsteroide, crearEspacio
} from '../utils/Sprites.js';

const XWING_HP_MAX  = 100;
const DEATHSTAR_HP  = 30;
const SCORE_DS      = 500;
const DS_HIT_DELAY  = 500;   // ms entre impactos válidos

export class GameScene extends Phaser.Scene {

    constructor() {
        super('GameScene');
    }

    init(data) {
        this.mode = data.mode || '1p';
    }

    preload() {
        const addTex = (key, fn) => {
            if (this.textures.exists(key)) this.textures.remove(key);
            this.textures.addCanvas(key, fn());
        };
        addTex('espacio',   crearEspacio);
        addTex('xwing',     crearXWing);
        addTex('tie',       crearTIE);
        addTex('laserXW',   crearLaserXW);
        addTex('laserTIE',  crearLaserTIE);
        addTex('asteroide', crearAsteroide);

        if (!this.textures.exists('deathstar')) {
            this.load.image('deathstar', 'assets/estrella.png');
        }
    }

    create() {
        this.terminado      = false;
        this.fase           = 'normal';
        this.puntuacion     = 0;
        this.xwingHP        = XWING_HP_MAX;
        this.dsHP           = DEATHSTAR_HP;

        this.cooldownXW     = 0;
        this.cooldownTIE    = 0;
        this.dsHitCooldown  = 0;
        this.dsHitEsteFrame = false;   // ← flag: ya hubo hit en este frame

        this.audio = new AudioManager();
        this.time.delayedCall(80, () => this.audio.resume());

        this.fondo = this.add.tileSprite(640, 360, 1280, 720, 'espacio');

        this.xWing = this.physics.add.sprite(640, 560, 'xwing');
        this.xWing.setCollideWorldBounds(true);
        this.xWing.setBodySize(52, 44);
        this.xWing.setDepth(2);

        this.tieFighter = this.physics.add.sprite(640, 650, 'tie');
        this.tieFighter.setCollideWorldBounds(true);
        this.tieFighter.setBodySize(56, 44);
        this.tieFighter.setDepth(2);

        this.lasersXW  = this.physics.add.group();
        this.lasersTIE = this.physics.add.group();
        this.lasersDS  = this.physics.add.group();

        this.asteroides = this.physics.add.group();
        this.time.addEvent({
            delay: 1100, callback: this.spawnAsteroide,
            callbackScope: this, loop: true
        });

        this.cursores = this.input.keyboard.createCursorKeys();
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        if (this.mode === '2p') {
            this.teclasP2 = this.input.keyboard.addKeys({
                up: 'W', down: 'S', left: 'A', right: 'D',
                fire: Phaser.Input.Keyboard.KeyCodes.F
            });
        }

        if (this.mode === '1p') {
            this.time.addEvent({
                delay: 2200, callback: this.tieDispara,
                callbackScope: this, loop: true, startAt: 1200
            });
        }

        this.physics.add.overlap(this.xWing,      this.asteroides, this.xwingVsAsteroide, null, this);
        this.physics.add.overlap(this.xWing,      this.lasersTIE,  this.xwingVsLaser,     null, this);
        this.physics.add.overlap(this.xWing,      this.lasersDS,   this.xwingVsLaser,     null, this);
        this.physics.add.overlap(this.lasersXW,   this.asteroides, this.laserVsAsteroide, null, this);
        this.physics.add.overlap(this.tieFighter, this.xWing,      this.tieAtrapaXWing,   null, this);

        this.dsSpawned = false;

        this.crearHUD();
    }

    // ─────────────────────────────────────────────────────────────────
    //  HUD
    // ─────────────────────────────────────────────────────────────────
    crearHUD() {
        const d = 20;

        this.txtPuntuacion = this.add.text(16, 14, 'DISTANCIA: 0m', {
            fontSize: '20px', fontFamily: '"Courier New", monospace', fill: '#ffffff'
        }).setDepth(d);

        const modoTxt = this.mode === '2p' ? '[ 2 JUGADORES ]' : '[ 1 JUGADOR ]';
        this.add.text(1264, 14, modoTxt, {
            fontSize: '16px', fontFamily: '"Courier New", monospace', fill: '#4488ff'
        }).setOrigin(1, 0).setDepth(d);

        this.add.text(16, 42, 'X-WING HP', {
            fontSize: '12px', fontFamily: '"Courier New", monospace', fill: '#aaaaaa'
        }).setDepth(d);
        this.add.rectangle(22, 62, 204, 22, 0x000000).setOrigin(0, 0.5).setDepth(d);
        this.add.rectangle(22, 62, 200, 18, 0x440000).setOrigin(0, 0.5).setDepth(d);
        this.barraHP = this.add.rectangle(22, 62, 200, 18, 0x00ff44).setOrigin(0, 0.5).setDepth(d);

        this.dsHUDGroup = this.add.group();
        this.txtDS = this.add.text(16, 674, 'ESTRELLA DE LA MUERTE', {
            fontSize: '12px', fontFamily: '"Courier New", monospace', fill: '#ff4400'
        }).setDepth(d).setAlpha(0);
        this.add.rectangle(22, 694, 204, 22, 0x000000).setOrigin(0, 0.5).setDepth(d).setAlpha(0);
        this.bgDS    = this.add.rectangle(22, 694, 200, 18, 0x440000).setOrigin(0, 0.5).setDepth(d).setAlpha(0);
        this.barraDS = this.add.rectangle(22, 694, 200, 18, 0xff4400).setOrigin(0, 0.5).setDepth(d).setAlpha(0);

        this.dsHUDGroup.addMultiple([this.txtDS, this.bgDS, this.barraDS]);

        this.txtFase = this.add.text(640, 20, '', {
            fontSize: '22px', fontFamily: '"Courier New", monospace',
            fill: '#ff6600', stroke: '#000000', strokeThickness: 3
        }).setOrigin(0.5, 0).setDepth(d);
    }

    // ─────────────────────────────────────────────────────────────────
    //  UPDATE
    // ─────────────────────────────────────────────────────────────────
    update(time, delta) {
        if (this.terminado) return;

        // Resetear flag de hit por frame — Phaser llama los overlaps
        // ANTES de update(), así que este reset debe ir AL INICIO del update
        this.dsHitEsteFrame = false;

        this.fondo.tilePositionY -= 2.5;
        this.puntuacion += 1;
        this.txtPuntuacion.setText('DISTANCIA: ' + this.puntuacion + 'm');

        this.xWing.setVelocity(0);
        if (this.cursores.left.isDown)  this.xWing.setVelocityX(-320);
        if (this.cursores.right.isDown) this.xWing.setVelocityX(320);
        if (this.cursores.up.isDown)    this.xWing.setVelocityY(-220);
        if (this.cursores.down.isDown)  this.xWing.setVelocityY(220);

        this.cooldownXW = Math.max(0, this.cooldownXW - delta);
        if (Phaser.Input.Keyboard.JustDown(this.spaceKey) && this.cooldownXW === 0) {
            this.xwingDispara();
        }

        if (this.mode === '2p') {
            this.tieFighter.setVelocity(0);
            if (this.teclasP2.left.isDown)  this.tieFighter.setVelocityX(-300);
            if (this.teclasP2.right.isDown) this.tieFighter.setVelocityX(300);
            if (this.teclasP2.up.isDown)    this.tieFighter.setVelocityY(-220);
            if (this.teclasP2.down.isDown)  this.tieFighter.setVelocityY(220);

            this.cooldownTIE = Math.max(0, this.cooldownTIE - delta);
            if (Phaser.Input.Keyboard.JustDown(this.teclasP2.fire) && this.cooldownTIE === 0) {
                this.tieDispara();
                this.cooldownTIE = 350;
            }
        } else {
            this.tieIA();
        }

        if (this.dsHitCooldown > 0) this.dsHitCooldown -= delta;

        if (this.deathStar && this.deathStar.active) {
            this.deathStar.x += Math.sin(time * 0.0008) * 1.4;
            this.deathStar.x = Phaser.Math.Clamp(this.deathStar.x, 100, 1180);
        }

        if (!this.dsSpawned && this.puntuacion >= SCORE_DS) {
            this.dsSpawned = true;
            this.spawnDeathStar();
        }

        this.limpiar();

        const ratio = this.xwingHP / XWING_HP_MAX;
        this.barraHP.width = ratio * 200;
        const col = ratio > 0.5 ? 0x00ff44 : ratio > 0.25 ? 0xffaa00 : 0xff2200;
        this.barraHP.setFillStyle(col);
    }

    // ─────────────────────────────────────────────────────────────────
    //  IA del TIE
    // ─────────────────────────────────────────────────────────────────
    tieIA() {
        const dx = this.xWing.x - this.tieFighter.x;
        const dy = this.xWing.y - this.tieFighter.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 8) {
            this.tieFighter.setVelocityX(dx / dist * 170);
            this.tieFighter.setVelocityY(dy / dist * 90);
        } else {
            this.tieFighter.setVelocity(0);
        }
    }

    // ─────────────────────────────────────────────────────────────────
    //  Disparos
    // ─────────────────────────────────────────────────────────────────
    xwingDispara() {
        [-10, 10].forEach(offset => {
            const l = this.lasersXW.create(this.xWing.x + offset, this.xWing.y - 28, 'laserXW');
            l.setVelocityY(-750);
            l.body.allowGravity = false;
            l.setDepth(3);
        });
        this.cooldownXW = 220;
        this.audio.laserXWing();
    }

    tieDispara() {
        if (this.terminado) return;
        const angle = Phaser.Math.Angle.Between(
            this.tieFighter.x, this.tieFighter.y,
            this.xWing.x, this.xWing.y
        );
        const sp = 520;
        const l = this.lasersTIE.create(this.tieFighter.x, this.tieFighter.y, 'laserTIE');
        l.setVelocity(Math.cos(angle) * sp, Math.sin(angle) * sp);
        l.body.allowGravity = false;
        l.setDepth(3);
        this.audio.laserTIE();
    }

    // ─────────────────────────────────────────────────────────────────
    //  Death Star
    // ─────────────────────────────────────────────────────────────────
    spawnDeathStar() {
        this.fase = 'deathstar';

        this.txtFase.setText('¡ ESTRELLA DE LA MUERTE DETECTADA !');
        this.tweens.add({
            targets: this.txtFase,
            alpha: { from: 1, to: 0 },
            duration: 3000, delay: 2500
        });

        this.deathStar = this.physics.add.sprite(640, -120, 'deathstar');

        const dsW = (this.deathStar.width  > 0) ? this.deathStar.width  : 220;
        const dsH = (this.deathStar.height > 0) ? this.deathStar.height : 220;
        this.deathStar.setScale(220 / dsW, 220 / dsH);
        this.deathStar.body.setSize(
            190 / this.deathStar.scaleX,
            190 / this.deathStar.scaleY,
            true
        );
        this.deathStar.setDepth(1);

        this.tweens.add({
            targets: this.deathStar,
            y: 170,
            duration: 3500,
            ease: 'Power2'
        });

        this.txtDS.setAlpha(1);
        this.bgDS.setAlpha(1);
        this.barraDS.setAlpha(1);

        // Disparos de la Death Star
        this.time.addEvent({
            delay: 2800,
            callback: () => {
                if (this.terminado || !this.deathStar?.active) return;
                const l = this.lasersDS.create(
                    this.deathStar.x + Phaser.Math.Between(-30, 30),
                    this.deathStar.y + 50, 'laserTIE'
                );
                l.setVelocityY(420);
                l.body.allowGravity = false;
                this.audio.laserTIE();
            },
            loop: true
        });

        // Overlap activo solo después de que termina de bajar
        this.time.delayedCall(3600, () => {
            if (!this.terminado && this.deathStar?.active) {
                this.physics.add.overlap(
                    this.lasersXW, this.deathStar,
                    this.laserVsDeathStar, null, this
                );
            }
        });
    }

    laserVsDeathStar(laser, ds) {
        if (this.terminado) return;
        if (!laser.active || !ds.active) return;

        // Bloqueo doble: flag de frame + cooldown en ms
        // Esto evita que el doble cañón cuente como 2 impactos
        if (this.dsHitEsteFrame || this.dsHitCooldown > 0) {
            laser.destroy();
            return;
        }

        // Marcar que ya hubo hit en este frame
        this.dsHitEsteFrame = true;
        this.dsHitCooldown  = DS_HIT_DELAY;

        laser.destroy();
        this.dsHP = Math.max(0, this.dsHP - 1);

        this.barraDS.width = (this.dsHP / DEATHSTAR_HP) * 200;
        this.cameras.main.shake(80, 0.004);
        this.audio.hit();

        this.tweens.killTweensOf(ds);
        this.tweens.add({
            targets: ds,
            alpha: { from: 0.3, to: 1 },
            duration: 150
        });

        const hpPct = Math.ceil((this.dsHP / DEATHSTAR_HP) * 100);
        this.txtFase.setText('ESTRELLA DE LA MUERTE: ' + hpPct + '%');
        this.txtFase.setAlpha(1);

        if (this.dsHP <= 0) this.victoria();
    }

    // ─────────────────────────────────────────────────────────────────
    //  Callbacks de colisión
    // ─────────────────────────────────────────────────────────────────
    xwingVsAsteroide(xwing, asteroide) {
        asteroide.destroy();
        this.dañar(25);
        this.cameras.main.shake(180, 0.012);
        this.audio.hit();
    }

    xwingVsLaser(xwing, laser) {
        laser.destroy();
        this.dañar(20);
        this.audio.hit();
    }

    laserVsAsteroide(laser, asteroide) {
        laser.destroy();
        asteroide.destroy();
        this.puntuacion += 50;
    }

    tieAtrapaXWing() {
        this.dañar(XWING_HP_MAX);
    }

    // ─────────────────────────────────────────────────────────────────
    //  Daño al X-Wing
    // ─────────────────────────────────────────────────────────────────
    dañar(cantidad) {
        if (this.terminado) return;
        this.xwingHP = Math.max(0, this.xwingHP - cantidad);

        this.tweens.add({
            targets: this.xWing,
            alpha: 0.2, duration: 80,
            yoyo: true, repeat: 3
        });

        if (this.xwingHP <= 0) this.gameOver();
    }

    // ─────────────────────────────────────────────────────────────────
    //  Spawn objetos
    // ─────────────────────────────────────────────────────────────────
    spawnAsteroide() {
        if (this.terminado) return;
        const x = Phaser.Math.Between(30, 1250);
        const a = this.asteroides.create(x, -30, 'asteroide');
        a.setVelocityY(Phaser.Math.Between(180, 400));
        a.setAngularVelocity(Phaser.Math.Between(-90, 90));
        a.body.allowGravity = false;
        a.setDepth(2);
    }

    limpiar() {
        const outOfBounds = obj => obj && (obj.y > 790 || obj.y < -80 || obj.x < -60 || obj.x > 1340);
        [this.lasersXW, this.lasersTIE, this.lasersDS, this.asteroides].forEach(g => {
            g.children.iterate(obj => { if (outOfBounds(obj)) obj.destroy(); });
        });
    }

    // ─────────────────────────────────────────────────────────────────
    //  Fin de partida
    // ─────────────────────────────────────────────────────────────────
    victoria() {
        if (this.terminado) return;
        this.terminado = true;
        this.physics.pause();
        this.audio.explosion();

        // Ocultar HUD de Death Star
        this.txtDS.setAlpha(0);
        this.bgDS.setAlpha(0);
        this.barraDS.setAlpha(0);
        this.txtFase.setAlpha(0);

        this.cameras.main.shake(600, 0.03);
        if (this.deathStar?.active) {
            this.tweens.killTweensOf(this.deathStar);
            this.tweens.add({ targets: this.deathStar, alpha: 0, scaleX: 2, scaleY: 2, duration: 600 });
        }

        this.time.delayedCall(100, () => this.audio.victory());
        this.time.delayedCall(1400, () => {
            this.scene.start('VictoryScene', { score: this.puntuacion, mode: this.mode });
        });
    }

    gameOver() {
        if (this.terminado) return;
        this.terminado = true;
        this.physics.pause();
        this.audio.explosion();
        this.audio.gameOver();

        this.cameras.main.shake(450, 0.025);
        this.tweens.add({ targets: this.xWing, alpha: 0, duration: 800 });

        this.time.delayedCall(1600, () => {
            this.scene.start('GameOverScene', { score: this.puntuacion, mode: this.mode });
        });
    }
}
export class BootScene extends Phaser.Scene {

    constructor() {
        super('BootScene');
    }

    preload() {
        this.load.audio('bgmusic', 'assets/cancion_starwars.mp3');
    }

    create() {
        this.music = this.sound.add('bgmusic', { loop: true, volume: 0.5 });

        // Phaser gestiona automáticamente la política de autoplay del navegador:
        // reproduce en cuanto el usuario interactúa por primera vez.
        this.music.play();

        // BootScene se queda viva todo el tiempo para mantener la música.
        // Usamos launch (no start) para que MenuScene corra en paralelo
        // sin detener esta escena.
        this.scene.launch('MenuScene');
    }
}

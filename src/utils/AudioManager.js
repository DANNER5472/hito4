export class AudioManager {
    constructor() {
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            this.enabled = true;
        } catch(e) {
            this.enabled = false;
        }
        this._musicTimer = null;
    }

    resume() {
        if (this.enabled && this.ctx.state === 'suspended') this.ctx.resume();
    }

    _note(freq, type, dur, vol, startOffset = 0) {
        if (!this.enabled) return;
        const t = this.ctx.currentTime + startOffset;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type || 'square';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
    }

    laserXWing() {
        if (!this.enabled) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.frequency.setValueAtTime(880, t);
        osc.frequency.exponentialRampToValueAtTime(330, t + 0.09);
        gain.gain.setValueAtTime(0.25, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.start(t); osc.stop(t + 0.11);
    }

    laserTIE() {
        if (!this.enabled) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.frequency.setValueAtTime(440, t);
        osc.frequency.exponentialRampToValueAtTime(110, t + 0.13);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
        osc.start(t); osc.stop(t + 0.15);
    }

    explosion() {
        if (!this.enabled) return;
        const dur = 0.6;
        const n = Math.ceil(this.ctx.sampleRate * dur);
        const buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = (Math.random()*2-1) * Math.pow(1 - i/n, 2);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const filt = this.ctx.createBiquadFilter();
        filt.type = 'lowpass'; filt.frequency.value = 500;
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.5, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
        src.connect(filt); filt.connect(gain); gain.connect(this.ctx.destination);
        src.start();
    }

    hit() {
        this._note(160, 'square', 0.12, 0.3);
    }

    victory() {
        if (!this.enabled) return;
        const seq = [[523,0.15],[523,0.15],[523,0.15],[415,0.45],[622,0.45],[523,0.15],[415,0.15],[622,0.3],[523,0.6]];
        let t = 0;
        seq.forEach(([f, d]) => { this._note(f, 'square', d * 0.9, 0.28, t); t += d; });
    }

    gameOver() {
        if (!this.enabled) return;
        [[400,0.3],[320,0.3],[260,0.3],[200,0.7]].forEach(([f,d], i) => {
            this._note(f, 'sawtooth', d * 0.9, 0.3, i * 0.3);
        });
    }

    startMusic() {
        if (!this.enabled) return;
        this.stopMusic();
        const notes = [261, 329, 392, 329, 261, 329, 523, 392];
        let i = 0;
        const tick = () => {
            this._note(notes[i % notes.length], 'triangle', 0.22, 0.05);
            i++;
            this._musicTimer = setTimeout(tick, 230);
        };
        tick();
    }

    stopMusic() {
        if (this._musicTimer) { clearTimeout(this._musicTimer); this._musicTimer = null; }
    }
}

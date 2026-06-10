function px(ctx, art, colors, S) {
    for (let r = 0; r < art.length; r++) {
        for (let c = 0; c < art[r].length; c++) {
            const k = art[r][c];
            if (k && colors[k]) {
                ctx.fillStyle = colors[k];
                ctx.fillRect(c * S, r * S, S, S);
            }
        }
    }
}

// X-Wing: 14×12 pixels, S=5 → 70×60px
export function crearXWing() {
    const S = 5, _ = 0;
    const art = [
        [_,_,_,_,_,_,1,1,_,_,_,_,_,_],
        [_,_,_,_,_,1,1,1,1,_,_,_,_,_],
        [2,_,_,_,1,1,1,1,1,1,_,_,_,2],
        [2,2,_,1,1,1,1,1,1,1,1,_,2,2],
        [_,2,1,1,1,1,3,3,3,1,1,1,2,_],
        [_,_,1,1,1,3,3,4,4,3,1,1,_,_],
        [_,_,1,1,1,3,3,4,4,3,1,1,_,_],
        [_,2,1,1,1,1,3,3,3,1,1,1,2,_],
        [2,2,_,1,1,1,1,1,1,1,1,_,2,2],
        [2,_,_,_,1,1,1,1,1,1,_,_,_,2],
        [_,_,_,_,_,1,1,1,1,_,_,_,_,_],
        [_,_,_,_,_,_,1,1,_,_,_,_,_,_],
    ];
    const colors = { 1: '#d8d8d8', 2: '#ff5500', 3: '#0077bb', 4: '#00ddff' };
    const c = document.createElement('canvas');
    c.width = 14 * S; c.height = 12 * S;
    px(c.getContext('2d'), art, colors, S);
    return c;
}

// TIE Fighter: 16×12 pixels, S=5 → 80×60px
export function crearTIE() {
    const S = 5, _ = 0;
    const art = [
        [1,1,1,_,_,_,_,_,_,_,_,_,1,1,1,_],
        [1,1,1,_,_,_,_,_,_,_,_,_,1,1,1,_],
        [1,1,1,_,_,2,2,2,2,2,_,_,1,1,1,_],
        [1,1,1,_,2,2,2,2,2,2,2,_,1,1,1,_],
        [1,1,1,2,2,3,3,3,3,3,2,2,1,1,1,_],
        [1,1,1,2,3,3,4,4,4,3,3,2,1,1,1,_],
        [1,1,1,2,3,3,4,4,4,3,3,2,1,1,1,_],
        [1,1,1,2,2,3,3,3,3,3,2,2,1,1,1,_],
        [1,1,1,_,2,2,2,2,2,2,2,_,1,1,1,_],
        [1,1,1,_,_,2,2,2,2,2,_,_,1,1,1,_],
        [1,1,1,_,_,_,_,_,_,_,_,_,1,1,1,_],
        [1,1,1,_,_,_,_,_,_,_,_,_,1,1,1,_],
    ];
    const colors = { 1: '#2a3a6a', 2: '#5a6a9a', 3: '#1a4a1a', 4: '#00ff44' };
    const c = document.createElement('canvas');
    c.width = 16 * S; c.height = 12 * S;
    px(c.getContext('2d'), art, colors, S);
    return c;
}

// Laser X-Wing: rojo/naranja, 6×18px
export function crearLaserXW() {
    const c = document.createElement('canvas');
    c.width = 6; c.height = 18;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ff2200'; ctx.fillRect(2, 0, 2, 18);
    ctx.fillStyle = '#ffaa00'; ctx.fillRect(2, 4, 2, 10);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(2, 7, 2, 4);
    return c;
}

// Laser TIE: verde, 6×18px
export function crearLaserTIE() {
    const c = document.createElement('canvas');
    c.width = 6; c.height = 18;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#00aa22'; ctx.fillRect(2, 0, 2, 18);
    ctx.fillStyle = '#00ff44'; ctx.fillRect(2, 3, 2, 12);
    ctx.fillStyle = '#aaffcc'; ctx.fillRect(2, 7, 2, 4);
    return c;
}

// Death Star: 16×10 pixels, S=9 → 144×90px
export function crearDeathStar() {
    const S = 9, _ = 0;
    const art = [
        [_,_,1,1,1,1,1,1,1,1,1,1,1,1,_,_],
        [_,1,1,1,1,1,1,1,1,1,1,1,1,1,1,_],
        [1,1,1,2,2,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,2,3,2,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,2,2,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,4,4,4,4,4,4,4,4,4,4,4,4,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [_,1,1,1,1,1,1,1,1,1,1,1,1,1,1,_],
        [_,_,1,1,1,1,1,1,1,1,1,1,1,1,_,_],
    ];
    const colors = { 1: '#888888', 2: '#555555', 3: '#ff4400', 4: '#666666' };
    const c = document.createElement('canvas');
    c.width = 16 * S; c.height = 10 * S;
    px(c.getContext('2d'), art, colors, S);
    return c;
}

// Asteroide irregular
export function crearAsteroide() {
    const c = document.createElement('canvas');
    c.width = 44; c.height = 44;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#6a5d51';
    ctx.beginPath();
    ctx.moveTo(22,3); ctx.lineTo(36,9); ctx.lineTo(41,22);
    ctx.lineTo(34,38); ctx.lineTo(18,41); ctx.lineTo(5,30);
    ctx.lineTo(4,15); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4a3d31';
    ctx.beginPath(); ctx.arc(16,16,5,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(28,28,3,0,Math.PI*2); ctx.fill();
    return c;
}

// Fondo estrellado 1280×720
export function crearEspacio() {
    const c = document.createElement('canvas');
    c.width = 1280; c.height = 720;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#040210';
    ctx.fillRect(0, 0, 1280, 720);
    for (let i = 0; i < 220; i++) {
        const s = Math.random() * 2 + 0.4;
        ctx.globalAlpha = Math.random() * 0.7 + 0.3;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.random()*1280, Math.random()*720, s, s);
    }
    ctx.globalAlpha = 1;
    return c;
}

// Paint a low-resolution night scene once per viewport size.
const sky = document.querySelector('canvas');
const ctx = sky.getContext('2d');
function landscape() {
  const scale = Math.max(1.5, Math.min(4, sky.clientWidth / 385, sky.clientHeight / 226));
  const w = sky.width = Math.round(sky.clientWidth / scale);
  const h = sky.height = Math.round(sky.clientHeight / scale);
  let seed = 43;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function box(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(width), Math.ceil(height));
  }
  function glow(x, y, r, color) {
    const light = ctx.createRadialGradient(x, y, 0, x, y, r);
    light.addColorStop(0, color);
    light.addColorStop(1, 'transparent');
    box(x - r, y - r, 2 * r, 2 * r, light);
  }
  for (let i = 0; i < w * h / 420; i++) {
    const x = random() * w, y = random() * h * .82;
    if (x > w * .17 && x < w * .83 && y > h * .17 && y < h * .64) continue;
    if (random() > .94) {
      box(x - 1, y, 3, 1, '#ffd2ff8a');
      box(x, y - 1, 1, 3, '#ffd2ff8a');
    }
    box(x, y, 1, 1, random() > .8 ? '#fff1df' : '#b3aff36b');
  }
  const moonX = Math.floor(w * .85), moonY = Math.floor(h * (w < 300 ? .21 : .24));
  glow(moonX, moonY, 26, '#ffbba432');
  for (let y = -8; y <= 8; y++) {
    const edge = Math.round(Math.sqrt(68 - y*y));
    const cut = Math.floor(Math.sqrt(64 - (y+3)**2));
    box(moonX-edge, moonY+y, edge + (isNaN(cut) ? edge : Math.min(edge, 4-cut)) + 1, 1, '#ffebb9');
  }

  function pine(x, y, size, color) {
    box(x, y-size, 1, size, color);
    for (let i = 1; i < size * .9; i++) {
      const r = Math.floor((i * .24) * (.55 + (i % 5) / 10) + random() * .8);
      box(x-r, y-size+i, 2*r+1, 1, color);
    }
  }
  function ridge(level, amplitude, freq, color, trees) {
    let drift = 0;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      drift = drift * .93 + random() * 1.4 - .7;
      const wave = Math.sin(u*freq + level*53) + .36*Math.sin(u*freq*2.7 + 4);
      const y = Math.floor(h * (level - amplitude * wave - .095 * (2*u-1)**2) + drift);
      box(x, y, 1, h-y, color);
      if (trees && random() < .31) pine(x, y+1, 3+random()*trees, color);
    }
  }
  ridge(.795, .036, 20, '#705d9d', 0);
  ridge(.829, .032, 14, '#4e4482', 0);
  ridge(.88, .024, 12, '#36326a', 8);
  ridge(.94, .036, 9, '#211f4e', 14);
  const cx = Math.floor(w * .73), ground = Math.floor(h * .88);
  const ink = '#0c0d23';
  for (let x = 0; x < w; x++) {
    const y = ground + Math.floor(Math.min(1, Math.abs(x-cx)/w*6)**2 * h*.105);
    box(x, y, 1, h-y, ink);
    if (random() < .4) box(x, y-random()*2, 1, 3, ink);
    if (Math.abs(x-cx)>21 && random()<.12) {
      const size = 5 + random() * (9 + .2*h*(2*x/w-1)**4);
      pine(x, y+2, Math.floor(size), ink);
    }
  }
  // Lamplight in the cabin.
  const x = cx, y = ground;
  box(x-14,y-11,28,12,ink);
  box(x-10,y-23,4,10,ink);
  for (let j = 0; j < 11; j++) {
    box(x-17+j,y-11-j,35-2*j,2,ink);
    box(x-16+j,y-12-j,22,1,'#36224a');
    box(x+3+j,y-12-j,3,1,'#dc7a78');
  }
  box(x-12,y-9,11,8,'#382039');
  for (const dx of [-10,-7,4,7]) {
    box(x+dx,y-8,2,5,'#ffb45c');
    box(x+dx,y-8,2,2,'#ffed97');
    glow(x+dx,y-5,10,'#ff88253d');
  }
  for (let j=0; j<14; j++) box(x-9-j*.6+Math.sin(j*.7)*2,y-25-j,3+j*.24,1,'#efc5ff3d');
  for (let i=0; i<w/13; i++) {
    const a=random()*w, b=h*(.84+random()*.15);
    box(a,b,1,1,'#ffd991');
    glow(a,b,3,'#ffbe5940');
  }
}
new ResizeObserver(landscape).observe(sky);

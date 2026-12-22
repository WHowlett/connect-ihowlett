"use client";

import { useEffect, useRef } from "react";

type Orbit = { a: number; b: number; tilt: number; theta: number };
type Flare = { angle: number; born: number; life: number; height: number; width: number; lean: number; phase: number };
type PlasmaStarProps = { className?: string; active?: boolean; compact?: boolean };

/** Decorative, CSS-only star trails behind the observatory's main AI star. */
export function ShootingStars() {
  return <div className="connect-shooting-stars" aria-hidden="true"><span /><span /><span /></div>;
}

/** Animated Connect identity. Both sites use this same renderer. */
export function PlasmaStar({ className = "", active = false, compact = false }: PlasmaStarProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  useEffect(() => { activeRef.current = active; }, [active]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    return attachPlasmaStar(element, () => activeRef.current, compact);
  }, [compact]);

  return <canvas ref={canvas} className={`plasma-star ${className}`} width={340} height={340} aria-hidden="true" />;
}

function attachPlasmaStar(canvas: HTMLCanvasElement, isActive: () => boolean, compact: boolean) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const ctx: CanvasRenderingContext2D = context;
  const pi = Math.PI, tau = 2 * pi;
  let level = 0, size = 340, scale = 1, last = 0, elapsed = 0;
  let frameId = 0, inView = true, disposed = false;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function orbitPoint(a: number, b: number, tilt: number, angle: number): [number, number] {
      const x = a * Math.cos(angle), y = b * Math.sin(angle);
      return [x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt)];
    }
    function drawArc(o: Orbit, from: number, to: number, color: string, width: number) {
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const theta = from + (to - from) * i / 100;
        const [x, y] = orbitPoint(o.a, o.b, o.tilt, theta);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }
    function electron(o: Orbit) {
      const [x, y] = orbitPoint(o.a, o.b, o.tilt, o.theta);
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 10);
      glow.addColorStop(0, "#e8fff5");
      glow.addColorStop(.3, "#b9ffe8ed");
      glow.addColorStop(1, "#b9ffe800");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(x, y, 10, 0, tau); ctx.fill();
      ctx.fillStyle = "#a5f5df";
      ctx.beginPath(); ctx.arc(x, y, 3.7, 0, tau); ctx.fill();
      ctx.fillStyle = "#e6fff4";
      ctx.beginPath(); ctx.arc(x - .8, y - 1, 1.4, 0, tau); ctx.fill();
    }
    // True continuous noise on a projected sphere: no tile, image seam or square wave.
    const texture = document.createElement("canvas");
    const N = compact ? 96 : 208;
    texture.width = texture.height = N;
    const textureContext = texture.getContext("2d");
    if (!textureContext) return () => {};
    const surface: CanvasRenderingContext2D = textureContext;
    const pixels = surface.createImageData(N, N);
    const samples = new Float32Array(64 * 64 * 64);
    let seed = 9147182;
    for (let i = 0; i < samples.length; i++) {
      seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
      samples[i] = (seed >>> 0) / 4294967295;
    }
    const smooth = (v: number) => v * v * (3 - 2 * v);
    const mix = (a: number, b: number, f: number) => a + (b - a) * f;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    function noise(x: number, y: number, z: number) {
      const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
      const fx = smooth(x - ix), fy = smooth(y - iy), fz = smooth(z - iz);
      const x0 = ix & 63, x1 = (ix + 1) & 63;
      const y0 = (iy & 63) * 64, y1 = ((iy + 1) & 63) * 64;
      const z0 = (iz & 63) * 4096, z1 = ((iz + 1) & 63) * 4096;
      return mix(
        mix(mix((samples[z0+y0+x0] ?? 0), (samples[z0+y0+x1] ?? 0), fx), mix((samples[z0+y1+x0] ?? 0), (samples[z0+y1+x1] ?? 0), fx), fy),
        mix(mix((samples[z1+y0+x0] ?? 0), (samples[z1+y0+x1] ?? 0), fx), mix((samples[z1+y1+x0] ?? 0), (samples[z1+y1+x1] ?? 0), fx), fy),
        fz);
    }
    const coords: [number, number, number, number][] = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = (x + .5 - N / 2) / (N / 2), v = (y + .5 - N / 2) / (N / 2);
      if (u*u + v*v <= 1) coords.push([4 * (y * N + x), u, v, Math.sqrt(1-u*u-v*v)]);
    }
    const regions = [
      {x:-.43,y:-.30,angle:-.75,phase:.6},
      {x:.43,y:-.19,angle:.3,phase:2.5},
      {x:-.33,y:.45,angle:1.5,phase:4.1},
      {x:.34,y:.49,angle:-1.4,phase:5.2}
    ];
    const palette: readonly (readonly [number, number, number])[] = [[66,151,155],[102,195,184],[155,230,211],[202,248,229],[235,255,242],[255,255,249]];
    let textureTime = -100;
    function updateTexture(time: number, voice: number) {
      // The slow moving turbulence is refreshed separately from the smooth orbit animation.
      if (time - textureTime < (voice > .05 ? .13 : .18)) return;
      textureTime = time;
      const rotation = time * .035, cs = Math.cos(rotation), sn = Math.sin(rotation);
      const drift = time * .07;
      for (const [idx, u, v, z] of coords) {
        let x = u * cs + z * sn, y = v;
        const zz = z * cs - u * sn;
        let activity = 0;
        // Local magnetic vortices twist the surface into nonuniform plasma filaments.
        for (const region of regions) {
          const dx = u - region.x, dy = v - region.y;
          const d2 = dx*dx+dy*dy;
          if (d2 < .25) {
            const influence = Math.exp(-d2 * 19);
            const a = influence * (2.2 + .4 * Math.sin(time * .35 + region.phase));
            const ca = Math.cos(a), sa = Math.sin(a);
            x += (dx * ca - dy * sa - dx) * .70;
            y += (dx * sa + dy * ca - dy) * .70;
            activity += Math.exp(-d2 * 64) * (.38 + .2 * Math.sin(time * .5 + region.phase));
          }
        }
        const ripple = voice * .052 * Math.sin(y * 10 + x * 4 - time * 7);
        const wa = noise(x*3.1+7, y*3.1+drift, zz*3.1+8);
        const wb = noise(x*3.1+29, y*3.1-8, zz*3.1+drift);
        const wc = noise(x*3.1-17, y*3.1+19, zz*3.1+drift);
        const px = x*5.7 + (wa-.5)*2.8 + ripple*5;
        const py = y*5.7 + (wb-.5)*2.8;
        const pz = zz*5.7 + (wc-.5)*2.8 + drift;
        const n = noise(px, py, pz);
        const m = noise(px*2.25+9, py*2.25-5, pz*2.25+7);
        const q = noise(px*4.8+27, py*4.8, pz*4.8+13);
        const grain = noise(px*9.6, py*9.6+13, pz*9.6);
        const ridge = Math.pow(1 - Math.abs(2*(.72*m+.28*q)-1), 8);
        const hot = Math.pow(clamp((n*.55+m*.30+q*.15-.30)*1.65), 1.8);
        const limb = Math.pow(1-z, 3);
        // A soft pearl-mint base with a gentle highlight; no nearly-black plasma pockets.
        const light = Math.max(0, -.22*u - .24*v + .48*z);
        const intensity = clamp(.30 + .25*hot + .10*n + .10*ridge + .035*grain + .09*limb + .13*light + activity*(.22+.18*ridge) + voice*.04*ridge);
        const position = intensity * (palette.length-1);
        const k = Math.min(palette.length-2, Math.floor(position)), f = position-k;
        const a = palette[k] ?? [66,151,155], b = palette[k+1] ?? [255,255,249];
        pixels.data[idx] = mix(a[0] ?? 66,b[0] ?? 255,f);
        pixels.data[idx+1] = mix(a[1] ?? 151,b[1] ?? 255,f);
        pixels.data[idx+2] = mix(a[2] ?? 155,b[2] ?? 249,f);
        pixels.data[idx+3] = 255;
      }
      surface.putImageData(pixels,0,0);
    }
    // Flares have independent births, locations, sizes and lifetimes.
    let flares: Flare[] = [];
    let nextFlare = .6, lastTime = 0;
    function spawnFlare(time: number, voice: number, age = 0) {
      const life = 1.7 + Math.random()*2.8;
      flares.push({
        angle: Math.random()*tau, born: time - age, life,
        height: 9 + Math.random()*17 + voice*9,
        width: .14 + Math.random()*.28,
        lean: (Math.random()-.5)*.26,
        phase: Math.random()*tau
      });
    }
    spawnFlare(0, 0, .9); spawnFlare(0, 0, .45); spawnFlare(0, 0, 1.3);
    function drawFlare(r: number, e: Flare, time: number, voice: number) {
      const u = (time - e.born) / e.life;
      if (u < 0 || u >= 1) return;
      const life = Math.pow(Math.sin(pi*u), .72);
      const height = e.height * life * (1 + voice*.25);
      const width = e.width * (.80 + life*.20);
      const base = e.angle + e.lean*u;
      ctx.save();
      ctx.globalAlpha = life;
      const bx = r*Math.cos(base), by = r*Math.sin(base);
      const bloom = ctx.createRadialGradient(bx, by, 0, bx, by, 14+height*.75);
      bloom.addColorStop(0, "#e5fff6b8");
      bloom.addColorStop(.32, "#a1f5d978");
      bloom.addColorStop(1, "#a1f5d900");
      ctx.fillStyle = bloom; ctx.beginPath(); ctx.arc(bx, by, 14+height*.75, 0, tau); ctx.fill();
      for (let strand = 0; strand < 8; strand++) {
        ctx.beginPath();
        for (let i = 0; i <= 70; i++) {
          const f = i / 70, crest = Math.pow(Math.sin(pi * f), .86);
          const a = base + (f - .5) * 2 * width * (1 + strand*.06) + crest*(e.lean*.45 + .025*Math.sin(f*tau + strand + time));
          const radius = r - 3 + crest*height*(1-strand*.086) + crest*2.8*Math.sin(f*8+strand*.31+e.phase+time);
          const x = radius * Math.cos(a), y = radius * Math.sin(a);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = strand === 2 ? "#f1fff4e0" : strand % 2 ? "#a7f7e0a0" : "#7de2c58c";
        ctx.lineWidth = strand === 2 ? 1.65 : .7;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#a9f5e1";
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
      ctx.restore();
    }
    function surfaceLoops(r: number, time: number, voice: number) {
      for (const region of regions) {
        const x = r*region.x + 3*Math.sin(time*.18+region.phase);
        const y = r*region.y + 2*Math.cos(time*.22+region.phase);
        const pulse = .7 + .3*Math.sin(time*.6+region.phase);
        ctx.save(); ctx.translate(x,y); ctx.rotate(region.angle);
        const spot = ctx.createRadialGradient(0,0,0,0,0,18);
        spot.addColorStop(0, "#f0fff6a3"); spot.addColorStop(.34,"#e1fff36b"); spot.addColorStop(1,"#e1fff300");
        ctx.fillStyle = spot; ctx.beginPath();ctx.arc(0,0,18,0,tau);ctx.fill();
        for (let i=0;i<7;i++) {
          const half=7+i*2.1, height=(7+i*3.65)*pulse*(1+voice*.22);
          ctx.beginPath();ctx.moveTo(-half*.7,2+i*.5);
          ctx.bezierCurveTo(-half-2,-height*.85,half*.54,-height*1.7,half*.74,2+i*.4);
          ctx.strokeStyle=i===2?"#f9fff5b3":"#cff9e64d";
          ctx.lineWidth=i===2?1.15:.65;ctx.shadowColor="#a9f5e1";ctx.shadowBlur=5;ctx.stroke();
        }
        ctx.restore();
      }
    }
    function draw(time: number) {
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const unit = size / 340;
      ctx.save();
      ctx.translate(size / 2, size / 2);
      ctx.scale(unit, unit);
      const voice = level * (.45 + .55 * Math.pow(Math.sin(time * 2.8 + .3), 2));
      const r = 87 + 1.2 * Math.sin(time * 1.45) + voice * 3.2;
      if (time < lastTime) {
        flares = []; spawnFlare(time, voice, .8); spawnFlare(time, voice, .4);
        nextFlare = time + 1;
        textureTime = -100;
      }
      if (time >= nextFlare) {
        spawnFlare(time, voice);
        nextFlare = time + (1.2 + Math.random()*2.2)/(1+voice*1.8);
      }
      lastTime = time;
      flares = flares.filter(e => time-e.born < e.life);
      const yaw = .05 * Math.sin(time * .48);
      const orbits = [-pi / 5, pi / 5, pi / 2].map((base, i) => ({
        a: 126 + i * 1.7, b: 44 + 4 * Math.sin(time * .3 + i),
        tilt: base + yaw, theta: (time * (.68 + i * .11) + i * 2.1 + .75) % tau
      }));
      const aura = ctx.createRadialGradient(0, 0, r * .55, 0, 0, r + 48);
      aura.addColorStop(0, "#bafbe397");
      aura.addColorStop(.66, "#9aefdb45");
      aura.addColorStop(1, "#9aefdb00");
      ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, 0, r + 48, 0, tau); ctx.fill();
      orbits.forEach(o => {
        drawArc(o, pi, tau, "#88d8cb9e", 1.15);
        if (Math.sin(o.theta) < 0) electron(o);
      });
      ctx.save();
      ctx.beginPath(); ctx.arc(0, 0, r, 0, tau); ctx.clip();
      updateTexture(time,voice);
      ctx.fillStyle = "#9de4d3"; ctx.fillRect(-r,-r,r*2,r*2);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(texture,-r,-r,r*2,r*2);
      surfaceLoops(r,time,voice);
      const rim = ctx.createRadialGradient(0,0,r*.73,0,0,r);
      rim.addColorStop(0,"#eaffef00");rim.addColorStop(.68,"#c9f9ea19");rim.addColorStop(.93,"#e5fff34d");rim.addColorStop(1,"#effff5af");
      ctx.fillStyle=rim;ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.fill();
      ctx.restore();
      ctx.beginPath(); ctx.arc(0, 0, r, 0, tau);
      ctx.strokeStyle = "#e5fff5c2"; ctx.lineWidth = 1.15; ctx.shadowColor="#b6ffed";ctx.shadowBlur=10;ctx.stroke();ctx.shadowBlur=0;
      flares.forEach(e => drawFlare(r,e,time,voice));
      orbits.forEach(o => {
        drawArc(o, 0, pi, "#b3f5e4bb", 1.25);
        if (Math.sin(o.theta) >= 0) electron(o);
      });
      ctx.restore();
    }
    const reducedMotion = () => motion.matches
      || document.documentElement.dataset.a11yMotion === "true"
      || document.documentElement.dataset.a11yContrast === "true"
      || document.documentElement.dataset.portfolioMotion === "true"
      || document.documentElement.dataset.portfolioContrast === "true";
    function resize() {
      const width = canvas.getBoundingClientRect().width;
      if (!width) return;
      size = width;
      scale = Math.min(window.devicePixelRatio || 1, 2);
      const dimension = Math.max(1, Math.round(size * scale));
      if (canvas.width !== dimension || canvas.height !== dimension) {
        canvas.width = dimension;
        canvas.height = dimension;
      }
      draw(elapsed);
      canvas.dataset.plasmaReady = "true";
    }
    function frame(now: number) {
      frameId = 0;
      if (disposed || !inView || document.hidden || reducedMotion()) return;
      if (last) elapsed += Math.min((now - last) / 1000, .05);
      last = now;
      level += ((isActive() ? 1 : 0) - level) * .055;
      draw(elapsed);
      frameId = window.requestAnimationFrame(frame);
    }
    function syncAnimation() {
      if (disposed) return;
      if (!inView || document.hidden || reducedMotion()) {
        if (frameId) window.cancelAnimationFrame(frameId);
        frameId = 0;
        last = 0;
        if (inView && !document.hidden) {
          level = 0;
          draw(elapsed);
        }
        return;
      }
      if (!frameId) {
        last = 0;
        frameId = window.requestAnimationFrame(frame);
      }
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const appearanceObserver = new MutationObserver(syncAnimation);
    appearanceObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-a11y-motion", "data-a11y-contrast", "data-portfolio-motion", "data-portfolio-contrast"],
    });
    const intersectionObserver = new IntersectionObserver(entries => {
      inView = entries.some(entry => entry.isIntersecting);
      syncAnimation();
    }, { threshold: 0.01 });
    intersectionObserver.observe(canvas);
    motion.addEventListener("change", syncAnimation);
    document.addEventListener("visibilitychange", syncAnimation);
    resize();
    syncAnimation();
    return () => {
      disposed = true;
      if (frameId) window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      appearanceObserver.disconnect();
      intersectionObserver.disconnect();
      motion.removeEventListener("change", syncAnimation);
      document.removeEventListener("visibilitychange", syncAnimation);
      delete canvas.dataset.plasmaReady;
    };
}

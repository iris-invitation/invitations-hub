import { initCountdown } from './modules/countdown.js';
import { initMusic, playMusic } from './modules/music.js';
import { buildWhatsAppUrl } from './modules/whatsapp.js';

/* ---------------- 0. DATOS DE LA INVITACIÓN ---------------- */
const FALLBACK_DATA = {
    gateSubtitle: 'Estás Invitado',
    gateTitle: 'Cumpleaños de Mateo',
    gateButton: 'Abrir Invitación',
    name: 'Mateo',
    ageLabel: 'Mis 13 Años',
    heroMessage: 'Te espero para celebrar mi cumpleaños juntos.',
    dateDisplay: 'Sábado, 16 de Enero',
    targetDateISO: '2027-01-16T16:00:00',
    time: '16:00 hrs',
    location: 'Salón Galaxia',
    address: 'Av. Principal #123, Zona Central',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sal%C3%B3n+Galaxia,+Av.+Principal+123',
    dresscode: 'Negro, azul o rojo. Trae actitud para celebrar.',
    whatsappNumber: '59170000000',
    audioPath: 'assets/audio/theme.mp3',
    musicEnabled: false
};

let currentInvitation = { ...FALLBACK_DATA };
let lastWhatsAppUrl = '';

async function loadInvitationData() {
    // En file:// el navegador bloquea fetch; usamos el fallback en memoria sin lanzar errores.
    if (window.location.protocol === 'file:') {
        return { ...FALLBACK_DATA };
    }

    try {
        const response = await fetch('data/invitation.json', { cache: 'no-store' });
        if (!response.ok) {
            throw new Error('No se pudo cargar data/invitation.json');
        }
        const data = await response.json();
        return { ...FALLBACK_DATA, ...data };
    } catch {
        return { ...FALLBACK_DATA };
    }
}

function setTextContent(id, value) {
    const element = document.getElementById(id);
    if (element && value !== undefined && value !== null) {
        element.textContent = String(value);
    }
}

function applyInvitationData(data) {
    setTextContent('gate-subtitle', data.gateSubtitle);
    setTextContent('gate-title', data.gateTitle);
    setTextContent('open-gate-btn', data.gateButton);
    setTextContent('display-name', data.name);
    setTextContent('display-age', data.ageLabel);
    setTextContent('hero-message', data.heroMessage);
    setTextContent('display-date', data.dateDisplay);
    setTextContent('display-time', data.time);
    setTextContent('display-location', data.location);
    setTextContent('display-address', data.address);
    setTextContent('display-dresscode', data.dresscode);

    const mapLink = document.getElementById('map-link');
    if (mapLink && data.mapUrl) {
        mapLink.href = data.mapUrl;
    }
}

/* ---------------- 1. COMPUERTA DE ENTRADA ---------------- */
function openGate() {
    const gate = document.getElementById('access-gate');
    if (!gate || gate.classList.contains('doors-open')) return;

    gate.classList.add('doors-open');
    playMusic();

    setTimeout(() => {
        gate.style.display = 'none';
    }, 1250);
}

/* ---------------- 2. PASILLO IMPERIAL 3D EN CANVAS ---------------- */
const canvas = document.getElementById('corridor-canvas');
const ctx = canvas.getContext('2d');
let width = window.innerWidth;
let height = window.innerHeight;
let targetScrollProgress = 0;
let currentScrollProgress = 0;

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function clamp01(value) {
    return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0, edge1, x) {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
}

function getScrollProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp01(window.scrollY / maxScroll);
}

function traceArchPath(cx, cy, w, h, bevel = 0.22) {
    const hw = w * 0.5;
    const hh = h * 0.5;
    const bw = w * bevel;
    const bh = h * bevel;

    ctx.beginPath();
    ctx.moveTo(cx - hw + bw, cy - hh);
    ctx.lineTo(cx + hw - bw, cy - hh);
    ctx.lineTo(cx + hw, cy - hh + bh);
    ctx.lineTo(cx + hw, cy + hh);
    ctx.lineTo(cx - hw, cy + hh);
    ctx.lineTo(cx - hw, cy - hh + bh);
    ctx.closePath();
}

function drawLightsaber(x1, y1, x2, y2, progress, coreColor, glowRGB, options = {}) {
    if (progress <= 0.01) return;

    const curX = x1 + (x2 - x1) * progress;
    const curY = y1 + (y2 - y1) * progress;
    const intensity = options.intensity ?? 1;
    const coreWidth = options.coreWidth ?? 3.2;
    const hiltWidth = options.hiltWidth ?? 7;
    const hiltLength = options.hiltLength ?? 18;
    const flicker = options.flicker ?? 1;
    const layers = options.layers ?? [
        { width: 34, alpha: 0.16 },
        { width: 18, alpha: 0.32 },
        { width: 9, alpha: 0.65 },
    ];

    // Empuñadura metálica sutil
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;

    ctx.save();
    ctx.lineCap = 'round';

    // Capas de resplandor
    for (const layer of layers) {
        ctx.strokeStyle = `rgba(${glowRGB}, ${layer.alpha * progress * intensity * flicker})`;
        ctx.lineWidth = layer.width * (options.glowScale ?? 1);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(curX, curY);
        ctx.stroke();
    }

    // Núcleo blanco incandescente
    ctx.strokeStyle = coreColor;
    ctx.lineWidth = coreWidth;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(curX, curY);
    ctx.stroke();

    // Empuñadura oscura
    ctx.strokeStyle = 'rgba(18, 20, 26, 0.95)';
    ctx.lineWidth = hiltWidth;
    ctx.beginPath();
    ctx.moveTo(x1 - ux * hiltLength, y1 - uy * hiltLength);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    ctx.restore();
}

function renderCorridor(time = 0) {
    // Limpiar el canvas en cada frame para evitar acumulación de luz y mantener el fondo negro
    ctx.fillStyle = '#020203';
    ctx.fillRect(0, 0, width, height);

    // Interpolación suave para movimiento sedoso
    targetScrollProgress = getScrollProgress();
    currentScrollProgress += (targetScrollProgress - currentScrollProgress) * 0.08;
    const p = currentScrollProgress;

    // Etapas de iluminación sincronizadas con las zonas despejadas:
    // Etapa 1 (0% - 10%): Oscuro / frío
    // Etapa 2 (8% - 26%): Sable azul en primera persona se enciende suavemente en la zona despejada
    const blueIgnite = smoothstep(0.08, 0.26, p);
    const blueIntensity = blueIgnite * (1 - 0.38 * smoothstep(0.68, 1.0, p));

    // Etapa 3 (52% - 69%): Sable rojo se enciende de frente (zona vacía) y domina el pasillo
    const redIgnite = smoothstep(0.51, 0.66, p);
    const redIntensity = redIgnite;
    const redFlicker = 0.92 + 0.08 * Math.sin(time * 0.017) + 0.04 * Math.sin(time * 0.043);

    // Actualizar barra lateral de progreso
    const bar = document.getElementById('scroll-progress-bar');
    const label = document.getElementById('stage-label');
    if (bar) {
        bar.style.height = `${(p * 100).toFixed(1)}%`;
        if (redIntensity > 0.35) {
            bar.style.background = '#FF1111';
            label.textContent = 'Final';
        } else if (blueIntensity > 0.25) {
            bar.style.background = '#00B4FF';
            label.textContent = 'Evento';
        } else {
            bar.style.background = '#FFFFFF';
            label.textContent = 'Inicio';
        }
    }

    const cx = width * 0.5;
    const cy = height * 0.50;

    // Dibujar arcos del pasillo 3D con longitud FINITA y muro final (sin cortes bruscos)
    const totalArches = 14;
    const spacing = 1.15;
    const endWallZ = totalArches * spacing; // Posición fija del final del pasillo
    const corridorStopProgress = 0.96;
    const effectiveP = Math.min(p, corridorStopProgress);
    // La cámara avanza suavemente desde z=0 hasta quedar a ~2.5 arcos del muro final
    const maxCameraTravel = endWallZ - (2.5 * spacing);
    const cameraZ = smoothstep(0.0, corridorStopProgress, effectiveP) * maxCameraTravel;
    const focal = Math.min(width, height) * 0.85;
    const archWorldW = width > 768 ? 1.55 : 1.15;
    const archWorldH = 1.08;

    // Distancia de Vader medida desde la cámara: siempre está cerca del muro final
    const vaderZ = Math.max(2.1 * spacing, (endWallZ - 0.35) - cameraZ);

    // Líneas de perspectiva del piso y esquinas inferiores hasta el muro final
    const farZ = Math.max(0.5, endWallZ - cameraZ);
    const farScale = focal / (farZ * 0.92 + 0.55);
    const nearScale = focal / (0.15 * 0.92 + 0.55);
    const farHW = (archWorldW * farScale) * 0.5;
    const farHH = (archWorldH * farScale) * 0.5;
    const nearHW = (archWorldW * nearScale) * 0.5;
    const nearHH = (archWorldH * nearScale) * 0.5;

    const floorLineColor = `rgba(${Math.round(45 + 210 * redIntensity)}, ${Math.round(50 + 130 * blueIntensity)}, ${Math.round(60 + 165 * blueIntensity)}, ${0.03 + 0.16 * blueIntensity + 0.24 * redIntensity})`;
    ctx.save();
    ctx.strokeStyle = floorLineColor;
    ctx.lineWidth = 1.2;
    // Esquina inferior izquierda
    ctx.beginPath();
    ctx.moveTo(cx - farHW, cy + farHH);
    ctx.lineTo(cx - nearHW, cy + nearHH);
    ctx.stroke();
    // Esquina inferior derecha
    ctx.beginPath();
    ctx.moveTo(cx + farHW, cy + farHH);
    ctx.lineTo(cx + nearHW, cy + nearHH);
    ctx.stroke();
    // Línea central sutil del piso
    ctx.strokeStyle = `rgba(${Math.round(50 + 205 * redIntensity)}, ${Math.round(55 + 120 * blueIntensity)}, ${Math.round(65 + 155 * blueIntensity)}, ${0.02 + 0.08 * redIntensity + 0.05 * blueIntensity})`;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(cx, cy + farHH);
    ctx.lineTo(cx, cy + nearHH);
    ctx.stroke();
    ctx.restore();

    // Muro final cerrado del pasillo (oscuro con reflejo rojo detrás de Vader)
    if (farZ > 0.2) {
        ctx.save();
        traceArchPath(cx, cy, farHW * 2, farHH * 2, 0.22);
        ctx.fillStyle = `rgba(${Math.round(6 + 24 * redIntensity)}, 3, 4, 0.95)`;
        ctx.fill();
        ctx.restore();
    }

    // Dibujar cada arco fijo desde el fondo hasta el frente (sin desaparecer de golpe)
    for (let i = totalArches; i >= 1; i--) {
        const z = (i * spacing) - cameraZ;
        if (z <= 0.15) continue;

        const scale = focal / (z * 0.92 + 0.55);
        const w = archWorldW * scale;
        const h = archWorldH * scale;
        const depthFade = clamp01(1 - z / (endWallZ * 1.15));

        // Color del borde reflectante de cada arco mezclado entre azul sutil y rojo intenso
        const baseWhite = 0.018 * depthFade;
        const rVal = Math.round(25 + 230 * redIntensity * depthFade);
        const gVal = Math.round(28 + 115 * blueIntensity * depthFade + 10 * redIntensity * depthFade);
        const bVal = Math.round(36 + 185 * blueIntensity * depthFade);

        const ribAlpha = clamp01(baseWhite + (blueIntensity * 0.24 + redIntensity * 0.72 * redFlicker) * depthFade);

        // Superficie oscura pulida de la costilla del arco
        ctx.save();
        traceArchPath(cx, cy, w, h, 0.22);
        ctx.strokeStyle = `rgba(${rVal}, ${gVal}, ${bVal}, ${ribAlpha})`;
        ctx.lineWidth = Math.max(1.2, (10 / (z + 0.8)));
        ctx.stroke();

        // Filo interno más nítido para sensación de metal lacado
        traceArchPath(cx, cy, w * 0.97, h * 0.97, 0.22);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.015 * depthFade + 0.18 * (blueIntensity * 0.35 + redIntensity * 0.9) * depthFade * 0.5})`;
        ctx.lineWidth = Math.max(0.6, (2 / (z + 0.8)));
        ctx.stroke();

        // Línea transversal del piso y reflejo difuso (no tan profundo ni espejo)
        const floorY = cy + h * 0.5;
        if (floorY < height + 40) {
            ctx.beginPath();
            ctx.moveTo(cx - w * 0.5, floorY);
            ctx.lineTo(cx + w * 0.5, floorY);
            ctx.strokeStyle = `rgba(${rVal}, ${gVal}, ${bVal}, ${ribAlpha * 0.42})`;
            ctx.lineWidth = Math.max(0.7, 2.5 / (z + 0.8));
            ctx.stroke();

            const reflectGrad = ctx.createLinearGradient(cx, floorY, cx, floorY + h * 0.16);
            reflectGrad.addColorStop(0, `rgba(${rVal}, ${gVal}, ${bVal}, ${ribAlpha * (0.14 + 0.08 * redIntensity)})`);
            reflectGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = reflectGrad;
            ctx.fillRect(cx - w * 0.46, floorY, w * 0.92, h * 0.16);
        }

        ctx.restore();
    }

    // Brillo difuso sutil sobre el suelo oscuro
    const floorStart = cy + archWorldH * 0.08 * focal * 0.35;
    const floorGloss = ctx.createLinearGradient(0, cy + 40, 0, height);
    floorGloss.addColorStop(0, 'rgba(0, 0, 0, 0)');
    floorGloss.addColorStop(0.35, `rgba(${Math.round(255 * redIntensity * 0.22)}, ${Math.round(110 * blueIntensity * 0.09)}, ${Math.round(220 * blueIntensity * 0.10)}, ${0.08 + 0.08 * redIntensity})`);
    floorGloss.addColorStop(1, 'rgba(2, 2, 4, 0.92)');
    ctx.fillStyle = floorGloss;
    ctx.fillRect(0, floorStart, width, height - floorStart);

    // Escala de la silueta sincronizada con la perspectiva real del pasillo (vaderZ)
    const vaderWorldScale = focal / (vaderZ * 0.92 + 0.55);
    const vaderBaseY = cy + (archWorldH * vaderWorldScale) * 0.5;
    const s = (archWorldH * vaderWorldScale) / 290; // Factor proporcional a la altura del arco

    // Efecto de humo / vapor rojo volumétrico retroiluminado (detrás de Vader)
    if (redIgnite > 0.03) {
        ctx.save();
        const smokeBack = [
            { ox: -70, oy: -155, r: 165, spd: 0.0006, amp: 20, alpha: 0.46 },
            { ox: 75,  oy: -140, r: 175, spd: 0.0005, amp: 22, alpha: 0.44 },
            { ox: 0,   oy: -195, r: 185, spd: 0.0004, amp: 16, alpha: 0.42 },
            { ox: -115, oy: -65, r: 145, spd: 0.0007, amp: 24, alpha: 0.36 },
            { ox: 110,  oy: -55, r: 150, spd: 0.0006, amp: 24, alpha: 0.34 },
        ];
        for (let idx = 0; idx < smokeBack.length; idx++) {
            const c = smokeBack[idx];
            const driftX = Math.sin(time * c.spd + idx * 1.9) * c.amp * s;
            const driftY = Math.cos(time * c.spd * 0.7 + idx) * (c.amp * 0.4) * s;
            const sx = cx + c.ox * s + driftX;
            const sy = vaderBaseY + c.oy * s + driftY;
            const sr = c.r * s;
            const sg = ctx.createRadialGradient(sx, sy, sr * 0.06, sx, sy, sr);
            sg.addColorStop(0, `rgba(235, 22, 24, ${c.alpha * redIgnite * redFlicker})`);
            sg.addColorStop(0.5, `rgba(135, 8, 12, ${c.alpha * 0.52 * redIgnite})`);
            sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = sg;
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    // Silueta ESBELTA y alta de Darth Vader (proporcionada como en la imagen de referencia)
    if (redIgnite > 0.06) {
        ctx.save();
        ctx.translate(cx, vaderBaseY);
        ctx.scale(s, s);
        ctx.fillStyle = `rgba(3, 1, 2, ${0.97 * redIgnite})`;

        // Capa alta y recta (mucho más estrecha que antes)
        ctx.beginPath();
        ctx.moveTo(-58, 2);
        ctx.bezierCurveTo(-55, -75, -50, -155, -45, -196);
        ctx.quadraticCurveTo(-36, -214, -18, -220);
        ctx.lineTo(18, -220);
        ctx.quadraticCurveTo(36, -214, 45, -196);
        ctx.bezierCurveTo(50, -155, 55, -75, 58, 2);
        ctx.closePath();
        ctx.fill();

        // Casco icónico esbelto y proporcional
        ctx.beginPath();
        ctx.moveTo(-24, -220);
        ctx.lineTo(-19, -242);
        ctx.quadraticCurveTo(-16, -264, 0, -266);
        ctx.quadraticCurveTo(16, -264, 19, -242);
        ctx.lineTo(24, -220);
        ctx.quadraticCurveTo(0, -214, -24, -220);
        ctx.closePath();
        ctx.fill();

        // Borde sutil de contraluz rojo en los hombros y casco
        ctx.strokeStyle = `rgba(255, 45, 45, ${0.42 * redIgnite * redFlicker})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-43, -194);
        ctx.quadraticCurveTo(-34, -212, -18, -218);
        ctx.moveTo(43, -194);
        ctx.quadraticCurveTo(34, -212, 18, -218);
        ctx.moveTo(-18, -245);
        ctx.quadraticCurveTo(-15, -264, 0, -266);
        ctx.quadraticCurveTo(15, -264, 18, -245);
        ctx.stroke();

        ctx.restore();
    }

    // Humo bajo en primer plano (difumina la base de la capa de Vader en el piso)
    if (redIgnite > 0.04) {
        ctx.save();
        const smokeFront = [
            { ox: -48, oy: -12, r: 95, spd: 0.0008, amp: 20, alpha: 0.34 },
            { ox: 46,  oy: -8,  r: 100, spd: 0.0007, amp: 22, alpha: 0.32 },
            { ox: 0,   oy: -4,  r: 110, spd: 0.0006, amp: 14, alpha: 0.28 },
        ];
        for (let idx = 0; idx < smokeFront.length; idx++) {
            const c = smokeFront[idx];
            const driftX = Math.sin(time * c.spd + idx * 2.3) * c.amp * s;
            const sx = cx + c.ox * s + driftX;
            const sy = vaderBaseY + c.oy * s;
            const sr = c.r * s;
            const sg = ctx.createRadialGradient(sx, sy, sr * 0.08, sx, sy, sr);
            sg.addColorStop(0, `rgba(175, 14, 18, ${c.alpha * redIgnite * redFlicker})`);
            sg.addColorStop(0.55, `rgba(85, 5, 8, ${c.alpha * 0.45 * redIgnite})`);
            sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = sg;
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    // Sable Rojo al FRENTE en diagonal hacia la derecha abajo (exactamente como en tu imagen)
    const rx1 = cx - 18 * s;
    const ry1 = vaderBaseY - 120 * s;
    const rx2 = cx + 28 * s;
    const ry2 = vaderBaseY - 56 * s;

    drawLightsaber(rx1, ry1, rx2, ry2, redIgnite, '#FFFFFF', '255, 16, 16', {
        intensity: 1.28,
        flicker: redFlicker,
        coreWidth: Math.max(2.4, 3.6 * s),
        hiltWidth: Math.max(3.8, 5.5 * s),
        hiltLength: Math.max(9, 14 * s),
        glowScale: Math.max(0.75, 1.0 * s),
        layers: [
            { width: 54, alpha: 0.14 },
            { width: 32, alpha: 0.24 },
            { width: 17, alpha: 0.50 },
            { width: 8.5, alpha: 0.85 },
        ]
    });

    // Sable Azul en primera persona (borde inferior derecho, MÁS ANCHO por cercanía)
    const blueScale = Math.min(width, height) / 760;
    const bx1 = width * 0.86;
    const by1 = height * 1.02;
    const bx2 = width * 0.69;
    const by2 = height * 0.60;
    drawLightsaber(bx1, by1, bx2, by2, blueIgnite, 'rgba(235, 248, 255, 0.90)', '0, 165, 235', {
        intensity: 0.62,
        coreWidth: Math.max(6.5, 8.0 * blueScale),
        hiltWidth: Math.max(18, 22 * blueScale),
        hiltLength: 48,
        glowScale: 1.25,
        layers: [
            { width: 42, alpha: 0.13 },
            { width: 24, alpha: 0.25 },
            { width: 13, alpha: 0.50 },
        ]
    });

    requestAnimationFrame(renderCorridor);
}

/* ---------------- 3. FORMULARIO RSVP ---------------- */
function handleRSVP(event) {
    event.preventDefault();

    const nameInput = document.getElementById('rsvp-name');
    const attendanceInput = document.querySelector('input[name="attendance"]:checked');
    const guestsInput = document.getElementById('rsvp-guests');
    const messageInput = document.getElementById('rsvp-message');
    const msgEl = document.getElementById('rsvp-success-msg');

    const name = nameInput ? nameInput.value.trim() : '';
    const attendance = attendanceInput ? attendanceInput.value : 'yes';
    const guests = guestsInput ? guestsInput.value : '1';
    const message = messageInput ? messageInput.value.trim() : '';

    if (msgEl) {
        if (attendance === 'yes') {
            msgEl.textContent = `Gracias, ${name}. Tu asistencia quedó confirmada para ${guests} ${guests === '1' ? 'persona' : 'personas'}.`;
        } else {
            msgEl.textContent = `Gracias por avisar, ${name}. Te echaremos de menos en la celebración.`;
        }
    }

    // Deja lista la URL de WhatsApp para una futura acción adicional desde #rsvp-success.
    lastWhatsAppUrl = buildWhatsAppUrl(currentInvitation.whatsappNumber, {
        name,
        attendance,
        guests,
        message
    });

    const form = document.getElementById('rsvp-form');
    const success = document.getElementById('rsvp-success');
    if (form) form.classList.add('hidden');
    if (success) success.classList.remove('hidden');
}

function resetRSVP() {
    const form = document.getElementById('rsvp-form');
    const success = document.getElementById('rsvp-success');
    if (form) {
        form.reset();
        form.classList.remove('hidden');
    }
    if (success) success.classList.add('hidden');
    lastWhatsAppUrl = '';
}

/* ---------------- 4. EVENTOS E INICIALIZACIÓN ---------------- */
function bindEvents() {
    const gateButton = document.getElementById('open-gate-btn');
    if (gateButton) {
        gateButton.addEventListener('click', openGate);
    }

    const rsvpForm = document.getElementById('rsvp-form');
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', handleRSVP);
    }

    const rsvpReset = document.getElementById('rsvp-reset');
    if (rsvpReset) {
        rsvpReset.addEventListener('click', resetRSVP);
    }

    window.addEventListener('resize', resizeCanvas);
}

async function init() {
    const data = await loadInvitationData();
    currentInvitation = data;

    applyInvitationData(data);
    initMusic(data.audioPath, { enabled: data.musicEnabled === true });
    initCountdown(data.targetDateISO);
    bindEvents();

    resizeCanvas();
    renderCorridor();
}

init();

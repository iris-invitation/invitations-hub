let audio = null;
let configuredPath = '';
let musicEnabled = false;
let playPending = false;

/**
 * Prepara una instancia de Audio para música/ambiente opcional.
 * No solicita el archivo hasta que la música está habilitada y se intenta reproducir,
 * evitando errores de red en consola cuando el MP3 todavía no existe.
 *
 * @param {string} audioPath Ruta relativa del archivo de audio.
 * @param {{ enabled?: boolean }} [options] Activa o desactiva la reproducción.
 * @returns {HTMLAudioElement | null}
 */
export function initMusic(audioPath, options = {}) {
    configuredPath = typeof audioPath === 'string' ? audioPath.trim() : '';
    musicEnabled = Boolean(options.enabled) && configuredPath !== '';

    audio = new Audio();
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = 'none';

    if (musicEnabled) {
        audio.src = configuredPath;
        audio.addEventListener('error', () => {
            playPending = false;
        });
    }

    return audio;
}

/**
 * Intenta reproducir la música de fondo de forma segura.
 * Captura rechazos de autoplay o de carga del archivo.
 *
 * @returns {Promise<boolean>}
 */
export function playMusic() {
    if (!audio || !musicEnabled) {
        return Promise.resolve(false);
    }

    if (!audio.paused || playPending) {
        return Promise.resolve(!audio.paused);
    }

    playPending = true;

    try {
        if (!audio.src) {
            audio.src = configuredPath;
        }

        const playPromise = audio.play();

        if (playPromise && typeof playPromise.then === 'function') {
            return playPromise
                .then(() => {
                    playPending = false;
                    return true;
                })
                .catch(() => {
                    playPending = false;
                    return false;
                });
        }

        playPending = false;
        return Promise.resolve(true);
    } catch {
        playPending = false;
        return Promise.resolve(false);
    }
}

/**
 * Alterna entre reproducir y pausar la música de fondo.
 *
 * @returns {Promise<boolean>} true si está sonando, false si está en pausa o deshabilitada.
 */
export function toggleMusic() {
    if (!audio || !musicEnabled) {
        return Promise.resolve(false);
    }

    if (audio.paused) {
        return playMusic();
    }

    audio.pause();
    playPending = false;
    return Promise.resolve(false);
}

export function isMusicEnabled() {
    return musicEnabled;
}

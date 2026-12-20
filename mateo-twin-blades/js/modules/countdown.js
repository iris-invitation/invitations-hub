const COUNTDOWN_IDS = ['cd-days', 'cd-hours', 'cd-mins', 'cd-secs'];

function setCountdownValues(days, hours, minutes, seconds) {
    const values = [days, hours, minutes, seconds];

    COUNTDOWN_IDS.forEach((id, index) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = String(values[index]).padStart(2, '0');
        }
    });
}

function showZeros() {
    setCountdownValues(0, 0, 0, 0);
}

/**
 * Inicializa la cuenta regresiva hacia `targetDateISO`.
 * Si la fecha no es válida o ya pasó, muestra "00" en todos los campos.
 *
 * @param {string} targetDateISO Fecha objetivo en formato ISO.
 * @returns {() => void} Función para detener el intervalo.
 */
export function initCountdown(targetDateISO) {
    const target = new Date(targetDateISO);
    const hasValidTarget = typeof targetDateISO === 'string'
        && targetDateISO.trim() !== ''
        && !Number.isNaN(target.getTime());

    const update = () => {
        if (!hasValidTarget) {
            showZeros();
            return;
        }

        const diff = target.getTime() - Date.now();

        if (diff <= 0) {
            showZeros();
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setCountdownValues(days, hours, minutes, seconds);
    };

    update();
    const intervalId = window.setInterval(update, 1000);

    return () => window.clearInterval(intervalId);
}

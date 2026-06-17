// === Převod stupňů Celsia na Fahrenheit ===
// Technika z Lekce 02: DOMContentLoaded, querySelector, event.preventDefault()

let lastCelsius = null;

document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('form').onsubmit = convert;
});

function convert(event) {
    event.preventDefault();  // zabráníme odeslání formuláře (obnovení stránky)

    const input = document.querySelector('#celsius').value;
    const celsius = parseFloat(input);

    // Validace vstupu
    if (input === '' || isNaN(celsius)) {
        document.querySelector('#result').innerHTML = '— °F';
        document.querySelector('#hint').innerHTML = '⚠ Zadej platné číslo';
        resetStyles();
        return;
    }

    // Převodní vzorec: °F = (°C × 9/5) + 32
    const fahrenheit = (celsius * 9 / 5) + 32;

    // Zobrazíme výsledek
    document.querySelector('#result').innerHTML = fahrenheit.toFixed(1) + ' °F';

    lastCelsius = celsius;

    // Aktualizujeme barvu a popis dle teploty
    updateStyles(celsius, fahrenheit);
}

function updateStyles(celsius, fahrenheit) {
    const result  = document.querySelector('#result');
    const fill    = document.querySelector('#thermo-fill');
    const hint    = document.querySelector('#hint');

    // Určíme třídu na základě teploty (přibližné hranice)
    if (celsius <= 0) {
        // MRÁZ – modrá
        result.className = 'cold';
        fill.className   = 'cold';
        document.body.className = 'cold';
        hint.innerHTML   = '❄ Mráz! Oblékni se.';
    } else if (celsius <= 20) {
        // CHLADNO / NORMÁL – zelená
        result.className = 'warm';
        fill.className   = 'warm';
        document.body.className = 'warm';
        hint.innerHTML   = '🌤 Příjemné počasí.';
    } else {
        // HORKO – oranžová/červená
        result.className = 'hot';
        fill.className   = 'hot';
        document.body.className = 'hot';
        hint.innerHTML   = '🔥 Horko! Pij vodu.';
    }

    // Posuneme ukazatel teploměru (0 % = −50 °C, 100 % = +50 °C)
    const pct = Math.min(100, Math.max(0, ((celsius + 50) / 100) * 100));
    fill.style.width = pct + '%';
}

function resetStyles() {
    document.querySelector('#result').className   = '';
    document.querySelector('#thermo-fill').className = '';
    document.querySelector('#thermo-fill').style.width = '0%';
    document.body.className = '';
}
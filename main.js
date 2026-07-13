// 1. Selezioniamo tutti i paragrafi e i tre singoli bottoni dal DOM
let paragrafi = document.querySelectorAll('.testo');
let btnColore = document.querySelector('#btnColore');
let btnGrassetto = document.querySelector('#btnGrassetto');
let btnScompari = document.querySelector('#btnScompari');

// 2. Funzione per generare un colore RGB casuale
function generaColoreCasuale() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

// 3. PRIMO BOTTONE: Cambia il colore di ogni paragrafo in modo casuale e diverso
btnColore.addEventListener('click', function() {
    paragrafi.forEach(p => {
        p.style.color = generaColoreCasuale();
    });
});

// 4. SECONDO BOTTONE: Rende il testo dei paragrafi in grassetto (attiva/disattiva)
btnGrassetto.addEventListener('click', function() {
    paragrafi.forEach(p => {
        if (p.style.fontWeight === 'bold') {
            p.style.fontWeight = 'normal';
        } else {
            p.style.fontWeight = 'bold';
        }
    });
});

// 5. TERZO BOTTONE: Fa scomparire e ricomparire i paragrafi (Toggle del display)
btnScompari.addEventListener('click', function() {
    paragrafi.forEach(p => {
        if (p.style.display === 'none') {
            p.style.display = 'block';
        } else {
            p.style.display = 'none';
        }
    });
});

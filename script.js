function roundTo(value, decimals = 2) {
  if (!Number.isFinite(value)) return '';
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

function parseNum(inputEl) {
  const v = inputEl.value.trim();
  if (v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

// Temperature
function cToF(c) { return (c * 9/5) + 32; }
function fToC(f) { return (f - 32) * 5/9; }

// Weight
function kgToLb(kg) { return kg * 2.205; }
function lbToKg(lb) { return lb / 2.205; }

// Distance
function kmToMi(km) { return km / 1.609; }
function miToKm(mi) { return mi * 1.609; }

document.addEventListener('DOMContentLoaded', () => {
  // Temperature
  const celsius = document.getElementById('celsius');
  const fahrenheit = document.getElementById('fahrenheit');
  document.getElementById('btn-temperature').addEventListener('click', () => {
    const c = parseNum(celsius);
    const f = parseNum(fahrenheit);

    if (c !== null) {
      fahrenheit.value = roundTo(cToF(c), 2);
    } else if (f !== null) {
      celsius.value = roundTo(fToC(f), 2);
    }
  });
  document.getElementById('clear-temperature').addEventListener('click', () => {
    celsius.value = '';
    fahrenheit.value = '';
  });
  document.getElementById('swap-temperature').addEventListener('click', () => {
    const t = celsius.value;
    celsius.value = fahrenheit.value;
    fahrenheit.value = t;
  });

  // Weight
  const kilo = document.getElementById('kilo');
  const pounds = document.getElementById('pounds');
  document.getElementById('btn-weight').addEventListener('click', () => {
    const kg = parseNum(kilo);
    const lb = parseNum(pounds);

    if (kg !== null) {
      pounds.value = roundTo(kgToLb(kg), 2);
    } else if (lb !== null) {
      kilo.value = roundTo(lbToKg(lb), 2);
    }
  });
  document.getElementById('clear-weight').addEventListener('click', () => {
    kilo.value = '';
    pounds.value = '';
  });
  document.getElementById('swap-weight').addEventListener('click', () => {
    const t = kilo.value;
    kilo.value = pounds.value;
    pounds.value = t;
  });

  // Distance
  const km = document.getElementById('km');
  const miles = document.getElementById('miles');
  document.getElementById('btn-distance').addEventListener('click', () => {
    const kmVal = parseNum(km);
    const miVal = parseNum(miles);

    if (kmVal !== null) {
      miles.value = roundTo(kmToMi(kmVal), 3);
    } else if (miVal !== null) {
      km.value = roundTo(miToKm(miVal), 3);
    }
  });
  document.getElementById('clear-distance').addEventListener('click', () => {
    km.value = '';
    miles.value = '';
  });
  document.getElementById('swap-distance').addEventListener('click', () => {
    const t = km.value;
    km.value = miles.value;
    miles.value = t;
  });

  // Optional: service worker (offline feel) when served over http(s)
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});

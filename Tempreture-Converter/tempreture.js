const celsius = document.querySelector('#celcius');
const kelvin = document.querySelector('#kelvin');
const fahrenheit = document.querySelector('#fahrenheit');

celsius.addEventListener('input', (e) => {
  let c = parseFloat(e.target.value);
  if (isNaN(c)) return;

  fahrenheit.value = (c * 9/5 + 32).toFixed(2);
  kelvin.value = (c + 273.15).toFixed(2);
});

kelvin.addEventListener('input', (e) => {
  let k = parseFloat(e.target.value);
  if (isNaN(k)) return;

  celsius.value = (k - 273.15).toFixed(2);
  fahrenheit.value = ((k - 273.15) * 9/5 + 32).toFixed(2);
});

fahrenheit.addEventListener('input', (e) => {
  let f = parseFloat(e.target.value);
  if (isNaN(f)) return;

  celsius.value = ((f - 32) * 5/9).toFixed(2);
  kelvin.value = ((f - 32) * 5/9 + 273.15).toFixed(2);
});

// La validación de campos la realiza el navegador antes del evento submit.
const formulario = document.querySelector('#consulta');
const resultado = document.querySelector('#resultado');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  resultado.textContent = 'Consulta validada. La demostración ha terminado sin enviar tus datos.';
});

formulario.addEventListener('input', () => {
  resultado.textContent = '';
});

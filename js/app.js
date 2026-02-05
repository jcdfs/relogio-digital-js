const relogio = document.querySelector('[data-js="relogio"]');

const atualizarRelogio = () => {
  relogio.innerText = new Date().toLocaleTimeString("pt-BR");
  setTimeout(atualizarRelogio, 1000);
};
atualizarRelogio();

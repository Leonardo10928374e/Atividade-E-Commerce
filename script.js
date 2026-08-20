const form = document.getElementById('inscricao');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const formData = new FormData(form);
  const dados = {};

  formData.forEach((valor, chave) => {
    dados[chave] = valor;
  });

  console.log(JSON.stringify(dados, null, 2));
});
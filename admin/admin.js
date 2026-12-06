// Pede confirmação antes de excluir
document.querySelectorAll('form[data-excluir]').forEach(form => {
  form.addEventListener('submit', e => {
    if (!confirm('Excluir este trabalho? Isso não pode ser desfeito.')) e.preventDefault();
  });
});

// Prévia da imagem escolhida (e aviso se passar de 3 MB)
const inputImagem = document.getElementById('imagem');
const previa = document.getElementById('previa');
if (inputImagem && previa) {
  inputImagem.addEventListener('change', () => {
    const arquivo = inputImagem.files[0];
    if (!arquivo) { previa.hidden = true; return; }
    if (arquivo.size > 3 * 1024 * 1024) {
      alert('A imagem passa de 3 MB.');
      inputImagem.value = '';
      previa.hidden = true;
      return;
    }
    previa.src = URL.createObjectURL(arquivo);
    previa.hidden = false;
  });
}

// Contador de caracteres da descrição
const descricao = document.getElementById('descricao');
const contador = document.getElementById('contador');
if (descricao && contador) {
  const atualizar = () => { contador.textContent = descricao.value.length + '/255'; };
  descricao.addEventListener('input', atualizar);
  atualizar();
}
document.addEventListener('DOMContentLoaded', function() {

  // Máscara para CPF
  const cpfInput = document.getElementById('cpf');
  cpfInput.addEventListener('input', function() {
    let value = cpfInput.value.replace(/\D/g, '');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    cpfInput.value = value;
  });

  // Máscara para telefone
  const telefoneInput = document.getElementById('telefone');
  telefoneInput.addEventListener('input', function() {
    let value = telefoneInput.value.replace(/\D/g, '');
    if (value.length > 10) {
      value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else {
      value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    }
    telefoneInput.value = value;
  });

  // Validação de senhas
  const form = document.querySelector('form');
  const senha = document.getElementById('senha');
  const confirmaSenha = document.getElementById('confirmaSenha');

  form.addEventListener('submit', function(e) {
    if (senha.value !== confirmaSenha.value) {
      e.preventDefault();
      alert('As senhas não coincidem! 😢');
    }
  });

  // Mostrar/ocultar senha
  const toggleSenha = document.getElementById('toggleSenha');
  toggleSenha.addEventListener('click', function() {
    senha.type = senha.type === 'password' ? 'text' : 'password';
  });

  const toggleConfirma = document.getElementById('toggleConfirma');
  toggleConfirma.addEventListener('click', function() {
    confirmaSenha.type = confirmaSenha.type === 'password' ? 'text' : 'password';
  });

});

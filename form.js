document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.form_box form');
  const errorMsg = document.createElement('div');
  errorMsg.className = 'form-error-msg';
  errorMsg.style.display = 'none';
  errorMsg.setAttribute('role', 'alert');
  errorMsg.textContent = 'Erro ao enviar os dados. Por favor, tente novamente.';
  form.parentNode.insertBefore(errorMsg, form);

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    errorMsg.style.display = 'none';

    // Coleta os dados do formulário em um objeto
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });

    // Envia os dados como JSON para o backend
    fetch('/api/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    .then(function(response) {
      if (!response.ok) throw new Error('Erro');
      // Aqui você pode mostrar mensagem de sucesso
      form.reset();
    })
    .catch(function() {
      errorMsg.style.display = 'block';
    });
  });
});

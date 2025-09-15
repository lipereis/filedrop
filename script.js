const form = document.getElementById('uploadForm');
const fileInput = document.get.ElementById('fileInput');
const statusDiv = document.get.ElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const file = fileInput.files[0];
  if (!file) {
    statusDiv.textContent = 'Por favor, selecione um arquivo.';
    return;
  }
});

const formData = new FormData();
formData.append('arquivo', file);

try {
  const response = await fetch('/upload', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Erro do servidor: ${response.statusText}`);
  }

  const result = await response.json();
  statusDiv.textContent = `Sucesso: ${result.message}`;
} catch (error) {
  console.error('Erro ao fazer upload:', error);
  status.Div.textContent = `Erro: ${error.message}`;
}

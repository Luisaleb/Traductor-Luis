const API = 'http://localhost:3000/api/palabras';

async function cargarPalabras() {
  const tabla = document.getElementById('tabla');
  tabla.innerHTML = `
    <tr><th>Español</th><th>Inglés</th><th>Acciones</th></tr>
  `;

  const res = await fetch(API);
  const data = await res.json();

  data.forEach(p => {
    tabla.innerHTML += `
      <tr>
        <td><input type="text" id="esp-${p._id}" value="${p.espanol}"></td>
        <td><input type="text" id="ing-${p._id}" value="${p.ingles}"></td>
        <td>
          <button onclick="editarPalabra('${p._id}')">Editar</button>
          <button onclick="eliminarPalabra('${p._id}')">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

async function editarPalabra(id) {
  const espanol = document.getElementById(`esp-${id}`).value.trim();
  const ingles = document.getElementById(`ing-${id}`).value.trim();

  if (!espanol || !ingles) {
    alert("Los campos no pueden estar vacíos");
    return;
  }

  const res = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ espanol, ingles })
  });

  if (res.ok) {
    alert("Palabra actualizada correctamente");
    cargarPalabras(); // vuelve a recargar la tabla actualizada
  } else {
    alert("Error al actualizar la palabra");
  }
}



async function agregarPalabra() {
  const espanol = document.getElementById('espanol').value.trim();
  const ingles = document.getElementById('ingles').value.trim();

  if (!espanol || !ingles) {
    alert("Debes llenar ambos campos");
    return;
  }

  await fetch(API, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ espanol, ingles })
  });

  document.getElementById('espanol').value = '';
  document.getElementById('ingles').value = '';
  cargarPalabras();
}

async function editarPalabra(id) {
  const espanol = document.getElementById(`esp-${id}`).value;
  const ingles = document.getElementById(`ing-${id}`).value;
  await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ espanol, ingles })
  });
  cargarPalabras();
}

async function eliminarPalabra(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  cargarPalabras();
}

// 🔍 Traducir palabra
async function buscarTraduccion() {
  const palabra = document.getElementById('buscar').value.trim().toLowerCase();
  const direccion = document.getElementById('direccion').value;
  const resultado = document.getElementById('resultado');

  if (!palabra) {
    resultado.textContent = "Escribe una palabra.";
    return;
  }

  try {
    const res = await fetch(`http://localhost:3000/api/traducir/${palabra}`);
    const data = await res.json();

    if (res.status === 404 || !data.traduccion) {
      resultado.textContent = "No se encontró traducción.";
    } else {
      resultado.textContent = `Traducción: ${data.traduccion}`;
    }
  } catch (error) {
    resultado.textContent = "Error al buscar traducción.";
  }
}

cargarPalabras();

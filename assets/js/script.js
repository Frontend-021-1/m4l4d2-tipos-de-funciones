// 1. Definir si usuario es mayor de edad o no --> función me devolvera un booleano
const esMayorDeEdad = (edad) => edad >= 18;

// 2. responsabilidad principal

const crearPerfil = (nombre, edad, profesion) => {
  const esAdulto = esMayorDeEdad(edad);

  return {
    id: crypto.randomUUID(),
    nombreCompleto: nombre,
    edad, // es lo mismo que edad: edad
    profesion: profesion || 'No especificada',
    esAdulto,
    bioResumen: `El/la profesional ${nombre} (${edad} años) se desempeña como ${profesion}`,
  };
};

// 3. Funcion para actualizar el DOM
const generarPerfilUI = () => {
  // Input: Obtener valores de los inputs
  const nombre = document.getElementById('nombre').value;
  const edad = document.getElementById('edad').value;
  const profesion = document.getElementById('profesion').value;

  // Invocar a función para generar el perfil
  const perfil = crearPerfil(nombre, edad, profesion);

  // Actualizar el JSON
  document.getElementById('jsonOutput').textContent = JSON.stringify(
    perfil,
    null,
    2
  );

  // Determianr la clase para el Badge que muestra si es mayor o menor de edad
  const estadoBadgeClass = perfil.esAdulto ? 'bg-success' : 'bg-danger';

  // Actualizar la vista del perfil en el documento html
  document.getElementById('perfilOutput').innerHTML = `
      <div>
        <div>
          <p class="h5 fw-bold text-dark mb-0">${perfil.nombreCompleto}</p>
          <p class="text-indigo-600 mb-0">${perfil.profesion}</p>
        </div>
      </div>

      <ul class="list-unstyled">
        <li>**Edad:** ${perfil.edad}</li>
        <li>**ID Único:** ${perfil.id.substring(0, 8)}</li>
        <li>
          **Estado Legal:** <span class="badge ${estadoBadgeClass}">${
    perfil.esAdulto ? 'Mayor de Edad' : 'Menor de edad'
  }</span>
        </li>
      </ul>

      <p class="text-muted fst-italic mt-3 border-top pt-4">${
        perfil.bioResumen
      }</p>
  `;
};

// Escuchar click del botón y manejar el evento
const boton = document.getElementById('generarBtn');
boton.addEventListener('click', generarPerfilUI);

// Generar el perfil inicial con la primera carga de la página
generarPerfilUI();

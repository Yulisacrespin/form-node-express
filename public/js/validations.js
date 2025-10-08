document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('personaForm');
  
  if (!form) return;

  const dniInput = document.getElementById('dni');
  const nombresInput = document.getElementById('nombres');
  const apellidosInput = document.getElementById('apellidos');
  const fechaNacimientoInput = document.getElementById('fechaNacimiento');
  const generoInput = document.getElementById('genero');
  const ciudadInput = document.getElementById('ciudad');

  // Validar DNI
  if (dniInput) {
    dniInput.addEventListener('input', () => {
      const valor = dniInput.value;
      const esNumerico = /^\d+$/.test(valor);
      const longitudValida = valor.length >= 7 && valor.length <= 10;
      
      if (esNumerico && longitudValida) {
        dniInput.classList.remove('is-invalid');
        dniInput.classList.add('is-valid');
      } else {
        dniInput.classList.remove('is-valid');
        dniInput.classList.add('is-invalid');
      }
    });
  }

  // Validar Nombres
  if (nombresInput) {
    nombresInput.addEventListener('input', () => {
      const valor = nombresInput.value;
      const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor);
      const longitudValida = valor.length >= 2;
      
      if (soloLetras && longitudValida) {
        nombresInput.classList.remove('is-invalid');
        nombresInput.classList.add('is-valid');
      } else {
        nombresInput.classList.remove('is-valid');
        nombresInput.classList.add('is-invalid');
      }
    });
  }

  // Validar Apellidos
  if (apellidosInput) {
    apellidosInput.addEventListener('input', () => {
      const valor = apellidosInput.value;
      const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor);
      const longitudValida = valor.length >= 2;
      
      if (soloLetras && longitudValida) {
        apellidosInput.classList.remove('is-invalid');
        apellidosInput.classList.add('is-valid');
      } else {
        apellidosInput.classList.remove('is-valid');
        apellidosInput.classList.add('is-invalid');
      }
    });
  }

  // Validar Fecha de Nacimiento
  if (fechaNacimientoInput) {
    fechaNacimientoInput.addEventListener('change', () => {
      const fecha = new Date(fechaNacimientoInput.value);
      const hoy = new Date();
      
      if (fecha < hoy && fechaNacimientoInput.value !== '') {
        fechaNacimientoInput.classList.remove('is-invalid');
        fechaNacimientoInput.classList.add('is-valid');
      } else {
        fechaNacimientoInput.classList.remove('is-valid');
        fechaNacimientoInput.classList.add('is-invalid');
      }
    });
  }

  // Validar Género
  if (generoInput) {
    generoInput.addEventListener('change', () => {
      if (generoInput.value !== '') {
        generoInput.classList.remove('is-invalid');
        generoInput.classList.add('is-valid');
      } else {
        generoInput.classList.remove('is-valid');
        generoInput.classList.add('is-invalid');
      }
    });
  }

  // Validar Ciudad
  if (ciudadInput) {
    ciudadInput.addEventListener('input', () => {
      if (ciudadInput.value.trim() !== '') {
        ciudadInput.classList.remove('is-invalid');
        ciudadInput.classList.add('is-valid');
      } else {
        ciudadInput.classList.remove('is-valid');
        ciudadInput.classList.add('is-invalid');
      }
    });
  }

  // Validar formulario completo al enviar
  form.addEventListener('submit', (e) => {
    if (!form.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    form.classList.add('was-validated');
  });
});
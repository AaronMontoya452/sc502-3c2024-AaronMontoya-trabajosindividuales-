document.addEventListener("DOMContentLoaded", mostrarEstudiantes);
const form = document.getElementById("formEstudiante");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const apellidos = document.getElementById("apellidos").value.trim();
  const nota = parseFloat(document.getElementById("nota").value.trim());

  if (!nombre || !apellidos || isNaN(nota)) {
    Swal.fire("Error", "Todos los campos son obligatorios.", "error");
    return;
  }

  if (nota < 0 || nota > 100) {
    Swal.fire("Error", "La nota debe estar entre 0 y 100.", "error");
    return;
  }

  let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
  estudiantes.push({ nombre, apellidos, nota });
  localStorage.setItem("estudiantes", JSON.stringify(estudiantes));

  Swal.fire("Éxito", "Estudiante registrado correctamente.", "success");
  form.reset();
  mostrarEstudiantes();
});

function mostrarEstudiantes() {
  const tabla = document.querySelector("#tablaEstudiantes tbody");
  const estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

  tabla.innerHTML = "";

  estudiantes.forEach(est => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${est.nombre}</td>
      <td>${est.apellidos}</td>
      <td>${est.nota}</td>
    `;

    if (est.nota >= 90) fila.classList.add("alta");
    else if (est.nota >= 70) fila.classList.add("media");
    else fila.classList.add("baja");

    tabla.appendChild(fila);
  });

  calcularResumen(estudiantes);
}

function calcularResumen(estudiantes) {
  if (estudiantes.length === 0) {
    document.getElementById("notaMax").textContent = "-";
    document.getElementById("notaMin").textContent = "-";
    document.getElementById("promedio").textContent = "-";
    return;
  }

  const notas = estudiantes.map(e => e.nota);
  const max = Math.max(...notas);
  const min = Math.min(...notas);
  const promedio = (notas.reduce((a, b) => a + b, 0) / notas.length).toFixed(2);

  document.getElementById("notaMax").textContent = max;
  document.getElementById("notaMin").textContent = min;
  document.getElementById("promedio").textContent = promedio;
}

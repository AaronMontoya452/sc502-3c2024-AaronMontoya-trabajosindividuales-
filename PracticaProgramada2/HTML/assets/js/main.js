// EJERCICIO 1:
function calcularMontos() {
    const salarioBrutoInput = document.getElementById('salarioBruto');
    const salarioBruto = parseFloat(salarioBrutoInput.value);

    const cargasSocialesSpan = document.getElementById('cargasSociales');
    const impuestoRentaSpan = document.getElementById('impuestoRenta');
    const salarioNetoSpan = document.getElementById('salarioNeto');

    if (isNaN(salarioBruto) || salarioBruto < 0) {
        salarioBrutoInput.classList.add('is-invalid');
        salarioNetoSpan.textContent = '0.00 (Error en input)';
        cargasSocialesSpan.textContent = '0.00';
        impuestoRentaSpan.textContent = '0.00';
        return;
    }
    salarioBrutoInput.classList.remove('is-invalid');

    const tasaCargasSociales = 0.105; 
    let montoCargasSociales = salarioBruto * tasaCargasSociales;

    const baseImponible = salarioBruto - montoCargasSociales;
    let montoImpuestoRenta = 0;

    const tramoExento = 922000;    
    const tramo15Limite = 1352000; 
    const tramo20Limite = 2373000; 
    const tramo25Limite = 4745000; 

    let baseCalculo = baseImponible;

    if (baseCalculo > tramo25Limite) {
        montoImpuestoRenta += (baseCalculo - tramo25Limite) * 0.25;
        baseCalculo = tramo25Limite;
    }

    if (baseCalculo > tramo20Limite) {
        montoImpuestoRenta += (baseCalculo - tramo20Limite) * 0.20;
        baseCalculo = tramo20Limite;
    }

    if (baseCalculo > tramo15Limite) {
        montoImpuestoRenta += (baseCalculo - tramo15Limite) * 0.15;
        baseCalculo = tramo15Limite;
    }

    if (baseCalculo > tramoExento) {
        montoImpuestoRenta += (baseCalculo - tramoExento) * 0.10;
    }

    let salarioNeto = salarioBruto - montoCargasSociales - montoImpuestoRenta;

    cargasSocialesSpan.textContent = montoCargasSociales.toFixed(2);
    impuestoRentaSpan.textContent = montoImpuestoRenta.toFixed(2);
    salarioNetoSpan.textContent = salarioNeto.toFixed(2);
}

document.addEventListener('DOMContentLoaded', (event) => {
    
// EJERCICIO 2:
    const botonCambiar = document.getElementById('botonCambiarParrafo');
    const parrafo = document.getElementById('parrafoOriginal');
    
    if (botonCambiar && parrafo) {
        botonCambiar.addEventListener('click', function() {
            parrafo.textContent = "El contenido del párrafo ha sido cambiado exitosamente.";
        });
    }
});

// EJERCICIO 3:
function evaluarEdad() {
    let edadString = prompt("Por favor, ingrese su edad:");
    let edad = parseInt(edadString); 

    const resultadoElement = document.getElementById('resultadoEdad');
    
    if (isNaN(edad) || edadString === null || edad < 0) {
        resultadoElement.className = "alert alert-danger mt-3 mb-0";
        resultadoElement.textContent = "Por favor, ingrese una edad válida.";
        return;
    }

    if (edad >= 18) {
        resultadoElement.className = "alert alert-success mt-3 mb-0";
        resultadoElement.textContent = `Tienes ${edad} años. Eres mayor de edad.`;
    } else { 
        resultadoElement.className = "alert alert-info mt-3 mb-0";
        resultadoElement.textContent = `Tienes ${edad} años. Eres menor de edad.`;
    }
}

// EJERCICIO 4:
    const estudiantes = [
        { nombre: "Ana", 
          apellido: "Solís", 
          nota: 85 },
        { nombre: "Luis", 
          apellido: "Mora", 
          nota: 66 },
        { nombre: "Carlos", 
          apellido: "Rojas", 
          nota: 78 },
        { nombre: "Sofía",
          apellido: "Jiménez", 
          nota: 95 }
    ];

    const listaEstudiantesDiv = document.getElementById('listaEstudiantes');
    const promedioNotasSpan = document.getElementById('promedioNotas');
    let sumaNotas = 0;

    if (listaEstudiantesDiv && promedioNotasSpan) {
        estudiantes.forEach(function(estudiante) {
            const pElement = document.createElement('p');
            pElement.className = 'mb-1 small text-muted'; 
            pElement.textContent = `${estudiante.nombre} ${estudiante.apellido}: Nota: ${estudiante.nota}`;
            listaEstudiantesDiv.appendChild(pElement);

            sumaNotas += estudiante.nota;
        });

        const promedio = sumaNotas / estudiantes.length;
        promedioNotasSpan.textContent = promedio.toFixed(2);
    }
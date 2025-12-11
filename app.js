// Pedimos los valores al usuario y los convertimos a números decimales
let a = parseFloat(prompt("Ingresa el valor de a:"));
let b = parseFloat(prompt("Ingresa el valor de b:"));
let c = parseFloat(prompt("Ingresa el valor de c:"));

// Función que calcula el discriminante (b² - 4ac)
function discriminante(a, b, c) {
  return Math.pow(b, 2) - 4 * a * c;
}

// Guardamos el valor del discriminante
let d = discriminante(a, b, c);

// Aquí guardaremos el mensaje final que mostraremos en el HTML
let mensaje = "";

// Caso 1: discriminante mayor a 0 → dos soluciones reales
if (d > 0) {
  let x1 = (-b + Math.sqrt(d)) / (2 * a);
  let x2 = (-b - Math.sqrt(d)) / (2 * a);

  mensaje = `
    El discriminante es mayor que 0.<br>
    Existen dos soluciones reales:<br>
    x₁ = ${x1}<br>
    x₂ = ${x2}
  `;

  // Mostramos resultados en alerta y consola
  alert(`Dos soluciones reales:\nx1 = ${x1}\nx2 = ${x2}`);
  console.log("Dos soluciones reales:", x1, x2);

}
// Caso 2: discriminante igual a 0 → una sola solución
else if (d === 0) {

  let x = -b / (2 * a);

  mensaje = `
    El discriminante es 0.<br>
    Existe una única solución real:<br>
    x = ${x}
  `;

  // Mensajes
  alert(`Una única solución real:\nx = ${x}`);
  console.log("Una única solución real:", x);

}
// Caso 3: discriminante menor a 0 → no hay soluciones reales
else {
  mensaje = `
    El discriminante es menor que 0.<br>
    No existen soluciones reales.
  `;

  alert("No existen soluciones reales.");
  console.log("No existen soluciones reales");
}

// Finalmente mostramos el resultado en la página
document.getElementById("resultado").innerHTML = mensaje;

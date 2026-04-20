const frutas = ['manzana', 'naranja', 'plátano', 'kiwi'];
const numeros = [5, 2, 9, 1, 5, 6];

// Orden alfabético por defecto (A-Z)
frutas.sort();
console.log('Sort (alfabético):', frutas);

// Orden inverso (Z-A)
frutas.sort((a, b) => b.localeCompare(a));
console.log('Sort (inverso):', frutas);

// Orden numérico ascendente (menor a mayor)
numeros.sort((a, b) => a - b);
console.log('Sort (ascendente):', numeros);

// Orden numérico descendente (mayor a menor)
numeros.sort((a, b) => b - a);
console.log('Sort (descendente):', numeros);

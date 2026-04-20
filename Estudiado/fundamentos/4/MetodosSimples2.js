let texto = "hola mundo";

console.log(texto.length);//cuantos caracteres tiene

console.log(texto.toUpperCase());//todos los  caracteres a mayuscula

console.log(texto.toLowerCase());//todos los  caracteres a minuscula

console.log(texto.trim());//elimina todos los epacios vacios

console.log(texto.substring(0,4));//agarra la cantidad de palabras que pongas (cuentan los espacios)

console.log(texto.includes("mundo"));//verifica si la palabra esta dentro del string funciona tambien con letras(devuelve true o false)

console.log(texto.replace("mundo","javascript"));//remplaza  la primera palabra  con la segunda

let frutas = ["manzana","banana","cereza"];

console.log(frutas.length);//nos dice el tamaño del indice

console.log(frutas[frutas.length - 1]);// busca la ultima palabra

//Metodos para numeros 
// let cadena = "10";
// console.log(cadena.parseInt(cadena)); // parsea un string(lo pasa de string a int)
// console.log(cadena.parseInt(cadena,2)); // lo parcea en base 2 (binario)
// console.log(cadena.floorcadena,2)); // hace que el numero con coma lo redondea

// let cadena = "3,14";
// console.log(cadena.parsefloat(cadena));// parsea un string(lo pasa de string a float)

//listas
let persona = { nombre:"ana",edad:30};

console.log(Object.keys(persona));//devuelve solo los atributos

console.log(Object.values(persona));//devuelve solo los valores de los atributos

console.log(Object.entries(persona));//devuelve los atributos y valores separados en dos listas
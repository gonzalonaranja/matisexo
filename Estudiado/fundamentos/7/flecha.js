// se puede hacer de 2 formas

const suma = (a , b) => {
    return a + b
}
const suma = (a , b) => a + b


console.log(suma(2,4));

//la Flechita la convierte en una funcion y el igual le da el nombre

const cuadrado = x => x * x;

console.log( cuadrado(4));

const saludo = () => console.log("hola mundo");
saludo()
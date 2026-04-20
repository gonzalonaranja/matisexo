const numeros = [1,2,3,4,5];

numeros.forEach(function(numeros,i){  //
    console.log(numeros,i);
});


const resultados = numeros.map(function(numero){ // pasas uno por una viendo  de ahcer lo de dentro del mapa
    return numero * 2

});

    console.log(numeros);
    console.log(resultados);


const pares = numeros.filter(function(numero){ // se usa para filtrar cosas
    return numero % 2 === 0
});

console.log(pares);

const suma = numeros.reduce(function(Acumulador,numero){
    return Acumulador + numero;
})

console.log(suma);

//for in 

const persona ={
    nombre: "juan",
    edad:30,
    ciudad: "madrid"
};

for (const propiedad in persona) {
    console.log(`${propiedad}: ${persona[propiedad]}`);
    
}



// for of
const frutas = ["fresa", "pera", "manzana", "dulce"];
for (const fruta of frutas) {
  console.log(fruta);
}

const palabra = "Hola";
for (const letra of palabra) {
  console.log(letra.toUpperCase());
}
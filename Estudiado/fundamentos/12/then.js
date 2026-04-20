function esperar() {
    return new Promise(resolve => {setTimeout(() => {resolve('Tiempo de espera terminado');}, 2000);});
}

esperar().then(resultado => {
        console.log(resultado);
    });

console.log(esperar());
console.log("Hola");


//async siempre va un try y catch
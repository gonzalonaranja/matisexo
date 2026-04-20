//control c para deterner el proceso

let iterador = 0
var lista = ["manzana","banana","pera"]

while(iterador < lista.length){
    console.log(lista[iterador]);
    iterador++
}

do{
    console.log(lista[iterador]);
    iterador++
}while(iterador < lista.length);
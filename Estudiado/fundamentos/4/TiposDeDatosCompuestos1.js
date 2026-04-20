let persona = {
    nombre: "ana",
    edad: 30,
    ciudad: "madrid"
};

console.log(persona.nombre);//se usa mas por que es mas facil

console.log(persona["edad"]);//se usa mas si  es un dato conpuesto "ciudad":"madrid"

//PERO cualquiera de los dos esta bien es segun tu preferencia

persona.edad = "31";
console.log(persona.edad);

persona.profesion = "ingeniera";
console.log(persona.profesion);
console.log(persona);


//hay mas datos compuestos se  ven mas adelantes cuando se vean clases

//listas

let frutas = ["manzana","banana","cereza"];
//tienen el valor 0        1         2

console.log(frutas[1]);

frutas[1] = "pera";

console.log(frutas[0]);
console.log(frutas[1]);
console.log(frutas[2]);
console.log(frutas[3]);// VA A aparecer que no existe


//COMO AGREGAR Y ELIMINAR

console.log(frutas);

frutas.push("naranja");//pone al final la palabra naranja

console.log(frutas);

frutas.pop("naranja");//elimina la ultima palabra

console.log(frutas);

frutas.unshift("pera");//agrega al principio

console.log(frutas);

frutas.shift("pera");//saca al principio

console.log(frutas);
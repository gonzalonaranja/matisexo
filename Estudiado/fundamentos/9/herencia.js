 class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre
        this.edad = edad
    }

    saludar() {
        console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`)
    }
}

class Estudiante extends Persona {
    constructor(nombre, edad, grado) {
        super(nombre, edad)//enlazar o pasar la  informacion para no escribir 2 veces lo mismo
        this.grado = grado
    }

    estudiar() {
        console.log(`${this.nombre} está estudiando en el grado ${this.grado}.`)
    }
}
const jopseJuanSanchez = new Estudiante("jose juan sanchez", 35 ,"master");
jopseJuanSanchez.saludar();
jopseJuanSanchez.estudiar();
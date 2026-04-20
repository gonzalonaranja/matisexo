class Coche {
    static marca = "Toyota";
    constructor(modelo, año) {
        this.modelo = modelo;
        this.año = año;
    }
}

const coche1 = new Coche('Corolla', 2020);
const coche2 = new Coche('Yaris', 2025);

console.log(coche1.modelo);
console.log(coche2.año);
console.log(Coche.marca);

const auto ={
    anio:2025,
    marca:fiat,
    rum(){
        return "rum rum"
    }
}


console.log(
auto.anio,
auto.marca,
auto.rum()

);



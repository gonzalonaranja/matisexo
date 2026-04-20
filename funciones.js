function saludar(myname,callback) {
    console.log(`hola ${myname}`);
    callback(myname)// call backe se usa para usar acciones dentro de acciones mas facilmente
}
function adios(name) {
    console.log(`adios ${name}`);

}
const nombre = "marcos"
saludar(nombre, adios)
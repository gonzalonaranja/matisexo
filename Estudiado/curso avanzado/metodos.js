const express = require("express")
const fs = require('fs')  // sirve apra manejar archivos
const app = express()

const users =[
  {
    id:1,
    name:"marcos"
  },
  {
    id:2,
    name:"ramon"
  },
  {
    id:3,
    name:"messi"
  },
  {
    id:4,
    name:"matias"
  },
  {
    id:5,
    name:"alan"
  }
]

//mismo url diferentes metodos 
//midle word algo que ver  nos permite hacer una fusion intermedia cuando se ejecuta una accion
//morgan hace que sea mas lindo o hay otras librerias y hay que guardar las cosas por que si se borran 
// diferenstes formas de guardar fs.writeFileSync()    // Crea o sobreescribe el archivofs.appendFileSync()   // Agrega contenido al final (más útil para logs)fs.appendFile()       // Versión asíncrona (no bloquea el código)

// app.use(function name(req, res, next) {
//     // Creas un string con los datos que quieres guardar
//     const textoAGuardar = `${req.method} - ${req.headers.host} - ${req.headers.connection}\n`
    
  
//     fs.appendFileSync('logs.txt', textoAGuardar)
    
//     console.log(req.headers.connection);
//     console.log(req.headers.host);
//     console.log(req.method);

//     next();
// })

// req es toda la informacion que envia el cliente y tambien son los parametros de una funcion
// res es toda la informacion del servidor  y esto serian los return
// ahora todos pueden serclientes hasta los servidores y todos pueden ser servidores
// app.get('/users', (req, res) => {
//   try{
//   res.status(200).json(users)// bieeen
//   res.sendStatus // seu utilizan para avisar que pudo aver pasado mal o si no paso nada

//   }
//   catch(error){
//   res.status(400).json(users)//maaaal
//   res.sendStatus 

// }
// })

app.get('/hola', (req, res) => {
  console.log(req.query);//agarra los objetos despues del ?
  
  res.json("hola mundo -get ")
})

// const bodyparser = require(`body-parser`)//viejo
app.use(express.json())// se usa para el req.body//nuevo


app.post('/body', (req, res) => {
  const mibody = req.body// en el postman hay que entrar al body y puede mandar una lista sin el ?
  console.log(mibody);

  res.json(mibody)

})

// app.get('/users/:id', (req, res) => {

//   const {id} = req.params
//   users.map(users =>{
//     if(users.id == id){
//       users.name = "agustin"
//     }
//   })
//   res.json(users)
// })


app.get('/users/:name/:surname/:age', function (req, res)  {
  const { age } = req.params  // crea un tipo de lista con objetos y adjetivo(su nombre o edad etc)
  const newUser = {
    ...req.params,
    age: parseInt(req.params.age) //en vez de parse  se puede usar + o ~~ o math.floorque lo redondea
  }
  console.log(typeof req.params.age);
  console.log(typeof newUser.age);
  res.status(200).json({
    message:"hola my edad es " + req.params.age
    
  });
})

//body parse se encargaba de cambiar los datos que llegaban(viejo)









//res nos permite mandar un monton de diferentes datps

app.get("/imagens" , (req,res)=>{
  // res.send("hola soy una imagen")
  // res.send(1,2,3,4)
  // res.send({
  //   message1: "hola soy un objeto"
  // })
  // const imagenbuffer = buffer.from("some-binary-data","binary")
  // res.send(imagenbuffer)
  res.sendStatus.json({nombre:"juan",edad: 25 })

  
})








app.listen(3000, function() { console.log("el servidor esta funcionando en http://localhost:3000")})
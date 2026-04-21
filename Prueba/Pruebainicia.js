const express = require("express")
const server = express()
const PORT = 3000

const users = [
    {
        id: 1,
        firstname: 'Marcos',
        lastname: 'Costa',
        isActive: true,
        age: 25,
        hobbis: ["Karate", "Scout", "Pesca", "Escalada"],
        dinero: 500
    },
    {
        id: 2,
        firstname: 'Elena',
        lastname: 'Zamora',
        isActive: true,
        age: 32,
        hobbis: ["Lectura", "Yoga", "Fotografía"],
        dinero: 500
    },
    {
        id: 3,
        firstname: 'Julián',
        lastname: 'Ríos',
        isActive: false,
        age: 19,
        hobbis: ["Gaming", "Ajedrez", "Ciclismo"],
        dinero: 500
    },
    {
        id: 4,
        firstname: 'Sofía',
        lastname: 'Méndez',
        isActive: true,
        age: 28,
        hobbis: ["Cocina", "Pintura", "Tenis"],
        dinero: 500
    },
    {
        id: 5,
        firstname: 'Ricardo',
        lastname: 'Gómez',
        isActive: false,
        age: 45,
        hobbis: ["Carpintería", "Jardinería", "Viajes"],
        dinero: 500
    }
];

server.use(express.json())
//debera tener un GET que obtenga a todos los usuarios, un GET por ID para obtener un usuario por ID, un POST para crear un nuevo usuarios (como es de forma logica mostrar la lista completa con el nuevo usuarios), PATCH para modificar parcialmente un usuario (deberan mostrar el usuario una vez fue modificado), PUT para modificar de forma completa un usuario (lo mismo que el patch deben mostrar el usuaro modificado) y DELETE debera eliminar un usuario de la lista y mostrar nuevamente la lista ya con el usuario eliminado

server.get('/users', (req, res) => {
    var newUsers = []
    for (let i = 0; i < users.length; i++) {
        if (users[i].isActive === true) {
            newUsers.push(users[i])
        }
    }
    res.status(200).json(newUsers)
})

server.get('/users/:id', (req, res) => {
    const miId = Number(req.params.id)
    var user = { message: "Ususario no encontrado" }
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === miId) {
            user = users[i]
        }
    }
    res.status(200).json(user)
})

// server.post('/users', (req, res) => {
//     // {
//     //     firstname: 'Ricardo',
//     //     lastname: 'Gómez',
//     //     isActive: false,
//     //     age: 45,
//     //     hobbis: ["Carpintería", "Jardinería", "Viajes"]
//     // }    
//     const firstname = req.body.firstname
//     const lastname = req.body.lastname
//     const isActive = req.body.isActive
//     const age = req.body.age
//     const hobbis = req.body.hobbis
//     var newId = 0
//     for (let i = 0; i < users.length; i++) {
//         if (users[i].id > newId) {
//             newId = users[i].id
//         }
//     }

//     const newUser = {
//         id: newId + 1,
//         firstname,
//         lastname,
//         isActive,
//         age,
//         hobbis
//     }
//     users.push(newUser)
//     res.status(201).json(users)
// })

// server.patch('/users/:id', (req, res) => {
//     const miId = Number(req.params.id)
//     //     {
//     //     "firstname": "Juan",
//     //     "lastname": "Perez",
//     //     "isActive": true,
//     //     "age": 59,
//     //     "hobbis": ["Karate", "Scout", "Pesca", "Escalada"]
//     // }
//     // const { firstname, lastname, isActive, age, hobbis } = req.body
//     // console.log(req.body);

//     var user = { message: "Ususario no encontrado" }
//     for (let i = 0; i < users.length; i++) {
//         if (users[i].id === miId) {
//             user = users[i]
//         }
//     }
//     console.log(req.body.firstname);

//     user.firstname = req.body.firstname ? req.body.firstname : user.firstname
//     user.lastname = req.body.lastname ? req.body.lastname : user.lastname
//     user.isActive = req.body.isActive ? req.body.isActive : user.isActive
//     user.age = req.body.age ? req.body.age : user.age
//     user.hobbis = req.body.hobbis ? req.body.hobbis : user.hobbis
//     // console.log(user);

//     res.status(200).json(user)

// })
// server.put('/users/:id', (req, res) => {
//     const miId = Number(req.params.id)
//     //     {
//     //     "firstname": "Juan",
//     //     "lastname": "Perez",
//     //     "isActive": true,
//     //     "age": 59,
//     //     "hobbis": ["Karate", "Scout", "Pesca", "Escalada"]
//     // }
//     // const { firstname, lastname, isActive, age, hobbis } = req.body
//     // console.log(req.body);

//     var user = { message: "Ususario no encontrado" }
//     for (let i = 0; i < users.length; i++) {
//         if (users[i].id === miId) {
//             user = users[i]
//         }
//     }

//     user.firstname = req.body.firstname ? req.body.firstname : user.firstname
//     user.lastname = req.body.lastname ? req.body.lastname : user.lastname
//     user.isActive = req.body.isActive ? req.body.isActive : user.isActive
//     user.age = req.body.age ? req.body.age : user.age
//     user.hobbis = req.body.hobbis ? req.body.hobbis : user.hobbis
//     // console.log(user);

//     res.status(200).json(user)

// })

server.patch("/users/:id1/:id2/:dinero", (req, res) => {
    const transferencia = Number(req.params.dinero)
    const miIdtra = Number(req.params.id1)
    const miIdtra2 = Number(req.params.id2)
    var user = { message: "Ususario no encontrado" }
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === miIdtra) {
            user1 = users[i]
        }
    }
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === miIdtra2) {
            user2 = users[i]
        }
    }
    if (transferencia >= user.dinero && transferencia > 0) {
        user2.dinero = user2.dinero - transferencia;
        user1.dinero = transferencia + user1.dinero;

        res.status(200).json(`la transferencia se hizo sin problemas el dinero que le quedo a ${id1} es  ${user1.dinero}`)


    }

})


server.delete('/users/:id', (req, res) => {
    const miId = Number(req.params.id)

    var user = { message: "Ususario no encontrado" }
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === miId) {
            user = users[i]
        }
    }
    user.isActive = false
    res.status(200).json(user)
})



server.get('/', (req, res) => {
    res.status(200).json({ message: "Hola la API funciona" })
})


server.listen(PORT, () => {
    console.log("El server esta corriendo en el puerto 3000");

})
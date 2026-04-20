const axios = require("axios");

const apiUrl = "https://rickandmortyapi.com/api/character";

async function getcharacters() {
    try {
        // 1. Axios hace la petición y guarda TODO en 'response'
        const response = await axios.get(apiUrl)
        
        // 2. Extraes SOLO la propiedad 'data' del objeto 'response'
        const {data} = response
        
        // 3. data contiene lo que devolvió el servidor
        //    En tu caso, tiene una propiedad 'results'
        console.log(data.results);
        
    } catch (error) {
        console.log(error)
    }
}
 
getcharacters()


//get obtiene los datos del servidor solicita cosass
//post postea o crea nuevos recursos en un servidor , se usa para modificar
//put/patch actualiza algo ya prexistente
//delete elimina algo del servidor

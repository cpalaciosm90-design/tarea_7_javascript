// Seleccionamos el contenedor donde se mostrarán las cartas de los pokemones
const container = document.getElementById('pokemon-container');

// Función asíncrona para obtener los pokemones
const getPokemons = async () => {

    // Manejo de errores con try-catch
    try {
        // Realizamos la petición Fetch a la API de Pokémon
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
        
        // Verificamos si la respuesta es correcta
        if (!res.ok) {
            throw new Error(`Error HTTP: ${res.status}`);
        }

        const data = await res.json();
        const pokemons = data.results;

        // Obtenemos los detalles de cada Pokémon utilizando Promise.all para manejar múltiples promesas
        const detailedPokemons = await Promise.all(
            pokemons.map(async (poke) => {
                const pokeRes = await fetch(poke.url);
                if (!pokeRes.ok) throw new Error('Error al obtener el detalle del Pokémon');
                return await pokeRes.json();
            })
        );

        // Construimos el HTML para cada carta de Pokemón
        let cardsHTML = '';
        
        detailedPokemons.forEach(pokemon => {
            const imageUrl = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;
            const name = pokemon.name;

            // Construimos el HTML de cada carta
            cardsHTML += `
                <div class="card">
                    <img src="${imageUrl}" alt="${name}">
                    <h3>${name}</h3>
                </div>
            `;
        });

        // Insertamos las cartas en el contenedor
        container.innerHTML = cardsHTML;

    } catch (error) {
        // Manejo de errores
        console.error("Hubo un problema con la petición Fetch:", error);
        container.innerHTML = `<p class="error">Lo sentimos, no se pudieron cargar los Pokemones. Detalle: ${error.message}</p>`;
    }
};

// Llamamos a la función para cargar los pokemones al iniciar la página
getPokemons();
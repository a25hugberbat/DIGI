// 1. Referencias a los elementos del DOM
const getPokemonsBtn = document.getElementById('get-pokemons-btn');
const resultsDiv = document.getElementById('results');

const IDPO = document.getElementById('IDPO');
const nomInput = document.getElementById('nomInput');
const tipus = document.getElementById('tipus');
const generacio = document.getElementById('generacio');
const createPokemonBtn = document.getElementById('create-pokemon-btn');

const updateIdPcInput = document.getElementById('update-idpc');
const newIDPOInput = document.getElementById('new-idpokedex');
const newNomInput = document.getElementById('new-nom');
const newTipus = document.getElementById('new-tipus');
const newGeneracio = document.getElementById('new-generacio');
const updatePokemonBtn = document.getElementById('update-pokemon-btn');

const deleteIdPcInput = document.getElementById('delete-idpc');
const deletePokemonBtn = document.getElementById('delete-user-btn');

// 2. Event Listeners
getPokemonsBtn.addEventListener('click', getAllPokemons);
createPokemonBtn.addEventListener('click', createPokemon);
updatePokemonBtn.addEventListener('click', updatePokemon);
deletePokemonBtn.addEventListener('click', deletePokemon);

const URL = 'http://a25hugberbat.dam.inspedralbes.cat/api.php/records/pokemon';

// 3. OBTENER TODOS LOS POKEMONS (GET)
function getAllPokemons() {
    fetch(URL)
        .then(response => response.json())
        .then(data => {
            let htmlString = '<br><br><table class="table table-dark table-striped table-hover align-middle">';
            htmlString += '<thead><tr><th>Nom</th><th>ID PC</th><th>ID Pokedex</th><th>Gen</th><th>Tipus</th><th>Imatge Tipus</th></tr></thead><tbody>';
            
            data.records.forEach(pokemon => {
                htmlString += `<tr>
                    <td>${pokemon.nombre}</td>
                    <td>${pokemon.id_pokemon}</td>
                    <td>${pokemon.numero_pokedex}</td>
                    <td>${pokemon.generacion}</td>
                    <td>${pokemon.tipo_primario}</td>
                    <td>
                        <img width="50px" src="imagenes/${pokemon.imagen_url}" 
                             alt="${pokemon.tipo_primario}" 
                             onerror="this.src='imagenes/default.svg'">
                    </td>
                </tr>`;
            });

            htmlString += '</tbody></table>';
            resultsDiv.innerHTML = htmlString;
        })
        .catch(error => console.error('Error al obtener pokemons:', error));
}

// 4. CREAR POKEMON (POST)
function createPokemon() {
    const nombreImagen = tipus.value + "_EP.svg";

    const PokemonData = {
        nombre: nomInput.value,
        numero_pokedex: IDPO.value,
        tipo_primario: tipus.value,
        generacion: generacio.value,
        imagen_url: nombreImagen 
    };

    fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(PokemonData)
    })
    .then(response => response.json())
    .then(() => {
        alert('¡Pokemon creado con éxito!');
        getAllPokemons(); 
    })
    .catch(error => console.error('Error al crear:', error));
}

// 5. ACTUALIZAR POKEMON (PUT con mezcla de datos)
function updatePokemon() {
    const idToUpdate = updateIdPcInput.value;
    if (!idToUpdate) return alert("Introduce el ID de PC para modificar");

    // Primero pedimos los datos actuales al servidor
    fetch(`${URL}/${idToUpdate}`)
        .then(response => {
            if (!response.ok) throw new Error("ID no encontrado");
            return response.json();
        })
        .then(currentData => {
            // Mezclamos: Si el input está vacío, usamos lo que ya había en la DB
            const nombreFinal = newNomInput.value || currentData.nombre;
            const pokedexFinal = newIDPOInput.value || currentData.numero_pokedex;
            const tipusFinal = newTipus.value || currentData.tipo_primario;
            const generacioFinal = newGeneracio.value || currentData.generacion;
            const imagenFinal = tipusFinal + "_EP.svg";

            const updatedData = {
                nombre: nombreFinal,
                numero_pokedex: pokedexFinal,
                tipo_primario: tipusFinal,
                generacion: generacioFinal,
                imagen_url: imagenFinal
            };

            // Enviamos la actualización con los datos completos
            return fetch(`${URL}/${idToUpdate}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData)
            });
        })
        .then(response => response.json())
        .then(() => {
            alert('¡Pokemon actualizado!');
            getAllPokemons();
        })
        .catch(error => {
            console.error('Error:', error);
            alert('No se pudo actualizar. Revisa el ID PC.');
        });
}

// 6. ELIMINAR POKEMON (DELETE)
function deletePokemon() {
    const idToDelete = deleteIdPcInput.value;
    if (!idToDelete) return alert("Introduce el ID de PC para borrar");

    if (confirm(`¿Estás seguro de borrar el Pokemon con ID PC ${idToDelete}?`)) {
        fetch(`${URL}/${idToDelete}`, {
            method: 'DELETE'
        })
        .then(response => response.json())
        .then(() => {
            alert('Pokemon borrado correctamente');
            getAllPokemons();
        })
        .catch(error => console.error('Error al borrar:', error));
    }
}


// Obtenir referències als elements del DOM
var getUsersBtn = document.getElementById('get-users-btn');
var resultsDiv = document.getElementById('results');

var usernameInput = document.getElementById('username');
var nomInput = document.getElementById('nom');
var cognomInput = document.getElementById('cognom');
var nivellSelect = document.getElementById('nivell');
var createUserBtn = document.getElementById('create-user-btn');

var updateIdInput = document.getElementById('update-id');
var newUsernameInput = document.getElementById('new-username');
var newNomInput = document.getElementById('new-nom');
var newCognomInput = document.getElementById('new-cognom');
var newNivellSelect = document.getElementById('new-nivell');
var updateUserBtn = document.getElementById('update-user-btn');

var deleteIdInput = document.getElementById('delete-id');
var deleteUserBtn = document.getElementById('delete-user-btn');

// Afegir event listeners
getUsersBtn.addEventListener('click', getAllUsers);
createUserBtn.addEventListener('click', createUser);
updateUserBtn.addEventListener('click', updateUser);
deleteUserBtn.addEventListener('click', deleteUser);

// Funció per obtenir tots els usuaris
function getAllUsers() {
    fetch('http://a25hugberbat.dam.inspedralbes.cat/api.php/records/users') // Reemplaça amb el teu endpoint de l'API
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            // Crear una cadena HTML
            var htmlString = '';

            // Recórrer els usuaris i construir la cadena HTML
            for (var i = 0; i < data.records.length; i++) {
                var user = data.records[i];
                htmlString += "<div>ID: " + user.id + ", Username: " + user.username + ", Nom: " + user.nom + " " + user.cognom + ", Nivell: " + user.nivell + "</div>";
            }

            // Injectar el HTML al div de resultats
            resultsDiv.innerHTML = htmlString;
        })
        .catch(function(error) {
            console.error('Error en obtenir els usuaris:', error);
        });
}

// Funció per crear un nou usuari
function createUser() {
    var userData = {
        username: usernameInput.value,
        nom: nomInput.value,
        cognom: cognomInput.value,
        nivell: nivellSelect.value
    };

    fetch('http://a25hugberbat.dam.inspedralbes.cat/api.php/records/users', { // Reemplaça amb el teu endpoint de l'API
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        alert('Usuari creat amb èxit!');
        getAllUsers();
    })
    .catch(function(error) {
        console.error('Error en crear l\'usuari:', error);
    });
}

// Funció per actualitzar un usuari
function updateUser() {
    var updatedData = {
        username: newUsernameInput.value,
        nom: newNomInput.value,
        cognom: newCognomInput.value,
        nivell: newNivellSelect.value
    };

    var idToUpdate = updateIdInput.value;

    fetch('http://a25hugberbat.dam.inspedralbes.cat/api.php/records/users/' + idToUpdate, { // Reemplaça amb el teu endpoint de l'API
        method:'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedData)
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        alert('Usuari actualitzat amb èxit!');
        getAllUsers();
    })
    .catch(function(error) {
        console.error('Error en actualitzar l\'usuari:', error);
    });
}

// Funció per esborrar un usuari
function deleteUser() {
    var idToDelete = deleteIdInput.value;

    fetch('http://a25hugberbat.dam.inspedralbes.cat/api.php/records/users/' + idToDelete, { // Reemplaça amb el teu endpoint de l'API
        method:'DELETE'
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        alert('Usuari esborrat amb èxit!');
        getAllUsers();
    })
    .catch(function(error) {
        console.error('Error en esborrar l\'usuari:', error);
    });
}

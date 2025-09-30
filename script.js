const apiURL = "https://rickandmortyapi.com/api/character";

let allCharacters = []; // Para almacenar todos los personajes

function makeCard(character) {
    const { name, status, image } = character;
    const card = document.createElement("div");
    card.classList.add("card");
    card.style.width = "18rem";
    card.style.padding = "10px";
    card.innerHTML = `
        <img  src="${image}" alt="${name}" class="card-img-top">
        <div class="card-body">
            <h5 class="card-title">${name}</h5>
            <p class="card-text">Status: ${status}</p>
        </div>
    `;
    return card;
}

async function getCharacters() {
    try {
        const response = await fetch(apiURL);
        const { results } = await response.json();
        allCharacters = results; // Guardar todos los personajes
        renderCards(results); // Renderizar inicialmente
    } catch (error) {
        console.log(error);
    }
}

function renderCards(characters) {
    const cardsContainer = document.querySelector(".cards-container");
    cardsContainer.innerHTML = ""; // Limpiar el contenedor
    characters.forEach(character => {
        const card = makeCard(character);
        cardsContainer.appendChild(card);
    });
}

document.getElementById("searchInput").addEventListener("input", function (event) {
    const query = event.target.value.toLowerCase(); // Texto ingresado en minúsculas
    const filteredCharacters = allCharacters.filter(character =>
        character.name.toLowerCase().includes(query)
    );
    renderCards(filteredCharacters); // Renderizar los personajes filtrados
});

getCharacters();
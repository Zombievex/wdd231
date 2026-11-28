async function loadPlaces() {
    const response = await fetch("data/discover.json");
    const places = await response.json();

    const container = document.querySelector("#places");

    places.discover.forEach(discover => {
        const card = document.createElement("section");
        card.classList.add("place-card");

        card.innerHTML = `
            <h2>${discover.name}</h2>
            <figure>
                <img src="images/${discover.image}" alt="${discover.name}" loading="lazy">
            </figure>
            <address>${discover.address}</address>
            <p>${discover.description}</p>
        `;

        container.appendChild(card);
    });
}

loadPlaces();

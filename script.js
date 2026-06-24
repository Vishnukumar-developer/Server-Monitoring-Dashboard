function updateServerData() {

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const cpu = Math.floor(Math.random() * 100);
        const ram = Math.floor(Math.random() * 100);
        const disk = Math.floor(Math.random() * 100);

        const paragraphs = card.querySelectorAll("p");

        paragraphs[0].innerHTML = `<strong>CPU Usage:</strong> ${cpu}%`;
        paragraphs[1].innerHTML = `<strong>RAM Usage:</strong> ${ram}%`;
        paragraphs[2].innerHTML = `<strong>Disk Usage:</strong> ${disk}%`;

    });

}

setInterval(updateServerData, 5000);
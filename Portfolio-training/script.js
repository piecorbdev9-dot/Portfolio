document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("nameInput");
    const btn = document.getElementById("saveBtn");
    const message = document.getElementById("message");

    //charger le nom sauvegardé
    const savedName = localStorage.getItem("name");
    if (savedName) {
        message.textContent = "Bienvenue " + savedName + "!";
    }

    btn.addEventListener("click", function () {
        const name = input.value.trim();

        if (name === "") {
            message.textContent = "Entre ton nom";
            return;
        }

        localStorage.setItem("name", name);
        message.textContent = "Nom enregistré: " + name;
        input.value = "";
    });
});
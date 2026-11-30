let images = [
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400",
    "https://placehold.co/600x400"
];

let testMode = false;

function updateCalendar() {
    let date = new Date();
    let today = 0;
    if (date.getMonth() === 11) {
        today = date.getDate();
    }

    if (testMode) {
        today = 25;
        document.getElementById("calendarMessage").textContent = "Testitila";
    } else if (today > 0) {
        document.getElementById("calendarMessage").textContent = "Voit avata luukut 1-" + Math.min(today, 25) + ".";
    } else {
        document.getElementById("calendarMessage").textContent = "Luukut avautuvat joulukuussa";
    }

    //luukkujen tila eg. onko avattavissa
    for (let day = 1; day <= 25; day++) {
        let door = document.getElementById("door" + day);

        if (day <= today) {
            door.disabled = false;
        } else {
            door.disabled = true;
            door.innerHTML = "";
            door.classList.remove("opened");
        }
    }
}

//luukkujen luonti
for (let day = 1; day <= 25; day++) {
    let door = document.createElement("button");
    door.className = "calendar-door";
    door.id = "door" + day;

    door.onclick = function () {
        if (door.classList.contains("opened")) {
            return;
        }

        let image = document.createElement("img");
        image.className = "door-image";
        image.src = images[day - 1];
        door.appendChild(image);
        door.classList.add("opened");
    };

    document.getElementById("calendarGrid").appendChild(door);
}

//testimoodin nappi
document.getElementById("testModeButton").onclick = function () {
    testMode = !testMode;

    if (testMode) {
        document.getElementById("testModeButton").textContent = "Poistu testitilasta";
    } else {
        document.getElementById("testModeButton").textContent = "Testitila";
    }

    updateCalendar();
};

updateCalendar();

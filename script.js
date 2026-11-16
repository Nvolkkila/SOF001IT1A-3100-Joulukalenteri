const doors = document.querySelectorAll(".door");
const message = document.querySelector(".message");

doors.forEach((door) => {
  door.addEventListener("click", () => {
    const day = door.dataset.day;
    door.classList.toggle("is-open");
    door.setAttribute("aria-label", `Luukku ${day}, avattu`);
    message.textContent = `Luukku ${day} on avattu. Hyvää joulunodotusta!`;
  });
});

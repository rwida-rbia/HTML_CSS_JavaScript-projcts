function darkkmode() {
    const circle = document.querySelector(".circle-dark");

    if (circle.classList.toggle("active")) {
        document.body.classList.add("black");
    } else {
        document.body.classList.remove("black");
    }
}
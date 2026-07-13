const items = document.querySelectorAll(".item");

items.forEach(data => {
    data.addEventListener("click", function () {

        if (data.classList.contains("active")) {
            data.classList.remove("active");
        } else {

            items.forEach(item => {
                item.classList.remove("active");
            });

            data.classList.add("active");
        }

    });
});

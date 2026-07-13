const kits = ["crash", "kick", "snare", "tom"];
let containerEl = document.querySelector(".container");


kits.forEach((item)=>{
    let button = document.createElement("button");
    button.classList.add("btn");
    button.textContent = item;
    button.style.backgroundImage = "url(images/" + item + ".png)";
    containerEl.appendChild(button);
    let audio = document.createElement("audio");
    audio.src = "sounds/" + item + ".mp3";
    containerEl.appendChild(audio);
    button.addEventListener('click', () =>{
    audio.play();
        
    });
});

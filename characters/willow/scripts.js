// this is gonna be really experimental, and i might not even keep it: 
// i always use the animalese.js demo for my animated videos for my characters,
// so why not try and use it here?
import { animalese, playSound } from "https://esm.sh/gh/jeff-hykin/animalese@1.0.1.0/animalese.js";


// it's probably not worth it to make a whole other logs file like with devlogs
const dialogues = [
    {label: "favorite song?", text: `Goodbye by Paul McCarteny... What? It was written for Mary Hopkin? I don't care, Paul still wrote it!`},
    {label: "why are you working at a record store?", text: "Never went to college, and I'll die before I work at Milo's... no offense to Aly, of course."},
    {label: "favorite quote?", text: "I got blisters on my fingers! ...get it? Ringo Starr? Bah, you don't know anything."}
];

const textbox = document.getElementById("dialogue_text");
const buttonarray = document.querySelector(".button_array");
let typing_timer;

const sprite = document.querySelector(".sprite")

function typetext(text) {
    clearInterval(typing_timer);
    textbox.textContent = "";
    let i = 0;

    typing_timer = setInterval(() => {
        textbox.textContent += text.charAt(i);

        playSound(text.charAt(i), { pitch: 0.9 }).then(() => {
            console.log("Finished speaking");
        });

        i++;
        if (i % 5 == 0){
            sprite.src = "assets/speak.png";
        } else {
            sprite.src = "assets/idle.png";
        }


        if (i>=text.length){
            clearInterval(typing_timer); 
            sprite.src = "assets/idle.png";
        }
    }, 40);
}

// actually making the buttons for every entry made in dialogues
new Image().src = "assets/speak.png";

for (const line of dialogues) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = line.label;
    button.addEventListener("click", () => typetext(line.text));
    buttonarray.appendChild(button);
}

const button = document.createElement("button");
button.type = "button";
button.textContent = "return to character selection";
button.addEventListener("click", () => {
    window.location.href = "/characters/";
});
buttonarray.appendChild(button);
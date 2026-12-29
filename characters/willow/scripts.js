// this is gonna be really experimental, and i might not even keep it: 
// i always use the animalese.js demo for my animated videos for my characters,
// so why not try and use it here?
import { animalese } from "https://esm.sh/gh/jeff-hykin/animalese@1.0.1.0/animalese.js";


// it's probably not worth it to make a whole other logs file like with devlogs
const dialogues = [
    {label: "favorite song?", text: `Goodbye by Paul McCarteny... What? It was written for Mary Hopkin? I don't care, Paul still wrote it!`},
    {label: "why are you working at a record store?", text: "Never went to college, and I'll die before I work at a burger shack like Milo's... no offense to Aly, of course."},
    {label: "favorite quote?", text: "I got blisters on my fingers! ...get it? Ringo Starr? Bah, you don't know anything."}
];

const textbox = document.getElementById("dialogue_text");
const buttonarray = document.querySelector(".button_array");

const sprite = document.querySelector(".sprite")

let typing_timer = null;
let current_audio = null;

const VOICE_VOLUME = 0.15;
const VOICE_PITCH = 0.9;

function stopSpeech() {
    clearInterval(typing_timer);
    typing_timer = null;

    if (current_audio) {
        current_audio.pause();
        current_audio.currentTime = 0;
        current_audio = null;
    }

    sprite.src = "assets/idle.png";
}

async function typetext(text) {
    stopSpeech();

    textbox.textContent = "";

    // generates the entire sentence as one audio file instead of trying to do it letter by letter
    const audio_data = animalese(text, true, VOICE_PITCH); // second param is shortened words

    const audio = new Audio(audio_data.dataURI);
    audio.volume = VOICE_VOLUME;

    current_audio = audio;

    // nested functions? unheard of
    // helper function for swapping sprites
    let last_sprite = "";
    function setSprite(src) {
        if (last_sprite !== src) {
            sprite.src = src;
            last_sprite = src;
        }
    }

    audio.onended = () => {
        if (current_audio !== audio) return;

        clearInterval(typing_timer);
        typing_timer = null;

        textbox.textContent = text;
        setSprite("assets/idle.png");

        current_audio = null;
    };

    try {
        await audio.play();
    } catch (error) {
        if (current_audio !== audio) return;

        console.warn("animalese playback failed:", error);

        textbox.textContent = text;
        stopSpeech();
        return;
    }

    if (current_audio !== audio) return;

    // sync text with audio playback
    typing_timer = setInterval(() => {
        const progress = audio.currentTime / audio.duration;

        const char_index = Math.min(text.length, Math.floor(progress * text.length) + 1);

        textbox.textContent = text.slice(0, char_index);

        const current_char = text.charAt(char_index - 1);

        if (/[a-z]/i.test(current_char)) {
            setSprite("assets/speak.png");
        } else {
            setSprite("assets/idle.png");
        }
    }, 20);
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
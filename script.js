
const msg = new SpeechSynthesisUtterance();

let voices = [];

const voicesDropdown = document.querySelector('[name="voice"]');
const options = document.querySelectorAll('[type="range"], [name="text"]');
const speakButton = document.querySelector('#speak');
const stopButton = document.querySelector('#stop');

// Load available voices
function populateVoices() {

    voices = speechSynthesis.getVoices();

    voicesDropdown.innerHTML = "";

    // Check if voices are available
    if (voices.length === 0) {

        const option = document.createElement("option");

        option.value = "";
        option.textContent = "No voices available";

        voicesDropdown.appendChild(option);

        return;
    }

    // Add voices to dropdown
    voices.forEach((voice, index) => {

        const option = document.createElement("option");

        option.value = index;
        option.textContent = voice.name;

        voicesDropdown.appendChild(option);

    });
}

// Load voices initially
populateVoices();

// Load voices when they become available
speechSynthesis.onvoiceschanged = populateVoices;


// Change selected voice
function setVoice() {

    msg.voice = voices[voicesDropdown.value];

    if (speechSynthesis.speaking) {
        toggle();
    }

}

voicesDropdown.addEventListener("change", setVoice);


// Update rate and pitch
function setOption() {

    msg[this.name] = Number(this.value);

}

options.forEach(option => {

    option.addEventListener("change", setOption);

});


// Speak function
function toggle() {

    const text = document.querySelector('[name="text"]').value.trim();

    if (text === "") {

        alert("Please enter some text!");

        return;
    }

    if (voices.length === 0) {

        alert("No voices available!");

        return;
    }

    speechSynthesis.cancel();

    msg.text = text;

    msg.rate = Number(document.querySelector('[name="rate"]').value);

    msg.pitch = Number(document.querySelector('[name="pitch"]').value);

    msg.voice = voices[voicesDropdown.value];

    speechSynthesis.speak(msg);

}


// Speak button
speakButton.addEventListener("click", toggle);


// Stop button
stopButton.addEventListener("click", function() {

    speechSynthesis.cancel();

});



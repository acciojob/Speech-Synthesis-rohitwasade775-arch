
const msg = new SpeechSynthesisUtterance();
const synth = window.speechSynthesis;

let voices = [];

const voicesDropdown = document.querySelector('[name="voice"]');
const options = document.querySelectorAll('[type="range"], [name="text"]');
const speakButton = document.querySelector('#speak');
const stopButton = document.querySelector('#stop');

msg.text = document.querySelector('[name="text"]').value;

// Populate voices
function populateVoices() {

    voices = synth.getVoices();

    voicesDropdown.innerHTML = "";

    if (voices.length === 0) {
        const option = document.createElement("option");
        option.value = "";
        option.textContent = "No voices available";
        voicesDropdown.appendChild(option);

        alert("No voices available");

        return;
    }

    const voiceOptions = voices
        .filter(voice => voice.lang.includes("en"))
        .map(voice => `<option value="${voice.name}">${voice.name} (${voice.lang})</option>`)
        .join("");

    voicesDropdown.innerHTML = voiceOptions;
}

// Set selected voice
function setVoice() {

    msg.voice = voices.find(voice => voice.name === this.value);

    toggle();
}

// Start or stop speech
function toggle(startOver = true) {

    synth.cancel();

    if (startOver) {
        msg.text = document.querySelector('[name="text"]').value;

        if (msg.text.trim() === "") {
            alert("Please enter some text");
            return;
        }

        if (voices.length === 0) {
            alert("No voices available");
            return;
        }

        synth.speak(msg);
    }
}

// Update rate and pitch
function setOption() {

    msg[this.name] = Number(this.value);

    toggle();
}

// Listen for voice changes
synth.addEventListener('voiceschanged', populateVoices);

// Load voices
populateVoices();

// Event listeners
voicesDropdown.addEventListener('change', setVoice);

options.forEach(option =>
    option.addEventListener('change', setOption)
);

speakButton.addEventListener('click', toggle);

stopButton.addEventListener('click', () => toggle(false));



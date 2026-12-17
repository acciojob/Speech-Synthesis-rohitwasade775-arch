// Your script here.
// Load available voices
function populateVoices() {
    voices = speechSynthesis.getVoices();

    voicesDropdown.innerHTML = "";

    voices.forEach((voice, index) => {
        const option = document.createElement("option");

        option.value = index;
        option.textContent = voice.name;

        voicesDropdown.appendChild(option);
    });
}

// Load voices
populateVoices();

speechSynthesis.onvoiceschanged = populateVoices;


// Set voice
function setVoice() {
    msg.voice = voices[voicesDropdown.value];
    toggle();
}

voicesDropdown.addEventListener("change", setVoice);


// Set rate and pitch
function setOption() {
    msg[this.name] = this.value;
    toggle();
}

options.forEach(option => {
    option.addEventListener("change", setOption);
});


// Speak function
function toggle(startOver = true) {

    speechSynthesis.cancel();

    if (startOver) {
        msg.text = document.querySelector('[name="text"]').value;
        speechSynthesis.speak(msg);
    }
}


// Speak button
speakButton.addEventListener("click", function() {

    const text = document.querySelector('[name="text"]').value.trim();

    if (text === "") {
        alert("Please enter some text");
        return;
    }

    if (voices.length === 0) {
        alert("No voices available");
        return;
    }

    toggle();
});


// Stop button
stopButton.addEventListener("click", function() {
    speechSynthesis.cancel();
});


// Load available voices
function populateVoices() {
    voices = speechSynthesis.getVoices();

    voicesDropdown.innerHTML = "";

    voices.forEach((voice, index) => {
        const option = document.createElement("option");

        option.value = index;
        option.textContent = voice.name;

        voicesDropdown.appendChild(option);
    });
}

// Load voices
populateVoices();

speechSynthesis.onvoiceschanged = populateVoices;


// Set voice
function setVoice() {
    msg.voice = voices[voicesDropdown.value];
    toggle();
}

voicesDropdown.addEventListener("change", setVoice);


// Set rate and pitch
function setOption() {
    msg[this.name] = this.value;
    toggle();
}

options.forEach(option => {
    option.addEventListener("change", setOption);
});


// Speak function
function toggle(startOver = true) {

    speechSynthesis.cancel();

    if (startOver) {
        msg.text = document.querySelector('[name="text"]').value;
        speechSynthesis.speak(msg);
    }
}


// Speak button
speakButton.addEventListener("click", function() {

    const text = document.querySelector('[name="text"]').value.trim();

    if (text === "") {
        alert("Please enter some text");
        return;
    }

    if (voices.length === 0) {
        alert("No voices available");
        return;
    }

    toggle();
});


// Stop button
stopButton.addEventListener("click", function() {
    speechSynthesis.cancel();
});


let display = document.getElementById('display');

// नंबर या ऑपरेटर स्क्रीन पर जोड़ने के लिए
function appendValue(value) {
    display.value += value;
}

// पूरी स्क्रीन साफ़ (Clear) करने के लिए
function clearDisplay() {
    display.value = '';
}

// आखिरी अक्षर मिटाने (Delete) के लिए
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// हिसाब (Calculation) करने के लिए
function calculateResult() {
    try {
        if (display.value !== '') {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = 'Error';
    }
}

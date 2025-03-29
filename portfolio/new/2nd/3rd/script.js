// Initialize profit and loss values
let profit = 0;
let loss = 0;
let shopkeeperSpeechIndex = 0;

const speechLines = [
    "Hello! Welcome to our store!",
    "We have a wide variety of items!",
    "Check out the fruits and vegetables!",
    "Don't forget to grab some dairy!",
    "Let me know if you need help with anything!",
];

// Function to update the profit and loss
function updateProfitLoss() {
    // Randomize profit and loss for demonstration
    profit = Math.floor(Math.random() * 1000);
    loss = Math.floor(Math.random() * 500);

    // Update the DOM elements with new values
    document.getElementById('profit').textContent = `$${profit}`;
    document.getElementById('loss').textContent = `$${loss}`;
    document.getElementById('net').textContent = `$${profit - loss}`;
}

// Function to update the shopkeeper's speech bubble
function updateSpeech() {
    // Show the speech bubble
    const speechBubble = document.getElementById('shopkeeperSpeech');
    speechBubble.style.display = "block";
    speechBubble.textContent = speechLines[shopkeeperSpeechIndex];

    // Update the speech index
    shopkeeperSpeechIndex = (shopkeeperSpeechIndex + 1) % speechLines.length;

    // Hide speech bubble after 4 seconds
    setTimeout(() => {
        speechBubble.style.display = "none";
    }, 4000);
}

// Event listener for the update stats button
document.getElementById('updateStats').addEventListener('click', () => {
    updateProfitLoss();
    updateSpeech();
});

// Initial speech bubble and stats
updateSpeech();

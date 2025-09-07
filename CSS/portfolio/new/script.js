// Setup the guide steps
const guideContainer = document.getElementById('guide');
const guideText = document.getElementById('guide-text');
const nextStepButton = document.getElementById('next-step');
let currentStep = 0;

const guideSteps = [
    { message: 'Welcome to my portfolio! Let me show you around.' },
    { message: 'This is the About Me section, where you can learn more about my background.' },
    { message: 'Here are my projects. Feel free to explore them and view them on GitHub.' },
    { message: 'Finally, here’s the Contact section where you can reach out to me!' },
    { message: 'That’s all! Hope you enjoy the tour of my portfolio.' }
];

// Show the first guide message
function showGuide() {
    guideContainer.style.display = 'block';
    guideText.textContent = guideSteps[currentStep].message;
}

function nextStep() {
    currentStep++;
    if (currentStep < guideSteps.length) {
        guideText.textContent = guideSteps[currentStep].message;
    } else {
        guideContainer.style.display = 'none'; // End of the guide
    }
}

// Scroll detection to trigger next steps
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        showGuide();
    }
});

nextStepButton.addEventListener('click', nextStep);


let steps = [
    "Think of any number.",
    "Multiply it by 3.",
    "Add 6 to the result.",
    "Divide the result by 3.",
    "Subtract the original number.",
    "Your final number is 2 🎯"
];

let position = 0;

function showNext() {
    document.getElementById("display").innerText = steps[position];
    position++;

    if (position === steps.length) {
        position = 0;
    }
}
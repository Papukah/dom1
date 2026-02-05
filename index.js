//challenge 2
const list = document.getElementById('myList');
for (let i = 1; i <= 5; i++) {

    const listItem = document.createElement('li');

    listItem.textContent = '67';

    list.appendChild(listItem);
}
//Dark Mode Toggle
const btn = document.getElementById('modeBtn');

btn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
});
//Input Mirror
const showButton = document.getElementById('showBtn');
const inputField = document.getElementById('myInput');
const resultDisplay = document.getElementById('result');

showButton.addEventListener('click', function() {
    const text = inputField.value

    if (text === "") {
        alert("search");
    } else {
        resultDisplay.innerText = text;
    }
});


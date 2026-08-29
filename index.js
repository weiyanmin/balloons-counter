let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0
let entries = 0
let people = []
let groupEl = document.getElementById("group-el")

function increment() {
    count += 1
    countEl.textContent = count
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    entries += 1
    people.push(count);
    max = Math.max(...people)
    groupEl.innerText = max
    countEl.textContent = 0
    count = 0

}



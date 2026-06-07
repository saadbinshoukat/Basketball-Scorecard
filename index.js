let counterEl = document.getElementById("counter")

let count = 0
function incrementCounter1() {
    count += 1
    counterEl.textContent = count
}

function incrementCounter2() {
    count += 2
    counterEl.textContent = count
}

function incrementCounter3() {
    count += 3
    counterEl.textContent = count
}

function reset() {
    counterEl.textContent = 0
    count = 0
}

let ctrEl = document.getElementById("counter1")

let count1 = 0

function increment1() {
    count1 += 1
    ctrEl.textContent = count1
}

function increment2() {
    count1 += 2
    ctrEl.textContent = count1
}

function increment3() {
    count1 += 3
    ctrEl.textContent = count1
}

function reset() {
    counterEl.textContent = 0
    ctrEl.textContent = 0
    count = 0
    count1 = 0
}
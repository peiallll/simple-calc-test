let resultEl = document.getElementById("result-el")
let alertEl = document.getElementById("alert-el")

function getInputs() {
    const num1 = parseInt(document.getElementById("input-num1-el").value)
    const num2 = parseInt(document.getElementById("input-num2-el").value)
    return { num1, num2 }
}


function isBlank(num1, num2) {
    if (isNaN(num1) || isNaN(num2)) {
        alertEl.textContent = "You left a field blank."
        return true
    } else {
        alertEl.textContent = ""
        return false
    }
}


function add() {
    const { num1, num2 } = getInputs()

    if (isBlank(num1,num2)) {
        return;
    }
    
    const finalResult = num1 + num2;
    resultEl.textContent = `Result: ${finalResult}`    
}

function subtract() {
    const { num1, num2 } = getInputs()

    if (isBlank(num1,num2)) {
        return;
    }
    const finalResult = num1 - num2;
    resultEl.textContent = `Result: ${finalResult}`   
}

function divide() {
    const { num1, num2 } = getInputs()

    if (isBlank(num1, num2)) {
        return;
    }
    if (num2 === 0) {
        alertEl.textContent = "Can't divide by zero."
        return;
    }
    const finalResult = num1 / num2
    resultEl.textContent = `Result: ${finalResult}`
    alertEl.textContent = ''       
}

function multiply() {
    const { num1, num2 } = getInputs()

    if (isBlank(num1, num2)) {
        return;
    }
    const finalResult = num1 * num2
    resultEl.textContent = `Result: ${finalResult}`   
}
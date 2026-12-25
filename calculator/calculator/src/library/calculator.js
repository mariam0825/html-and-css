class Calculator {

    add(numberOne, numberTwo) {
        return numberOne + numberTwo;
    }

    multiply(firstNumber, secondNumber) {
        return firstNumber * secondNumber;
    }

    subtraction(valueOne, valueTwo) {
        return valueOne - valueTwo;
    }

    division(digitOne, digitTwo) {
        if (digitTwo === 0) {
            return "Cannot divide by zero";
        }

        return digitOne / digitTwo;
    }

}

export default Calculator;

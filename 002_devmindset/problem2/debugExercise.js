//Function to calculate factorial of a number
function factorial(n) {
    if (n < 0) {
        return "Error: Factorial of a negative number is undefined.";
    }
    if (n == 0 || n == 1)
        return 1;
    return n * factorial(n - 1);
}

console.log(factorial(5)); //Expected output: 120
console.log(factorial(0)); //Expected output: 1
console.log(factorial(3));
console.log(factorial(7));
console.log(factorial(10));
console.log(factorial(-1)); //Expected behavior: Handle negative input

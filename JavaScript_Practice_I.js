// JavaScript Practice - I
// Control Structures in JavaScript
// Run one exercise at a time by removing // from its function call at the bottom.

// Exercise 1: Number Checker
function exercise1() {
    let num = Number(prompt("Enter a number:"));
    if (num > 0) {
        console.log("The number is positive.");
    } else if (num < 0) {
        console.log("The number is negative.");
    } else {
        console.log("The number is zero.");
    }
}

// Exercise 2: Multiplication Table
function exercise2() {
    let num = Number(prompt("Enter a number:"));
    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}

// Exercise 3: Number Guessing Game
function exercise3() {
    let systemNumber = Math.floor(Math.random() * 10) + 1;
    let userNumber;
    do {
        userNumber = Number(prompt("Guess the number from 1 to 10:"));
        if (userNumber < systemNumber) {
            console.log("Too low! Try again.");
        } else if (userNumber > systemNumber) {
            console.log("Too high! Try again.");
        }
    } while (userNumber != systemNumber);
    console.log("Correct! You guessed the number.");
}

// Exercise 4: Print Even Numbers
function exercise4() {
    for (let i = 1; i <= 20; i++) {
        if (i % 2 == 0) {
            console.log(i);
        }
    }
}

// Exercise 5: Sum of Digits
function exercise5() {
    let num = Math.abs(parseInt(prompt("Enter a number:")));
    let sum = 0;
    do {
        let digit = num % 10;
        sum = sum + digit;
        num = Math.floor(num / 10);
    } while (num > 0);
    console.log("Sum of digits: " + sum);
}

// Exercise 6: FizzBuzz
function exercise6() {
    for (let i = 1; i <= 50; i++) {
        if (i % 3 == 0 && i % 5 == 0) {
            console.log("FizzBuzz");
        } else if (i % 3 == 0) {
            console.log("Fizz");
        } else if (i % 5 == 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}

// Exercise 7: Prime Number Checker
function exercise7() {
    let num = parseInt(prompt("Enter a number:"));
    let prime = true;
    if (num <= 1) {
        prime = false;
    } else {
        for (let i = 2; i < num; i++) {
            if (num % i == 0) {
                prime = false;
                break;
            }
        }
    }
    if (prime) {
        console.log(num + " is a prime number.");
    } else {
        console.log(num + " is not a prime number.");
    }
}

// Exercise 8: Star Pattern
function exercise8() {
    for (let i = 1; i <= 5; i++) {
        let pattern = "";
        for (let j = 1; j <= i; j++) {
            pattern = pattern + "*";
        }
        console.log(pattern);
    }
}

// Exercise 9: Largest of Three Numbers
function exercise9() {
    let a = Number(prompt("Enter first number:"));
    let b = Number(prompt("Enter second number:"));
    let c = Number(prompt("Enter third number:"));
    let largest;
    if (a >= b && a >= c) {
        largest = a;
    } else if (b >= a && b >= c) {
        largest = b;
    } else {
        largest = c;
    }
    console.log("The largest number is " + largest);
}

// Exercise 10: Palindrome Checker
function exercise10() {
    let str = prompt("Enter a string:");
    let reverse = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reverse = reverse + str[i];
    }
    if (str.toLowerCase() == reverse.toLowerCase()) {
        console.log(str + " is a palindrome.");
    } else {
        console.log(str + " is not a palindrome.");
    }
}

// Exercise 11: Count Vowels and Consonants
function exercise11() {
    let str = prompt("Enter a string:").toLowerCase();
    let vowels = 0;
    let consonants = 0;
    for (let i = 0; i < str.length; i++) {
        let ch = str[i];
        if (ch >= "a" && ch <= "z") {
            if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u") {
                vowels++;
            } else {
                consonants++;
            }
        }
    }
    console.log("Vowels: " + vowels);
    console.log("Consonants: " + consonants);
}

// Exercise 12: Reverse a Number
function exercise12() {
    let num = parseInt(prompt("Enter a number:"));
    let temp = Math.abs(num);
    let reverse = 0;
    while (temp > 0) {
        let digit = temp % 10;
        reverse = reverse * 10 + digit;
        temp = Math.floor(temp / 10);
    }
    if (num < 0) {
        reverse = -reverse;
    }
    console.log("Reversed number: " + reverse);
}

// Exercise 13: Sum of Odd and Even Numbers
function exercise13() {
    let evenSum = 0;
    let oddSum = 0;
    for (let i = 1; i <= 100; i++) {
        if (i % 2 == 0) {
            evenSum = evenSum + i;
        } else {
            oddSum = oddSum + i;
        }
    }
    console.log("Sum of even numbers: " + evenSum);
    console.log("Sum of odd numbers: " + oddSum);
}

// Exercise 14: Factorial Using while Loop
function exercise14() {
    let num = parseInt(prompt("Enter a number:"));
    let fact = 1;
    let i = 1;
    if (num < 0) {
        console.log("Factorial is not defined for negative numbers.");
    } else {
        while (i <= num) {
            fact = fact * i;
            i++;
        }
        console.log("Factorial of " + num + ": " + fact);
    }
}

// Exercise 15: Average of N Numbers
function exercise15() {
    let n = parseInt(prompt("How many numbers?"));
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        let num = Number(prompt("Enter number " + i + ":"));
        sum = sum + num;
    }
    console.log("Sum: " + sum);
    console.log("Average: " + (sum / n));
}

// Exercise 16: Leap Year Checker
function exercise16() {
    let year = parseInt(prompt("Enter a year:"));
    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
        console.log(year + " is a leap year.");
    } else {
        console.log(year + " is not a leap year.");
    }
}

// Exercise 17: Find Divisors of a Number
function exercise17() {
    let num = parseInt(prompt("Enter a number:"));
    let divisors = "";
    for (let i = 1; i <= num; i++) {
        if (num % i == 0) {
            divisors = divisors + i + " ";
        }
    }
    console.log("Divisors of " + num + ": " + divisors);
}

// Exercise 18: Fibonacci Sequence
function exercise18() {
    let n = parseInt(prompt("How many terms?"));
    let a = 0;
    let b = 1;
    let result = "";
    for (let i = 1; i <= n; i++) {
        result = result + a + " ";
        let next = a + b;
        a = b;
        b = next;
    }
    console.log("Fibonacci sequence: " + result);
}

// Exercise 19: Armstrong Number Checker
function exercise19() {
    let num = parseInt(prompt("Enter a number:"));
    let temp = num;
    let digits = num.toString().length;
    let sum = 0;
    while (temp > 0) {
        let digit = temp % 10;
        sum = sum + Math.pow(digit, digits);
        temp = Math.floor(temp / 10);
    }
    if (sum == num) {
        console.log(num + " is an Armstrong number.");
    } else {
        console.log(num + " is not an Armstrong number.");
    }
}

// Exercise 20: Number Pyramid
function exercise20() {
    let rows = 5;
    for (let i = 1; i <= rows; i++) {
        let line = "";
        for (let space = 1; space <= rows - i; space++) {
            line = line + " ";
        }
        for (let j = 1; j <= i; j++) {
            line = line + j;
        }
        for (let j = i - 1; j >= 1; j--) {
            line = line + j;
        }
        console.log(line);
    }
}

// Run one exercise at a time. Remove // from the required line.
// exercise1();
// exercise2();
// exercise3();
// exercise4();
// exercise5();
// exercise6();
// exercise7();
// exercise8();
// exercise9();
// exercise10();
// exercise11();
// exercise12();
// exercise13();
// exercise14();
// exercise15();
// exercise16();
// exercise17();
// exercise18();
// exercise19();
// exercise20();

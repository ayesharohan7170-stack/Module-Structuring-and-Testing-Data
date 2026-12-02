const minimum = 1;
const maximum = 100;



// In this exercise, you will need to work out what num represents?
// Try breaking down the expression and using documentation to explain what it means
// It will help to think about the order in which expressions are evaluated
// Try logging the value of num and running the program several times to build an idea of what the program is doing
const num = Math.floor(Math.random() * (maximum - minimum + 1)) + minimum
console.log(num)
// Math.random() is used when you want JavaScript to pick a random number for you.
// calculates how many whole numbers
// are in the range, including both the minimum and maximum.
//  Math.floor() rounds down to a whole number.

// What does Math.random() return?
// it will generate a random decimal number between 0 and 1.

// Why do we multiply by (maximum - minimum + 1)?
// we used it for to stretch the random decimal to cover all 100 possible 
// numbers (0 up to 99.99...).then we get more possibilities.

// What does Math.floor() do?
// it rounds a number down to the nearest whole number.for example it we have 5.5
// it will make it to 5.we use it bcz

// Why do we add minimum at the end?
// o shift the range so it starts at 1 instead of 0.

// What would happen if we removed +1 from the formula?
// Without +1, the maximum number will not be included.


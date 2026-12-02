let firstName = "Creola";
let middleName = "Katherine";
let lastName = "Johnson";

// Declare a variable called initials that stores the first character of each string.
// This should produce the string "CKJ", but you must not write the characters C, K, or J in the code of your solution.

let initials = firstName.charAt(0) + middleName.charAt(0) + lastName.charAt(0);
console.log(initials);

// https://www.google.com/search?q=get+first+character+of+string+mdn

// charAt(0) returns C from "Creula" because we need C .
// if we use char(1) it will display "r".
// the "+" operator is adding the characters together.  
// it will display nothing for middleName.charAt(0) .or maybe we don't apply anything on it.


// What does charAt(0) return, and why do we use index 0?
// charAt(0)returns the the letter C .and we are using index (0)bcz we need the
// first letter from the first name and the index starts from 0.

// What would happen if you used charAt(1) instead?
// so we start the index from 0 and then 1 so it will display r from "Cruela"
// and the  a from "Katherine" and o from "Johnson".

// What does the + operator do when combining these three characters?
//  it adds all the character together.

// What happens if the middle name is an empty string?
// it will return nothing bcz there is no first letter so it will simply be CJ.
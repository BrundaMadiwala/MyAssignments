/* Write a JavaScript function named isOddOrEven that takes an integer as input and returns Odd if the
number is odd and "Even" if the number is even. */

function isOddOrEven (num) {
 if(num%2===0){
 console.log(num + " is even");
}
 else {
 console.log(num + " is odd");
}
}

isOddOrEven(20); //output: 20 is even
isOddOrEven(7);  //output: 7 is odd
isOddOrEven(98); //output: 98 is even

/* Declare variables using `let` for different data types in JavaScript, and verify their types using `typeof`,
including an uninitialized variable. */

//string
let userName = 'Brunda';
console.log(userName);       //output: Brunda
console.log(typeof userName); //output: string
console.log(typeof userName, userName); //output: string Brunda

let organization 
organization= 'Test company'
console.log(typeof organization, organization); //output: string Test company

//number
let contactNumber = 9376765567
contactNumber = 1234567890
console.log(typeof contactNumber, contactNumber) //output: number 1234567890

//boolean
let knowsAutomation = true
let paymentcompleted = false
console.log(typeof knowsAutomation, knowsAutomation); //output: boolean true
console.log(typeof paymentcompleted, paymentcompleted); //output: boolean false

//undefined
let usesplaywwright
console.log(typeof usesplaywwright, usesplaywwright); //output: undefined undefined

//null
let middlename = null;
console.log(typeof middlename, middlename); //output: object null

const pan = 'ABCDEFG12G'
console.log(typeof pan,pan) //output: string ABCDEFG12G

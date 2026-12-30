/* Declare a global variable and shadow it inside a function using both `var` and `let` to see how they behave
differently when printed. */

let  browserVersion = "Chrome";

function getBrowserVersion(){
    if(browserVersion==="Chrome")
    {
        var browserVersion = "Edge";
    }
    console.log(browserVersion);
}
getBrowserVersion() //undefined

var  browserVersion1 = "Chrome"

function getBrowserVersion1(){
    if(browserVersion1==="Chrome")
    {
        let browserVersion1 = "Edge";
    }
    console.log(browserVersion1);

}
getBrowserVersion1() // chrome

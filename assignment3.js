 /* Create and call two JavaScript functions: `launchBrowser` with `if-else` for browser launch messages, and
`runTests` with `switch` for test type messages. */
 
 function launchBrowser (browserName){
    if(browserName === "Chrome"){
        console.log("Launching Chrome Browser"); 
    }else if (browserName === "Firefox"){
       console.log("Launching Firefox Browser"); 
    }else {
       console.log("Browser Not Supported"); 
    }
}

launchBrowser("Chrome"); //output: Launching Chrome Browser
launchBrowser("Firefox"); //output: Launching Firefox Browser
launchBrowser("Safari"); //output: Browser Not Supported


function runTests(testType){
    switch (testType){
    case "sanity":
    console.log("sanity");
    break;
    case "regression":
    console.log("regression");
    break;
    default:
    console.log("smoke"); 
}
}

runTests("regression"); //output: regression
runTests("sanity"); //output: sanity
runTests("default"); //output: smoke

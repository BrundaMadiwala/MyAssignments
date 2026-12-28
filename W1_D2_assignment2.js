function checkNumberType (num){
    if(num>0){
        console.log("Postive");
    }else if (num<0){
        console.log("Negative");
    }else {
        console.log("Zero");
    }
}

checkNumberType(10);  //output: Postive
checkNumberType(-2);  //output: Negative
checkNumberType(-12); //output: Negative
checkNumberType(0);   //output: Zero

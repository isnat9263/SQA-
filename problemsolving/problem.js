//factorials
/*function factorials(number){
    let result = 1;
    for(i=1;i<=number;i++){
        result = result * i;
    }
    console.log(`Factorilas of ${number} is : ${result}`);
}
factorials(5);*/
function factorials(number){
    let result = 1;
    for(i=number;i>0;i--){
        result = result * i;
    }
    console.log(`Factorilas of ${number} is : ${result}`);
}
factorials(6);
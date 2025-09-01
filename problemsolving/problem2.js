//fibonacci
/*function Fibonacci(number){
    let num1 = 0;
    let num2 = 1;
    for(i=1; i<=number ; i++){
        console.log(num1);
        let result = num1 + num2;
        num1=num2;
        num2=result;
    }
}
Fibonacci(7);*/
function Fibonacci(number){
    let series = [0,1];
    for(let i=2; i<=number ; i++){
        series[i] = series[i-1] + series[i-2];
        series.push(series[i]);
    }
    console.log(series);
}
Fibonacci(15);

function checkoddeven(number){
    if(number%2 == 0 && number>0){
    console.log(`${number} is an even number`)
    }else if (number%2 == 1 && number>0){
        console.log(`${number} is an odd number`)
    }else{
        console.log(`${number} is not valid number`)
    }
}
checkoddeven(3.36)
let n1=prompt("1-sonni kiriting")
let number1=+n1
let n2=prompt("2-sonni kiriting")
let number2=+n2
let n3=prompt("3-sonni kiriting")
let number3=+n3
function task(number1,number2,number3){
    if(number1>=number2 && number1>=number3 )
        {
    return number1
    }
    else if(number2>=number1 && number2>=number3){
    return number2
    }
    else {
    return number3
    }
}
console.log(task(number1,number2,number3))
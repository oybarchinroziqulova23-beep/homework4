let n1=prompt("1-sonni kiriting")
let num1=+n1
let n2=prompt("2-sonni kiriting")
let num2=+n2
function task(a,b){
    if(a>b){
        return `${a} ${b} dan katta`
    }
    else if(a<b){
        return `${b} ${a} dan katta`
    }
    else{
        return "Ikkisi teng"
    }
}
console.log(task(num1,num2))
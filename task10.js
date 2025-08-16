let t=prompt("internet tezligini kiting")
let nam=+t
function task(n){
    if(n>50 && n<=100){
        return "Internet o'rtacha"
    }
    else if( n<=50){
        return "Internet sekin"
    }
}
console.log(task(nam))
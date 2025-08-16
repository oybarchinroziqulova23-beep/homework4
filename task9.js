let t=prompt("namlik kiritilsin")
let nam=+t
function task(n){
    if(n>30 && n<=60){
        return "Havo qulay"
    }
    else if( n<=30){
        return "Havo quruq"
    }
}
console.log(task(nam))
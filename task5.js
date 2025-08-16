let b=prompt("Ballingizni kiriting")
let ball=+b
function task5(b){
    if(b>0 && b<=100){
        if(b>=90){
            return "A"
        }
        else if (b>=80 && b<90){
            return "B"
        }
        else if(b>=70 && b<80){
            return "C"
        }
        else if(b>=60 && b<70){
            return "D"
        }
        else{
            return "Siz yiqildingiz :("
        }
    }
    else{
        return "Bunday ball mavjud emas, men bilan hazillashma!"
    }
}
console.log(task5(ball))
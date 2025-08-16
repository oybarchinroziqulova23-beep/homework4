let a=prompt("Yoshingizni kiriting")
let age=+a
let name=prompt("avtomabile turini kiting")
function task(a){
    if(a>18){
        return "mmumkin"
    }
    else{
        return "mumkin emas"
    }
}
console.log("siz "+ name + " turdagi avtomabil haydashingiz "+task(age))
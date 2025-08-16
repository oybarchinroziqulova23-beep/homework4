let a=prompt("Yoshingizni kiriting")
let age=+a
function task3(a){
    if (a>=18){
        return "Siz voyaga yetgansiz :)"
    }
    else{
        return "Siz voyaga yetmagansiz :("
    }
}
console.log(task3(age))
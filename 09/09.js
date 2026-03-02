

//9
let cores = ["red", "green", "blue", "purple", "yellow"]
let contador = 0

document.addEventListener("keydown", function(){

    document.body.style.backgroundColor = cores[contador]
    contador++
    if (contador>=cores.length){
        contador=0
    }
})




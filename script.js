const red = document.getElementById("red")
const blue = document.getElementById("blue")
const green = document.getElementById("green")
const yellow = document.getElementById("yellow")


red.addEventListener("click", function(){
    document.body.style.backgroundColor = "red"
    document.getElementById("h1").style.color = "black"
})


blue.addEventListener("click", function(){
    document.body.style.backgroundColor = "blue"
    document.getElementById("h1").style.color = "white"
})


green.addEventListener("click", function(){
    document.body.style.backgroundColor = "green"
    document.getElementById("h1").style.color = "white"
})

yellow.addEventListener("click", function(){
    document.body.style.backgroundColor = "yellow"
    document.getElementById("h1").style.color = "black"
    
})
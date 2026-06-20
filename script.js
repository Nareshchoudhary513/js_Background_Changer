const buttons =document.querySelectorAll('.button')
const body = document.querySelector('body')

buttons.forEach(function(button) {
    // console.log(button);
    button.addEventListener('click' , function(e) {
        console.log(e);
        console.log(e.target);
        if (e.target.id === "green") {
            body.style.backgroundColor = "#065143"
        }
        else if(e.target.id === "blue") {
              body.style.backgroundColor = "#129490"
        }
        else if(e.target.id === "lightgreen") {
              body.style.backgroundColor = "#70B77E"
        }
        else if(e.target.id === "skin") {
              body.style.backgroundColor = "#E0A890"
        }
        else if(e.target.id === "pink") {
              body.style.backgroundColor = "#CE1483"
        }
    })
})


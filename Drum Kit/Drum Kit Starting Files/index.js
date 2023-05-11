
var numButtons = document.querySelectorAll(".drum").length;

for (var i = 0; i < numButtons; i++)
{
    document.querySelectorAll("button")[i].addEventListener("click",
        
    function()
    {  
        var currentButton = this.innerHTML;
        isClicked();
        makeSound(currentButton);
        buttonAnimation(currentButton);
    }
    
    );
}//end of for loop.

document.addEventListener("keydown", 
    
    function(event)
    {
        isClicked();
        makeSound(event.key);
        buttonAnimation(event.key);
    }
    
    );

function makeSound(key)
{
    switch (key)
    {
        case 'w':
        {
            var soundOfDrum = new Audio('sounds/tom-1.mp3');
            soundOfDrum.play();
            break;
        }
        case 'a':
        {
            var soundOfDrum = new Audio('sounds/tom-2.mp3');
            soundOfDrum.play();
            break;
        }
        case 's':
        {
            var soundOfDrum = new Audio('sounds/tom-3.mp3');
            soundOfDrum.play();
            break;
        }
        case 'd':
        {
            var soundOfDrum = new Audio('sounds/tom-4.mp3');
            soundOfDrum.play();
            break;
        }
        case 'j':
        {
            var soundOfDrum = new Audio('sounds/snare.mp3');
            soundOfDrum.play();
            break;
        }
        case 'k':
        {
            var soundOfDrum = new Audio('sounds/crash.mp3');
            soundOfDrum.play();
            break;
        }
        case 'l':
        {
            var soundOfDrum = new Audio('sounds/kick-bass.mp3');
            soundOfDrum.play();
            break;
        }
    }//end of switch statement.
}//end of makeSound function.

function isClicked()
{
    document.getElementById("instructions").innerText = "";
}

function buttonAnimation (btnClicked)
{
    var actBtn = document.querySelector("." + btnClicked);
    actBtn.classList.add("pressed");

    setTimeout(function()
    {
        actBtn.classList.remove("pressed")
    }
    , 100);
}
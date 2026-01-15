//code to make the app interactive
//javascript helps make the app funcitonal by creating the countdown

//assign the .wav file from Mixkit using the Audio() constructor passing the path
const bells = new Audio("./sounds/bells.wav"); 

//in JS, HTML elements need to be selected to be used
//so the document object's querySelector() method is used
//through class selectors like .btn-start and .minutes
const startBtn = document.querySelector(".btn-start");
const session = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds"); 

//instantiating my interval variable
let myInterval;

//state to define when the application is running, so timer progresses
//if already runnning user gets notified of the ongoing session
let state = true;

//the main functionality
const appTimer = () => {
    //grabs 25 in the session variable and converts it to a number 
    //assigned to sessionAmount
    const sessionAmount = Number.parseInt(session.textContent, 10);

    //if the state is true, converts time left to seconds
    //if false, alert users the session has already started,
    //preventing multiple calls to updateSeconds() 
    //and timer from counting at an irregular speed.
    if (state) {
        state = false;
        let totalSeconds = sessionAmount * 60;

        //defines updateSeconds fucntion to 
        const updateSeconds = () => {
            //decrease total seconds after each second
            totalSeconds--;
            
            //convert seconds into minutes and assign to minutesLeft
            let minutesLeft = Math.floor(totalSeconds / 60);
            // modulo operator ensures seconds are positie and between 0 and 59
            let secondsLeft = totalSeconds % 60;

            //check the seconds left
            //ensures a preceding 0 when seconds are below 10
            if (secondsLeft < 10) {
                seconds.textContent = "0" + secondsLeft;
            } else {
                //displays the current 2-digit value of seconds left
                seconds.textContent = secondsLeft;
            }
            // set textContent property of minutes from page to current value of minutes
            session.textContent = `${minutesLeft}`;

            //when timer reaches 0, play the bell sound and stop the timer
            // clearInterval turns off the updateSeconds
            if (minutesLeft === 0 && secondsLeft === 0) {
                bells.play();
                clearInterval(myInterval);
                state = true; //allows timer to restart
            }
        };
        //setInterval API to update seconds every 1000ms
        myInterval = setInterval(updateSeconds, 1000);
    } else {
        alert("Session has already started.");
    }
};

//adds an event listener to the start button so the user can start the timer
//it registers a mouse click event and triggers the appTimer() function
startBtn.addEventListener("click", appTimer);
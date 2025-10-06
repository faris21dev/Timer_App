const durationInput = document.querySelector('#duration');
const startButton = document.querySelector('#start');
const pauseButton = document.querySelector('#pause');

const circle = document.querySelector('circle');
const perimeter = circle.getAttribute('r') * 2 * Math.PI;
circle.setAttribute('stroke-dasharray', perimeter);

let duration;
const timer = new Timer(durationInput, startButton, pauseButton, {
    onStart(totlalDuration) {
        duration = totlalDuration;
    },
    onTick(timeRemaining) {
        circle.setAttribute('stroke-dashoffset', 
            perimeter * timeRemaining / duration - perimeter
        );

    },
    onComplete() {
        console.log('Timer is done!');
    }
});

// const printThis = function() {
//     console.log(this);
// }
// const colors = {
//     printColors: function() {
//         console.log(this);
//     }
// }

// const randomObject = {
//     a: 1,
// }

// randomObject.printThis = colors.printColors;
// randomObject.printThis();
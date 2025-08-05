'use strict';

// console.log(document.querySelector('.message').textContent);
// document.querySelector('.message').textContent = 'correct number!';

// document.querySelector('.label-score').textContent = 'myscore';

// document.querySelector('.label-highscore').textContent = 'higherScore';
// document.querySelector('.number').textContent = 20;
// document.querySelector('.score').textContent = 10;

let score = 20;
let secretnumber = Math.trunc(Math.random() * 20) + 1;
let higherScore = 0;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  //   console.log(document.querySelector('.guess').value);
  console.log(guess, typeof guess);

  //when no input
  if (!guess) {
    // document.querySelector('.message').textContent = 'no number';
    displayMessage('no number!!');
    //when player win
  } else if (guess === secretnumber) {
    // document.querySelector('.message').textContent = 'correct number!';
    displayMessage('correct number!!!');
    document.querySelector('.number').textContent = secretnumber;

    document.querySelector('body').style.backgroundColor = '#60b347';

    document.querySelector('.number').style.width = '30rem';

    if (score > higherScore) {
      higherScore = score;
      document.querySelector('.highscore').textContent = higherScore;
      //when guess is wrong
    }
  } else if (guess !== secretnumber) {
    if (score > 1) {
      document.querySelector('.message').textContent =
        guess > secretnumber ? 'too high!! ' : 'too low!!';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      //   document.querySelector('.message').textContent = 'you lost the game!';
      displayMessage('you lost the game!!');
      document.querySelector('.score').textContent = 0;
    }
  }

  //when number is high
  //   }
  //  else if (guess > secretnumber) {
  //     if (score > 1) {
  //       document.querySelector('.message').textContent = 'too high!';
  //       score--;
  //       document.querySelector('.score').textContent = score;
  //     } else {
  //       document.querySelector('.message').textContent = 'you lost the game!';
  //       document.querySelector('.score').textContent = 0;
  //     }
  //     //when number is low
  //   } else if (guess < secretnumber) {
  //     if (score > 1) {
  //       document.querySelector('.message').textContent = 'too low!';
  //       score--;
  //       document.querySelector('.score').textContent = score;
  //     } else {
  //       document.querySelector('.message').textContent = 'you lost the game!';
  //       document.querySelector('.score').textContent = 0;
  //     }
  //   }
});

document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  secretnumber = Math.trunc(Math.random() * 20) + 1;
  //   document.querySelector('.message').textContent = 'Start guessing...';
  displayMessage('start guessing...');
  document.querySelector('.score').textContent = score;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';

  document.querySelector('body').style.backgroundColor = '#222';

  document.querySelector('.number').style.width = '15rem';
});

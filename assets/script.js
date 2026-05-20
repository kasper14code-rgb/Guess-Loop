const answerNum = Math.floor(Math.random() * 10) + 1;
let counter = 0;
let score = 0;
let chances= 0;
const maxChance = 5 ; 
while(counter <5) {
    let guess = prompt("Guess the number.");
    chances++;
    if (guess == answerNum) {
        alert("Woohoo! That's the correct number. You got it in " + chances + " attempts");
        score = maxChance - counter + 1;
        alert("Your score: " + score);
        break;
    
    }
    else{
        alert("Try again")
    }
    counter += 1
}
if(counter ==5) {
    alert("Oops! Sorry, Only 5 tries. The number was " + answerNum);
}
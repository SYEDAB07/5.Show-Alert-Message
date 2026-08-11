function showHellowAlert () {
  alert("Hello!")
}

function showHowAreYouAlert () {
  alert("How are you?")
}

function showCustomAlert () {
  const userName = prompt("What is your name?", "Enter your name here");

  if (userName !== null && userName.trim() !== ""){
    alert(`Hello ${userName}! Nice to meet you`);
  } else if (userName !== null && userName.trim() === "") {
    alert(`You didn't enter a name, but that's okey`)
  } else {
    alert(`You cancelled the prompt. No name entered`)
  }
} 

function askForName () {
  const name = prompt("Please enter your name:", "Your name here");

  if (name !== null && name.trim() !== ""){
    alert(`Thanks ${name}! Your name has been saved.`);
  } else if (name !== null && name.trim() == ""){
    alert(`You didn't type anything`);
  } else {
    alert("You cancelled the prompt. Maybe next time!");
  }
}

function showConfirmExample () {

  const userConfirmed = confirm("Do you like JavaScript?");

  if (userConfirmed === true){
    alert("That's awesome, JavaScript is great")
  } else {
    alert("That's okay! You will learn to love it")
  }
}
function getBotResponse(input) {
    //rock paper scissors
    if (input == "rock") {
        return "paper";
    } else if (input == "paper") {
        return "scissors";
    } else if (input == "scissors") {
        return "rock";
    }

      //rock paper scissors
      if (input == "Lets Play") {
        return "Ok Boss";
    } else if (input == "paper") {
        return "scissors";   
    } else if (input == "paper") {
        return "scissors";
    } else if (input == "scissors") {
        return "rock";
    }

      //rock paper scissors
      if (input == "Good") {
        return "hoo thank you i feel over the moon!";
    } else if (input == "paper") {
        return "scissors";   
    } else if (input == "paper") {
        return "scissors";
    } else if (input == "scissors") {
        return "rock";
    }

      //rock paper scissors
    if (input == "good") {
        return "hoo thank you i feel over the moon!";
    } else if (input == "paper") {
        return "scissors";   
    } else if (input == "paper") {
        return "scissors";
    } else if (input == "scissors") {
        return "rock";
    }

    // Simple responses
    if (input == "hello") {
        return "Hello there!";
    } else if (input == "goodbye") {
        return "Talk to you later!";
    } else {
        return "Try asking something else!";
    }
}
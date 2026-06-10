// Even or Odd checker
function evenOdd(number){
    if(number % 2 === 0){
        return console.log(`${number} is an even number`)
    }
    else {
        return console.log(`${number} is an odd number.`)
    }
}

// Multiplication table

function Multiplication(number){
    for (let i = 0; i < 10; i++){
        console.log(`${number} x ${i+1} = ${number*(i+1)}`)
    }
}

// FizzBuzz
function Fizzbuzz(){
    for(let i = 1; i <= 20; i++){
        if(i % 3 === 0 && i % 5 === 0){
            console.log("FizzBuzz")
        }
        else if (i % 3 === 0){
            console.log("Fizz")
        }
        else if(i % 5 === 0){
            console.log("Buzz")
        }
        else{
            console.log(`${i}`)
        }
    }
}

// Square Pattern
function square(number){
    for(let i = 0; i < number; i++){
        console.log("*".repeat(number));
    }
}

// Right Angled Triangle pattern
function rightAngled(number){
    for(let i = 1; i <= number; i++){
        console.log("*".repeat(i));
    }
}

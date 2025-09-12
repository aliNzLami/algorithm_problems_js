// https://projecteuler.net/problem=2

// -----------------------------------------------

const mathOperations = {
    calculate_Fibonacci: (number) => {
        const fiboArray = [];
        for(let i = 1; i <= number; i++) {
            if(!fiboArray.length) {
                fiboArray[0] = 1;
            }
            else if (fiboArray.length == 1) {
                fiboArray[1] = 2
            }
            else {
                fiboArray[i - 1] = fiboArray[i - 2] + fiboArray[i - 3];
            }
            
        }
        return fiboArray;        
    },

    calculate_Even: (numbersArray) => {
        let sum = 0;
        for(let i of numbersArray) {
            if(i % 2 === 0) sum = sum + i
        }
        return sum;        
    } 
}

const fibonacci = mathOperations.calculate_Fibonacci(4000000);
const evenSum = mathOperations.calculate_Even(fibonacci);
console.log(evenSum);

// https://projecteuler.net/problem=1

// -----------------------------------------------

const process = (numberInput) => {
    let sum = 0; 
    for(let i = 1; i < numberInput; i++) {
        if(i % 5 === 0 || i % 3 === 0) {
            sum = sum + i;
        }
    }
    
    return sum;
}

process(1000);
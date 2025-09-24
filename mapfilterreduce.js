const numbers = [1, 2, 3, 4, 5];

//Map
const double = numbers.map(num => num*2);
console.log('Doubled: ', double);

//Filter
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log('Even Numbers:', evenNumbers);

//Reduce
const sum = numbers.reduce((accumulator, current) => accumulator + current, 0);
console.log('Sum', sum);

const sumWithInitialValue = numbers.reduce(
    function(accumulator, current) {
        console.log('Accumulator: ${accumulator}, Current: ${current}');
        return accumulator + current;
    
    })


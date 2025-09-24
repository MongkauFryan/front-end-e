const num = ["Apple", 2, 3, 4, 5];
const [first, second, third, fourth, fifth] = num;

console.log('First:', first);
console.log('Fifth:', fifth);

const person = {
    name: "Andi", 
    age: 30,
    city: "Jakarta"
};

const {name, city: kota } = person;
console.log('Name:', name);
console.log('City: ', kota);
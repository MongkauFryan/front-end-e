const num1 = [1, 2, 3];
const num2 = [4, 5, 6];

//Using spread operator to combine arrays
const combined = [...num1, ...num2];
console.log('Combined Array', combined);

//Using spread operator to copy an array
const copiedArray = [...num1];
console.log('Copied Array:', copiedArray);


const user1 = {
    nama: "Budi",
    umur:25

};

const user2 = {
    ...user1,
    pekerjaan: "Programmer"
};

const user3 = {
    ...user2,
    TTL: "Tomohon, 20-2-2025",
    Region: "-"
};

const user4 = {
    ...user1,
    Address: "Tuminting",
    National: "Belanda"
}

const combinedUser = {...user1, ...user2};
console.log('Combined User: ', combinedUser);
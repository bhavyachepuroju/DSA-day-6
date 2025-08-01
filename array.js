//problem 1//
let cart = [101, 102, 103, 104];
// Insert 105 at the end
cart.push(105);
console.log(cart)

// problem 2//
let carts = [101, 102, 103, 104];
// Remove 103
carts.splice(2, 1);
console.log(carts)

//problem 3//
let fruits = ["apple", "orange", "grapes"];
fruits.splice(2, 0, "banana")
console.log(fruits);

// //problem 4//
let students = ["Ali", "Zara", "John"];
students.forEach((student) => {
    console.log("Hello", student + "!")
});

//problem5//

let orders = ["order1", "order2", "order3"];


let remove = orders.shift();
// console.log(remove);
console.log(orders);
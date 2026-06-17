let allFood = []; // Sets list variables for every food item and user cart
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
  fetch("/api/menu") // Collects all entries from menu database table
    .then(res => res.json()) 
    .then(data => {
        allFood = data.menu; // Variable contains all foods in menu database table
        displayMenu(allFood); // Renders all foods on page
    })
});


function displayMenu(menu){
  const menuContainer = document.getElementById('menu-container'); // Performs function in menu-container in index.html
  menuContainer.innerHTML = '';
   menu.forEach(menu => { 
    menuContainer.innerHTML += displayCard(menu); // Uses forEach() to create a card for every item
  });
}


function displayCard(menu) { // Displays all foods in a card format through a HTML card
  return `
      <div class="card"> 
        <img class="card-image" src="${menu.image}" alt="${menu.title}" />
        <div class="card-name">${menu.name}</div>
        <p class="card-price"> ${menu.category} </p>  
        <p class="card-price"> $ ${menu.price.toFixed(2)} </p>  
        <button onclick="AddToCart(${menu.productID})"> Add To Cart </button>
      </div>
    `;
} 
// toFixed(2) rounds up the food item's price by 2 decimals
// Button onclick performs AddToCart() function and collects the food's productID as the function parameter 



function displayCart(cart) {
  const cartContainer = document.getElementById('cart-container');
  cartContainer.innerHTML = '';

  cart.forEach(cart => {cartContainer.innerHTML += createCart(cart); }); // Creates a card for all items in cart list
}


function createCart(menu) { // Card format for each item in cart list
  return `
      <div class="card"> 
        <img class="card-image" src="${menu.image}" alt="${menu.title}" />
        <h4> ${menu.name} </h4>
        <p> ${menu.category} </p>  
        <p> $ ${menu.price.toFixed(2)} </p>  
        <button onclick="RemoveFromCart(${menu.productID})"> Remove From Cart </button>
      </div>
    `;
}
// button onclick performs RemoveFromCart() function

function AddToCart(productID) { 
  const selectedFood = allFood.find(menu => menu.productID === productID); // Searches menu database for entries with the same productID to collect name, price and category
  cart.push(selectedFood); // Uses "push" to add the food into the cart list/array
  displayCart(cart); // Renders all foods in the cart list
} 


function RemoveFromCart(productID) {
  const removedFood = allFood.find(menu => menu.productID === productID);
  cart.pop(removedFood); // Uses "pop" to remove item from list
  displayCart(cart); // Displays list again to remove card
}





function CreateOrder() {

  let totalPrice = 0; // Sets variable for order price, starts with zero
  cart.forEach(menu => {totalPrice += menu.price;}); // Collects prices from each item in the cart list and adds it to the totalPrice variable
  
  const orderID = Math.floor(Math.random() * 999); // Uses Math.random() to generate a random three digit number within the range of 1 - 999
  const pickup_time = document.getElementById('pickup').value; // Collects the user input from dropdown of pickup time


  const newOrder = { // Creates user order object storing all order field details and variables
    orderID: orderID,
    cartItems: cart,
    totalPrice: totalPrice,
    pickup_time: pickup_time,
    order_status: "Preparing" // Automatically sets order_status as "Preparing" once order is finalised
  };


  fetch("/api/orders", { // Uses fetch to connect to orders database table
    method: "POST", // Performs POST to submit newOrder to orders table-
    headers: {
        "Content-Type": "application/json" // Formats order data, same format as newOrder variable
      },
    body: JSON.stringify(newOrder) //
  });

  localStorage.setItem('cartItems', JSON.stringify(newOrder)); // Saves new order object with ID, price and cart into user local storage

  cart = []; // Resets cart to no items after order is sent to database
  displayCart(cart);// Renders empty cart

  window.location.href = "receipt.html"; // Redirects user to receipt page
}




function searchTitle() { // Searches for food by its title
  const searchInput = document.getElementById('search'); // Gets user input from search box in index.html
  const searchedTitle = searchInput.value.toLowerCase(); // Changes user input to lowercase to prevent case sensitve searches
  const searchFood = allFood.filter(menu => // Uses filter() and include() to find all food titles that contain searchInput
    menu.name.toLowerCase().includes(searchedTitle) // Changes title of all food items into lowercase and searchs for matching titles with user input
  );
  displayMenu(searchFood); // Displays foods with matching titles
}


function clearSearch() { // Clears user input in search box and resets the filters to show all foods
  document.getElementById('search').value = ''; // Sets search box input to ' ' to clear it
  displayMenu(allFood); // Renders all foods, resets menu container
}


function applyFilter() {
  const userFilter = document.getElementById('food-filter').value; // Gets filter dropdown value from index.html
  const filterFoods = allFood.filter(menu => menu.category === userFilter); // Uses filter() to search for foods with selected filter value
  displayMenu(filterFoods); // Renders only foods with the userFilter as its category
}












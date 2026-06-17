let allOrders = [];

document.addEventListener("DOMContentLoaded", () => {
  fetch("/api/orders") // "fetch" collects all database entries from orders table
    .then(res => res.json())
    .then(data => {
        allOrders = data.orders;
        displayOrders(allOrders); // Renders all orders 
    })
});

function displayOrders(orders) {
    const orderContainer = document.getElementById('order-container'); // Identifies which container order cards will be rendered
    orderContainer.innerHTML = '';
    orders.forEach(orders => {
        orderContainer.innerHTML += OrderCard(orders); // Performs orderCard function for every order in the database
    });
}

function OrderCard(orders) {
    const foods = JSON.parse(orders.cart_items);// JSON.parse reformats cart_items from JSON into normal strings, allowing it to be rendered properly in HTML
    return `
        <div class="card">
            <h2> Order ID: ${orders.orderID} </h4>
            <h4> Customer Order: ${foods.map(foods => foods.name).join(', ')} </h4> 
            <h4> Pickup Time: ${orders.pickup_time} </h4>
            <h4> Total Price: $${orders.total_price.toFixed(2)} </h4>
            <h4> Order Status: ${orders.order_status} </h4>
        </div> 
        `;
}
//.map() only renders out food names and not other food details



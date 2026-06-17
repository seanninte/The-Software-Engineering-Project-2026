let allOrders = [];

document.addEventListener("DOMContentLoaded", () => {
  fetch("/api/orders")
    .then(res => res.json())
    .then(data => {
        allOrders = data.orders;
        displayOrders(allOrders);
    })
});

function displayOrders(orders) {
    const orderContainer = document.getElementById('order-container');
    orderContainer.innerHTML = '';
    orders.forEach(orders => {
        orderContainer.innerHTML += OrderCard(orders);
    });
}

function OrderCard(orders) {
    const foods = JSON.parse(orders.cart_items);// Reformats cart_items from JSON into normal strings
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



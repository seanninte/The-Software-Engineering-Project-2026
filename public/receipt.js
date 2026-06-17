document.addEventListener("DOMContentLoaded", () => {
  const order = JSON.parse(localStorage.getItem("cartItems")); // Collects user's locally stored list of food items
  DisplayReceipt(order); // Renders user order on page 
})


function DisplayReceipt(order) {
  const receiptContainer = document.getElementById('receipt-container'); // Performs function in receipt-container in index.html
  receiptContainer.innerHTML = createReceipt(order);
}
  
  
function createReceipt(orders) {
  return `
      <div class="card"> 
        <h2> Receipt Number: ${orders.orderID} </h4>
        <h4> Your order: ${orders.cartItems.map(item => item.name).join(', ')} </h4> 
        <h4> Pickup Time: ${orders.pickup_time} </h4>
        <h4> Total Price: $${orders.totalPrice.toFixed(2)} </h4>
        <h4> Order Status: ${orders.order_status} </h4>
      </div>
    `;
} // Uses map() and join() to properly render cartItem names with correct spacing between items


function CancelOrder() {
  localStorage.removeItem('cartItems');// Removes items in locally stored cart list
  const receiptContainer = document.getElementById('receipt-container');
  receiptContainer.innerHTML = ''; // Removes receipt from the screen by resets receiptContainer value to ' '.
}



function Login() {
    const password = document.getElementById('password-input').value; // Collects user submitted username and password from login-container
    const username = document.getElementById('username-input').value;

    fetch("/api/accounts", { // Uses fetch to connect to accounts database table
        method: "POST", // Performs POST to compare user submitted username and password with retrieved database entries
        headers: {
        "Content-Type": "application/json" // Formats username and password
      },
    body: JSON.stringify({ // Body contains user input account data
        username: username,
        password: password
    
    })
  })
    .then(res => res.json())
    .then(accounts => { // If statements to identify user accountRole, based on submitted username and password

        if (accounts.accountRole === "student") {
        window.location.href = "index.html"; // Redirects user to specific page depending on accountRole
        }
        else if (accounts.accountRole === "staff") {
            window.location.href = "admin.html";
        }
        else if (accounts.accountRole === "admin") {
            window.location.href = "admin.html";
        }
    })
};

// Get the form - select the first form in the login-container
    const form = document.querySelector(".login-container form");

    // Add submit event
    form.addEventListener("submit", function(event) {
      event.preventDefault(); // Stop actual form submission
      
      // Get form values
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      
      // Simple validation
      if (email && password) {
        alert("Login successful! Welcome back.");
      } else {
        alert("Please fill in all fields.");
      }
    });
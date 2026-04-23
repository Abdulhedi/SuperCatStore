const form = document.getElementById("orderForm");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();

  // Validate first
  if (name === "" || email === "" || address === "") {
    alert("Please fill in all fields");
    return;
  }

  // Build the object to send — property names must match the C# record
  const orderData = {
    name:    name,
    email:   email,
    address: address
  };

  try {
    const response = await fetch("https://localhost:7008/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderData)
    });

    if (response.ok) {
      const result = await response.json();
      console.log("Success:", result.message);
      form.reset();
    } else {
      console.error("Something went wrong:", response.status);
    }

  } catch (error) {
    console.error("Could not reach the API:", error);
  }
});
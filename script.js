// Button click event

document.getElementById("hireBtn").addEventListener("click", () => {

  alert("Thank you for your interest! Please fill out the contact form below.");

});

// Contact form submission

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  let name = document.getElementById("name").value;

  let email = document.getElementById("email").value;

  let message = document.getElementById("message").value;

  if (name && email && message) {

    alert("Thank you, " + name + "! Your message has been sent.");

    this.reset();

  } else {

    alert("Please fill in all fields.");

  }

});
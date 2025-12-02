// script.js
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const formMessage = document.getElementById('form Message');

  if (name && email && message) {
    formMessage.style.color = "green";
    formMessage.textContent = "Thank you for contacting us, " + name + "!";
    this.reset();
  } else {
    formMessage.style.color = "red";
    formMessage.textContent = "Please fill in all fields.";
  }
});
// EmailJS CDN Load
(function() {
  emailjs.init("YOUR_PUBLIC_KEY"); 
})();

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", params)
    .then(function(response) {
      document.getElementById("formMessage").style.color = "green";
      document.getElementById("formMessage").innerText = "Message Sent Successfully!";
      document.getElementById("contactForm").reset();
    }, function(error) {
      document.getElementById("formMessage").style.color = "red";
      document.getElementById("formMessage").innerText = "Failed to Send Message!";
    });
});

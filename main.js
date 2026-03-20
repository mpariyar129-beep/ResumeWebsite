/* -- 1. Mobile nav toggle -- */

var hamburger = document.getElementById("hamburger");
var navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Close the menu when any link is clicked
var links = navLinks.querySelectorAll("a");
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}

/* -- 2. Scroll reveal animation --
   Every element with class "reveal" starts hidden (see CSS).
   When it enters the screen, we add "visible" to show it.
*/

var revealItems = document.querySelectorAll(".reveal");

function checkReveal() {
  for (var i = 0; i < revealItems.length; i++) {
    var item = revealItems[i];
    var top = item.getBoundingClientRect().top;

    // If the element is within the bottom 90% of the screen
    if (top < window.innerHeight * 0.9) {
      item.classList.add("visible");
    }
  }
}

// Run on scroll and once on page load
window.addEventListener("scroll", checkReveal);
checkReveal();

/* -- 3. Contact form validation -- */

var form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var valid = true;

  var name = document.getElementById("name");
  var email = document.getElementById("email");
  var message = document.getElementById("message");

  var nameErr = document.getElementById("nameError");
  var emailErr = document.getElementById("emailError");
  var messageErr = document.getElementById("messageError");

  // Hide all errors first
  nameErr.style.display = "none";
  emailErr.style.display = "none";
  messageErr.style.display = "none";

  // Check name
  if (name.value.trim() === "") {
    nameErr.style.display = "block";
    valid = false;
  }

  // Check email format
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    emailErr.style.display = "block";
    valid = false;
  }

  // Check message
  if (message.value.trim() === "") {
    messageErr.style.display = "block";
    valid = false;
  }

  // Show success if all fields are valid
  if (valid) {
    document.getElementById("formSuccess").style.display = "block";
    form.reset();

    // Hide success message after 4 seconds
    setTimeout(function () {
      document.getElementById("formSuccess").style.display = "none";
    }, 4000);
  }
});

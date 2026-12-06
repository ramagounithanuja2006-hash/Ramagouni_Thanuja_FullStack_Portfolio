
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  if (!form) return;

  const formMessage = document.getElementById("formMessage");
  const submitButton = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async event => {
    event.preventDefault();
    formMessage.textContent = "Sending...";
    submitButton.disabled = true;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "The message could not be sent.");
      }

      formMessage.textContent = result.message;
      form.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      formMessage.textContent = "Unable to send your message. Please try again later.";
    } finally {
      submitButton.disabled = false;
    }
  });
});



const roles = [
  "Full-Stack Developer",
  "Problem Solver",
  "AI/ML Enthusiast",
  "Computer Science Student"
];

const typingElement = document.getElementById("typing-role");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole(){

  if(!typingElement) return;

  const currentRole = roles[roleIndex];

  if(!deleting){
    typingElement.textContent =
      currentRole.substring(0, charIndex + 1);

    charIndex++;

    if(charIndex === currentRole.length){
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }

  }else{
    typingElement.textContent =
      currentRole.substring(0, charIndex - 1);

    charIndex--;

    if(charIndex === 0){
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeRole, deleting ? 50 : 100);
}

typeRole();








document.addEventListener("keydown", function (event) {
    if (
        event.ctrlKey &&
        event.shiftKey &&
        event.key.toLowerCase() === "a"
    ) {
        event.preventDefault();
        window.location.href = "/admin.html";
    }
});

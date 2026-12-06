
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const formData = {
            name: contactForm.querySelector('[name="name"]').value.trim(),
            email: contactForm.querySelector('[name="email"]').value.trim(),
            subject: contactForm.querySelector('[name="subject"]').value.trim(),
            message: contactForm.querySelector('[name="message"]').value.trim()
        };

        try {
            submitButton.disabled = true;
            formMessage.textContent = "Sending message...";

            const response = await fetch(
                "https://ramagouni-thanuja-fullstack-portfolio-1.onrender.com/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            formMessage.textContent = result.message;

            if (response.ok && result.success) {
                formMessage.style.color = "green";
                contactForm.reset();
            } else {
                formMessage.style.color = "red";
            }

        } catch (error) {
            formMessage.textContent =
                "Unable to connect to server. Please try again.";
            formMessage.style.color = "red";
            console.error(error);

        } finally {
            submitButton.disabled = false;
        }
    });
}

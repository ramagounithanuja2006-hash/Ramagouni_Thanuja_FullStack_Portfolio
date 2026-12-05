# Portfolio Backend (Flask)

Backend starter for an HTML, CSS and JavaScript portfolio.

## 1. Folder structure

```text
portfolio_backend/
├── app.py
├── config.py
├── requirements.txt
├── .env.example
├── .gitignore
└── app/
    ├── __init__.py
    ├── extensions.py
    ├── models.py
    └── routes/
        ├── __init__.py
        ├── contact.py
        └── projects.py
```

## 2. Run on Windows

Open Command Prompt or the VS Code terminal inside this folder:

```bash
python -m venv venv
venv\\Scripts\\activate
pip install -r requirements.txt
python app.py
```

The backend starts at `http://127.0.0.1:5000`.

The SQLite database `portfolio.db` is created automatically when the app starts.

## 3. API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/health` | Check backend status |
| GET | `/api/projects` | Get portfolio projects |
| POST | `/api/contact` | Save a contact form message |

### Contact request example

Send JSON to `POST http://127.0.0.1:5000/api/contact`:

```json
{
  "name": "Your Name",
  "email": "you@example.com",
  "subject": "Portfolio enquiry",
  "message": "Hello!"
}
```

## 4. Connect your frontend contact form

Add this to your frontend JavaScript. Change the form selectors if your HTML uses different IDs.

```javascript
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    subject: document.getElementById("subject").value.trim(),
    message: document.getElementById("message").value.trim()
  };

  try {
    const response = await fetch("http://127.0.0.1:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Unable to send message.");
    }

    alert(result.message);
    contactForm.reset();
  } catch (error) {
    alert(error.message);
  }
});
```

Your HTML form and inputs should use these IDs:

```html
<form id="contact-form">
  <input id="name" type="text" required>
  <input id="email" type="email" required>
  <input id="subject" type="text" required>
  <textarea id="message" required></textarea>
  <button type="submit">Send Message</button>
</form>
```

## 5. Load projects from the backend

```javascript
async function loadProjects() {
  const response = await fetch("http://127.0.0.1:5000/api/projects");
  if (!response.ok) throw new Error("Could not load projects");

  const projects = await response.json();
  console.log(projects);
  // Render the projects into your projects section here.
}

loadProjects().catch(console.error);
```

## Important before deployment

- Replace the development `SECRET_KEY` with a strong secret stored in your hosting environment.
- Restrict CORS to your actual portfolio domain instead of allowing every origin.
- Do not create a public endpoint that returns all contact messages.
- Add authentication before building any admin dashboard.
- The project entries and `url` values are sample data; update them to match your actual projects.

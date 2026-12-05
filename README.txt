HTML + CSS + JavaScript portfolio.
Home page intentionally has NO Tech Stack and NO bottom statistics.
Replace assets/images/profile.jpg with your photo.
Put your actual resume at resume/Ramagouni_Thanuja_Resume.pdf.
Update GitHub, LinkedIn, email, phone and project links.

Backend setup (Flask + MongoDB Atlas)
-------------------------------------
1. Install Python dependencies:
   python -m pip install -r requirements.txt
2. Copy .env.example to .env and replace MONGODB_URI with your MongoDB Atlas
   connection string. Keep .env private and never put the URI in frontend code.
   MONGODB_DATABASE can be changed to the database name you prefer.
3. Run the application from this project directory:
   python -m backend.app
4. Open http://127.0.0.1:5000. The Flask app serves the existing portfolio and
   accepts contact form submissions at POST /api/contact. Messages are stored
   in the contact_messages collection; MongoDB creates the database and
   collection when the first message is inserted.

The Flask development server is for local development. Use a production WSGI
server and HTTPS when deploying. Consider adding request rate limiting or a
CAPTCHA before publishing the public contact endpoint.

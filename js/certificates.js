
const certs = [
    ["C Programming", "programming", "assets/certificates/cp.jpg"],
    ["Python Programming", "programming", "assets/certificates/python_page-0001.jpg"],
    ["Agentic AI", "ai", "assets/certificates/Agentic AI_page-0001.jpg"],
     ["Digital Edge 101", "web", "assets/certificates/Digital Edge_page-0001.jpg"],
    ["Avinya 2.0", "ai", "assets/certificates/Document 3_page-0001.jpg"],
    ["Ethical Hacking & Cybersecurity", "ai", "assets/certificates/Document 3_page-0002.jpg"],
    ["Smart India Hackathon", "ai", "assets/certificates/Document 5_page-0001.jpg"],
    ["Cybersecurity", "web", "assets/certificates/IBMDesign20261007-21-pntk2t_page-0001.jpg"],
    ["K! Hacks 3.0-Idea Submission", "programming", "assets/certificates/idea submission.jpg"],
    ["Hackwith Hyderabad 3.0", "programming", "assets/certificates/Microsoft_page-0001.jpg"],
    ["NSPC 2026", "programming", "assets/certificates/nspc-2026-ramagouni-thanuja-certificate (1).png"],
    ["Yogandhra-2025", "programming", "assets/certificates/Yoga_page-0001.jpg"],


];

document.addEventListener("DOMContentLoaded", () => {

    const l = document.getElementById("certificate-list");
    const fs = document.querySelectorAll(".filter");

    if (!l) return;

    function r(f = "all") {

        l.innerHTML = certs
            .filter(c => f === "all" || c[1] === f)
            .map(c => `
                <article class="card certificate-card reveal">

                    <div class="certificate-image">
                        <img src="${c[2]}" alt="${c[0]} Certificate">
                    </div>

                    <div class="certificate-body">
                        <h2>${c[0]}</h2>

                        
                        <a class="small"
                           href="${c[2]}"
                           target="_blank">
                           View Certificate
                        </a>
                    </div>

                </article>
            `).join("");

        setTimeout(() => {
            l.querySelectorAll(".reveal")
                .forEach(x => x.classList.add("show"));
        }, 20);
    }

    fs.forEach(x => {
        x.onclick = () => {
            fs.forEach(a => a.classList.remove("active"));
            x.classList.add("active");
            r(x.dataset.filter);
        };
    });

    r();
});

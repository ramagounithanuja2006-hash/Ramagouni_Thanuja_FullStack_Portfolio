
document.addEventListener("DOMContentLoaded", async () => {
    const l = document.getElementById("project-list");
    if (!l) return;

    try {
        const response = await fetch("https://ramagouni-thanuja-fullstack-portfolio-1.onrender.com/api/projects");

        if (!response.ok) {
            throw new Error("Projects loading failed");
        }

        const projects = await response.json();

        l.innerHTML = projects.map(p => `
            <article class="card project-card reveal">
                <div class="project-image">
                    <img src="${p.image}" alt="${p.title}">
                </div>

                <div class="project-body">
                    <h2>${p.title}</h2>
                    <p>${p.description}</p>

                    <div class="tags">
                        ${p.technologies.map(x => `<span>${x}</span>`).join("")}
                    </div>

                    <a class="small" href="${p.live_demo}" target="_blank" rel="noopener">↗ Live Demo</a>
                    <a class="small" href="${p.github}" target="_blank" rel="noopener">◉ GitHub</a>
                </div>
            </article>
        `).join("");

        setTimeout(() => {
            l.querySelectorAll(".reveal").forEach(x => x.classList.add("show"));
        }, 30);

    } catch (error) {
        console.error("Projects API Error:", error);
        l.innerHTML = "<p>Unable to load projects. Please try again.</p>";
    }
});

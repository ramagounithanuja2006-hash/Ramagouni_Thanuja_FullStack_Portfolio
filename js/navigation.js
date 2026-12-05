
document.addEventListener("DOMContentLoaded",()=>{const t=document.querySelector(".menu-toggle"),n=document.querySelector(".nav-links");if(t)t.onclick=()=>n.classList.toggle("open");const c=location.pathname.split("/").pop()||"index.html";document.querySelectorAll(".nav-links a").forEach(a=>{if(a.getAttribute("href")===c)a.classList.add("active")})});

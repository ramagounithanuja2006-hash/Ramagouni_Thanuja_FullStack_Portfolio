
document.addEventListener("DOMContentLoaded",()=>{const b=document.querySelector(".theme-toggle");if(localStorage.theme==="light")document.body.classList.add("light");if(b)b.onclick=()=>{document.body.classList.toggle("light");localStorage.theme=document.body.classList.contains("light")?"light":"dark"}});

"use strict";
const toggle=document.querySelector(".navtoggle");
const nav=document.querySelector("#nav");
toggle.addEventListener("click",()=>{
  const open=toggle.getAttribute("aria-expanded")==="true";
  toggle.setAttribute("aria-expanded",String(!open));
  nav.classList.toggle("open",!open);
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded","false");
}));
const search=document.querySelector("#search");
const filter=document.querySelector("#filter");
const projects=Array.from(document.querySelectorAll(".project"));
const count=document.querySelector("#project-count");
function update(){
  const term=search.value.trim().toLowerCase();
  let visible=0;
  for(const project of projects){
    const show=(filter.value==="all"||project.dataset.theme===filter.value)&&project.innerText.toLowerCase().includes(term);
    project.hidden=!show;
    if(show)visible++;
  }
  count.textContent=visible?visible+" project"+(visible===1?"":"s")+" shown":"No matching projects. Try a different search or theme.";
}
search.addEventListener("input",update);
filter.addEventListener("change",update);

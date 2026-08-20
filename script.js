// Scroll animation

const cards = document.querySelectorAll(".project-card");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.2
});

cards.forEach(card=>{
    observer.observe(card);
});

// Smooth scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener("click",function(e){
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior:"smooth"
        });
    });
});

// Header typing effect

const text = "Frontend Web Developer";
let index = 0;

const subtitle = document.querySelector("header p");

subtitle.textContent = "";

function typeWriter(){
    if(index < text.length){
        subtitle.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter,80);
    }
}

window.onload = typeWriter;
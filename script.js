let menu = document.querySelector(".icon");
let nav = document.querySelector(".nav");
let body = document.querySelector("body");
let cross = document.querySelector(".icon1");

// document.getElementById("myBtn").onclick = function() {
//   alert("Button clicked!");
// };

function goToSection() {
  document.getElementById("home").scrollIntoView({ behavior: "smooth" });
}
function goToSection1() {
  document.getElementById("brands").scrollIntoView({ behavior: "smooth" });
}
function goToSection2() {
  document.getElementById("categories").scrollIntoView({ behavior: "smooth" });
}
function goToSection3() {
  document.getElementById("about-us").scrollIntoView({ behavior: "smooth" });
}
function goToSection4() {
  document.getElementById("contact-us").scrollIntoView({ behavior: "smooth" });
}

gsap.from(".hero h2", {
    y:100,
    opacity: 0,
    delay: 0.3,
    duration:1,
    stagger:0.7
})

gsap.to(".page2 h1", {
    transform: "translateX(-190%)",
    scrollTrigger: {
        trigger: ".page2",
        scroller : "body",
        markers: true,
        start: "top 0%",
        end: "top -150%",
        scrub: 5,
        pin : true
    }
})

let tl = gsap.timeline()

tl.to(".nav", {
    right : 0,
    duration : 1
})

tl.from(".nav h1", {
    x : 200,
    duration : 0.6,
    stagger: 0.3,
    opacity: 0
})

tl.from(".icon1" , {
    opacity: 0
})

tl.pause()

menu.addEventListener("click", () => {
   tl.play()
})

cross.addEventListener("click", ()=>{
   tl.reverse()
})
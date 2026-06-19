const words = [
"Full-Stack Developer",
"React Developer",
"Computer Science Student",
"Werkstudent Candidate"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function type(){

const typing =
document.getElementById("typing");

const current =
words[wordIndex];

if(!deleting){

typing.textContent =
current.substring(0,charIndex++);

if(charIndex >
current.length){

deleting = true;

setTimeout(type,1000);

return;
}

}

else{

typing.textContent =
current.substring(0,charIndex--);

if(charIndex === 0){

deleting = false;

wordIndex++;

if(wordIndex >= words.length){
wordIndex = 0;
}
}
}

setTimeout(
type,
deleting ? 50 : 120
);
}

type();

document
.getElementById("theme-toggle")
.addEventListener("click",()=>{

document.body.classList.toggle(
"light"
);

});

window.addEventListener(
"scroll",
()=>{

const scroll =
document.documentElement.scrollTop;

const height =
document.documentElement.scrollHeight
-
document.documentElement.clientHeight;

const progress =
(scroll / height) * 100;

document.getElementById(
"progress-bar"
).style.width =
progress + "%";

document.querySelectorAll(
".fade"
).forEach(section=>{

const pos =
section.getBoundingClientRect().top;

if(
pos <
window.innerHeight - 100
){
section.classList.add(
"show"
);
}

});

const topBtn =
document.getElementById(
"topBtn"
);

if(window.scrollY > 300){
topBtn.style.display =
"block";
}else{
topBtn.style.display =
"none";
}

});

document
.querySelectorAll(
".filter-btn"
)
.forEach(btn=>{

btn.addEventListener(
"click",
()=>{

const filter =
btn.dataset.filter;

document
.querySelectorAll(
".project"
)
.forEach(project=>{

if(
filter === "all" ||
project.classList.contains(
filter
)
){
project.style.display =
"block";
}
else{
project.style.display =
"none";
}

});

});

});

document
.getElementById("topBtn")
.addEventListener(
"click",
()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});

document
.getElementById("contactForm")
.addEventListener(
"submit",
e=>{

e.preventDefault();

const email =
document.getElementById(
"email"
).value;

const regex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!regex.test(email)){

alert(
"Please enter a valid email."
);

return;
}

alert(
"Message sent successfully!"
);

});
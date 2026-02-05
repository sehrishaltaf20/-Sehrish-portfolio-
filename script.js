

let words = document.querySelectorAll(".word");
words.forEach((word)=>{
    let letters = word.textContent.split("");
    word.textContent="";
    letters.forEach((letter)=>{
        let span = document.createElement("span");
        span.textContent = letter;
        span.className = "letter";
        word.append(span);
    });
});


let currectWordIndex = 0;
let maxWordIndex = words.length -1;
words[currectWordIndex].style.opacity = "1";

let changeText = ()=>{
    let currentWord = words[currectWordIndex];
    let nextWord = currectWordIndex === maxWordIndex ? words[0] : words[currectWordIndex + 1];
   
    Array.from(currentWord.children).forEach((letter,i)=>{
        setTimeout(()=>{
            letter.className = "letter out";
        } ,i * 80);
    });
    nextWord.style.opacity = "1";
    Array.from(nextWord.children).forEach((letter,i)=>{
        letter.className = "letter behind";
        setTimeout(()=>{
            letter.className = "letter in";
        },340 + i *80);
    });
    currectWordIndex = currectWordIndex === maxWordIndex ? 0 : currectWordIndex + 1;
}
changeText();
setInterval(changeText,3000)
window.addEventListener('load', () => {
  document.querySelectorAll('.progress').forEach(bar => {
    const width = bar.classList.contains('html') ? '95%' :
                  bar.classList.contains('js') ? '90%' :
                  bar.classList.contains('react') ? '88%' : '80%';
    bar.style.width = width;
  });
});


const header = document.querySelector("header");
window.addEventListener("scroll",function(){
header.classList.toggle("sticky",window.scrollY > 50)
})


    // services//
const cards = document.querySelectorAll('.service-card');

cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    cards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');
  });
});
// project //

window.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, i) => {
    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 200 * i);
  });
});


// experience //
window.addEventListener('scroll', function() {
  const items = document.querySelectorAll('.timeline-item');
  const triggerBottom = window.innerHeight * 0.85;

  items.forEach(item => {
    const boxTop = item.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      item.classList.add('show');
    } else {
      item.classList.remove('show');
    }
  });
});

// contact us
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const errorMsg = document.getElementById("error-msg");

  if (!name || !email || !subject || !message) {
    errorMsg.textContent = "⚠️ Please fill all fields!";
    errorMsg.style.color = "#ff5252";
    return;
  }

  const namePattern = /^[A-Za-z\s]+$/;
  if (!namePattern.test(name)) {
    errorMsg.textContent = "⚠️ Name must contain only letters!";
    errorMsg.style.color = "#ff5252";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    errorMsg.textContent = "⚠️ Enter a valid email address!";
    errorMsg.style.color = "#ff5252";
    return;
  }

  errorMsg.textContent = "✅ Message sent successfully!";
  errorMsg.style.color = "#00e676";

  document.getElementById("contactForm").reset();
});




// footer //
document.addEventListener("DOMContentLoaded", () => {
  const icons = document.querySelectorAll(".social-icons a");
  icons.forEach((icon, index) => {
    setTimeout(() => {
      icon.style.opacity = 1;
      icon.style.transform = "translateY(0)";
    }, 200 * index);
  });
});

 AOS.init({
  duration: 2000
  });



// toggle icon navbar//
let menuIcon = document.querySelector("#menu-icon");
let navlist = document.querySelector(".navlist");
menuIcon.onclick = ()=>{
  menuIcon.classList.toggle("fa-solid fa-cross")
  navlist.classList.toggle("open");
}
function toggleMenu(){
  document.querySelector(".navlist").classList.toggle("active");
}

































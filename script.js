/* ===========================
   AOS
=========================== */

AOS.init({

    duration:1200,

    once:true,

    easing:"ease-in-out"

});

/* ===========================
   SWIPER
=========================== */

const swiper = new Swiper(".mySwiper",{

    effect:"coverflow",

    grabCursor:true,

    centeredSlides:true,

    slidesPerView:"auto",

    loop:true,

    coverflowEffect:{

        rotate:20,

        stretch:0,

        depth:180,

        modifier:1,

        slideShadows:true,

    },

    autoplay:{

        delay:2500,

        disableOnInteraction:false

    }

});

/* ===========================
   HERO BUTTON
=========================== */

const startBtn=document.getElementById("startBtn");

startBtn.addEventListener("click",()=>{

    confetti({

        particleCount:180,

        spread:160,

        origin:{y:0.6}

    });

    document.querySelector(".about").scrollIntoView({

        behavior:"smooth"

    });

});

/* ===========================
   TYPING LETTER
=========================== */

new Typed("#typing",{

strings:[

`Dear Kartik ❤️,

Happy 21st Birthday!

Today is all about celebrating the amazing person you are.

I hope this year brings you endless happiness, success, peace, good health and unforgettable memories.

Keep smiling.
Keep shining.
Keep chasing your dreams.

You deserve every beautiful thing life has to offer.

Happy Birthday once again ❤️`

],

typeSpeed:35,

backSpeed:0,

showCursor:true,

cursorChar:"|"

});

/* ===========================
   CAKE BUTTON
=========================== */

const wishBtn=document.getElementById("wishBtn");

wishBtn.addEventListener("click",()=>{

confetti({

particleCount:300,

spread:200,

origin:{y:.5}

});

wishBtn.innerHTML="🎉 Wish Sent! 🎂";

});

/* ===========================
   FINAL GIFT BUTTON
=========================== */

const giftBtn=document.getElementById("giftBtn");

giftBtn.addEventListener("click",()=>{

confetti({

particleCount:500,

spread:360,

startVelocity:45,

ticks:350,

origin:{y:.6}

});

setTimeout(()=>{

alert("❤️ Happy Birthday Kartik! ❤️");

},1200);

});
/* =====================================
   PARTICLES BACKGROUND
===================================== */

particlesJS("particles-js", {

  particles: {

    number: {
      value: 100,
      density: {
        enable: true,
        value_area: 900
      }
    },

    color: {
      value: ["#ffffff", "#FFD700", "#3B82F6"]
    },

    shape: {
      type: "circle"
    },

    opacity: {
      value: 0.7,
      random: true
    },

    size: {
      value: 3,
      random: true
    },

    line_linked: {
      enable: false
    },

    move: {
      enable: true,
      speed: 1,
      direction: "none",
      random: true,
      straight: false,
      out_mode: "out"
    }

  },

  interactivity: {

    detect_on: "canvas",

    events: {

      onhover: {
        enable: true,
        mode: "repulse"
      },

      onclick: {
        enable: true,
        mode: "push"
      }

    },

    modes: {

      repulse: {
        distance: 120
      },

      push: {
        particles_nb: 5
      }

    }

  },

  retina_detect: true

});

/* =====================================
   MUSIC STARTS AFTER FIRST CLICK
===================================== */

const audio = document.querySelector("audio");

document.addEventListener("click", () => {

    if(audio){

        audio.volume = 0.4;

        audio.play().catch(()=>{});

    }

},{once:true});

/* =====================================
   PARALLAX EFFECT
===================================== */

window.addEventListener("scroll",()=>{

    const scroll = window.scrollY;

    const hero = document.querySelector(".hero-content");

    if(hero){

        hero.style.transform =
        `translateY(${scroll*0.15}px)`;

    }

});

/* =====================================
   FLOATING HEARTS
===================================== */

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.bottom="-30px";

    heart.style.fontSize=(15+Math.random()*20)+"px";

    heart.style.opacity=".8";

    heart.style.pointerEvents="none";

    heart.style.zIndex="9999";

    heart.style.transition="transform 8s linear, opacity 8s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.transform="translateY(-110vh)";

        heart.style.opacity="0";

    },100);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,2500);

/* =====================================
   AUTO CONFETTI EVERY 20 SEC
===================================== */

setInterval(()=>{

confetti({

particleCount:80,

spread:90,

origin:{x:Math.random(),y:Math.random()-0.2}

});

},20000);

/* =====================================
   HERO GLOW
===================================== */

setInterval(()=>{

document.querySelector(".hero h1").style.textShadow=

`0 0 25px #3B82F6,
 0 0 45px #FFD700`;

setTimeout(()=>{

document.querySelector(".hero h1").style.textShadow=

`0 0 15px white`;

},1000);

},4000);

/* =====================================
   IMAGE CLICK EFFECT
===================================== */

document.querySelectorAll(".swiper-slide img")

.forEach(img=>{

img.addEventListener("click",()=>{

img.style.transform="scale(1.15)";

setTimeout(()=>{

img.style.transform="scale(1)";

},500);

});

});

/* =====================================
   FINAL SURPRISE
===================================== */

giftBtn.addEventListener("click",()=>{

for(let i=0;i<8;i++){

setTimeout(()=>{

confetti({

particleCount:120,

spread:360,

startVelocity:55,

origin:{

x:Math.random(),

y:Math.random()

}

});

},i*400);

}

});

/* =====================================
   END MESSAGE
===================================== */

console.log("🎉 Happy Birthday Kartik ❤️");
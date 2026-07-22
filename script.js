const pages = document.querySelectorAll(".page");
const nextButtons = document.querySelectorAll(".next");

let currentPage = 0;


/* ---------- PAGE TRANSITIONS ---------- */

nextButtons.forEach(button => {

    button.addEventListener("click", () => {

        if(currentPage < pages.length - 1){

            pages[currentPage].classList.remove("active");

            currentPage++;

            pages[currentPage].classList.add("active");

        }

    });

});


/* ---------- REVEAL MESSAGE ---------- */

const revealButton = document.getElementById("reveal");
const hiddenText = document.getElementById("hiddenText");

revealButton.addEventListener("click", () => {

    hiddenText.classList.add("show");

    revealButton.style.display = "none";

    const finalButton = document.querySelector(".hidden");

    setTimeout(() => {

        finalButton.classList.remove("hidden");

    },2500);

});


/* ---------- FINAL PAGE EFFECT ---------- */

const ending = document.getElementById("ending");

const observer = new MutationObserver(() => {

    if(currentPage === pages.length - 1){

        setTimeout(() => {

            ending.classList.add("show");

        },4000);

    }

});


observer.observe(document.body, {
    childList:true,
    subtree:true
});


/* ---------- SECRET STAR ---------- */

const secretStar = document.getElementById("secretStar");
const secretMessage = document.getElementById("secretMessage");


secretStar.addEventListener("click",()=>{

    secretMessage.classList.add("show");


    setTimeout(()=>{

        secretMessage.classList.remove("show");

    },3000);


});


/* ---------- KEYBOARD SECRET ---------- */

document.addEventListener("keydown",(event)=>{

    if(event.key.toLowerCase()==="h"){

        secretMessage.textContent =
        "i wondered if you'd find this.";

        secretMessage.classList.add("show");


        setTimeout(()=>{

            secretMessage.classList.remove("show");

            secretMessage.textContent="you're cute.";

        },4000);

    }

});


/* ---------- SMALL TOUCH ---------- */

window.addEventListener("load",()=>{

    setTimeout(()=>{

        document.querySelector("#landing .content")
        .style.animation="fadeUp 1.5s";

    },300);

});
function hamburg(){
    const navbar = document.querySelector('.dropdown');
    navbar.style.transform = 'translateY(0px)';
}

function cancel(){
    const navbar = document.querySelector('.dropdown');
    navbar.style.transform = 'translateY(-500px)';
}

const texts = [
    "DEVELOPER",
    "RESEARCHER",
    "PROGRAMMER",
    "ENGINEER",
    "INNOVATOR",
    "DESIGNER"

];

let speed = 100;

const textElements = document.querySelector('.typewriter-text');

let textIndex = 0;
let characterIndex = 0;

function typeWriter(){
    if(characterIndex < texts[textIndex].length){
        textElements.innerHTML += texts[textIndex].charAt(characterIndex);
        characterIndex++;
        setTimeout(typeWriter, speed);
    }
    else{
        setTimeout(eraseText, 1000);
    }
}

function eraseText(){
    if(textElements.innerHTML.length > 0){
        textElements.innerHTML = textElements.innerHTML.slice(0, -1);
        setTimeout(eraseText, 50);
    }
    else{
        textIndex = (textIndex + 1) % texts.length;
        characterIndex = 0;
        setTimeout(typeWriter, 500);
    }
}

window.onload = typeWriter;

// Download CV butonuna tıklandığında mesaj göster
document.addEventListener("DOMContentLoaded", function() {
    const downloadBtn = document.getElementById("downloadCV");
    
    if (downloadBtn) {
        downloadBtn.addEventListener("click", function() {
            alert("Please contact me at: hfz.snyl@gmail.com");
        });
    }
});

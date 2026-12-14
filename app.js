const starfield=document.querySelector(".starfield");
const stars=[];

for(let i=0;i<100;i++){
    const star=document.createElement("div");
    const size=Math.random()*1.5;

    star.classList.add("star");
    // random size
    star.style.width=`${size}px`;
    star.style.height=`${size}px`;
    // Random opacity between 0.2 and 1
    star.style.opacity=Math.random()*0.8+0.2;
    // Random star position
    star.style.left=`${Math.random()*100}%`;
    star.style.top=`${Math.random()*100}%`;

    stars.push(star);
    starfield.appendChild(star);
}

// default mouse position off-screen
let mouseX=-1000,mouseY=-1000;

document.onpointermove=(e)=>{
    mouseX=e.clientX;
    mouseY=e.clientY;
};

function animateStars(){
    stars.forEach((star)=>{
        // Get star pos and dist from mouse
        const rect=star.getBoundingClientRect();
        const dx=rect.left-mouseX;
        const dy=rect.top-mouseY;
        const distance=Math.sqrt(dx*dx+dy*dy);

        // Move stars away if within 120px
        if(distance>0&&distance<120){
            const force=(120-distance)/120;
            const moveX=(dx/distance)*force*35;
            const moveY=(dy/distance)*force*35;

            star.style.transform=`translate(${moveX}px,${moveY}px)`;
        }else{
            star.style.transform="translate(0,0)";
        }
    });

    requestAnimationFrame(animateStars);
}

animateStars();

const card = document.querySelector(".qr-card");
let startX, startY;

card.onpointerdown = (e) => {
    // no drag when clicking links or images
    if (e.target.closest("a, img")) return;
    startX=e.clientX;
    startY=e.clientY;
    // Continue to receive pointer events even if the pointer leaves the card
    // elastic effect
    card.setPointerCapture(e.pointerId);
    card.style.transition="none";
};

card.onpointermove = (e) => {
    if (startX===undefined) return;
    // Calculate dist from original position
    card.style.transform=`translate(${e.clientX-startX}px, ${e.clientY-startY}px)`;
};

card.onpointerup = () => {
    startX=startY=undefined;
    // cubic beziar > 1 for a springy effect
    card.style.transition="transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)";
    card.style.transform="translate(0, 0)";
};

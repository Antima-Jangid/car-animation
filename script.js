
let progress = 0; 
const maxProgress = 100;


gsap.from(".car", {
  x: -300,        
  duration: 1,
  ease: "power2.out"
});

gsap.from(".text", {
  opacity: 0.2,
  duration: 1
});

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    
    progress += 20;
    if (progress > maxProgress) progress = maxProgress;
 
    gsap.to(".car", {
      x: progress * 10,      
      duration: 0.5,
      ease: "power1.inOut"
    });
    
    gsap.to(".overlay", {
      width: progress + "%",
      duration: 0.5,
      ease: "power1.inOut"
    });

    if (progress >= 100) {
      gsap.to(".stats", {
        opacity: 1,
        duration: 1
      });
    }
  }
});

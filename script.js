// Initial setup
let progress = 0; // text reveal progress in %
const maxProgress = 100;

// GSAP initial animation for car and text fade
gsap.from(".car", {
  x: -300,        // car starts off screen
  duration: 1,
  ease: "power2.out"
});

gsap.from(".text", {
  opacity: 0.2,
  duration: 1
});

// Space key event listener
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();

    // Increment progress by 20% per space press
    progress += 20;
    if (progress > maxProgress) progress = maxProgress;

    // Move the car forward
    gsap.to(".car", {
      x: progress * 10,       // adjust multiplier for speed
      duration: 0.5,
      ease: "power1.inOut"
    });

    // Reveal text gradually using overlay width
    gsap.to(".overlay", {
      width: progress + "%",
      duration: 0.5,
      ease: "power1.inOut"
    });

    // When fully revealed, show stats
    if (progress >= 100) {
      gsap.to(".stats", {
        opacity: 1,
        duration: 1
      });
    }
  }
});
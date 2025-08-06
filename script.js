document.addEventListener("DOMContentLoaded", function () {
  // Get DOM elements
  const envelope = document.querySelector(".envelope");
  const horizontalRibbon = document.getElementById("horizontal-ribbon");
  const verticalRibbon = document.getElementById("vertical-ribbon");
  const centerFlower = document.getElementById("center-flower");
  const popupOverlay = document.getElementById("popup-overlay");
  const popupCard = document.getElementById("popup-card");
  const closeBtn = document.getElementById("close-btn");
  
  // Get ribbon bow elements
  const ribbonBows = document.querySelectorAll(".ribbon-bow");

  // State variables
  let horizontalRibbonRemoved = false;
  let verticalRibbonRemoved = false;
  let isAnimating = false;

  // Add click event to envelope
  envelope.addEventListener("click", handleEnvelopeClick);

  // Add click event to close button
  closeBtn.addEventListener("click", closePopup);

  // Add click event to popup overlay (to close when clicking outside)
  popupOverlay.addEventListener("click", function (e) {
    if (e.target === popupOverlay) {
      closePopup();
    }
  });

  // Add keyboard event for ESC key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && popupOverlay.classList.contains("show")) {
      closePopup();
    }
  });

  function handleEnvelopeClick(e) {
    e.preventDefault();

    if (isAnimating) return;

    if (!horizontalRibbonRemoved) {
      removeRibbon(horizontalRibbon, "horizontal");
      horizontalRibbonRemoved = true;
    } else if (!verticalRibbonRemoved) {
      removeRibbon(verticalRibbon, "vertical");
      verticalRibbonRemoved = true;
    } else {
      // Both ribbons removed, show popup
      showPopup();
    }
  }

  function removeRibbon(ribbon, direction) {
    isAnimating = true;

    // Add disappear class for animation
    ribbon.classList.add("disappear");

    // Remove corresponding ribbon bows
    if (direction === "horizontal") {
      ribbon.style.transform = "translateY(-50%) scaleX(0) rotateZ(90deg)";
      // Hide top and bottom bows
      document.getElementById("ribbon-bow-top").style.transform = "translateX(-50%) scale(0)";
      document.getElementById("ribbon-bow-bottom").style.transform = "translateX(-50%) scale(0)";
      addSparkleEffect(ribbon);
    } else {
      ribbon.style.transform = "translateX(-50%) scaleY(0) rotateZ(90deg)";
      // Hide left and right bows
      document.getElementById("ribbon-bow-left").style.transform = "translateY(-50%) rotate(90deg) scale(0)";
      document.getElementById("ribbon-bow-right").style.transform = "translateY(-50%) rotate(90deg) scale(0)";
      addSparkleEffect(ribbon);
    }

    // Reset animation flag after animation completes
    setTimeout(() => {
      isAnimating = false;
      // Hide the ribbon completely
      ribbon.style.display = "none";
      // Hide the corresponding bows
      if (direction === "horizontal") {
        document.getElementById("ribbon-bow-top").style.display = "none";
        document.getElementById("ribbon-bow-bottom").style.display = "none";
      } else {
        document.getElementById("ribbon-bow-left").style.display = "none";
        document.getElementById("ribbon-bow-right").style.display = "none";
      }
    }, 600);

    // Add gentle shake to center flower
    centerFlower.style.animation =
      "centerBloom 0.5s ease-in-out, gentleShake 0.8s ease-in-out";

    setTimeout(() => {
      centerFlower.style.animation = "centerBloom 3s ease-in-out infinite";
    }, 800);
  }

  function addSparkleEffect(element) {
    // Create temporary sparkle elements
    for (let i = 0; i < 6; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";
      sparkle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: radial-gradient(circle, #f0e4cd, #c69c6d);
                border-radius: 50%;
                pointer-events: none;
                z-index: 100;
                animation: sparkleAnimation 1s ease-out forwards;
            `;

      // Position sparkles around the ribbon
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      sparkle.style.left = centerX + (Math.random() - 0.5) * 100 + "px";
      sparkle.style.top = centerY + (Math.random() - 0.5) * 100 + "px";

      document.body.appendChild(sparkle);

      // Remove sparkle after animation
      setTimeout(() => {
        if (sparkle.parentNode) {
          sparkle.parentNode.removeChild(sparkle);
        }
      }, 1000);
    }
  }

  function showPopup() {
    isAnimating = true;

    // Add entrance animation to center flower
    centerFlower.style.animation = "centerBloomOpen 1s ease-out";

    setTimeout(() => {
      popupOverlay.classList.add("show");

      // Add entrance sound effect simulation (visual feedback)
      addPopupEntranceEffect();

      setTimeout(() => {
        isAnimating = false;
      }, 500);
    }, 300);
  }

  function closePopup() {
    popupOverlay.classList.remove("show");

    // Reset center flower animation
    setTimeout(() => {
      centerFlower.style.animation = "centerBloom 3s ease-in-out infinite";
    }, 500);
  }

  function addPopupEntranceEffect() {
    // Create floating hearts/petals effect
    for (let i = 0; i < 12; i++) {
      const petal = document.createElement("div");
      petal.className = "floating-petal";
      petal.style.cssText = `
                position: fixed;
                width: 8px;
                height: 12px;
                background: linear-gradient(145deg, #e8d5b7, #c69c6d);
                border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
                pointer-events: none;
                z-index: 999;
                animation: floatingPetal ${
                  3 + Math.random() * 2
                }s ease-out forwards;
            `;

      // Start from center and spread outward
      petal.style.left = "50%";
      petal.style.top = "50%";
      petal.style.transform = "translate(-50%, -50%)";

      document.body.appendChild(petal);

      // Remove petal after animation
      setTimeout(() => {
        if (petal.parentNode) {
          petal.parentNode.removeChild(petal);
        }
      }, 5000);
    }
  }

  // Add dynamic CSS animations
  const style = document.createElement("style");
  style.textContent = `
        @keyframes sparkleAnimation {
            0% {
                transform: scale(1) translate(0, 0);
                opacity: 1;
            }
            100% {
                transform: scale(0.3) translate(${
                  (Math.random() - 0.5) * 200
                }px, ${(Math.random() - 0.5) * 200}px);
                opacity: 0;
            }
        }
        
        @keyframes gentleShake {
            0%, 100% { transform: translate(-50%, -50%) rotate(0deg); }
            25% { transform: translate(-50%, -50%) rotate(2deg); }
            75% { transform: translate(-50%, -50%) rotate(-2deg); }
        }
        
        @keyframes centerBloomOpen {
            0% {
                transform: translate(-50%, -50%) scale(1);
            }
            50% {
                transform: translate(-50%, -50%) scale(1.3);
            }
            100% {
                transform: translate(-50%, -50%) scale(1.1);
            }
        }
        
        @keyframes floatingPetal {
            0% {
                transform: translate(-50%, -50%) rotate(0deg) scale(0.5);
                opacity: 0;
            }
            20% {
                opacity: 1;
                transform: translate(-50%, -50%) rotate(${
                  Math.random() * 360
                }deg) scale(1);
            }
            100% {
                transform: translate(
                    calc(-50% + ${(Math.random() - 0.5) * 800}px), 
                    calc(-50% + ${(Math.random() - 0.5) * 600}px)
                ) rotate(${Math.random() * 720}deg) scale(0.2);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);

  // Add hover effects for better interactivity
  envelope.addEventListener("mouseenter", function () {
    if (!isAnimating) {
      this.style.transform = "scale(1.05)";
      centerFlower.style.animation = "centerBloom 1.5s ease-in-out infinite";
    }
  });

  envelope.addEventListener("mouseleave", function () {
    if (!isAnimating) {
      this.style.transform = "scale(1)";
      centerFlower.style.animation = "centerBloom 3s ease-in-out infinite";
    }
  });

  // Add subtle parallax effect to corner flowers on mouse move
  document.addEventListener("mousemove", function (e) {
    const flowers = document.querySelectorAll(".corner-flower");
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const moveX = (e.clientX - centerX) / centerX;
    const moveY = (e.clientY - centerY) / centerY;

    flowers.forEach((flower, index) => {
      const intensity = (index + 1) * 0.5;
      const transform = `translate(${moveX * intensity}px, ${
        moveY * intensity
      }px)`;
      flower.style.transform = transform;
    });
  });

  // Add loading animation
  window.addEventListener("load", function () {
    // Animate corner flowers entrance
    const cornerFlowers = document.querySelectorAll(".corner-flower");
    cornerFlowers.forEach((flower, index) => {
      flower.style.opacity = "0";
      flower.style.transform = "scale(0.5)";

      setTimeout(() => {
        flower.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
        flower.style.opacity = "1";
        flower.style.transform = "scale(1)";
      }, 200 * (index + 1));
    });

    // Animate envelope entrance
    envelope.style.opacity = "0";
    envelope.style.transform = "scale(0.8) translateY(50px)";

    setTimeout(() => {
      envelope.style.transition = "all 1s cubic-bezier(0.4, 0, 0.2, 1)";
      envelope.style.opacity = "1";
      envelope.style.transform = "scale(1) translateY(0)";
    }, 800);
  });
});

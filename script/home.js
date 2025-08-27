// Start of Brief History Section
// Brief History Button
const prevButton = document.querySelector('a[href="#summary-one"]');
const nextButton = document.querySelector('a[href="#summary-two"]');

const briefBarsOne = document.querySelector(".bar.one");
const briefBarsTwo = document.querySelector(".bar.two");

// Function to call the first section (show the first summary)
function showSummaryOne() {
  prevButton.classList.add("active");
  nextButton.classList.remove("active");
  briefBarsOne.classList.remove("active");
  briefBarsTwo.classList.add("active");
}

// Function to call the second section (show the second summary)
function showSummaryTwo() {
  nextButton.classList.add("active");
  prevButton.classList.remove("active");
  briefBarsOne.classList.add("active");
  briefBarsTwo.classList.remove("active");
}

// Click Event Listeners
prevButton.addEventListener("click", () => {
  showSummaryOne();
});

nextButton.addEventListener("click", () => {
  showSummaryTwo();
});

// End of Brief History Section

// Timeline Slider Animation

const timelineButtons = document.querySelectorAll("[data-card-button]");
const timelineMenuButtons = document.querySelectorAll(".menu");
const timelineCardContainer = document.querySelector(".timeline-card");

let isAnimating = false; // If the card is not in an animation state
let activeIndex = 0; // Track the current active card

function updateCard(newIndex, direction) {
  if (isAnimating) return;
  isAnimating = true;

  const activeCard = timelineCardContainer.querySelector("[data-active]"); // find the current active card
  const nextCard = timelineCardContainer.children[newIndex]; // find the index of the next card

  // Animation direction
  // Add left & right animation
  if (direction === "next") {
    activeCard.style.animation = "leftAnimationOut 0.8s linear";
    nextCard.style.animation = "leftAnimationIn 0.8s linear";
  } else if (direction === "prev") {
    activeCard.style.animation = "rightAnimationOut 0.8s linear";
    nextCard.style.animation = "rightAnimationIn 0.8s linear";
  }

  // Update active menu button
  timelineMenuButtons.forEach((btn) => btn.classList.remove("active"));
  timelineMenuButtons[newIndex].classList.add("active");

  setTimeout(() => {
    delete activeCard.dataset.active;
    nextCard.dataset.active = true;

    // Reset animation styles
    activeCard.style.animation = "";
    nextCard.style.animation = "";

    activeIndex = newIndex; // Save the new index
    isAnimating = false;
  }, 800); // match animation duration
}

// Handle next/prev buttons
timelineButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const offset = button.dataset.cardButton === "next" ? 1 : -1;
    let newIndex = activeIndex + offset; // find the next index

    if (newIndex < 0) newIndex = timelineCardContainer.children.length - 1; // if reaches the very left then will go the very right
    if (newIndex >= timelineCardContainer.children.length) newIndex = 0; // if reaches the very right then will go the very left

    updateCard(newIndex, offset === 1 ? "next" : "prev");
  });
});

// Handle menu buttons (will track the current active index)
timelineMenuButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    if (index === activeIndex || isAnimating) return;

    const direction = index > activeIndex ? "next" : "prev";
    updateCard(index, direction);
  });
});

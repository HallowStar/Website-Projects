function animateElement() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // Find the specific animation class to apply based on the element's class list
      // We look for a class that ends with '-hidden'
      const animationClass = Array.from(entry.target.classList).find(
        (animate) => animate.endsWith("-hidden")
      );

      if (animationClass) {
        // Construct the corresponding 'show' class name
        const showClass = animationClass.replace("-hidden", "-show");

        if (entry.isIntersecting) {
          entry.target.classList.add(showClass);
        } else {
          // This will reset the animation when the element scrolls out of view
          entry.target.classList.remove(showClass);
        }
      }
    });
  }, {});

  // Select all elements that have a class ending with '-hidden'
  const hiddenElements = document.querySelectorAll('[class*="-hidden"]');

  // Observe each element
  hiddenElements.forEach((el) => observer.observe(el));
}

animateElement();

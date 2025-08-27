const futureButton = document.getElementById("future-button");

const container = document.getElementById("main");

// Add new "div" element to the container
const dynamicContentContainer = document.createElement("div");
dynamicContentContainer.id = "dynamic-content-container";
container.appendChild(dynamicContentContainer);

// Will generate content if the future button is clicked
futureButton.addEventListener("click", () => {
  dynamicContentContainer.innerHTML = `

      <!-- Start of Future Hero Section -->

      <section class="hero future" id="future-hero">
        <div class="hero-content">
          <h1 class="time-hidden">
            <span class="text-color">Future</span> of The Internet
            <span class="wrap">(2030-Future)</span>
          </h1>
          <p class="time-hidden">
            Indonesia's future internet will be defined by the 6G and Robotic
            Era. This push toward advanced technologies will power smart cities
            and holographic communication, while robotics transforms key
            sectors, driving the nation toward its 2045 vision.
          </p>
        </div>
      </section>

      <section class="future-content">
        <div class="future-buttons">
          <button aria-expanded="false" aria-controls="future" id="6g-button" aria-label="generate 6g box">
            6G Era
          </button>
          <button
            aria-expanded="false"
            aria-controls="future"
            id="robotic-button"
            aria-label="generate robot box"
          >
            Robotic Era
          </button>
        </div>

        <div class="future-box future-hidden" id="future-box"></div>
      </section>

      <!-- End of Future -->
  `;

  animateElement(); // animate the elements

  const button6G = document.getElementById("6g-button");
  const buttonRobotic = document.getElementById("robotic-button");
  const futureBox = document.getElementById("future-box");

  // Add event listener to expand the page (6G Content)
  button6G.addEventListener("click", () => {
    button6G.classList.add("active"); // add active state
    buttonRobotic.classList.remove("active"); // remove the other button's active state

    const template = `
          <div class="future-header">
            <img src="img/future-icon.png" alt="Future Icon" />
            <h2>The 6G Era (2025-2035)</h2>
          </div>

          <div class="future-body">
            <div class="future-content">
              <div class="column">
                <h3>Capabilities Offers</h3>
                <h4>Ultra-Fast Internet and Low Latency</h4>
                <p>
                  6G is predicted to deliver speeds up to 100 times faster than
                  5G and extremely low latency up to 1 TB per second, supporting
                  real-time cloud computing, immersive VR/AR, and instant
                  downloads. This prediction aligns with emerging technology
                  demonstrations (e.g., 6G wireless trials achieving thousands
                  of times current speed) and industry commentary on next-gen
                  connectivity.
                </p>
                <h4>AI-Driven Networks and Services</h4>
                <p>
                  6G networks will be deeply integrated with AI, enabling
                  predictive maintenance, smarter network management, and
                  personalized digital experiences. Strategic partnerships, such
                  as Indosat–NVIDIA–Nokia collaborations in Indonesia, aim for
                  AI-powered network efficiency in preparation for 6G adoption.
                </p>
                <h4>Enabling Next-Gen Technologies</h4>
                <p>
                  6G is seen as the platform for advanced services like
                  holographic communications, digital twins, telemedicine, and
                  precision robotics, according to global roadmaps and
                  Indonesian policy discussions at industry summits and forums.
                </p>
              </div>
              <figure>
                <img src="img/6g-era-img.jpg" alt="6g hologram" />
                <figcaption>
                  https://spectrum.ieee.org/examining-the-impact-of-6g-telecommunications-on-society
                </figcaption>
              </figure>
            </div>

            <div class="future-card">
              <div class="future-card-box">
                <div class="card-content">
                  <h3>< 1ms</h3>
                  <h4>Latency</h4>
                  <p>
                    Allows instant responses, essential for autonomous vehicles,
                    remote surgery, and virtual experiences.
                  </p>
                </div>
                <div class="card-content">
                  <h3>$$4.5T</h3>
                  <h4>Economic Impact</h4>
                  <p>
                    Could contribute to the global economy by 2030–2040,
                    including massive impact in Asia.
                  </p>
                </div>
                <div class="card-content">
                  <h3>2045</h3>
                  <h4>Indonesia Emas Target</h4>
                  <p>
                    Will aim for Indonesia’s 2045 vision of becoming a digitally
                    advanced and high-income nation
                  </p>
                </div>
                <div class="card-content">
                  <h3>10x</h3>
                  <h4>IoT Growth</h4>
                  <p>
                    10 times more connected devices per square kilometer than
                    5G, enhancing smart cities, agriculture, and factories.
                  </p>
                </div>
              </div>
            </div>
          </div>
  `;

    futureBox.innerHTML = template; // update the box with the generated template
  });

  // Add event listener to expand the page
  buttonRobotic.addEventListener("click", () => {
    buttonRobotic.classList.add("active");
    button6G.classList.remove("active");

    const template = `
     <div class="future-header">
            <img src="img/future-icon.png" alt="Future Icon" />
            <h2>The Robotic Era (2035-2045)</h2>
          </div>

          <div class="future-body">
            <div class="future-content">
              <div class="column">
                <h3>Capabilities Offers</h3>
                <h4>Healthcare Robotics</h4>
                <p>
                  By the mid 2030s, Indonesia is predicted to adopt thousands of
                  medical robots to help with surgeries, elderly care, and
                  hospital logistics. These will help address doctor shortages
                  in rural and remote areas while improving healthcare
                  efficiency in big cities. Robots in hospitals can also
                  streamline tasks like medicine delivery, diagnostics, and
                  patient monitoring, making healthcare more accessible and
                  reliable.
                </p>
                <h4>Industrial Automation</h4>
                <p>
                  These robots will improve efficiency, precision, and safety in
                  industries like electronics, textiles, and automotive
                  manufacturing. They can help people do heavy jobs in
                  industries. By automating repetitive tasks, Indonesian
                  industries can boost global competitiveness, reduce costs, and
                  create new high-skill jobs in robotics management and
                  maintenance.
                </p>
                <h4>Agricultural Robotics</h4>
                <p>
                  Agriculture, one of Indonesia’s most vital sectors, will
                  benefit from robots and drones for precision farming. These
                  technologies will automate harvesting, particularly for rice,
                  palm oil, and coffee plantations. By increasing yields and
                  reducing labor dependency, agricultural robotics will
                  strengthen its economy and help Indonesia fight againts
                  climate change
                </p>
              </div>
              <figure>
                <img src="img/robotic-img.jpeg" alt="robot hologram" />
                <figcaption>
                  https://ohmyfacts.com/technology/31-facts-about-robotic-process-automation/
                </figcaption>
              </figure>
            </div>

            <div class="future-card">
              <div class="future-card-box">
                <div class="card-content">
                  <h3>$47.75M</h3>
                  <h4>Market Growth</h4>
                  <p>
                    The Indonesia robotics market is expected to almost double
                    from $23.8 million with a compound annual growth rate (CAGR)
                    of nearly 15%.
                  </p>
                </div>
                <div class="card-content">
                  <h3>30%</h3>
                  <h4>Manufacturing Productivity</h4>
                  <p>
                    Robotics integration in factories is expected to boost
                    manufacturing output by 30% through automation, real-time
                    data, and precision work.
                  </p>
                </div>
                <div class="card-content">
                  <h3>3M+</h3>
                  <h4>Robot Education</h4>
                  <p>
                    By 2030, robotics kits and AI tutors are projected to become
                    part of school curriculums to enhance learning and digital
                    literacy.
                  </p>
                </div>
                <div class="card-content">
                  <h3>5000+</h3>
                  <h4>Medical Robots</h4>
                  <p>
                    Robots will assist surgeries, elderly care, and hospital
                    logistics, especially in urban hospitals and remote areas
                    with doctor shortages.
                  </p>
                </div>
              </div>
            </div>
          </div>
  `;

    futureBox.innerHTML = template;
  });
});

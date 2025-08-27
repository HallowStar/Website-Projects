// Generate Information based on the content
function generateInformation(type, container) {
  let data;

  if (type === "chatgpt") {
    // Data for ChatGPT
    data = {
      name: "ChatGPT",
      description: [
        {
          heading: "Introduction and Entry to Indonesia",
          paragraph:
            "ChatGPT rapidly gained popularity in Indonesia after its global release in late 2022, quickly becoming a notable presence among digital tools. By late 2023, surveys showed that about 59% of Indonesians familiar with ChatGPT had tried it, with 39% using it on a weekly basis and 30% saying they rarely used it. Indonesia stood out in regional data for its high rate of adoption among younger, tech-savvy users, and was identified as one of the leading countries in Asia in terms of AI uptake, often leveraging ChatGPT for practical needs such as education, job preparation, and daily communication.",
        },
        {
          heading: "Benefits & Impact",
          paragraph:
            "ChatGPT’s adoption in Indonesia has brought significant benefits, transforming education and industry compared to the previous era that relied on traditional methods. Its ability to personalize learning and provide instant feedback has improved student engagement and writing skills, especially in language education. ChatGPT allows students and professionals to access resources anytime and anywhere, making learning more inclusive and accessible—even for those in remote areas. This shift from one-size-fits-all instruction to adaptive, interactive environments marks a notable change from earlier approaches, encouraging greater autonomy and efficiency while better preparing Indonesians for a digital future.",
        },
        {
          heading: "National Strategies and Future Outlook",
          paragraph:
            "Recognizing AI’s importance, the Indonesian government launched the National AI Strategy (2020–2045), which aims to strengthen digital infrastructure, nurture AI talent, implement robust data and ethical frameworks, and drive adoption in critical sectors like health, education, and smart cities. This comprehensive roadmap is actively being implemented to boost Indonesia’s competitiveness and prepare for future challenges",
        },
      ],
    };
  } else if (type === "gemini") {
    // Data for Gemini
    data = {
      name: "Gemini",
      description: [
        {
          heading: "Introduction and Entry to Indonesia",
          paragraph:
            "Google’s Gemini AI made its mark in Indonesia in early 2025 with the launch of the Gemini Academy, a first-of-its-kind partnership between Google Indonesia and the Ministry of Trade. Indonesia was chosen as the pilot for this global initiative, aiming to bring AI literacy and advanced tools to local small and medium-sized enterprises (SMEs).",
        },
        {
          heading: "Benefits & Impact",
          paragraph:
            "Gemini is empowering Indonesian SMEs to innovate, streamline operations, and expand into both domestic and international markets. With specialized AI training and scholarships, businesses gain insights on market trends and customer preferences, leading to cost reductions and higher competitiveness. The technology is accessible through mobile platforms, helping bridge digital gaps and raising Indonesia’s entrepreneurship ratio toward its national goals.",
        },
        {
          heading: "National Strategies and Future Outlook",
          paragraph:
            "The Gemini Academy’s integration into government policy reflects Indonesia’s broader strategy to build a digitally skilled workforce and nurture AI-driven business innovation. By embedding Gemini AI in business education and government services, Indonesia aims to accelerate AI adoption, support entrepreneurship, and bolster its position as a regional tech leader.",
        },
      ],
    };
  } else if (type === "deepseek") {
    // Data for Deep Seek
    data = {
      name: "Deep Seek",
      description: [
        {
          heading: "Introduction and Entry to Indonesia",
          paragraph:
            "DeepSeek, developed by a Chinese startup, entered the Indonesian AI scene in 2024–2025. Its open-source, high-performing large language model (LLM) quickly attracted attention from local developers and analysts, particularly as its cost and hardware requirements are lower than established players.",
        },
        {
          heading: "Benefits & Impact",
          paragraph:
            "DeepSeek’s low-cost, open-source models democratize access to advanced AI tools, enabling Indonesian developers and startups to experiment, build, and localize AI solutions. This is a major shift from previous dependence on expensive, foreign-hosted models, offering an opportunity for homegrown innovation and tailored AI applications in Bahasa Indonesia.",
        },
        {
          heading: "National Strategies and Future Outlook",
          paragraph:
            "Indonesia has launched projects to produce its own DeepSeek-style chatbot, supporting both Bahasa Indonesia and English, with the aim of boosting digital efficiency and research capacity. The private sector and government are working together to develop regulations and infrastructure, hoping to close the gap with leading AI nations and secure the country’s place in the global AI race.",
        },
      ],
    };
  } else {
    // Data for Claude
    data = {
      name: "Claude",
      description: [
        {
          heading: "Introduction and Entry to Indonesia",
          paragraph:
            "Claude AI, created by Anthropic, emerged as a conversation agent designed with a focus on ethical, reliable outputs. Its momentum in Indonesia followed the global rise of large language models, with local surveys noting adoption among both businesses and individual users, especially for work tasks.",
        },
        {
          heading: "Benefits & Impact",
          paragraph:
            "Claude’s ethical “Constitutional AI” design emphasizes safe, contextual, and principled responses. This has allowed Indonesian organizations to deploy AI with greater confidence in output quality for tasks such as summarization, brainstorming, and safe knowledge work, addressing previous concerns around unfiltered or biased responses that plagued earlier models.",
        },
        {
          heading: "National Strategies and Future Outlook",
          paragraph:
            "While overall AI adoption in Indonesia remains slower compared to some peers only 26% of organizations reported using advanced models like Claude—government and business initiatives are aimed at increasing safe, responsible implementation, with focus on digital literacy, ethical frameworks, and sector-wide deployment.",
        },
      ],
    };
  }

  // Clear previous content
  container.innerHTML = "";

  // Add the title at the top
  const titleHtml = `
      <h2>${data.name}</h2>
      <div class="slider-content">
          
      </div>
    `;

  container.innerHTML += titleHtml;

  // Add the rest of the content based on the data description
  data.description.forEach((item) => {
    const html = `
        <div class="content">
          <h3>${item.heading}</h3>
          <p>
            ${item.paragraph}
          </p>
        </div>
      `;

    document.querySelector(".slider-content").innerHTML += html;

    const contentItems = container.querySelectorAll(".content");

    // Add a  delay for the animation effect
    contentItems.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add("show");
      }, 100 * index);
    });
  });
}

// Modern Content Generation
const modernButton = document.getElementById("modern-button");

modernButton.addEventListener("click", () => {
  dynamicContentContainer.innerHTML = `
        <!-- Start of Hero Section (Modern) -->
  
        <section class="hero modern" id="modern-hero">
          <div class="hero-content">
            <h1 class="hero-hidden">
              <span class="text-color">Modern</span> Era
              <span class="wrap">(2024-Present)</span>
            </h1>
            <p class="hero-hidden">
              Indonesia’s modern era is defined by rapid digital growth, smart
              technologies, and global innovation, driving progress in industries,
              education, and daily life while shaping a connected and competitive
              nation.
            </p>
          </div>
        </section>
  
        <!-- End of Hero Section (Modern) -->
  
        <!-- Start of Modern Content -->
  
        <div class="modern-content">
          <h2 class="modern-hidden">Artificial <span class="text-color">Intelligence</span> Era</h2>
          <p class="modern-hidden">
            Indonesia’s artificial intelligence (AI) era started when it underwent
            rapid transformation during and after the COVID-19 pandemic, with
            national policy and industry adoption accelerating across key sectors.
            The government formalized the National AI Strategy (Stranas KA) in
            2020, prioritizing AI use in health services (such as telemedicine and
            pandemic response), education, bureaucratic reform, food security, and
            the development of smart cities. The Ministry of Health, for example,
            implemented the Telemedicine Indonesia app to connect patients with
            hospitals and doctors, demonstrating immediate public health benefits
            and improved healthcare access during the pandemic.
          </p>
  
          <div class="card-info">
            <div class="card-title">
              <img src="img/technology.png" alt="technology icon" class="modern-hidden" />
              <h2 class="modern-hidden">AI Trends</h2>
            </div>
  
            <div class="modern-card-box">
              <div class="card-content modern-hidden">
                <h3>64.7%</h3>
                <h4>AI Usage</h4>
                <p>
                  77.8% of those using it daily, especially for online information
                  searches, shopping, and photo/video editing.
                </p>
              </div>
              <div class="card-content modern-hidden">
                <h3>$366B</h3>
                <h4>Economic Growth</h4>
                <p>
                  The benefit of AI is projected to reach up to $366 billion over
                  the next decade, underscoring AI’s crucial role in Indonesia's
                  ongoing digital transformation.
                </p>
              </div>
              <div class="card-content modern-hidden">
                <h3>141.5%</h3>
                <h4>Investment Growth</h4>
                <p>
                  Investement for AI startups hit US$542.9 million in 2024,
                  indicating strong investor confidence despite slower advanced AI
                  application adoption.
                </p>
              </div>
              <div class="card-content modern-hidden">
                <h3>91%</h3>
                <h4>AI Understanding</h4>
                <p>
                  91% of Indonesians say they have a good understanding of AI,
                  making Indonesia the regional leader in AI awareness. far above
                  countries like Thailand and Singapore.
                </p>
              </div>
            </div>
          </div>
        </div>
  
        <div class="modern-content">
          <div class="modern-slider modern-hidden" style="--quantity: 4" aria-label="infinite element animation moving to the left">
            <div class="list">
              <div class="item 1" data-type="chatgpt" style="--position: 1">
                <img src="img/chat-gpt.png" alt="chat gpt logo" />
              </div>
              <div class="item 2" data-type="gemini" style="--position: 2">
                <img src="img/gemini.png" alt="gemini logo" />
              </div>
              <div class="item 3" data-type="deepseek" style="--position: 3">
                <img src="img/deep-seek.png" alt="deep seek logo" />
              </div>
              <div class="item 4" data-type="claude" style="--position: 4">
                <img
                  src="img/claude-logo-removebg-preview.png"
                  alt="claude logo"
                />
              </div>
            </div>
          </div>
  
          <div class="modern-slider-content"></div>
      </div>
      `;

  animateElement(); // Animate the element

  const modernSlider = document.querySelector(".modern-slider");
  const modernSliderContent = document.querySelector(".modern-slider-content");

  //  Will generate content if clicked on the element
  modernSlider.addEventListener("click", (e) => {
    const clickedItem = e.target.closest(".item");

    if (clickedItem) {
      // Get the data-type attribute to know which content to generate
      const type = clickedItem.dataset.type;

      // Call the function to generate the contents
      generateInformation(type, modernSliderContent);
    }
  });
});

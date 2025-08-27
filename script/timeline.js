// Fetch Data from timeline.json

fetch("../JSON/timeline.json")
  .then((response) => response.json())
  .then((jsonData) => loadTemplateEngine(jsonData))
  .catch((error) => {
    console.log("Problem");
    console.log(error);
  });

//   Function to generate templates for the data
function loadTemplateEngine(jsonData) {
  const timeline = jsonData;
  const body = document.getElementById("main");

  const data = { timeline }; // store the JSON File

  const template = `

    {{#timeline}}
        <!-- Start of Hero Section -->

        <section class="hero" id="{{year}}" style="background-image: url('{{background_image}}');">
            <div class="hero-content">
                <h1 class="time-hidden">
                    <span class="text-color">{{heading}}</span>
                    <span class="wrap">({{year}})</span>
                </h1>
                <p class="time-hidden">
                    {{subtitle}}
                </p>
            </div>
        </section>

        <!-- End of Hero Section -->

       

        <section class="article">
        <!-- Start of Article Section -->

            <article class="article-container">
            {{#contents}}
                <div class="article-box">
                    <div class="article-content">
                        <div class="article-text">
                            <h2 class="time-hidden">{{heading}}</h2>
                            <p class="time-hidden">
                            {{paragraph.one}}
                            </p>
                        </div>
                        <figure class="time-hidden">
                            <img src="{{image}}" alt="{{alt}}" />
                            <figcaption>
                            Source :
                            {{source}}
                            </figcaption>
                        </figure>
                    </div>

                    <div class="article-content">
                        {{#paragraph.rest}}
                        <p class="time-hidden">
                            {{paragraph.rest}}
                        </p>
                        {{/paragraph.rest}}
                    </div>
                </div>

            {{/contents}}

            </article>

        <!-- End of Article Section -->

        </section>
    {{/timeline}}

  `;

  let output = Mustache.render(template, data); // renders the template and data with Mustache
  body.innerHTML = output;

  animateElement();
}

const grid = document.querySelector("#products");

/* Sorteringsdata: ret id'erne, så de passer til jeres øl.
   Øl, der ikke står i en liste, tæller som "in stock" og "can". */
const soldOut = [];
const christmas = ["snowglobe", "mullitover", "centerpiece", "seasontogive", "nightcap", "nuttynice", "noplacelikegnome"];
const blackMonth = [];
const natural = ["spruce", "bretty", "raspberry"];
const barrel = ["bourboncacao", "cacaocardamom", "deepcurrents", "highseas", "maplevanillacinnamon", "tidalwawes", "stauningrye"];

const matches = {
  availability: (p, v) => (v === "sold-out" ? soldOut.includes(p.id) : !soldOut.includes(p.id)),
  season: (p, v) => (v === "christmas" ? christmas : blackMonth).includes(p.id),
  type: (p, v) => (v === "natural" ? natural.includes(p.id) : v === "barrel" ? barrel.includes(p.id) : !natural.includes(p.id) && !barrel.includes(p.id)),
};

const selected = { availability: "", season: "", type: "" };
/* Tekster til toppen af siden */
const defaultHeading = {
  title: "All beers",
  intro: `<p>Our beers include our solid and refreshing core range of beers supplemented by seasonal offerings, new releases and collaborations.</p>
          <p>Our production is carried forward by an <b>explorative</b>, <b>creative</b> and <b>spontaneous</b> brewing philosophy.</p>`,
};

const headings = {
  christmas: {
    title: "Christmas Beers",
    intro: `<p>Here you will find a collection of our Christmas beers for 2026.</p>
            <p>The variety will increase over the next few weeks to get you fully equipped to turn the busy season into a cozy season with friends and families.</p>`,
  },
  can: {
    title: "Beers in can",
    intro: `<p>Our beers in can include our solid and refreshing core range of beers supplemented by seasonal offerings, new releases and collaborations.</p>
            <p>Our production is carried forward by an <b>explorative</b>, <b>creative</b> and <b>spontaneous</b> brewing philosophy.</p>`,
  },
  natural: {
    title: "Natural Beers",
    intro: `<p>Our selection of Natural Beers are <b>carefully conceptualized</b>, brewed and packaged by us all here at Alefarm Brewing.</p>
            <p>Rustic, <b>artisinal craftmanship</b> pours from each and every bottle.</p>`,
  },
  barrel: {
    title: "Barrel-Aged beers",
    intro: `<p>Contained in this collection is all of our <b>barrel-aged beers</b> that are available for sale. This typically includes barrel-aged imperial stouts and farmhouse-style offerings.</p>
            <p>Quantities are <b>extremely limited</b>, so be sure to secure your beers before they sell out!</p>`,
  },
};

function updateHeading() {
  // Type har forrang, derefter sæson (så juleknappen fra forsiden virker)
  const key = selected.type !== "can" && selected.type ? selected.type : selected.season === "christmas" ? "christmas" : selected.type === "can" ? "can" : null;

  const h = headings[key] || defaultHeading;
  document.getElementById("shop-title").textContent = h.title;
  document.getElementById("shop-intro").innerHTML = h.intro;
}
let products = [];

function card(p) {
  const media = p.video ? `<video src="${p.video}" poster="${p.image}" autoplay muted loop playsinline></video>` : `<img src="${p.image}" alt="${p.name}">`;

  return `
    <article class="product ${p.featured ? "featured" : ""}">
    <a href="shop-singleview.html">
        ${media}
        <h2>${p.name} ${p.abv.toFixed(1)} %</h2>
        <p>From ${p.price},00 DKK</p>
      </a>
    </article>`;
}

function render() {
  const result = products.filter((p) => Object.entries(selected).every(([key, value]) => !value || matches[key](p, value)));
  updateHeading();
  grid.innerHTML = result.length ? result.map(card).join("") : "<p>No beers match your filters.</p>";
}

/* Dropdowns */
const dropdowns = document.querySelectorAll(".dropdown");

function closeAll() {
  dropdowns.forEach((d) => {
    d.querySelector(".dropdown-menu").hidden = true;
    d.querySelector(".dropdown-toggle").setAttribute("aria-expanded", "false");
  });
}

dropdowns.forEach((d) => {
  const toggle = d.querySelector(".dropdown-toggle");
  const menu = d.querySelector(".dropdown-menu");
  const text = d.querySelector(".dropdown-text");
  const key = d.dataset.filter;

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = menu.hidden;
    closeAll();
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  });

  menu.querySelectorAll("button").forEach((option) => {
    option.addEventListener("click", () => {
      const value = option.dataset.value;
      // Klik på den valgte mulighed igen fjerner filteret
      selected[key] = selected[key] === value ? "" : value;
      text.textContent = selected[key] ? option.textContent : d.dataset.label;
      closeAll();
      render();
    });
  });
});

document.addEventListener("click", closeAll);
document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());

fetch("data/products.json")
  .then((response) => response.json())
  .then((data) => {
    products = data;

    // Læs filter fra adressen, f.eks. shop.html?season=christmas
    const params = new URLSearchParams(location.search);
    if (params.get("season") === "christmas") {
      selected.season = "christmas";
      document.querySelector('[data-filter="season"] .dropdown-text').textContent = "Christmas beers";
    }

    render();
  })
  .catch((error) => {
    console.error(error);
    grid.textContent = "Could not load the beers.";
  });

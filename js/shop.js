const grid = document.querySelector("#products");

function card(p) {
  const media = p.video ? `<video src="${p.video}" poster="${p.image}" autoplay muted loop playsinline></video>` : `<img src="${p.image}" alt="${p.name}">`;

  return `
    <article class="product ${p.featured ? "featured" : ""}">
      <a href="shop-singleview.html?id=${p.id}">
        ${media}
        <h2>${p.name} ${p.abv.toFixed(1)} %</h2>
        <p>From ${p.price},00 DKK</p>
      </a>
    </article>`;
}

fetch("data/products.json")
  .then((response) => response.json())
  .then((products) => {
    grid.innerHTML = products.map(card).join("");
  })
  .catch((error) => {
    console.error(error);
    grid.textContent = "Could not load the beers.";
  });

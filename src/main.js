let btnproduct = document.querySelector('#btn-product');
let searchInput = document.getElementById("search-Input");
let res = [];

let fetchproduct = async () => {
  try {
    let data = await fetch("https://fakestoreapi.com/products");
    let newData = await data.json();

    res = newData;

    renderPro(res);

  } catch (error) {
    console.log(error);
  }
};

function renderPro(products) {
  document.querySelector(".wrapper").innerHTML = "";

  let post = products.map(item => {
    return `
      <div class="card">
        <h2>${item.title}</h2>
        <img class="pro-img" src="${item.image}">
        <p>${item.description}</p>
        <h3>${item.price}</h3>
        <h5>${item.category}</h5>
      </div>
    `;
  });

  document.querySelector(".wrapper")
    .insertAdjacentHTML("beforeend", post.join(""));
}

btnproduct.addEventListener("click", fetchproduct);

searchInput.addEventListener("input", () => {
  let value = searchInput.value.toLowerCase();

  let filteredPro = res.filter(item =>
    item.title.toLowerCase().includes(value)
  );

  renderPro(filteredPro);
});

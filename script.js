const productList = document.getElementById("productList");
const output = document.getElementById("output");

productList.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    const id = e.target.dataset.id;
    const price = e.target.dataset.price;

    output.textContent = `You selected product ID: ${id}, Price: $${price}`;
  }
});


import { setLocalStorage , getLocalStorage} from './utils.mjs';

export default class ProductDetails {
  constructor(productId, dataSource) {
    this.productId = productId;
    this.product = {};
    this.dataSource = dataSource;
  }

  async init() {
    // 1. Fetch product details
    this.product = await this.dataSource.findProductById(this.productId);

    // 2. Render the product HTML
    this.renderProductDetails();

    // 3. Add listener to Add to Cart button
    document
      .getElementById('addToCart')
      .addEventListener('click', this.addProductToCart.bind(this));
  }

  addProductToCart() {
    // Build cart item
    const cartItem = {
      id: this.product.Id,
      name: this.product.Name,
      price: this.product.FinalPrice,
      image: this.product.Image,
      quantity: 1
    };

    // Get existing cart
    let cart = JSON.parse(localStorage.getItem('so-cart')) || [];

    // Add new item
    cart.push(cartItem);

    // Save updated cart
    setLocalStorage('so-cart', cart);
  }

  renderProductDetails() {
    const container = document.querySelector('main');

    container.innerHTML = `
      <section class="product-detail">
        <h3>${this.product.Brand}</h3>

        <h2 class="divider">${this.product.Name}</h2>

        <img
          class="divider"
          src="${this.product.Image}"
          alt="${this.product.Name}"
        />

        <p class="product-card__price">$${this.product.FinalPrice}</p>

        <p class="product__color">${this.product.Colors}</p>

        <p class="product__description">
          ${this.product.Description}
        </p>

        <div class="product-detail__add">
          <button id="addToCart" data-id="${this.product.Id}">
            Add to Cart
          </button>
        </div>
      </section>
    `;
  }
}



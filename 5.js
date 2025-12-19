ShoppingCart.prototype.addButtonClicked = async function (item) {
  const quantityData = await new Promise((resolve) =>
    this.checkQuantityAsync(item, resolve)
  );
  const { quantity } = quantityData;

  if (quantity > 0) {
    const promisifyAddToCart = (itm, qty) =>
      new Promise((resolve) => this.addToCartAsync(itm, qty, resolve));
    const addSuccess = await promisifyAddToCart(item, 1);

    if (addSuccess) {
      const displaySuccess = await function () {
        return new Promise((resolve) => this.updateCartDisplayAsync(resolve));
      }.call(this);

      await this.showMessage(
        `${
          displaySuccess ? "Successfully" : "Unsuccessfully"
        } added item to cart`
      );
    }
  }
};

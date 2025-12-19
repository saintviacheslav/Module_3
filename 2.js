function submitOrder(user) {
  Promise.all([
    OrderAPI.getShoppingCartAsync(user),
    CustomerAPI.getProfileAsync(user),
  ])
    .then(([shoppingCart, profile]) => {
      var zipCode = profile.zipCode;
      var shippingRate = calculateShipping(shoppingCart, zipCode);
      return OrderAPI.placeOrderAsync(shoppingCart, shippingRate);
    })
    .then((orderSuccessful) => {
      console.log(
        `Your order ${orderSuccessful ? "was" : "was NOT"} placed successfully`
      );
    });
}

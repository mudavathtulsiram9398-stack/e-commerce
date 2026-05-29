import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const total = cartList.reduce(
        (acc, eachItem) => acc + eachItem.price * eachItem.quantity,
        0,
      )

      return (
        <div className="cart-summary-container">
          <h1 className="order-total-value">Rs {total}/-</h1>

          <h1 className="order-total-label">Order Total</h1>

          <p>{cartList.length} Items in cart</p>

          <button type="button" className="checkout-button">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary

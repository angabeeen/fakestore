import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  ).toFixed(2);

  return (
    <div className="container">
      <h1>Shopping Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="card" style={{ marginBottom: "1rem" }}>
              <h2>{item.title}</h2>
              <p>Price: ${item.price}</p>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <button className="button" onClick={() => decreaseQuantity(item.id)}>-</button>
                <span><strong>{item.quantity}</strong></span>
                <button className="button" onClick={() => increaseQuantity(item.id)}>+</button>
              </div>

              <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>

              <button
                className="button"
                style={{ backgroundColor: "red", marginTop: "0.5rem" }}
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
          <h2>Total: ${total}</h2>
        </div>
      )}
      <Link to="/" className="button" style={{ float: "right" }}>
  Back to shopping
    </Link>
    </div>
  );
}

export default Cart;

import React, { useEffect, useState } from "react";
import { useCart } from "./context/CartContext";
import rasm1 from "../public/images/icon-add-to-cart.svg";
import rasm2 from "../public/images/illustration-empty-cart.svg";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { cart, dispatch } = useCart();

  useEffect(() => {
    setLoading(true);
    fetch(`https://json-api.uz/api/project/dessertss/desserts`)
      .then((res) => res.json())
      .then((res) => {
        setData(res.data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  const getItemQuantity = (id) => {
    const item = cart.find((p) => p.id === id);
    return item ? item.quantity : 0;
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="body">
      <h1 className="desert">Desserts</h1>
      <div className="main">
      
        <div className="asosiy">
          {data.map(({ id, name, image, category, price }) => {
            const quantity = getItemQuantity(id);
            return (
              <div key={id} className="card">
                <img className="img" src={image.desktop} alt={name} />

                <div className="btn">
                  <button
                    className="cart-btn"
                  >
                    {quantity === 0 ? (
                      <>
                        <img src={rasm1} alt="" />
                        <span
                          onClick={() =>
                            dispatch({
                              type: "ADD_TO_CART",
                              payload: { id, name, price, image },
                            })}>
                          Add to Cart
                        </span>
                      </>) : (
                      <>
                        <span className="pilus"
                          onClick={() =>
                            dispatch({ type: "DECREMENT", payload: id })
                          }
                        >
                          −
                        </span>
                        <span>{quantity}</span>
                        <span className="minus"
                          onClick={() =>
                            dispatch({ type: "INCREMENT", payload: id })
                          }>
                          +
                        </span>
                      </>
                    )}
                  </button>
                </div>

                <p className="category">{category}</p>
                <h4 className="name">{name}</h4>
                <span className="price">${price}</span>
              </div>
            );
          })}
        </div>

       
        <div className="savatcha">
          <h1 className="your">Your Cart ({cart.length})</h1>
          {cart.length === 0 ? (
            <div className="img1">
              <img src={rasm2} alt="" />
              <p>Your added items will appear here</p>
            </div>
          ) : (
            <>
              <ul className="ul">
                {cart.map((item) => (
                  <li key={item.id}>
                    {item.name} x {item.quantity} — $
                    {item.price * item.quantity}
                    <button className="ochirish"
                      onClick={() =>
                        dispatch({ type: "REMOVE_ITEM", payload: item.id })
                      }
                     
                    >
                      O'chirish
                    </button>
                  </li>
                ))}
              </ul>

              <h3 className="total">Total: ${totalPrice.toFixed(2)}</h3>
              <button className="clear"
                onClick={() => dispatch({ type: "CLEAR_CART" })}
              >
                Clear Cart
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

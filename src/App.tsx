import { useState } from "react";
import Card from "./components/Card";
import { products } from "./products";

function App() {
  const [counts, setCounts] = useState<Record<number, number>>({});

  const addToCart = (id: number) => {
    setCounts({ ...counts, [id]: (counts[id] ?? 0) + 1 });
  };

  let total = 0;
  for (const product of products) {
    total = total + product.price * (counts[product.id] ?? 0);
  }

  return (
    <div className="shop">
      <h1>Магазин</h1>
      <div className="shop__summary">
        <p className="total">Итого: {total} ₽</p>
        <button
          className="reset"
          onClick={() => setCounts({})}
          disabled={total === 0}
        >
          Сбросить
        </button></div>
      <div className="cards">
        {products.map((product) => (
          <Card
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
            count={counts[product.id] ?? 0}
            onAdd={() => addToCart(product.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

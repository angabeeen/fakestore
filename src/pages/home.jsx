import { useEffect, useState } from 'react';
import { getAllProducts, getCategories, getProductsByCategory } from '../api/fakestore';
import ProductCard from '../components/ProductCard';
import { Link } from "react-router-dom";




function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getAllProducts().then((res) => setProducts(res.data));
    getCategories().then((res) => setCategories(res.data));
  }, []);

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    if (category === "all") {
      getAllProducts().then((res) => setProducts(res.data));
    } else {
      getProductsByCategory(category).then((res) => setProducts(res.data));
    }
  };

  return (
    <div className="container">
      <h1>All Products</h1>
      <select onChange={handleCategoryChange} style={{ marginBottom: '1rem' }}>
        <option value="all">All</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <Link to="/cart" className="button" style={{ float: "right" }}>
  🛒 View Cart
    </Link>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      
    </div>
    
  );
}

export default Home;
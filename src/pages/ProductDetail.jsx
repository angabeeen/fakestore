import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProductById } from '../api/fakestore';
import { useCart } from '../context/CartContext';
import Spinner from '../components/Spinner.jsx'

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    getProductById(id)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p><Spinner/></p>;
  if (!product) return <p>Product Not Found</p>;

  return (
    <div className="container">
      <div className="details">
        <img src={product.image} alt={product.title} style={{ maxWidth: '300px' }} />
        <div>
          <h1>{product.title}</h1>
          <p><strong>Category:</strong> {product.category}</p>
          <p className="price">${product.price}</p>
          <p>{product.description}</p>
          <button className="button" style={{ marginTop: '1rem' }} onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

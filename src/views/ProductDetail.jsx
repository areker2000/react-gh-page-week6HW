import axios from 'axios';
import { useLocation } from 'react-router';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

const ProductDetail = () => {
  const location = useLocation();
  const productInfo = location.state?.productDetail.product;
  if (!productInfo) {
    return <div className="container mt-5">沒有可用的資料</div>;
  }

  const addToCart = async (id, qty = 1) => {
    try {
      const data = {
        product_id: id,
        qty,
      };
      const res = await axios.post(`${API_BASE}/api/${API_PATH}/cart`, {
        data,
      });
      alert('加入商品成功');
    } catch (error) {
      console.error('加入購物車失敗', error);
    }
  };

  return (
    <>
      <div className="container mt-5">
        <div className="col-md-4 mb-3">
          <div className="card">
            <img
              src={productInfo.imageUrl}
              className="card-img-top"
              alt={productInfo.title}
            />
            <div className="card-body">
              <h5 className="card-title">{productInfo.title}</h5>
              <p className="card-text">{productInfo.description}</p>
              <p className="card-text">
                <strong>分類：</strong>
                {productInfo.category}
              </p>
              <p className="card-text">
                <strong>單位：</strong>
                {productInfo.unit}
              </p>
              <p className="card-text">
                <strong>原價：</strong>
                {productInfo.origin_price} 元
              </p>
              <p className="card-text">
                <strong>現價：</strong>
                {productInfo.price} 元
              </p>
              <a
                className="btn btn-primary"
                onClick={() => addToCart(productInfo.id)}
              >
                立即購買
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;

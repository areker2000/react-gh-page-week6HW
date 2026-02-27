import axios from 'axios';
import * as bootstrap from 'bootstrap';
import { useEffect, useRef, useState } from 'react';
import { CircularProgress } from 'react-loader-spinner';
import { useNavigate } from 'react-router';
import ProductModal from '../components/ProductModal';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

const Products = () => {
  const [product, setProduct] = useState([]);
  const [products, setProducts] = useState([]);
  const [loadingCardId, setLoadingCardId] = useState(null);
  const [loadingProductId, setLoadingProductId] = useState(null);
  const productModalRef = useRef(null);

  const navigate = useNavigate();

  const viewDetail = async (id) => {
    setLoadingProductId(id);
    try {
      const res = await axios.get(`${API_BASE}/api/${API_PATH}/product/${id}`);
      setProduct(res.data.product);
      productModalRef.current.show();
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoadingProductId(null);
    }
  };

  const closeModal = () => {
    productModalRef.current.hide();
  };

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/${API_PATH}/products`);
        setProducts(res.data.products);
      } catch (error) {
        console.error('取得產品失敗', error);
      }
    };
    getProducts();

    productModalRef.current = new bootstrap.Modal('#productModal');
  }, []);

  const addToCart = async (id, qty = 1) => {
    setLoadingCardId(id);
    try {
      const data = {
        product_id: id,
        qty,
      };
      const res = await axios.post(`${API_BASE}/api/${API_PATH}/cart`, {
        data,
      });
    } catch (error) {
      console.error('加入購物車失敗', error);
    } finally {
      setLoadingCardId(null);
    }
  };

  return (
    <>
      <p className="h1 m-5">產品列表</p>
      <div className="container mt-5">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>圖片</th>
              <th>商品名稱</th>
              <th>價格</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td style={{ width: '200px' }}>
                  <div
                    style={{
                      height: '100px',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundImage: `url(${product.imageUrl})`,
                    }}
                  ></div>
                </td>
                <td>{product.title}</td>
                <td>
                  <del className="h6">原價：{product.origin_price}</del>
                  <div className="h5">特價：{product.price}</div>
                </td>
                <td>
                  <div className="btn-group btn-group-sm">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => viewDetail(product.id)}
                      disabled={loadingProductId === product.id}
                    >
                      {loadingProductId === product.id ? (
                        <CircularProgress height={16} />
                      ) : (
                        '查看更多'
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => addToCart(product.id)}
                      disabled={loadingCardId === product.id}
                    >
                      {loadingCardId === product.id ? (
                        <CircularProgress height={16} />
                      ) : (
                        '加到購物車'
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ProductModal
        product={product}
        addToCart={addToCart}
        closeModal={closeModal}
      />
      {/* <div className="container mt-5">
        <div className="row">
          {products.map((product) => {
            return (
              <div className="col-md-4 mb-3" key={product.id}>
                <div className="card">
                  <img
                    src={product.imageUrl}
                    className="card-img-top"
                    alt={product.title}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text">{product.description}</p>
                    <p className="card-text">
                      <strong>價格：</strong>
                      {product.price} 元
                    </p>
                    <p className="card-text">
                      <small>單位：{product.unit}</small>
                    </p>
                    <a
                      className="btn btn-primary"
                      onClick={() => viewDetail(product.id)}
                    >
                      查看更多
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div> */}
    </>
  );
};

export default Products;

import { useState } from 'react';

const ProductModal = ({ product, addToCart, closeModal }) => {
  const [qty, setQty] = useState(1);

  const cartHandler = () => {
    addToCart(product.id, qty);
    closeModal();
  };

  return (
    <div className="modal" id="productModal">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">產品名稱：{product.title}</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <img className="w-100" src={product.imageUrl} />
            <p className="mt-3">產品內容：{product.content}</p>
            <p>產品描述：{product.description}</p>
            <p>
              價錢：<del>原價 ${product.origin_price}</del>，特價：$
              {product.price}
            </p>
            <div className="d-flex align-items-center">
              <label style={{ width: '150px' }}>購買數量：</label>
              <button
                className="btn btn-danger"
                type="button"
                id="button-addon1"
                aria-label="Decrease quantity"
                onClick={(e) => setQty((pre) => (pre === 1 ? 1 : pre - 1))}
              >
                <b>-</b>
              </button>
              <input
                className="form-control"
                type="number"
                min="1"
                max="10"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
              />
              <button
                className="btn btn-primary"
                type="button"
                id="button-addon2"
                aria-label="Decrease quantity"
                onClick={(e) => setQty((pre) => (pre === 10 ? 10 : pre + 1))}
              >
                <b>+</b>
              </button>
            </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => cartHandler()}
            >
              加入購物車
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;

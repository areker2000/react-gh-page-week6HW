import axios from 'axios';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Input from '../components/Input';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

const Cart = () => {
  const [cart, setCart] = useState([]);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      tel: '',
      address: '',
      message: '',
    },
    mode: 'onTouched',
  });

  const getCart = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      setCart(res.data.data);
    } catch (error) {
      console.error('取得購物車內容失敗', error);
    }
  };

  useEffect(() => {
    getCart();
  }, []);

  const deleteCartAll = async () => {
    try {
      const res = await axios.delete(`${API_BASE}/api/${API_PATH}/carts`);
      getCart();
    } catch (error) {
      console.error('清空購物車失敗', error);
    }
  };

  const deleteCartItem = async (id) => {
    try {
      const res = await axios.delete(`${API_BASE}/api/${API_PATH}/cart/${id}`);
      getCart();
    } catch (error) {
      console.error('刪除商品失敗', error);
    }
  };

  const updateCart = async (id, qty = 1) => {
    try {
      const data = {
        product_id: id,
        qty,
      };
      const res = await axios.put(`${API_BASE}/api/${API_PATH}/cart/${id}`, {
        data,
      });
      getCart();
    } catch (error) {
      console.error('更新商品失敗', error);
    }
  };

  const submitHandler = async (formData) => {
    try {
      const data = {
        user: formData,
        message: formData.message,
      };
      const res = await axios.post(`${API_BASE}/api/${API_PATH}/order`, {
        data,
      });
      console.log(res);
      console.log(formData);
      getCart();
      reset();
    } catch (error) {
      console.error('送出訂單失敗', error);
    }
  };

  return (
    <>
      <p className="h1 m-5">購物車</p>
      <div className="container mt-5">
        <div className="text-end">
          <button
            className="btn btn-outline-danger"
            type="button"
            onClick={() => deleteCartAll()}
          >
            清空購物車
          </button>
        </div>
        <table className="table align-middle">
          <thead>
            <tr>
              <th></th>
              <th>品名</th>
              <th>數量/單位</th>
              <th className="text-end">單價</th>
              <th className="text-end">小計</th>
            </tr>
          </thead>
          <tbody>
            {cart?.carts &&
              cart?.carts.map((item) => (
                <tr key={item.id}>
                  <td>
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => deleteCartItem(item.id)}
                    >
                      刪除
                    </button>
                  </td>
                  <td>{item.product.title}</td>
                  <td>
                    <div className="input-group input-group-sm">
                      <input
                        className="form-control"
                        type="number"
                        onChange={(e) =>
                          updateCart(item.id, Number(e.target.value))
                        }
                        defaultValue={item.qty}
                        min="1"
                      />
                      <div className="input-group-text">
                        /{item.product.unit}
                      </div>
                    </div>
                  </td>
                  <td className="text-end">{item.product.price}</td>
                  <td className="text-end">{item.final_total}</td>
                </tr>
              ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="4" className="text-end">
                總計
              </td>
              <td className="text-end">{cart?.total}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="m-5 row justify-content-center">
        <form className="col-md-6" onSubmit={handleSubmit(submitHandler)}>
          <p className="h2">訂單資料</p>

          <Input
            register={register}
            errors={errors}
            labelText="收件人姓名"
            id="name"
            name="name"
            type="text"
            placeholder="請輸入姓名"
            rules={{
              required: {
                value: true,
                message: '姓名為必填項目',
              },
            }}
          />
          <Input
            register={register}
            errors={errors}
            labelText="Email"
            id="email"
            name="email"
            type="email"
            placeholder="請輸入 Email"
            rules={{
              required: {
                value: true,
                message: 'Email為必填項目',
              },
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'Email格式錯誤',
              },
            }}
          />
          <Input
            register={register}
            errors={errors}
            labelText="收件人電話"
            id="tel"
            name="tel"
            type="tel"
            placeholder="請輸入電話"
            rules={{
              required: {
                value: true,
                message: '電話為必填項目',
              },
              pattern: {
                value: /^\d+$/,
                message: '電話僅能輸入數字',
              },
              minLength: {
                value: 8,
                message: '電話須超過8碼',
              },
            }}
          />
          <Input
            register={register}
            errors={errors}
            labelText="收件人地址"
            id="address"
            name="address"
            type="text"
            placeholder="請輸入地址"
            rules={{
              required: {
                value: true,
                message: '地址為必填項目',
              },
            }}
          />

          <div className="mb-3">
            <label htmlFor="message" className="form-label">
              留言
            </label>
            <textarea
              id="message"
              className="form-control"
              placeholder="（選填）"
              cols="30"
              rows="10"
              {...register('message')}
            ></textarea>
          </div>
          <div className="text-end">
            <button type="submit" className="btn btn-danger">
              送出訂單
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Cart;

import axios from 'axios';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
  });

  async function submitHandler(formData) {
    try {
      const loginData = await axios.post(`${API_BASE}/admin/signin`, formData);
      console.log(loginData);
    } catch (error) {
      console.log(error.response);
    }
  }

  return (
    <>
      <p className="h1 m-5">登入後台</p>
      <div className="container login m-5">
        <div className="row justify-content-center">
          <div className="col-8">
            <form
              id="form"
              className="form-signin"
              onSubmit={handleSubmit(submitHandler)}
            >
              <div className="form-floating mb-3">
                <input
                  type="email"
                  className={`form-control ${errors.username && 'is-invalid'}`}
                  id="username"
                  name="username"
                  placeholder="name@example.com"
                  autoFocus
                  {...register('username', {
                    required: 'Email address為必填',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Email address格式錯誤',
                    },
                  })}
                />
                <label htmlFor="username">Email address</label>
                <div className="invalid-feedback">
                  {errors?.username?.message}
                </div>
              </div>
              <div className="form-floating">
                <input
                  type="password"
                  className={`form-control ${errors.password && 'is-invalid'}`}
                  id="password"
                  name="password"
                  placeholder="Password"
                  {...register('password', {
                    required: 'Password為必填',
                    minLength: {
                      value: 6,
                      message: 'Password至少需要6碼',
                    },
                  })}
                />
                <label htmlFor="password">Password</label>
                <div className="invalid-feedback">
                  {errors?.password?.message}
                </div>
              </div>
              <button
                className="btn btn-lg btn-primary w-100 mt-3"
                type="submit"
              >
                登入
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;

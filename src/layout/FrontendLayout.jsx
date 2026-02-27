import { NavLink, Outlet } from 'react-router';

const FrontendLayout = () => {
  return (
    <>
      <header>
        <nav className="mt-5 mx-3">
          <NavLink className="h3 mt-5 mx-2">首頁</NavLink>
          <NavLink to="/products" className="h3 mt-5 mx-2">
            產品列表
          </NavLink>
          <NavLink to="/cart" className="h3 mt-5 mx-2">
            購物車
          </NavLink>
          <NavLink to="/login" className="h3 mt-5 mx-2">
            登入後台
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="mt-5 text-center">
        <p>© 2026 艾洛的網站</p>
      </footer>
    </>
  );
};

export default FrontendLayout;

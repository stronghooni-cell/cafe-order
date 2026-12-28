import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import { getToken, removeToken, request } from "./api.ts";
import { selectCartCount, useCartStore } from "./stores/cartStore.ts";
import Layout from "./components/Layout.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";
import MenuPage from "./pages/MenuPage.jsx";
import MenuDetailPage from "./pages/MenuDetailPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// 내 주문 — 처음 들어갈 때 따로 받아 오는 파일
const OrdersPage = lazy(() => import("./pages/OrdersPage.jsx"));

// 장바구니는 store(cartStore)가 맡고, App은 로그인 상태를 기억합니다
function App() {
  const [user, setUser] = useState(null); // 로그인한 사람 { id, email, name } — 없으면 null
  const [checking, setChecking] = useState(getToken() !== null); // 저장한 토큰을 서버에 확인하는 중
  const count = useCartStore(selectCartCount);

  useEffect(() => {
    document.title = count > 0 ? `(${count}) 오즈 카페` : "오즈 카페";
  }, [count]);

  useEffect(() => {
    if (!getToken()) return; // 토큰이 없으면 물을 것이 없음
    request("/auth/me") // 이 토큰의 주인이 누구인지 서버에 물음
      .then((me) => setUser(me))
      .catch(() => setUser(null)) // 토큰이 만료되었으면 로그인하지 않은 것으로
      .finally(() => setChecking(false));
  }, []);

  // 로그아웃 — 서버의 세션(Redis)을 지우고, 브라우저에 둔 토큰도 지웁니다
  function handleLogout() {
    // 로그아웃의 주소 — 문서(/docs)의 auth 묶음
    request("TODO 7", { method: "POST" })
      .catch((error) => console.error(error.message)) // 이미 끝난 세션이어도 아래는 그대로
      .finally(() => {
        removeToken();
        setUser(null);
      });
  }

  return (
    <Routes>
      <Route element={<Layout user={user} onLogout={handleLogout} />}>
        <Route index element={<MenuPage />} />
        <Route path="menu/:id" element={<MenuDetailPage user={user} />} />
        <Route path="cart" element={<CartPage user={user} />} />
        <Route
          path="login"
          element={<LoginPage user={user} checking={checking} onLogin={setUser} />}
        />
        <Route element={<PrivateRoute user={user} checking={checking} />}>
          <Route
            path="orders"
            element={
              <Suspense fallback={<p className="text-stone-500">주문 내역을 여는 중…</p>}>
                <OrdersPage />
              </Suspense>
            }
          />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;

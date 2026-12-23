import { Outlet } from "react-router";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

// 모든 페이지의 틀 — 로그인한 사람과 로그아웃 함수를 머리말에 내려보냅니다
function Layout({ user, onLogout }) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      <Header user={user} onLogout={onLogout} />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;

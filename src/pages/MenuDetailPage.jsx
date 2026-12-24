import { Link, useParams } from "react-router";
import useFetch from "../hooks/useFetch.js";
import { useCartStore } from "../stores/cartStore.ts";
import Button from "../components/Button.jsx";
import PriceForm from "../components/PriceForm.jsx";
import { API_URL } from "../api.ts";

// 메뉴 하나(/menu/:id) — 주소의 :id로 서버에서 그 메뉴만 받아 옵니다. 로그인했으면 값을 고칠 수 있습니다
function MenuDetailPage({ user }) {
  const { id } = useParams(); // 주소에서 꺼낸 값은 문자열 — "2"
  const { data: menu, error, loading, reload } = useFetch(`/menus/${id}`);
  const addToCart = useCartStore((state) => state.addToCart);

  if (loading) return <p className="text-stone-500">메뉴를 불러오는 중…</p>;
  if (error) {
    return (
      <section>
        <p className="mb-4 text-sm text-red-600">불러오지 못했습니다 — {error.message}</p>
        <Link to="/" className="text-sm text-stone-600 hover:underline">
          메뉴로
        </Link>
      </section>
    );
  }

  return (
    <article className="max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
      {menu.image_url && (
        <img
          src={API_URL + menu.image_url}
          alt={menu.name}
          className="mb-4 w-full rounded-xl object-cover"
        />
      )}
      <p className="text-sm text-stone-500">{menu.category}</p>
      <h2 className="mt-1 text-2xl font-bold">{menu.name}</h2>
      <p className="mt-1 text-lg font-bold text-amber-800">{menu.price}원</p>
      <p className="mt-3 text-stone-600">{menu.description}</p>
      <div className="mt-6 flex items-center gap-3">
        <Button onClick={() => addToCart(menu)}>담기</Button>
        <Link to="/" className="text-sm text-stone-600 hover:underline">
          메뉴로
        </Link>
      </div>
      {user && <PriceForm menu={menu} onSaved={reload} />}
    </article>
  );
}

export default MenuDetailPage;

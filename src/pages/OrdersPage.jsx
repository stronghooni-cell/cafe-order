import { useEffect, useState } from "react";
import { request } from "../api.ts";
import Button from "../components/Button.jsx";

// 내 주문(/orders) — 서버가 토큰을 보고 내 주문만 보내 줍니다. 「주문 취소」로 지웁니다
function OrdersPage() {
  const [orders, setOrders] = useState(null); // 아직 받지 않았으면 null
  const [message, setMessage] = useState("");

  useEffect(() => {
    request("/orders")
      .then((data) => setOrders(data))
      .catch((error) => setMessage(error.message));
  }, []);

  function cancelOrder(order) {
    setMessage(""); // 앞에서 실패한 글을 지움
    // 주문 취소의 메서드 — 문서(/docs)의 orders 묶음
    request(`/orders/${order.id}`, { method: "TODO 10" })
      .then(() => setOrders((prev) => prev.filter((item) => item.id !== order.id)))
      .catch((error) => setMessage(error.message));
  }

  if (!orders) {
    return <p className="text-stone-500">{message || "주문을 불러오는 중…"}</p>;
  }

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold">내 주문</h2>
      {message && <p className="mb-3 text-sm text-red-600">{message}</p>}
      {orders.length === 0 ? (
        <p className="text-stone-500">아직 주문이 없어요</p>
      ) : (
        <ul className="divide-y divide-stone-200 rounded-2xl bg-white ring-1 ring-stone-200">
          {orders.map((order) => (
            <li key={order.id} className="flex items-center justify-between gap-3 px-5 py-3">
              <span>
                {order.id}번 — {order.OrderItems.map((item) => item.Menu.name).join(", ")} —{" "}
                {order.total}원
              </span>
              <Button variant="outline" onClick={() => cancelOrder(order)}>
                주문 취소
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default OrdersPage;

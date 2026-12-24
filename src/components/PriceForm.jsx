import { useState } from "react";
import { request } from "../api.ts";
import Button from "./Button.jsx";

// 메뉴 값 고치기 — 로그인한 사람에게만 보임(서버도 토큰을 확인). 고친 뒤 onSaved로 메뉴를 다시 받게 합니다
function PriceForm({ menu, onSaved }) {
  const [price, setPrice] = useState(menu.price);
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // 메뉴 값 고치기의 메서드와 본문의 칸 이름 — 문서(/docs)의 menus 묶음
    request(`/menus/${menu.id}`, { method: "TODO 7", body: { "TODO 8": Number(price) } })
      .then((saved) => {
        setMessage(`${saved.price}원으로 고쳤어요`);
        onSaved();
      })
      .catch((error) => setMessage(error.message));
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 border-t border-stone-200 pt-4">
      <label className="flex items-center gap-2 text-sm text-stone-600">
        새 값
        <input
          type="number"
          className="w-28 rounded-lg border border-stone-300 bg-white px-3 py-2"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        원
        <Button type="submit" variant="outline">
          값 고치기
        </Button>
      </label>
      {message && <p className="mt-2 text-sm text-stone-600">{message}</p>}
    </form>
  );
}

export default PriceForm;

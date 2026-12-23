// 카페 앱의 데이터 모양 — DAY 41의 cafe-types/src/cafe.ts에서 옮김(export를 붙임)
export type Category = "커피" | "음료" | "디저트";

// 메뉴 하나 — 서버(server/models.ts의 MenuModel)가 보내는 칸과 같은 이름
export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: Category;
  description: string | null; // 설명이 없으면 null
  image_url: string | null; // 올린 사진의 주소(/uploads/…) — 사진이 없으면 null
}

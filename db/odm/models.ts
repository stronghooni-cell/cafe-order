// db/odm/models.ts — 메뉴 · 주문 문서의 모양을 interface와 스키마로 (DAY54)
// db/cafe-mongo.js(DAY46)의 menus · orders 문서와 같은 필드
import mongoose from 'mongoose';

// 메뉴 문서의 모양 — 컬렉션 menus (_id는 메뉴 번호 — DAY46 ①처럼 직접 정함)
export interface IMenu {
  _id: number;
  name: string;
  price: number;
  category: string;              // 커피 · 음료 · 디저트
  description?: string;          // 없어도 되는 필드
}

// 주문 문서의 모양 — 컬렉션 orders : 담은 메뉴는 문서 안의 배열(items)
export interface IOrder {
  items: { menuId?: number; name?: string; price?: number }[];
  total: number;
  createdAt?: Date;              // 넣을 때의 시각 — 스키마의 default가 채움
}

// 스키마 — 실행할 때 Mongoose가 문서를 검사하는 규칙 (interface와 같은 모양으로)
const menuSchema = new mongoose.Schema<IMenu>({
  _id: Number,
  name: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  description: String,
});

const orderSchema = new mongoose.Schema<IOrder>({
  items: [{ menuId: Number, name: String, price: Number }],
  total: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }, // 넣을 때의 시각
});

export const Menu = mongoose.model<IMenu>('Menu', menuSchema);
export const Order = mongoose.model<IOrder>('Order', orderSchema);

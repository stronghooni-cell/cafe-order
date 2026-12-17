// db/odm/validate.ts — Atlas에 붙지 않고 해 보는 모델 · 검사 (DAY54)
import mongoose from 'mongoose';
import { Menu, Order } from './models.ts';

// 모델이 쓰는 컬렉션 이름 — 모델 이름의 소문자 복수
console.log(Menu.collection.collectionName, Order.collection.collectionName);

// ① 맞는 메뉴 문서 — 통과하면 아무 일 없음
const lemon = new Menu({
  _id: 8, name: '레몬 마들렌', price: 3000, category: '디저트',
});
await lemon.validate();
console.log('통과 :', lemon._id, lemon.name, lemon.price);

// ② 값과 분류가 빠진 메뉴 — required인 칸이 비면 ValidationError
const bad = new Menu({ _id: 9, name: '이름만 있는 메뉴' });
try {
  await bad.validate();
} catch (error) {
  // catch의 error는 unknown — Mongoose의 ValidationError인지 확인한 뒤 씀
  if (error instanceof mongoose.Error.ValidationError) {
    console.log(error.name);      // ValidationError
    console.log(error.message);   // 무엇이 빠졌는지
  }
}

// ③ 주문 문서 — 담은 메뉴는 문서 안의 배열
const order = new Order({
  items: [
    { menuId: 1, name: '아메리카노', price: 4000 },
    { menuId: 6, name: '소금빵', price: 3500 },
  ],
  total: 7500,
});
await order.validate();
console.log(order.items.map((item) => item.name).join(', '), order.total);

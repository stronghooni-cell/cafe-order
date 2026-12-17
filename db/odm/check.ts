// db/odm/check.ts — 모델로 Atlas의 메뉴와 주문 다루기 (DAY54)
// DAY46에 메뉴를 넣은 내 Atlas 클러스터에서 돌립니다(.env.local)
import mongoose from 'mongoose';
import { env } from './env.ts';
import { Menu, Order } from './models.ts';

const uri = env('MONGODB_URI'); // Atlas 연결 문자열 — .env.local에 없으면 이름을 알려 주고 멈춤
await mongoose.connect(uri, { dbName: 'oz_cafe' });

// ① 조건으로 읽기 — 커피 가운데 4500원 이상 (DAY46 ③과 같은 조건)
const coffees = await Menu.find(
  { category: '커피', price: { $gte: 4500 } },
  { name: 1, price: 1 },
).sort({ _id: 1 });
coffees.forEach((m) => console.log(m.name, m.price));

// ② 넣기 — 8번 메뉴 레몬 마들렌
await Menu.create({
  _id: 8, name: '레몬 마들렌', price: 3000,
  category: '디저트', description: '레몬 향 버터 마들렌',
});

// ③ 고치기 — 8번 메뉴의 값을 3200원으로 ($set은 Mongoose가 붙임)
const updated = await Menu.updateOne({ _id: 8 }, { price: 3200 });
console.log(updated.matchedCount, updated.modifiedCount);

// ④ 주문 넣고 찾기 — 담은 메뉴는 배열, "items.name"으로 찾기
await Order.create({
  items: [{ menuId: 8, name: '레몬 마들렌', price: 3200 }],
  total: 3200,
});
const found = await Order.find({ 'items.name': '레몬 마들렌' });
console.log(found.length, found[0].total);

// ⑤ 지우기 — 넣어 본 주문과 메뉴
const a = await Order.deleteOne({ 'items.name': '레몬 마들렌' });
const b = await Menu.deleteOne({ _id: 8 });
console.log(a.deletedCount, b.deletedCount);

await mongoose.disconnect();

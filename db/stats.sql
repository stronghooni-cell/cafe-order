-- db/stats.sql — 오즈 카페의 판매 통계와 주문 한 묶음 (DAY45)
-- TiDB Cloud SQL Editor에 붙여 넣고 모두 실행합니다(db/cafe.sql을 먼저 — 처음 한 번).

USE oz_cafe;

-- ① 주문 수와 매출 합계
SELECT COUNT(*) AS orders, TODO 1(total) AS sales FROM orders;

-- ② 메뉴마다 담긴 수 — 많이 담긴 메뉴부터
SELECT m.name, COUNT(*) AS sold
FROM order_items oi
JOIN menus m ON oi.menu_id = m.id
TODO 2 m.id, m.name
ORDER BY sold TODO 3, m.id;

-- ③ 두 번 이상 담긴 메뉴만
SELECT m.name, COUNT(*) AS sold
FROM order_items oi
JOIN menus m ON oi.menu_id = m.id
TODO 2 m.id, m.name
TODO 4 COUNT(*) >= 2;

-- ④ 주문 하나를 표 둘에 함께 넣기 — 넣어 본 뒤 되돌림
TODO 5;
INSERT INTO orders (id, total, created_at)
  VALUES (3, 9500, '2026-11-15 09:00:00');
INSERT INTO order_items (id, order_id, menu_id)
  VALUES (6, 3, 3), (7, 3, 5);
SELECT COUNT(*) FROM orders;
TODO 6;
SELECT COUNT(*) FROM orders;

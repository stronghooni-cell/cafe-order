-- server/auth.sql — 사용자 표와 주문한 사람 열 (DAY55)
-- db/cafe.sql로 만든 oz_cafe에 — SQL Editor에서 모두 실행(처음 한 번)

USE oz_cafe;

-- 사용자 — 비밀번호 대신 bcrypt 해시(60자)만 저장
CREATE TABLE users (
  id INT PRIMARY KEY,                  -- 기본키 : 사람마다 다른 번호
  email VARCHAR(100) NOT NULL UNIQUE,  -- 로그인에 쓰는 이메일
  name VARCHAR(20) NOT NULL,
  password_hash VARCHAR(60) NOT NULL   -- bcrypt 해시
);

-- 주문한 사람 — 이미 있는 주문 1 · 2는 NULL
ALTER TABLE orders ADD COLUMN user_id INT;
ALTER TABLE orders ADD FOREIGN KEY (user_id) REFERENCES users (id);

SELECT id, total, user_id FROM orders;

-- server/image.sql — 메뉴 사진 주소를 담을 열 더하기 (DAY56)
-- auth.sql(DAY55) 다음에 — SQL Editor에서 모두 실행(처음 한 번)

USE oz_cafe;

-- 사진 파일은 서버의 uploads 폴더에, 표에는 주소만 — 처음에는 NULL
ALTER TABLE menus ADD COLUMN image_url VARCHAR(200);

SELECT id, name, image_url FROM menus;

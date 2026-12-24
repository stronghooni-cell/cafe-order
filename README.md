# 오즈 카페 — 동네 카페 주문 앱

1인 창업가 개발부트캠프 7기 「오즈 카페 함께 만들기」 과제입니다. 날마다 기능을 하나씩 더합니다.

화면(React)이 API 서버(`server` 폴더)에 요청을 보내면, API 서버가 MySQL의 `oz_cafe`에서 메뉴 · 주문 · 회원을 읽고 씁니다.

## 실행 방법

터미널을 두 개 열어 API 서버와 화면을 함께 켭니다.

**터미널 1 — API 서버** (http://localhost:8081)

```
cd server
npm install
npm run dev
```

**터미널 2 — 화면** (http://localhost:5173) : 새 터미널의 cafe-order 폴더에서

```
npm install
npm run dev
```

- `server/.env.local`이 없으면 `server/.env.example`을 복사해 값을 적습니다.
- `server/.env.local`에 DAY59 수업에서 쓴 `REDIS_URL`도 있어야 합니다.
- 데이터베이스에는 `db/cafe.sql`(DAY44) · `server/auth.sql`(DAY55) · `server/image.sql`(DAY56)을 실행해 둔 상태여야 합니다.

## DAY59 — 화면에서 Redis 캐시 확인하기

메뉴 하나(「자세히」)를 MySQL에서 읽으면 Redis에 60초 동안 두고, 그동안은 Redis에서 읽습니다. 「자세히」 화면에는 로그인한 사람에게만 보이는 「값 고치기」를 더했습니다(`src/components/PriceForm.jsx`).

1. `server/.env.local`에 `REDIS_URL`을 더하고 노션 과제의 TODO 1~6을 채운 뒤 API 서버를 켭니다. 터미널 1에 「Redis에 연결했습니다」가 찍히면 됩니다.
2. 화면도 켜서 로그인하고, 문서(http://localhost:8081/docs)의 PATCH /menus/{id}를 보며 TODO 7 · 8을 채웁니다.

| 자리 | 파일 | 채울 것 |
|---|---|---|
| TODO 7 | `src/components/PriceForm.jsx` | 메뉴 값 고치기의 메서드 |
| TODO 8 | `src/components/PriceForm.jsx` | 보낼 본문의 칸 이름 |

3. 화면에서 차례로 해 보며 터미널 1을 봅니다. MySQL에서 읽을 때는 `Executing (default): SELECT …` 줄이 찍힙니다.

| 화면에서 하는 일 | 보이는 화면 | 터미널 1 |
|---|---|---|
| 아메리카노의 「자세히」 | 4000원 | SELECT 한 줄. MySQL에서 읽고 Redis에 둠 |
| 「메뉴로」 → 60초 안에 다시 「자세히」 | 4000원 | 「자세히」를 누르면 `GET /menus/1`만 찍히고 SELECT가 없음. Redis에서 읽음 |
| 이어서 새 값에 4200 → 「값 고치기」 | 「4200원으로 고쳤어요」인데 값은 4000원 그대로 | `PATCH /menus/1 200` 다음의 `GET /menus/1`에 SELECT가 없음 |
| 「메뉴로」 | 목록의 값은 4200원 | 목록은 캐시하지 않아 SELECT |
| 60초가 지난 뒤 다시 「자세히」 | 4200원 | SELECT |

MySQL의 값은 바뀌었지만 Redis에 둔 사본은 60초가 지날 때까지 옛 값입니다. DAY60에서 고칩니다. 확인한 뒤에는 「값 고치기」로 4000원으로 되돌립니다.

어디서 읽었는지는 개발자 도구(F12)의 Network 탭에서도 볼 수 있습니다. 「자세히」를 누르고 목록의 `1`을 고르면 Response Headers에 `X-Cache: MISS`(MySQL) 또는 `X-Cache: HIT`(Redis)가 있습니다.

### 막힐 때

| 보이는 글 | 볼 곳 |
|---|---|
| 고치자마자 4200원으로 보임 | Redis의 사본이 60초가 지나 지워진 뒤에 고쳤습니다. 「자세히」를 새로 연 뒤 바로 다른 값으로 고쳐 봅니다 |
| price는 0보다 큰 숫자여야 합니다 | 서버가 본문에서 값을 찾지 못했습니다. TODO 8의 칸 이름 |
| 불러오지 못했습니다 — Failed to fetch | API 서버가 꺼져 있습니다. 터미널 1에서 `npm run dev`. 켜져 있으면 주소창이 http://localhost:5173 인지 봅니다 |
| Port 5173 is already in use | 다른 개발 서버가 5173을 쓰고 있습니다. 그 터미널에서 Ctrl + C로 끈 뒤 다시 켭니다 |
| 토큰이 만료되었습니다 | 토큰은 1시간 동안만 씁니다. 로그아웃한 뒤 다시 로그인 |
| 터미널 1에 같은 줄이 두 번 | 개발 모드의 StrictMode가 useEffect를 한 번 더 실행합니다(DAY39). 304는 내용이 그대로라는 응답입니다 |
| 터미널 1에 `OPTIONS … 204` | 토큰이나 JSON을 보내기 전에 브라우저가 먼저 보내는 사전 요청입니다(DAY51) |


## 기능 목록

- [x] DAY27 프로젝트 시작 — 강사 템플릿으로 내 저장소 만들기 · 첫 실행
- [x] DAY28 메뉴 카드 — Header · MenuCard · Footer, props
- [x] DAY29 담기 — useState로 담은 개수, useEffect로 탭 제목
- [x] DAY30 메뉴 목록과 거르기 — map · key · filter · 찾는 글자 칸 · 담은 메뉴 배열
- [x] DAY31 페이지 — 메뉴 · 메뉴 하나 · 장바구니 · 없는 주소(react-router)
- [x] DAY32 꾸미기 — Tailwind CSS, 좁은 화면 1칸 → 넓은 화면 2 · 3칸
- [x] DAY33 로그인 — Firebase Authentication, 로그인해야 들어가는 내 주문
- [x] DAY34 주문 저장과 배포 — Firestore에 주문 저장 · 내 주문 · 주문 취소, 보안 규칙, Firebase Hosting
- [x] DAY35 다듬기 — 로그인 확인 중(checking), 머리말의 이메일, 상태 지도
- [x] DAY36 Supabase로 옮겨 보기 — cafe-supabase(로그인 · orders 표 · 행 보안)
- [x] DAY37 장바구니를 Context로 — CartProvider
- [x] DAY38 장바구니를 Zustand로 — cartStore : create · set
- [x] DAY39 메뉴 불러오기와 가볍게 — useFetch · memo · useCallback · lazy
- [x] DAY40 가게 소개 페이지 — cafe-intro(Next.js), metadata · title.template, 메뉴 페이지
- [x] DAY41 데이터에 타입 — cafe-types(TypeScript), 분류 union · MenuItem interface · 합계 함수
- [x] DAY42 TypeScript 붙이기 — MenuCard.tsx · cartStore.ts, tsc 검사
- [x] DAY43 메뉴와 주문을 테이블로 — db/cafe-model.md(테이블 세 개 · 기본키 · 외래키 · 관계), db/cafe.sql(같은 설계의 SQL — DAY44에 실행)
- [x] DAY44 메뉴와 주문을 SQL로 읽고 쓰기 — db/queries.sql(SELECT · INSERT · UPDATE · DELETE · JOIN)
- [x] DAY45 판매 통계와 주문 한 묶음 — db/stats.sql(GROUP BY · ORDER BY · HAVING · 트랜잭션)
- [x] DAY46 메뉴와 주문을 MongoDB 문서로 — db/cafe-mongo.js(insertMany · insertOne · find · updateOne · deleteOne)
- [x] DAY47 카페 표를 다시 설계하기 — db/cafe_v2.sql(분류 표로 정규화 · 수량 · NOT NULL · 복합 기본키 · ON DELETE CASCADE)
- [x] DAY48 메뉴판 파일 만들기 — server(Node.js) : fs · path로 public/menus.json 읽고 쓰기, ES 모듈 · npm scripts
- [x] DAY49 매출 요약 만들기 — server/sales.js : async · await, Promise.all, try · catch(ENOENT)
- [x] DAY50 메뉴와 주문 API 만들기 — server/app.js(Express) : GET /menus · /menus/:id · ?max= · /orders, POST /orders
- [x] DAY51 미들웨어와 라우터 분리 — server : 요청 로그 · CORS · express.Router · 응답 형식 { data } · { error }
- [x] DAY52 메뉴와 주문을 모델로 — db/orm(TypeScript : 표의 모양 interface · Sequelize 모델 · 관계 · findAll · create · update · destroy · include)
- [x] DAY53 메뉴와 주문을 MySQL에 저장하기 — server(TypeScript) : Sequelize 모델(Menu · Order · OrderItem)로 oz_cafe 읽고 쓰기
- [x] DAY54 메뉴와 주문을 Mongoose 모델로 — db/odm(TypeScript : 문서의 모양 interface · Schema · model · validate · connect · create · updateOne · deleteOne)
- [x] DAY55 회원가입 · 로그인과 내 주문 — server(TypeScript) : bcryptjs · JWT · requireAuth(req.user의 타입), 남의 주문은 403
- [x] DAY56 메뉴 사진 올리기 — server(TypeScript) : multer · express.static(/uploads) · 413 · 400, req.menu · req.file의 타입
- [x] DAY57 오류 응답 정리와 로그인 시도 제한 — server(TypeScript) : httpError · express-rate-limit · morgan, 오류의 모양 HttpError
- [x] DAY58 OpenAPI 명세와 Swagger UI — server(TypeScript) : openapi.json · /docs, 화면(src) : 메뉴 · 로그인 · 주문을 API 서버로(api.ts)
- [ ] DAY59 메뉴를 Redis에 캐시하기 — server(TypeScript) : node-redis 연결(REDIS_URL은 env()) · 메뉴 하나 Cache-Aside(60초) · X-Cache, 화면(src) : 메뉴 값 고치기

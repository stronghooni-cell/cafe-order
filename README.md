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
- 데이터베이스에는 `db/cafe.sql`(DAY44) · `server/auth.sql`(DAY55) · `server/image.sql`(DAY56)을 실행해 둔 상태여야 합니다.

## DAY58 — 화면을 API 서버에 연결하기

어제까지 화면은 메뉴를 `public/menus.json`에서 읽고, 로그인과 주문은 Firebase로 보냈습니다. 오늘부터 메뉴 · 로그인 · 주문을 모두 `server`의 API로 보냅니다. 요청을 보내는 코드는 `src/api.ts`에 모았습니다.

1. 노션 과제의 TODO 1~6을 채우고 API 서버를 켭니다. http://localhost:8081/docs 에 문서가 보이면 됩니다.
2. 화면도 켭니다. 문서에 적힌 주소와 메서드를 보며 TODO 7부터 10까지 차례로 채우고, 하나를 채워 저장할 때마다 화면에서 확인합니다.

| 자리 | 파일 | 채울 것 | 채우면 보이는 화면 | 터미널 1 |
|---|---|---|---|---|
| TODO 7 | `src/pages/MenuPage.jsx` | 메뉴 목록의 주소 (문서의 menus 묶음) | 메뉴 일곱 | 200인 줄 |
| TODO 8 | `src/api.ts` | 토큰을 담아 보내는 헤더의 이름 (문서에서 Authorize한 뒤 GET /orders를 Execute하면 Curl 칸에 보임) | 로그인하면 오른쪽 위에 내 이메일 | `GET /auth/me 200` |
| TODO 9 | `src/pages/CartPage.jsx` | 주문하기의 메서드 (문서의 orders 묶음) | 담고 「주문하기」를 누르면 주문 번호 | 201인 줄 |
| TODO 10 | `src/pages/OrdersPage.jsx` | 주문 취소의 메서드 (문서의 orders 묶음) | 「주문 취소」를 누르면 그 주문이 사라짐 | 204인 줄 |

3. 문서에서 메뉴 값을 바꿔 봅니다. PATCH /menus/{id}를 Try it out → id에 1, 본문은 `{ "price": 4200 }` 그대로 Execute → 화면을 새로고침하면 아메리카노가 4200원입니다. 확인한 뒤 같은 방법으로 4000원으로 되돌립니다.

문서의 Authorize에 넣는 토큰은 POST /auth/login을 Try it out → Execute하면 응답에 있습니다(`token`의 글자, 따옴표 없이). TODO 8과 3번에서 씁니다.

로그인은 DAY55에 가입한 라테(`server/login.json`)로 하거나, 로그인 화면에서 새로 가입합니다. Firebase에 가입했던 계정은 MySQL에 없습니다.

### 막힐 때

| 보이는 글 | 볼 곳 |
|---|---|
| 불러오지 못했습니다 — Failed to fetch | API 서버가 꺼져 있습니다. 터미널 1에서 `npm run dev`. 켜져 있으면 주소창이 http://localhost:5173 인지 봅니다 |
| Port 5173 is already in use | 다른 개발 서버가 5173을 쓰고 있습니다. 그 터미널에서 Ctrl + C로 끈 뒤 다시 켭니다 |
| 로그인이 필요합니다 | 토큰이 서버에 가지 않았습니다. TODO 8의 헤더 이름 |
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
- [ ] DAY58 OpenAPI 명세와 Swagger UI — server(TypeScript) : openapi.json · /docs, 화면(src) : 메뉴 · 로그인 · 주문을 API 서버로(api.ts)

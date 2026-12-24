// server/app.ts — 오즈 카페 API : MySQL · Redis 연결 (DAY59)
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { readFile } from 'node:fs/promises';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { sequelize } from './db.ts';
import { redis } from './redis.ts';
import { httpError, toHttpError } from './errors.ts';
import type { HttpError } from './errors.ts';
import menusRouter from './routes/menus.ts';
import ordersRouter from './routes/orders.ts';
import authRouter from './routes/auth.ts';

const app = express();
const PORT = Number(process.env.PORT || 8081);

// API 명세 — 서버를 켤 때 openapi.json을 한 번 읽어 객체로 (DAY58)
const openapi = JSON.parse(await readFile('openapi.json', 'utf8'));

// 응답 헤더에서 X-Powered-By: Express를 빼기
app.disable('x-powered-by');

// ① 요청 로그 — morgan의 dev 형식 : 메서드 · 주소 · 상태 코드 (DAY57)
app.use(morgan('dev'));

// ② CORS — 카페 앱 개발 서버(npm run dev)의 JavaScript만 응답을 읽게
app.use(cors({ origin: 'http://localhost:5173' }));

// ③ JSON 본문을 읽어 req.body에 — 10kb보다 크면 413
app.use(express.json({ limit: '10kb' }));

// ④ 서버 확인 — GET /
app.get('/', (req, res) => {
  res.json({ data: '오즈 카페 API' });
});

// ⑤ /menus는 메뉴, /orders는 주문, /auth는 회원가입 · 로그인 라우터로
//    /uploads는 올린 사진 — uploads 폴더의 파일을 그대로 보냄 (DAY56)
//    /docs는 API 문서 — openapi.json을 Swagger UI 화면으로 (DAY58)
app.use('/menus', menusRouter);
app.use('/orders', ordersRouter);
app.use('/auth', authRouter);
app.use('/uploads', express.static('uploads'));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));

// ⑥ 위에서 아무도 응답하지 않은 요청 — 없는 주소 (오류를 던져 ⑦로)
app.use((req, res) => {
  throw httpError(404, '없는 주소입니다');
});

// ⑦ 오류 처리 — 실패 응답을 모두 여기서 보냄 (DAY57)
app.use((err: HttpError, req: Request, res: Response, next: NextFunction) => {
  // 응답을 이미 보내기 시작했으면 Express에 맡김
  if (res.headersSent) return next(err);
  // 패키지가 만든 오류는 상태 코드 · 한국어 메시지로
  const error = toHttpError(err);
  const status = error.status || 500;
  // 서버 쪽 오류만 스택을 터미널에
  if (status >= 500) console.error(err.stack);
  // 오류에 담긴 헤더 — 401의 WWW-Authenticate
  if (error.headers) res.set(error.headers);
  const message =
    status < 500 ? error.message : '서버에서 오류가 났습니다';
  res.status(status).json({ error: { message } });
});

// ⑧ 데이터베이스 연결을 확인한 뒤 요청 받기 — 실패하면 여기서 멈춤
await sequelize.authenticate();
console.log('데이터베이스에 연결했습니다');

// ⑨ Redis에 연결한 뒤 요청 받기 — 연결될 때까지 다시 시도 (DAY59)
await redis.connect();
console.log('Redis에 연결했습니다');

app.listen(PORT, (error) => {
  if (error) throw error; // 포트를 이미 쓰는 중이면 여기서 멈춤
  console.log(`http://localhost:${PORT} 에서 요청을 기다립니다`);
});

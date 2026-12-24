// server/routes/menus.ts — 메뉴 라우터 : /menus 주소 (DAY59)
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { Menu } from '../models.ts';
import type { MenuModel } from '../models.ts';
import requireAuth from '../middlewares/auth.ts';
import upload from '../middlewares/upload.ts';
import { httpError } from '../errors.ts';
import { redis } from '../redis.ts';

const router = express.Router();

// 메뉴 하나를 Redis에 두는 시간(초) — TTL
// 지나면 Redis가 저절로 지움
const CACHE_SECONDS = 60;

// 요청 본문의 모양 — 보내는 쪽이 칸을 빠뜨릴 수 있어 ?(없을 수 있음)
interface MenuBody {
  price?: number;
}

// ① 메뉴 목록 — GET /menus, 값으로 거르기 — GET /menus?max=4500
router.get('/', async (req, res) => {
  const { max } = req.query;
  const menus = await Menu.findAll({ order: [['id', 'ASC']] });
  const found = max
    ? menus.filter((m) => m.price <= Number(max))
    : menus;
  res.json({ data: found });
});

// ② 메뉴 하나 — GET /menus/2
//    Redis에 있으면 Redis에서, 없으면 MySQL에서 읽고 Redis에 둠
router.get('/:id', async (req, res) => {
  const key = `oz-cafe:menu:${req.params.id}`; // 메뉴마다 키 하나
  const cached = await redis.TODO 3(key); // 없으면 null
  if (cached) {
    res.set('X-Cache', 'HIT'); // Redis에서 읽음 — MySQL에 묻지 않음
    return res.json({ data: JSON.TODO 4(cached) });
  }
  const menu = await Menu.findByPk(Number(req.params.id));
  if (!menu) throw httpError(404, '메뉴를 찾을 수 없습니다');
  // JSON 글자로 바꿔 Redis에 — CACHE_SECONDS 뒤 저절로 지워짐
  await redis.set(key, JSON.TODO 5(menu), {
    expiration: { type: 'TODO 6', value: CACHE_SECONDS },
  });
  res.set('X-Cache', 'MISS'); // MySQL에서 읽고 Redis에 둠
  res.json({ data: menu });
});

// ③ 메뉴 값 고치기 — PATCH /menus/1 (로그인 필요)
router.patch('/:id', requireAuth, async (req, res) => {
  const menu = await Menu.findByPk(Number(req.params.id));
  if (!menu) throw httpError(404, '메뉴를 찾을 수 없습니다');
  const { price }: MenuBody = req.body ?? {};
  if (typeof price !== 'number' || price <= 0) {
    throw httpError(400, 'price는 0보다 큰 숫자여야 합니다');
  }
  menu.price = price;
  await menu.save(); // 바뀐 칸만 UPDATE
  res.json({ data: menu });
});

// Express의 req에 menu 칸을 더함 — findMenu를 지난 요청에만 있어 ?
declare global {
  namespace Express {
    interface Request {
      menu?: MenuModel;
    }
  }
}

// 메뉴 확인 — 찾으면 req.menu에 담고 다음으로, 없으면 404 (④에서 씀)
async function findMenu(
  req: Request<{ id: string }>, // 주소의 :id — 라우트 밖 함수라 타입을 적음
  res: Response,
  next: NextFunction,
) {
  const menu = await Menu.findByPk(Number(req.params.id));
  if (!menu) throw httpError(404, '메뉴를 찾을 수 없습니다');
  req.menu = menu; // 뒤의 라우트 함수가 쓸 메뉴
  next();
}

// ④ 메뉴 사진 올리기 — POST /menus/3/image (로그인 필요)
router.post(
  '/:id/image',
  requireAuth, // 토큰 확인 — 없거나 틀리면 401
  findMenu, // 메뉴 확인 — 없으면 404 (파일을 받기 전에)
  upload.single('image'), // image 필드의 파일 하나 — req.file
  async (req, res) => {
    if (!req.file) {
      throw httpError(400, 'image 필드에 그림 파일이 필요합니다');
    }
    const menu = req.menu!; // findMenu가 담은 메뉴 — 여기까지 왔으면 있음
    menu.image_url = `/uploads/${req.file.filename}`; // 사진 주소
    await menu.save(); // 바뀐 칸만 UPDATE
    res.json({ data: menu });
  },
);

export default router;

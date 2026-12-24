// 카페 API 서버(server 폴더)에 요청을 보내는 곳 — 화면의 요청은 모두 request()를 지남

// API 서버의 주소 — .env.local에 VITE_API_URL이 없으면 내 컴퓨터의 8081
export const API_URL: string = import.meta.env.VITE_API_URL ?? "http://localhost:8081";

// 로그인하고 받은 토큰 — 새로고침해도 남게 브라우저의 localStorage에 둠
const TOKEN_KEY = "cafe-token";
export const getToken = () => localStorage.getItem(TOKEN_KEY); // 없으면 null
export const saveToken = (token: string) => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

// 요청에 더하는 것 — fetch처럼 method와 body(객체로 주면 JSON 글자로 바꿔 보냄)
type RequestOptions = {
  method?: string;
  body?: object;
};

// 요청 하나 — 성공이면 { data }의 data를 돌려주고, 실패면 { error }의 message로 오류를 던짐
export async function request(path: string, options: RequestOptions = {}) {
  const { method = "GET", body } = options;

  const headers: Record<string, string> = {};
  const token = getToken();
  // 로그인했으면 토큰을 함께 보냄 — 문서(/docs)에서 Authorize한 뒤 Curl 칸에 보이는 헤더
  if (token) headers["Authorization"] = `Bearer ${token}`;
  if (body) headers["Content-Type"] = "application/json";

  const response = await fetch(API_URL + path, {
    method,
    headers,
    body: body && JSON.stringify(body),
  });
  if (response.status === 204) return null; // 본문이 없는 응답 — 주문 취소
  const json = await response.json();
  if (!response.ok) throw new Error(json.error.message);
  return json.data;
}

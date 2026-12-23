import { useState } from "react";
import { Navigate } from "react-router";
import { request, saveToken } from "../api.ts";
import Button from "../components/Button.jsx";

// 입력 칸 셋이 함께 쓰는 클래스 — 긴 클래스는 변수에 담아 나눠 적습니다
const inputClass =
  "block w-full rounded-lg border border-stone-300 bg-white px-3 py-2 " +
  "focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-200";

// 로그인(/login) — 서버의 /auth/signup · /auth/login에 요청을 보냅니다
function LoginPage({ user, checking, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState(""); // 회원가입에만 씀
  const [message, setMessage] = useState(""); // 실패했을 때 서버가 보낸 message

  if (checking) {
    return <p className="text-stone-500">로그인 상태를 확인하는 중…</p>;
  }
  if (user) {
    return <Navigate to="/" replace />; // 이미 로그인했으면 메뉴로
  }

  // 로그인 — 받은 토큰을 저장하고, 그 토큰의 주인을 서버에 물어 App에 알립니다
  async function login() {
    const { token } = await request("/auth/login", {
      method: "POST",
      body: { email, password },
    });
    saveToken(token);
    onLogin(await request("/auth/me"));
  }

  function handleLogin(e) {
    e.preventDefault();
    login().catch((error) => setMessage(error.message));
  }

  // 회원가입 — 가입이 되면 바로 로그인까지
  function handleSignUp() {
    request("/auth/signup", { method: "POST", body: { email, password, name } })
      .then(() => login())
      .catch((error) => setMessage(error.message));
  }

  return (
    <section className="mx-auto max-w-sm rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
      <h2 className="mb-4 text-xl font-bold">로그인</h2>
      <form onSubmit={handleLogin} className="grid gap-3">
        <input
          type="email"
          className={inputClass}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일"
        />
        <input
          type="password"
          className={inputClass}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호 (8자 이상)"
        />
        <Button type="submit">로그인</Button>
        <input
          className={inputClass}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="이름 (회원가입할 때만)"
        />
        <Button variant="outline" onClick={handleSignUp}>
          회원가입
        </Button>
      </form>
      {message && <p className="mt-3 text-sm text-red-600">{message}</p>}
    </section>
  );
}

export default LoginPage;

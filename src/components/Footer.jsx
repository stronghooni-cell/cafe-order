import { API_URL } from "../api.ts";
import useFetch from "../hooks/useFetch.js";

function Footer() {
  const { data, error, loading } = useFetch("/");

  return (
    <footer className="mx-auto max-w-5xl px-4 pb-10 text-sm text-stone-500">
      <small>© 2026 오즈 카페 · 수업용 예시</small>
      <p role="status" className="mt-2 text-stone-700">
        {loading ? "API 서버 연결 확인 중…" : error ? "API 서버에 연결하지 못했습니다" : data}
        {" · "}
        <a className="underline underline-offset-2" href={API_URL}>{API_URL}</a>
      </p>
    </footer>
  );
}

export default Footer;

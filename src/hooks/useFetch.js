import { useEffect, useState } from "react";
import { request } from "../api.ts";

// 서버의 주소(path)에서 데이터를 받아 오는 커스텀 훅 — 로딩 · 에러 · 성공 셋을 돌려줌
export default function useFetch(path) {
  const [data, setData] = useState(null); // 성공 — 받은 데이터
  const [error, setError] = useState(null); // 에러 — 실패한 까닭
  const [loading, setLoading] = useState(true); // 로딩 — 기다리는 중

  useEffect(() => {
    let ignore = false; // 정리되면 true — 늦게 온 답은 버림

    async function load() {
      try {
        const result = await request(path); // 응답 { data }의 data
        if (!ignore) {
          setData(result);
          setError(null); // 앞에서 실패했으면 그 오류를 지움
        }
      } catch (err) {
        if (!ignore) setError(err);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [path]);

  return { data, error, loading };
}

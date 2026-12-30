// React 8장 실습 3에서 만든 useFetch와 같다. 데이터를 부르는 컴포넌트마다 따로 보관한다.
import { useEffect, useState } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { signal: controller.signal });
        const body = await response.json();
        if (!response.ok) throw new Error(body.message);
        setData(body);
        setLoading(false);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err);
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;

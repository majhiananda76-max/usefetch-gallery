import { useState, useEffect, useCallback } from 'react';

export default function useFetch(url) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ key: null, data: null, error: null });

  // Identifies the current request
  const key = `${attempt}:${url}`;

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        // fetch does not throw on 404 or 500, so check it ourselves
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const data = await response.json(); // throws on malformed JSON
        setResult({ key, data, error: null });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setResult({ key, data: null, error: err.message });
        }
      }
    }

    load();
    // Cancel if the URL changes or the component unmounts
    return () => controller.abort();
  }, [url, key]);

  const refetch = useCallback(() => setAttempt((n) => n + 1), []);

  // Until the result matches the current request, we are still loading
  const loading = result.key !== key;

  return {
    data: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
    refetch,
  };
}

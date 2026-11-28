import { useState, useEffect } from 'react';
import { fetchData } from '../data/loader';

interface State<T> { data: T | null; loading: boolean; error: string | null }

export function useFetch<T>(path: string): State<T> {
  const [state, setState] = useState<State<T>>({ data: null, loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    setState({ data: null, loading: true, error: null });
    fetchData<T>(path)
      .then(data  => { if (!cancelled) setState({ data, loading: false, error: null }); })
      .catch(err  => { if (!cancelled) setState({ data: null, loading: false, error: String(err) }); });
    return () => { cancelled = true; };
  }, [path]);

  return state;
}

import { useEffect, useState } from 'react';
import api from './api';

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  useEffect(() => {
    if (!url) return;
    let active = true;
    setData(null);
    api
      .get(url)
      .then((r) => active && setData(r.data))
      .catch(() => active && setData(false));
    return () => {
      active = false;
    };
  }, [url]);
  return data;
};

// Edit nested objects by path: set('hero.headline', 'Hi'), set('stats.0.value', '5+')
export const useForm = (initial) => {
  const [v, setV] = useState(initial);
  const set = (path, val) =>
    setV((old) => {
      const next = structuredClone(old ?? {});
      const keys = path.split('.');
      const last = keys.pop();
      keys.reduce((o, k) => (o[k] ??= {}), next)[last] = val;
      return next;
    });
  return [v, set, setV];
};

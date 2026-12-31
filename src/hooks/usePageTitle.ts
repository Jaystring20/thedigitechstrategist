import { useEffect } from 'react';

/** Sets the browser tab title for a page and puts the old one back on leaving. */
export function usePageTitle(title: string) {
  useEffect(() => {
    const before = document.title;
    document.title = `${title} | Jeremiah Adeyemi`;
    return () => { document.title = before; };
  }, [title]);
}

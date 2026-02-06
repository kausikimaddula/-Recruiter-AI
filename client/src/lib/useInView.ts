import type React from "react";
import { useEffect, useState } from "react";

export function useInView<T extends Element>(
  ref: React.RefObject<T | null>,
  options: IntersectionObserverInit & { once?: boolean } = { threshold: 0.2, once: true },
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (inView && options.once) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setInView(true);
        if (options.once) observer.disconnect();
      } else if (!options.once) {
        setInView(false);
      }
    }, options);

    observer.observe(element);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, options.root, options.rootMargin, options.threshold, options.once, inView]);

  return inView;
}

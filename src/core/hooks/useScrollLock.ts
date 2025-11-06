import { useCallback, useEffect, useState } from "react";

export function useScrollLock() {
  const [locked, setLocked] = useState(false);

  const lockScroll = useCallback(() => {
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollBarWidth}px`; 
    setLocked(true);
  }, []);

  const unlockScroll = useCallback(() => {
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
    setLocked(false);
  }, []);

  useEffect(() => {
    return () => unlockScroll();
  }, [unlockScroll]);

  return { lockScroll, unlockScroll, locked };
}

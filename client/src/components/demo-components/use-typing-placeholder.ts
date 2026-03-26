import { useState, useEffect } from "react";

export function useTypingPlaceholder(texts: string[], speed = 60) {
  const [current, setCurrent] = useState(0);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const full = texts[current] ?? "";
    let timeout: ReturnType<typeof setTimeout>;
    if (typing) {
      if (text.length < full.length) {
        timeout = setTimeout(() => setText(full.slice(0, text.length + 1)), speed + Math.random() * 30);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(text.slice(0, -1)), 30);
      } else {
        setCurrent((c) => (c + 1) % texts.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [text, typing, current, texts, speed]);

  return text;
}

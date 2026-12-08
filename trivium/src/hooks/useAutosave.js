import { useEffect, useRef, useState } from "react";

export function useAutosave(valor, onSave, delay = 900) {
  const timeoutRef = useRef(null);
  const primeiraRenderRef = useRef(true);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    function handleOnline() {
      setStatus("idle");
    }
    function handleOffline() {
      setStatus("offline");
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    if (!navigator.onLine) setStatus("offline");

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    if (primeiraRenderRef.current) {
      primeiraRenderRef.current = false;
      return;
    }

    if (!navigator.onLine) {
      setStatus("offline");
      return;
    }

    setStatus("idle");
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(async () => {
      try {
        setStatus("saving");
        await onSave(valor);
        setStatus("saved");
      } catch (err) {
        console.error("[Trivium] Erro ao salvar automaticamente:", err);
        setStatus("error");
      }
    }, delay);

    return () => clearTimeout(timeoutRef.current);
  }, [valor, delay]);

  return status;
}

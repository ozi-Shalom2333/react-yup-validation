import { useRef, useEffect } from "react";

function AutoFocusInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <section>
      <input
        ref={inputRef}
        type="text"
        placeholder="Start typing..."
        aria-label="Auto-focus input"
      />
    </section>
  );
}

export default AutoFocusInput;

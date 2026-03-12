"use client";

import { useRef, useCallback } from "react";
import { formatCurrency } from "@/lib/formatters";

interface AmountInputProps {
  value: number; // centavos
  onChange: (centavos: number) => void;
}

export function AmountInput({ value, onChange }: AmountInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      // Remove tudo que não é dígito
      const digits = e.target.value.replace(/\D/g, "");
      const centavos = parseInt(digits || "0", 10);
      onChange(centavos);
    },
    [onChange]
  );

  const handleFocus = useCallback(() => {
    // Seleciona tudo ao focar
    inputRef.current?.select();
  }, []);

  return (
    <div
      className="flex flex-col items-center gap-1 cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <label className="text-xs font-medium uppercase tracking-wider text-text-secondary">
        Valor
      </label>
      <div className="relative">
        {/* Display formatado (visível) */}
        <div className="text-4xl font-bold text-text-floral tracking-tight text-center min-w-[200px]">
          {formatCurrency(value)}
        </div>
        {/* Input real (invisível, sobreposto) */}
        <input
          ref={inputRef}
          type="tel"
          inputMode="numeric"
          value={value || ""}
          onChange={handleChange}
          onFocus={handleFocus}
          className="absolute inset-0 w-full h-full opacity-0 cursor-text"
          autoFocus
        />
      </div>
    </div>
  );
}

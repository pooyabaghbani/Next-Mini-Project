"use client";

import React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  props?: React.ComponentProps<"input">;
}

function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={`border h-10 w-full min-w-0 bg-transparen shadow-xs px-3 py-1 rounded-lg border-black/10 outline-0 focus:ring-2 focus:ring-black/10 dark:placeholder-gray-200 dark:border-gray-200 ${className} ${
        props.type === "file" && "py-2 text-sm file:font-semibold"
      }`}
      {...props}
    />
  );
}

export default Input;

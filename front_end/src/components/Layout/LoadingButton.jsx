
import React from "react";
import { Loader2 } from "lucide-react";

const LoadingButton = ({
  loading = false,
  disabled = false,
  children,
  loadingText = "Processing...",
  type = "submit",
  onClick,
  className = "",
  variant = "default",
}) => {

  
  const variants = {
    default: `
      w-full py-3 px-4 rounded-lg font-medium
      bg-blue-600 enabled:hover:bg-blue-700
    `,

    gradient: `
      flex-1 min-w-0 py-4 px-4 rounded-lg font-semibold
      bg-gradient-to-r from-blue-600 to-blue-700
      enabled:hover:from-blue-700
      enabled:hover:to-blue-800
      transform enabled:hover:scale-[1.02] shadow-lg
    `,

    worker: `
      flex-1 min-w-0 px-6 py-3 rounded-xl font-semibold
      bg-gradient-to-r from-blue-600 to-purple-600
      enabled:hover:from-blue-700
      enabled:hover:to-purple-700
      transform enabled:hover:scale-105 shadow-lg
    `,

    expenseAdd: `
      flex-1 min-w-0 px-4 py-2.5 rounded-lg font-medium
      bg-gradient-to-r from-green-600 to-emerald-600
      enabled:hover:from-green-700
      enabled:hover:to-emerald-700
      shadow-md text-sm
    `,

    expenseEdit: `
      flex-1 min-w-0 px-4 py-2.5 rounded-lg font-medium
      bg-gradient-to-r from-blue-600 to-indigo-600
      enabled:hover:from-blue-700
      enabled:hover:to-indigo-700
      shadow-md text-sm
    `,

    memo: `
      flex-1 min-w-0 px-6 py-3 rounded-xl font-semibold
      bg-gradient-to-r from-purple-600 to-pink-600
      enabled:hover:from-purple-700
      enabled:hover:to-pink-700
      transform enabled:hover:scale-105 shadow-lg
    `,
  };


  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      aria-busy={loading}
      className={`
        flex items-center justify-center gap-2 text-white
        focus:outline-none focus:ring-2
        focus:ring-offset-2 focus:ring-blue-500
        disabled:opacity-60 disabled:cursor-not-allowed
        transition-all duration-200
        ${variants[variant] || variants.default}
        ${className}
      `}
    >
      {loading ? (
        <>
          <Loader2
            className="w-5 h-5 animate-spin shrink-0"
            aria-hidden="true"
          />
          <span role="status">{loadingText}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default LoadingButton;

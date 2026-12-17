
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
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      aria-busy={loading}
      className={`w-full flex items-center justify-center gap-2
        py-3 px-4 rounded-lg font-medium
        text-white bg-blue-600
        enabled:hover:bg-blue-700
        focus:outline-none focus:ring-2
        focus:ring-offset-2 focus:ring-blue-500
        disabled:opacity-60 disabled:cursor-not-allowed
        transition-all duration-200
        ${className}`}
    >
      {loading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin shrink-0" />
          <span role="status">{loadingText}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default LoadingButton;

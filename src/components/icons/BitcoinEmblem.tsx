interface BitcoinEmblemProps {
  className?: string;
  variant?: "filled" | "outline";
}

export default function BitcoinEmblem({
  className = "h-5 w-5",
  variant = "filled",
}: BitcoinEmblemProps) {
  if (variant === "outline") {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <circle
          cx="16"
          cy="16"
          r="13.5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M19.8 14.3c.6-1.1.3-2.6-1.5-3.3l.4-1.6-1-.2-.4 1.5c-.3-.1-.5-.1-.8-.2l.4-1.5-1-.2-.4 1.6-.7-.2-1.4-.3-.3 1.1s.7.2.7.2c.4.1.5.4.5.6l-.6 2.3v.1l-.8 3.1c-.1.2-.2.4-.6.3l-.7-.2-.5 1.1 1.3.3.7.2-.4 1.6 1 .2.4-1.6c.3.1.5.1.8.2l-.4 1.6 1 .2.4-1.6c1.7.3 3 .2 3.6-1.4.4-1.2 0-2-.9-2.5.6-.1 1.1-.5 1.3-1.4Zm-2.3 3.3c-.3 1.3-2.5.6-3.2.4l.6-2.3c.7.2 2.9.5 2.6 1.9Zm.3-3.4c-.3 1.2-2.1.6-2.7.4l.5-2.1c.6.2 2.5.4 2.2 1.7Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="currentColor" />
      <g transform="rotate(14 32 32)">
        <path
          d="M40.8 28.4c.6-4-2.5-6.2-6.7-7.6l1.4-5.5-3.3-.8-1.3 5.3c-.9-.2-1.8-.4-2.7-.6l1.3-5.4-3.3-.8-1.4 5.5c-.7-.2-1.4-.3-2.1-.5l-4.6-1.1-.9 3.6s2.5.6 2.4.6c1.3.3 1.6 1.2 1.5 1.9l-1.5 6.2c.1 0 .2.1.3.1h-.3l-2.2 8.7c-.2.4-.6 1-1.5.8 0 0-2.4-.6-2.4-.6l-1.7 3.8 4.3 1.1c.8.2 1.6.4 2.4.6l-1.4 5.6 3.3.8 1.4-5.5c.9.2 1.8.5 2.7.7l-1.4 5.5 3.3.8 1.4-5.6c5.7 1.1 10 .6 11.8-4.5 1.5-4.1-.1-6.5-3.1-8 2.2-.5 3.8-1.9 4.2-4.9Zm-7.6 10.6c-1 4.1-8 1.9-10.3 1.3l1.8-7.4c2.3.6 9.6 1.7 8.5 6.1Zm1.1-10.7c-.9 3.8-6.7 1.9-8.6 1.4l1.7-6.7c1.9.5 7.9 1.4 6.9 5.3Z"
          fill="#050b1e"
        />
      </g>
    </svg>
  );
}

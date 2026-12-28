interface DatabricksMarkProps {
  className?: string;
}

/** Crisp stacked diamond emblem inspired by Databricks' official brand mark */
export function DatabricksMark({ className = 'h-6 w-6' }: DatabricksMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.25 3.25 7.2l8.75 4.95L20.75 7.2 12 2.25Z"
        fill="#FF3621"
      />
      <path
        d="M3.25 11.95 12 16.9l8.75-4.95"
        stroke="#FF3621"
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.25 16.65 12 21.6l8.75-4.95"
        stroke="#FF3621"
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

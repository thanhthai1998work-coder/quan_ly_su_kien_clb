interface LoadingMessageProps {
  /** Ví dụ: "Đang tải sự kiện…" */
  label: string
}

export function LoadingMessage({ label }: LoadingMessageProps) {
  return (
    <div role="status" className="text-muted flex items-center justify-center gap-3 px-6 py-12">
      <span className="border-line border-t-leaf size-6 animate-spin rounded-full border-3 motion-reduce:animate-none" />
      {label}
    </div>
  )
}

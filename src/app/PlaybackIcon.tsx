export function PlaybackIcon({ isPlaying }: { isPlaying: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="size-5 shrink-0" aria-hidden="true">
      {isPlaying ? (
        <rect x="5.5" y="5.5" width="9" height="9" rx="1" />
      ) : (
        <path d="M6.5 5.75v8.5a.75.75 0 0 0 1.14.64l6.9-4.25a.75.75 0 0 0 0-1.28l-6.9-4.25a.75.75 0 0 0-1.14.64Z" />
      )}
    </svg>
  )
}

import { useRef, useState, type DragEvent } from 'react'
import { ImageUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ImageDropzoneProps {
  onSelectFiles: (files: File[]) => void
}

export function ImageDropzone({ onSelectFiles }: ImageDropzoneProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragOver(false)
    if (event.dataTransfer.files.length) onSelectFiles(Array.from(event.dataTransfer.files))
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault()
        setIsDragOver(true)
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click()
      }}
      className={cn(
        'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-10 text-center transition-colors',
        isDragOver ? 'border-primary bg-primary/5' : 'border-input hover:bg-accent/50',
      )}
    >
      <ImageUp className="h-8 w-8 text-muted-foreground" />
      <p className="text-sm font-medium">Click to upload or drag and drop</p>
      <p className="text-xs text-muted-foreground">PNG, JPEG, WEBP, or AVIF — up to 15MB each, multiple files supported</p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(event) => {
          if (event.target.files?.length) onSelectFiles(Array.from(event.target.files))
          event.target.value = ''
        }}
      />
    </div>
  )
}

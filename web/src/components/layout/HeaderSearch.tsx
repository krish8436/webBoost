import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

export function HeaderSearch() {
  return (
    <div className="relative hidden w-64 sm:block">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input placeholder="Search for something" className="pl-9" />
    </div>
  )
}

import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HeaderSearch } from '@/components/layout/HeaderSearch'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { NotificationsDropdown } from '@/components/layout/NotificationsDropdown'
import { UserMenu } from '@/components/layout/UserMenu'
import { useUiStore } from '@/stores/useUiStore'

export function Header({ title }: { title: string }) {
  const { setMobileNavOpen } = useUiStore()

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation"
          onClick={() => setMobileNavOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-semibold">{title}</h1>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <HeaderSearch />
        <ThemeToggle />
        <NotificationsDropdown />
        <UserMenu />
      </div>
    </header>
  )
}

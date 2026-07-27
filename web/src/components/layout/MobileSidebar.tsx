import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { SidebarLogo } from '@/components/layout/SidebarLogo'
import { SidebarNav } from '@/components/layout/Sidebar'
import { useUiStore } from '@/stores/useUiStore'

export function MobileSidebar() {
  const { mobileNavOpen, setMobileNavOpen } = useUiStore()

  return (
    <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
      <SheetContent side="left" className="flex w-64 flex-col p-0">
        <SheetHeader className="sr-only">
          <SheetTitle>Navigation</SheetTitle>
        </SheetHeader>
        <SidebarLogo />
        <SidebarNav />
      </SheetContent>
    </Sheet>
  )
}

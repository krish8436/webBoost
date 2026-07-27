import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="force-light relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#f9c9dc_0%,#fbdcea_45%,#fdf2f8_75%,#ffffff_100%)] px-4 py-12">
      {/* Decorative: soft rings + drifting blush blobs, all behind the content */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40" />
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30" />
        <div className="absolute -bottom-24 -left-16 h-72 w-[28rem] rounded-full bg-white/70 blur-2xl" />
        <div className="absolute -bottom-10 right-0 h-56 w-[24rem] rounded-full bg-white/60 blur-2xl" />
        <div className="absolute bottom-0 left-1/3 h-40 w-[30rem] rounded-full bg-white/80 blur-3xl" />
      </div>

      <div className="relative z-10 flex w-full justify-center">
        <Outlet />
      </div>
    </div>
  )
}

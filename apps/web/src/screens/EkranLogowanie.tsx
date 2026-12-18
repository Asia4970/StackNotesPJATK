import { LoginButton } from '../components/ui/LoginButton'
import { Logo } from '../components/ui/Logo'
import { getCurrentUser } from '../data/api'
import type { ScreenProps } from '../types'

export function EkranLogowania({ onNavigate }: ScreenProps) {
  const user = getCurrentUser()

  return (
    <main className='mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-6 bg-color-beige-100 p-8'>
      <div className='flex w-full max-w-xl flex-col items-center gap-6 rounded-3xl border-8 border-color-blue-500 bg-color-beige-100 p-8'>
        <Logo />

        <h1 className='text-3xl font-semibold text-color-muted'>Logowanie</h1>

        {user?.email && <p className='text-sm text-color-muted'>{user.email}</p>}

        <LoginButton
          onClick={() => onNavigate('home' as Parameters<ScreenProps['onNavigate']>[0])}
        />
      </div>
    </main>
  )
}

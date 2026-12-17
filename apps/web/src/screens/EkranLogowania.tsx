import { useState } from 'react'
import { Logo } from '../components/ui/Logo'
import { LoginButton } from '../components/ui/LoginButton'
import type { ScreenProps } from '../types'

export function EkranLogowania({ onNavigate }: ScreenProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  function handleSubmit(event: { preventDefault: () => void }) {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Wpisz adres e-mail oraz hasło, aby przejść dalej.')
      return
    }

    setErrorMessage(null)
    onNavigate('home' as Parameters<typeof onNavigate>[0])
  }

  return (
    <div className="flex min-h-screen flex-col bg-color-beige-100">
      <header className="flex items-center justify-between bg-color-blue-300/40 px-8 py-5">
        <button
          type="button"
          onClick={() => onNavigate('home' as Parameters<typeof onNavigate>[0])}
          aria-label="Przejdź do strony głównej"
        >
          <Logo />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('home' as Parameters<typeof onNavigate>[0])}
          aria-label="Przejdź do strony głównej"
          className="flex h-10 w-10 items-center justify-center rounded-full text-xl font-bold text-color-blue-500 hover:bg-color-blue-300/30"
        >
          ⋮
        </button>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center p-8">
        <div className="w-full max-w-2xl rounded-[32px] border-[24px] border-color-blue-500 bg-color-beige-100 px-8 py-12">
          <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-md flex-col items-center gap-8"
          >
            <h1 className="text-3xl font-semibold text-color-muted">Logowanie</h1>

            <div className="flex w-full flex-col gap-6">
              <div className="flex flex-col items-center gap-2">
                <label
                  htmlFor="login-email"
                  className="text-sm font-medium text-color-muted"
                >
                  Wprowadź mail z domeny PJATK
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errorMessage) setErrorMessage(null)
                  }}
                  placeholder="s12345@pjwstk.edu.pl"
                  className="h-11 w-full rounded-full border border-color-blue-300 bg-color-white px-4 text-sm text-color-muted outline-none focus-visible:border-color-blue-500"
                />
              </div>

              <div className="flex flex-col items-center gap-2">
                <label
                  htmlFor="login-password"
                  className="text-sm font-medium text-color-muted"
                >
                  Wprowadź hasło
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errorMessage) setErrorMessage(null)
                  }}
                  placeholder="••••••••"
                  className="h-11 w-full rounded-full border border-color-blue-300 bg-color-white px-4 text-sm text-color-muted outline-none focus-visible:border-color-blue-500"
                />
                <button
                  type="button"
                  onClick={() => {}}
                  className="mt-1 text-xs text-color-muted underline underline-offset-2 hover:text-color-blue-700"
                >
                  Nie pamiętasz hasła?
                </button>
              </div>
            </div>

            {errorMessage && (
              <p role="alert" className="text-center text-sm text-red-600">
                {errorMessage}
              </p>
            )}

            <LoginButton type="submit" label="Zaloguj" />
          </form>
        </div>
      </main>
    </div>
  )
}

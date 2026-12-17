import { type SyntheticEvent, useState } from 'react'
import { LoginButton } from '../components/ui/LoginButton'

type EkranLogowaniaProps = {
  onSuccess?: () => void
  onForgotPassword?: () => void
  brandLabel?: string
}

export function EkranLogowania({
  onSuccess,
  onForgotPassword,
  brandLabel = 'StacksNotesPJATK',
}: EkranLogowaniaProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Wpisz adres e-mail oraz hasło, aby przejść dalej.')
      return
    }

    setErrorMessage(null)
    onSuccess?.()
  }

  return (
    <div className='flex min-h-screen flex-col bg-color-beige-100'>
      <header className='flex items-center justify-between bg-color-blue-300/40 px-8 py-5'>
        <span className='inline-flex items-center rounded-full bg-color-blue-500 px-6 py-2.5 text-base font-medium text-color-white'>
          {brandLabel}
        </span>
        <span aria-hidden='true' className='text-xl font-bold text-color-blue-500'>
          ⋮
        </span>
      </header>

      <main className='flex flex-1 items-center justify-center p-6'>
        <div className='w-full max-w-2xl rounded-[32px] border-[24px] border-color-blue-500 bg-color-beige-100 px-8 py-12'>
          <form
            onSubmit={handleSubmit}
            className='mx-auto flex max-w-md flex-col items-center gap-8'
          >
            <h1 className='text-3xl font-semibold text-color-muted'>Logowanie</h1>

            <div className='flex w-full flex-col gap-6'>
              <div className='flex flex-col items-center gap-2'>
                <label htmlFor='login-email' className='text-sm font-medium text-color-muted'>
                  Wprowadź mail z domeny PJATK
                </label>
                <input
                  id='login-email'
                  type='email'
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errorMessage) setErrorMessage(null)
                  }}
                  placeholder='s12345@pjwstk.edu.pl'
                  className='h-11 w-full rounded-full border border-color-blue-300 bg-color-white px-4 text-sm text-color-muted outline-none focus-visible:border-color-blue-500'
                />
              </div>

              <div className='flex flex-col items-center gap-2'>
                <label htmlFor='login-password' className='text-sm font-medium text-color-muted'>
                  Wprowadź hasło
                </label>
                <input
                  id='login-password'
                  type='password'
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errorMessage) setErrorMessage(null)
                  }}
                  placeholder='••••••••'
                  className='h-11 w-full rounded-full border border-color-blue-300 bg-color-white px-4 text-sm text-color-muted outline-none focus-visible:border-color-blue-500'
                />
                <button
                  type='button'
                  onClick={onForgotPassword}
                  className='mt-1 text-xs text-color-muted underline underline-offset-2 hover:text-color-blue-700'
                >
                  Nie pamiętasz hasła?
                </button>
              </div>
            </div>

            {errorMessage && (
              <p role='alert' className='text-center text-sm text-red-600'>
                {errorMessage}
              </p>
            )}

            <LoginButton type='submit' label='Zaloguj' />
          </form>
        </div>
      </main>
    </div>
  )
}

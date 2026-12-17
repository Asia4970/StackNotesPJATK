import { LoginButton } from '../ui/LoginButton'

export function LoginButtonDemo() {
  return (
    <div className='flex flex-col items-start gap-4 p-6'>
      <LoginButton onClick={() => console.log('kliknięto zaloguj')} />
    </div>
  )
}

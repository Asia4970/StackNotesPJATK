import { ProfileButton } from '../ui/ProfileButton'

export function ProfileButtonDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <ProfileButton initials='AK' aria-label='Profil użytkownika AK' />
      <ProfileButton
        initials='AK'
        variant='secondary'
        aria-label='Profil użytkownika AK w wariancie dodatkowym'
      />
      <ProfileButton initials='AK' size='sm' aria-label='Mały przycisk profilu użytkownika AK' />
      <ProfileButton
        initials='AK'
        disabled
        aria-label='Wyłączony przycisk profilu użytkownika AK'
      />
    </div>
  )
}

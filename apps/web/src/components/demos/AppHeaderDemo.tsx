import { AppHeader } from '../AppHeader'

export function AppHeaderDemo() {
  return (
    <div className='flex flex-col gap-6'>
      <AppHeader
        initials='AK'
        onHomeClick={() => console.log('strona główna')}
        onProfileClick={() => console.log('profil')}
        onMenuClick={() => console.log('menu')}
      />
      <AppHeader
        initials='ŻŹ'
        onHomeClick={() => console.log('strona główna')}
        onProfileClick={() => console.log('profil')}
        onMenuClick={() => console.log('menu')}
      />
    </div>
  )
}

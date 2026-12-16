import { TopBar } from '../TopBar'

export function TopBarDemo() {
  return (
    <div className='flex flex-col gap-6 bg-beige-100 p-6'>
      <TopBar
        initials='AK'
        onProfileClick={() => console.log('profil')}
        onNotificationsClick={() => console.log('powiadomienia')}
        onMenuClick={() => console.log('menu')}
      />
      <TopBar
        initials='ŻŹ'
        onProfileClick={() => console.log('profil')}
        onNotificationsClick={() => console.log('powiadomienia')}
        onMenuClick={() => console.log('menu')}
      />
    </div>
  )
}

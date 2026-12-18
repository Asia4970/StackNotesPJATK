import { HomeButton } from '../HomeButton'

export function HomeButtonDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <HomeButton onGoHome={() => console.log('wróć na główną')} />
    </div>
  )
}

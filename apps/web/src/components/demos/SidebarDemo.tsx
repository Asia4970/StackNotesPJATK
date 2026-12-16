import { useState } from 'react'
import { Sidebar } from '../Sidebar'

export function SidebarDemo() {
  const [active, setActive] = useState('home')

  return (
    <div className='h-screen bg-beige-100'>
      <Sidebar
        active={active}
        onSelect={(item) => {
          console.log('menu', item)
          setActive(item)
        }}
      />
    </div>
  )
}

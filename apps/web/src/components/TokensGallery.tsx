export default function TokensGallery() {
  return (
    <section className='mx-auto flex max-w-app flex-col gap-6 p-8'>
      <h1>Design System – Tokens Gallery</h1>

      <h2>Kolory</h2>
      <div className='grid grid-cols-3 gap-4'>
        <div className='rounded-card bg-white p-4 text-black'>White</div>
        <div className='rounded-card bg-black p-4 text-white'>Black</div>
        <div className='rounded-card bg-muted p-4 text-black'>Muted</div>
        <div className='rounded-card bg-blue-100 p-4'>Blue 100</div>
        <div className='rounded-card bg-blue-300 p-4'>Blue 300</div>
        <div className='rounded-card bg-blue-500 p-4'>Blue 500</div>
        <div className='rounded-card bg-blue-700 p-4 text-white'>Blue 700</div>
        <div className='rounded-card bg-beige-100 p-4'>Beige 100</div>
        <div className='rounded-card bg-beige-200 p-4'>Beige 200</div>
        <div className='rounded-card bg-beige-300 p-4'>Beige 300</div>
      </div>

      <h2>Fonty</h2>
      <div className='flex flex-col gap-3'>
        <p className='font-sans'>Inter</p>
        <p className='font-mono'>Roboto Mono</p>
        <p className='font-accent'>Afacad</p>
      </div>

      <h2>Typografia</h2>
      <div className='flex flex-col gap-3'>
        <div className='text-header-1'>Header 1</div>
        <div className='text-header-2'>Header 2</div>
        <div className='text-header-3'>Header 3</div>
        <div className='text-body'>Body</div>
        <div className='text-label'>Label</div>
        <div className='text-caption'>Caption</div>
        <div className='text-small'>Small</div>
        <div className='text-note-title-small'>Note title small</div>
        <div className='text-user-name-small'>User name small</div>
        <div className='text-search'>Search</div>
        <div className='text-save'>Save</div>
        <div className='text-stack-notes'>Stack Notes</div>
        <div className='text-pol-small'>Pol small</div>
      </div>

      <h2>Cienie</h2>

      <div className='bg-white p-6 shadow-card'>Shadow card</div>

      <h2>Zaokrąglenia</h2>

      <div className='rounded-card bg-blue-500 p-6 text-black'>Radius card</div>
    </section>
  )
}

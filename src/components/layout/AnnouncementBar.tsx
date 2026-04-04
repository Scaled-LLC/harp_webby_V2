import { useSanityPage } from '@/hooks/useSanityPage'

export function AnnouncementBar() {
  const page = useSanityPage('harpHomePage')

  return (
    <div className='bg-primary py-2.5 text-center text-xs sm:text-sm font-black text-[#1c1816] tracking-wider uppercase px-3'>
      <span className='hidden sm:inline'>{page.announcementBarText}</span>
      <span className='sm:hidden'>{page.announcementBarMobileText}</span>
    </div>
  )
}

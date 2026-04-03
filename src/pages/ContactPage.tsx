export function ContactPage() {
  return (
    <main className='max-w-3xl mx-auto px-6 py-16'>
      <p className='text-zinc-500 text-sm font-semibold uppercase tracking-widest mb-2'>Get in Touch</p>
      <h1 className='text-4xl font-black text-white mb-8'>
        Contact <span className='text-gradient'>Us</span>
      </h1>
      <p className='text-zinc-400 text-base mb-12'>For support or questions regarding your purchase, please reach out — we're happy to help.</p>
      <div className='space-y-6'>
        {/* Email card */}
        <div className='flex items-start gap-4 p-6 bg-zinc-900/50 border border-white/8 rounded-2xl'>
          <div className='size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0'>
            <span className='material-symbols-outlined text-primary text-2xl'>mail</span>
          </div>
          <div>
            <p className='text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1'>Email</p>
            <a href='mailto:contact@harpmediacompany.com' className='text-primary font-semibold hover:underline'>
              contact@harpmediacompany.com
            </a>
          </div>
        </div>
        {/* Phone card */}
        <div className='flex items-start gap-4 p-6 bg-zinc-900/50 border border-white/8 rounded-2xl'>
          <div className='size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0'>
            <span className='material-symbols-outlined text-primary text-2xl'>phone</span>
          </div>
          <div>
            <p className='text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1'>Phone</p>
            <a href='tel:2705647770' className='text-primary font-semibold hover:underline'>
              270-564-7770
            </a>
          </div>
        </div>
        {/* Address card */}
        <div className='flex items-start gap-4 p-6 bg-zinc-900/50 border border-white/8 rounded-2xl'>
          <div className='size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0'>
            <span className='material-symbols-outlined text-primary text-2xl'>location_on</span>
          </div>
          <div>
            <p className='text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1'>Mailing Address</p>
            <p className='text-zinc-300'>
              Harp Media Company
              <br />
              818 18th Avenue South, 10th Floor
              <br />
              Nashville, Tennessee 37203 USA
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

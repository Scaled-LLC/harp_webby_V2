export const textTestimonials = [
  {
    name: 'Isaiah',
    initial: 'I',
    gradient: 'bg-zinc-700',
    darkText: false,
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4wnmWhqpU5cam7A5kDczYs9rqi2VhCYT05uMke0GDFGMlCvY5XiE4gnOnK9jE4xieinQZQvURcCONZQ9EGCUdTpNNGXYTZDqZ4SMaHWImXVlH2NfkpBvgd_l0V2emWoVlGCj27irizWFqcrXmeaOeFbW15FdJS1Oak4oqA6QtTCoHGVuQkDeL_IS9d-XMok0lrQo5ITW-WMGDUPifT0mNZtbDORhCsh80qu5F0ScOd9TOJpE0ew5irm5KgaftS1iSM61iCjd5tBsg',
    result: 'Youth pastor. $5K/month to $30K/month in 4 months + $55K PIF.',
    story: 'Quit his job, went all in, built a full team handling all fulfillment. Then closed a $55K paid-in-full deal on top of his best month ever.',
  },
  {
    name: 'Ben',
    initial: 'B',
    gradient: 'bg-gradient-to-br from-amber-400 to-amber-600',
    darkText: true,
    result: 'Freelancer. $6K/month to $30K-$40K/month consistently. Best month: $75K.',
    story:
      "Clients kept dropping off and he couldn't break past the ceiling. Six months later he was stacking $30K to $40K months like clockwork. Over $500K in new deals in a year.",
  },
  {
    name: 'Michael',
    initial: 'M',
    gradient: 'bg-gradient-to-br from-stone-400 to-stone-600',
    darkText: false,
    result: '$27K PIF in 5 days. No ads.',
    story: 'Used the pitch deck templates and starter offer we built for him. Closed a $27K paid-in-full deal before he ever ran a single ad.',
  },
  {
    name: 'Luke',
    initial: 'L',
    gradient: 'bg-gradient-to-br from-yellow-500 to-yellow-700',
    darkText: true,
    result: 'Zero to $20K/month MRR in 1 month. Sold for $60K. Did it again.',
    story: 'Started from nothing. Built it, proved the system worked, sold the whole agency, then did the exact same thing with a new one.',
  },
  {
    name: 'Jake',
    initial: 'J',
    gradient: 'bg-gradient-to-br from-orange-400 to-orange-600',
    darkText: true,
    result: 'AI agency. $45K PIF. Same system, different service.',
    story: 'Proved the method works way beyond video. Same pitch structure. Same sales process. Different service. Same results.',
  },
]

export const videoTestimonials = [
  { id: '07glrx95lp', name: 'testimonial-interview-1' },
  { id: 'uflp867pdl', name: 'testimonial-interview-2' },
  { id: 'i7dwts84ut', name: 'testimonial-interview-3' },
]

export const proofImages = Array.from({ length: 10 }, (_, i) => `/assets/t${i + 1}.png`)

/**
 * Order for the liquid-glass **wall** on `/watch`: round-robin into columns uses array index.
 * Swaps t7 ↔ t9 so the 7th screenshot (often tallest in col 1) lands in the **right** column’s
 * bottom slot instead of stranding whitespace. Lightbox order follows this array.
 */
export const proofImagesWallOrder: readonly string[] = (() => {
  const a = [...proofImages]
  ;[a[6], a[8]] = [a[8], a[6]]
  return a
})()

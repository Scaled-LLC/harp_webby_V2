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

export const proofImages = Array.from({ length: 10 }, (_, i) => `/assets/t${i + 1}.webp`)

/**
 * Column order for the liquid-glass proof wall on `/watch`.
 * Used with `distribution='sequential'`: positions 0-2 → LEFT col (3 items),
 * 3-5 → MID col (3 items), 6-9 → RIGHT col (4 items).
 *
 * Height-balanced layout (estimated px at rendered column width):
 *   LEFT  [0-2]: t1 Jonas Shaw (~650) + t4 Christian Ely (~300) + t3 Parker Yeo (~100) ≈ 1050px
 *   MID   [3-5]: t2 Jimmy Burggraf (~600) + t5 (~225) + t8 (~225)                       ≈ 1050px
 *   RIGHT [6-9]: t6 (~225) + t7 Brandon Samuel (~225) + t9 Cade Estes (~300) + t10 Erik Tasker (~275) ≈ 1025px
 *
 * Key: t3 (Parker Yeo, tiny) moved to the BOTTOM of the left col to absorb the height it
 * donated to the right col before. t10 (Erik Tasker) moved from left to right so that
 * the right col's 4 medium cards roughly equal the left/mid cols that each contain one
 * full-height iPhone/text screenshot.
 */
export const proofImagesWallOrder: readonly string[] = [
  proofImages[0], // t1  – left:  Jonas Shaw (tall iPhone chat)
  proofImages[3], // t4  – left:  Christian Ely (medium)
  proofImages[2], // t3  – left:  Parker Yeo (tiny — at bottom of left, absorbs height diff)
  proofImages[1], // t2  – mid:   Jimmy Burggraf (tall text)
  proofImages[4], // t5  – mid
  proofImages[7], // t8  – mid
  proofImages[5], // t6  – right
  proofImages[6], // t7  – right: Brandon Samuel
  proofImages[8], // t9  – right: Cade Estes
  proofImages[9], // t10 – right: Erik Tasker
]

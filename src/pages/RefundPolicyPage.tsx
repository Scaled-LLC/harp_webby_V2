export function RefundPolicyPage() {
  return (
    <main className='max-w-3xl mx-auto px-6 py-16'>
      <p className='text-zinc-500 text-sm font-semibold uppercase tracking-widest mb-2'>Legal</p>
      <h1 className='text-4xl font-black text-white mb-2'>
        Refund <span className='text-gradient'>Policy</span>
      </h1>
      <p className='text-zinc-400 text-sm mb-12'>Harp Media Method | Effective Date: January 1, 2025</p>

      <div className='prose prose-invert prose-zinc max-w-none space-y-8 text-zinc-300 text-base leading-relaxed'>
        <p>
          Because Harp Media Method is a digital coaching and education program that provides immediate access to proprietary materials, we maintain the
          following refund policy.
        </p>

        <h2 className='text-xl font-black text-white mt-10 mb-4'>1. No Refunds After Access</h2>
        <p>All sales are final.</p>
        <p>
          Once you are granted access to the program materials, coaching calls, and resources, no refunds will be issued. This is because you receive instant
          access to proprietary intellectual property upon purchase.
        </p>

        <h2 className='text-xl font-black text-white mt-10 mb-4'>2. Payment Plans</h2>
        <p>
          If you select a payment plan or a Buy Now Pay Later service such as Affirm or Klarna, you are responsible for completing all scheduled payments.
          Failure to complete payments does not cancel your agreement.
        </p>

        <h2 className='text-xl font-black text-white mt-10 mb-4'>3. Exceptions</h2>
        <p>Refunds may only be considered if:</p>
        <ul className='list-disc pl-6 space-y-2'>
          <li>A technical error prevented access to the program and could not be resolved</li>
          <li>A duplicate charge occurred</li>
        </ul>

        <h2 className='text-xl font-black text-white mt-10 mb-4'>4. Chargebacks</h2>
        <p>
          Initiating a chargeback after accessing the program materials is considered a violation of this policy and Terms of Service. We reserve the right to
          submit evidence of access, usage, and agreement to these terms to the payment processor.
        </p>

        <h2 className='text-xl font-black text-white mt-10 mb-4'>5. Support</h2>
        <p>If you are experiencing issues or need assistance, please contact us. We are committed to helping members succeed inside the program.</p>
        <p>
          <a href='mailto:contact@harpmediacompany.com' className='text-primary hover:underline'>
            contact@harpmediacompany.com
          </a>
          <br />
          <a href='tel:2705647770' className='text-primary hover:underline'>
            270-564-7770
          </a>
        </p>
      </div>
    </main>
  )
}

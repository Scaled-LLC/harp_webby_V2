export function PrivacyPolicyPage() {
  return (
    <main className='max-w-3xl mx-auto px-6 py-16'>
      <h1 className='text-4xl font-black text-white mb-2'>
        Privacy <span className='text-gradient'>Policy</span>
      </h1>
      <div className='prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed space-y-4'>
        <p>
          <strong>Last Updated:</strong> April 2026
        </p>
        <p>
          Harp Media Company (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;) respects your privacy. This Privacy Policy explains how we collect, use, and protect your personal
          information when you register for our training, book a strategy call, or use our website.
        </p>
        <h2 className='text-xl font-bold text-white mt-8'>Information We Collect</h2>
        <p>
          We collect information you provide directly, including your name, email address, and phone number when you register for our training or book a
          strategy call. We also collect usage data such as pages visited, time spent, browser type, referral source, and basic device information.
        </p>
        <h2 className='text-xl font-bold text-white mt-8'>How We Use Your Information</h2>
        <ul className='list-disc pl-6 space-y-1'>
          <li>To deliver the services you requested</li>
          <li>To send transactional and promotional SMS/email communications, with your consent</li>
          <li>To improve our website, funnels, and services</li>
          <li>To comply with legal obligations</li>
        </ul>
        <h2 className='text-xl font-bold text-white mt-8'>Third-Party Services</h2>
        <p>
          We use third-party services including analytics providers, CRM tools, communication platforms, scheduling tools, and payment processors. These
          services may collect data as described in their own privacy policies.
        </p>
        <p>We do not sell your personal information, and SMS opt-in data is not shared with third parties for their own marketing purposes.</p>
        <h2 className='text-xl font-bold text-white mt-8'>Your Rights</h2>
        <p>
          You may request access to, correction of, or deletion of your personal data at any time by contacting us at{' '}
          <a href='mailto:contact@harpmediacompany.com' className='text-primary underline'>
            contact@harpmediacompany.com
          </a>
          .
        </p>
        <h2 className='text-xl font-bold text-white mt-8'>Contact</h2>
        <p>
          For questions about this policy, contact us at{' '}
          <a href='mailto:contact@harpmediacompany.com' className='text-primary underline'>
            contact@harpmediacompany.com
          </a>{' '}
          or call{' '}
          <a href='tel:2705647770' className='text-primary underline'>
            270-564-7770
          </a>
          .
        </p>
      </div>
    </main>
  )
}

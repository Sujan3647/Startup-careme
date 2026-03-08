import React from 'react';

const plans = [
  {
    title: 'Single Session',
    format: 'Single-Day · Instant Session',
    duration: '40 min',
    price: '₹299',
    note: 'Focused one-to-one support session.',
  },
  {
    title: 'Group Session',
    format: 'Single-Day · Instant Session',
    duration: '40 min',
    price: '₹199',
    note: 'User-created group · Minimum 2, Maximum 4 members.',
  },
  {
    title: 'Single Session Plan',
    format: '5 Day Format',
    duration: '40 min each session',
    price: '₹1299',
    note: 'Consistent one-to-one guidance across 5 days.',
  },
  {
    title: 'Group Session Plan',
    format: '5 Day Format',
    duration: '40 min each session',
    price: '₹799',
    note: 'Group flow with shared progress and accountability.',
  },
];

function SessionPlans() {
  return (
    <section className='mb-16 px-4 sm:px-8'>
      <div className='flex flex-col items-center justify-center text-center mb-10 mt-8'>
        <h2 className='font-bold text-3xl sm:text-5xl tracking-wide text-center'>
          Flexible <span className='text-primary'>Session Plans</span>
        </h2>
        <p
          className='text-slate-600 text-2xl sm:text-3xl text-center max-w-3xl mt-4 font-medium leading-relaxed'
          style={{ fontFamily: 'var(--font-caveat)' }}
        >
          Choose single or group counseling based on your comfort level. Every session is 40 minutes, with both one-time and 5-day formats.
        </p>
      </div>

      <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6'>
        {plans.map((plan) => (
          <article
            key={plan.title}
            className='group relative flex flex-col rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-primary/40 transition-all duration-300'
          >
            <span className='inline-flex w-max items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-semibold text-primary uppercase tracking-wider'>
              {plan.format}
            </span>

            <h3 className='mt-4 text-xl sm:text-2xl font-semibold text-slate-900 font-sans'>
              {plan.title}
            </h3>

            <p className='mt-2 text-sm text-slate-500 font-medium font-sans'>
              Session Duration: {plan.duration}
            </p>

            <div className='my-5 h-px w-full bg-gray-100'></div>

            <p className='text-4xl font-bold text-slate-900 font-serif tracking-tight'>
              {plan.price}
            </p>

            <p
              className='mt-3 text-xl sm:text-2xl text-slate-600 leading-relaxed flex-grow'
              style={{ fontFamily: 'var(--font-caveat)' }}
            >
              {plan.note}
            </p>

            <div className='mt-6'>
              <span className='text-sm font-semibold text-primary'>View Plan Details →</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SessionPlans;

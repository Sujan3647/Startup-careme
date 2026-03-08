import React from 'react'
import { Check } from 'lucide-react'

const memberships = [
  {
    name: 'Starter',
    duration: '1 Month',
    subtitle: 'For short-term focus',
    price: '₹3999',
    badge: '',
    features: [
      '30 Session Limit',
      'Best Therapist Match',
      'Personalized Plan',
    ],
  },
  {
    name: 'Popular',
    duration: '3 Months',
    subtitle: 'Most recommended plan',
    price: '₹10999',
    badge: 'Most Popular',
    features: [
      '90 Session Limit',
      'Best Therapist Match',
      'Direct Chat Access',
      'Personalized Plan',
    ],
  },
  {
    name: 'Value',
    duration: '6 Months',
    subtitle: 'Deep, lasting change',
    price: '₹32999',
    badge: '',
    features: [
      '280 Session Limit',
      'Best Therapist Match',
      'Direct Chat Access',
      'Personalized Plan',
      'Dedicated Care Manager',
      'Weekly Performance Report',
    ],
  },
  {
    name: 'Best Choice',
    duration: '12 Months',
    subtitle: 'Complete transformation',
    price: '₹65999',
    badge: '',
    features: [
      '580 Session Limit',
      '24/7 Crisis Support',
      'Best Therapist Match',
      'Direct Chat Access',
      'Personalized Plan',
      'Dedicated Care Manager',
      'Weekly Performance Report',
      'Goal Tracking Dashboard',
    ],
  },
]

function MembershipPlans() {
  return (
    <section className='mb-24 px-4 sm:px-8 max-w-screen-xl mx-auto'>
      <div className='flex flex-col items-center text-center mb-16'>
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-6'>
          <span className='h-2 w-2 rounded-full bg-primary animate-pulse'></span>
          <span className='text-xs font-bold uppercase tracking-widest text-primary'>Value Packs</span>
        </div>
        <h2 className='font-light text-4xl sm:text-5xl lg:text-7xl tracking-tighter text-slate-900'>
          Tailored <span className='font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600'>Memberships</span>
        </h2>
        <p className='mt-6 text-slate-500 text-lg sm:text-2xl max-w-3xl font-light leading-relaxed'>
          Invest in your mental well-being with structured therapy plans designed for real, long-lasting transformation.
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 items-end'>
        {memberships.map((plan) => {
          const isFeatured = plan.name === 'Popular'

          return (
            <article
              key={plan.name}
              className={`relative flex flex-col transition-all duration-500 overflow-hidden ${
                isFeatured
                  ? 'bg-gradient-to-b from-slate-900 to-slate-800 text-white rounded-[2rem] shadow-2xl xl:-translate-y-4 z-10 border border-slate-700/50'
                  : 'bg-white text-slate-900 rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 hover:-translate-y-2 hover:shadow-2xl hover:border-slate-300'
              }`}
            >
              {/* Highlight Glow Effect for Featured Card */}
              {isFeatured && (
                <div className='absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-primary to-purple-500'></div>
              )}

              <div className='p-8 sm:p-10'>
                {plan.badge && (
                  <div className='mb-6 inline-block'>
                    <span className='rounded-full bg-primary/20 text-primary px-3 py-1 text-xs font-bold uppercase tracking-widest backdrop-blur-sm border border-primary/30'>
                      ★ {plan.badge}
                    </span>
                  </div>
                )}

                <h3 className={`text-2xl font-bold tracking-tight mb-2 ${!plan.badge && 'mt-10'}`}>
                  {plan.duration}
                </h3>
                <p className={`text-sm font-medium mb-6 ${isFeatured ? 'text-slate-400' : 'text-slate-500'}`}>
                  {plan.subtitle}
                </p>

                <div className='mb-8'>
                  <p className='flex items-start'>
                    <span className={`text-xl font-bold mt-1 ${isFeatured ? 'text-slate-300' : 'text-slate-400'}`}>₹</span>
                    <span className='text-5xl sm:text-6xl font-black tracking-tighter'>{plan.price.replace('₹', '')}</span>
                  </p>
                </div>

                <div className={`h-px w-full mb-8 ${isFeatured ? 'bg-slate-700' : 'bg-slate-100'}`}></div>

                <ul className='space-y-5 flex-grow mb-10'>
                  {plan.features.map((feature, index) => (
                    <li key={index} className='flex items-start gap-4'>
                      <div className={`mt-1 flex-shrink-0 flex items-center justify-center h-5 w-5 rounded-full ${isFeatured ? 'bg-primary/20 text-blue-400' : 'bg-blue-50 text-primary'}`}>
                        <Check className='h-3 w-3' strokeWidth={4} />
                      </div>
                      <span className={`text-sm font-medium leading-relaxed ${isFeatured ? 'text-slate-300' : 'text-slate-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-4 px-6 rounded-2xl text-sm font-bold tracking-wide transition-all duration-300 ${
                    isFeatured 
                      ? 'bg-primary text-white hover:bg-white hover:text-slate-900 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-white/20' 
                      : 'bg-slate-900 text-white hover:bg-primary shadow-lg hover:shadow-primary/30'
                  }`}
                >
                  Choose {plan.name}
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default MembershipPlans

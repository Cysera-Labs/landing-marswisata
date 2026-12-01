import { copy, orderSteps } from '../data/content'
import { Icon } from './Icons'

const stepIcons = ['chat', 'check', 'plane'] as const

export function HowToOrder() {
  return (
    <section className="bg-sky-50/70 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-dark">{copy.howToOrder.eyebrow}</p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {copy.howToOrder.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{copy.howToOrder.description}</p>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {orderSteps.map((step, index) => (
            <li key={step.number} className="relative rounded-3xl border border-white bg-white p-6 shadow-sm sm:p-7">
              {index < orderSteps.length - 1 && (
                <span aria-hidden="true" className="absolute -right-3 top-12 z-10 hidden h-px w-6 bg-brand/25 md:block" />
              )}
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-dark text-white">
                  <Icon name={stepIcons[index]} className="size-6" />
                </span>
                <span className="font-heading text-sm font-bold tracking-widest text-brand">{step.number}</span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-base leading-6 text-slate-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

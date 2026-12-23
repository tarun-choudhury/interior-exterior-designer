import { CSSProperties } from 'react'

import { default as data } from '@/assets/json/about-us.json'

import Reveal from './reveal'

const ProcessSteps = () => {
  const steps = data.ourProcess.steps

  return (
    <Reveal>
      <ol className="grid gap-0 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="step reveal-item relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:gap-4 lg:pb-0"
            style={{ '--step': index } as CSSProperties}
          >
            {/* The line joining the steps, down on phones and across on desktop, claret fills it up to the hovered step */}
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="step-line absolute left-6 top-12 h-full w-px bg-60 lg:left-12 lg:top-6 lg:h-px lg:w-full"
              ></span>
            )}
            <span className="step-number relative z-10 flex size-12 shrink-0 items-center justify-center border border-30 bg-60-light font-serif text-xl font-semibold text-30">
              {index + 1}
            </span>
            <div className="flex flex-col gap-1 pt-2 lg:pt-0">
              <h3 className="step-title font-serif text-2xl font-semibold">
                {step.title}
              </h3>
              <p className="text-30-light">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}

export default ProcessSteps

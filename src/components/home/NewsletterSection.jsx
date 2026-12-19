import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'

const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
})

function NewsletterSection() {
  const [isSubscribed, setIsSubscribed] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: '' },
  })

  function onSubmit() {
    setIsSubscribed(true)
    reset()
  }

  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div className="grid gap-10 bg-forest px-6 py-10 text-canvas sm:px-10 sm:py-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16 lg:px-14 lg:py-16">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4BC8D]">
              A little inspiration, occasionally
            </p>
            <h2 className="max-w-xl font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
              Bring the world a little closer.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
              Notes from faraway places, thoughtful travel ideas, and the odd
              reason to start dreaming.
            </p>
          </div>

          <div>
            {isSubscribed ? (
              <div
                role="status"
                className="flex items-start gap-3 border border-white/25 bg-white/5 p-5"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D4BC8D] text-forest">
                  <Check aria-hidden="true" size={16} />
                </span>
                <div>
                  <p className="font-medium">You’re on the list.</p>
                  <p className="mt-1 text-sm text-white/75">
                    Thanks for joining us. This demo does not send or store your
                    email.
                  </p>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <div className="min-w-0 flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    placeholder="Your email address"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'newsletter-error' : 'newsletter-note'
                    }
                    {...register('email')}
                    className="min-h-12 w-full border border-white/35 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-white/60 focus:border-[#D4BC8D] focus:bg-white/10"
                  />
                  {errors.email ? (
                    <p
                      id="newsletter-error"
                      role="alert"
                      className="mt-2 text-xs text-[#F0D8B1]"
                    >
                      {errors.email.message}
                    </p>
                  ) : (
                    <p id="newsletter-note" className="sr-only">
                      This frontend demo does not send or store your email
                      address.
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  className="min-h-12 shrink-0 border-[#D4BC8D] bg-[#D4BC8D] px-5 text-forest hover:border-white hover:bg-white"
                >
                  Subscribe
                  <ArrowRight aria-hidden="true" size={16} />
                </Button>
              </form>
            )}
            <p className="mt-3 text-[10px] leading-5 text-white/60">
              Frontend demo only — your email is not sent or stored.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default NewsletterSection

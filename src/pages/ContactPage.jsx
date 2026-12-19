import { zodResolver } from '@hookform/resolvers/zod'
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { destinations } from '../data/destinations.js'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import ImageTreatment from '../components/ui/ImageTreatment.jsx'
import PageMetadata from '../components/ui/PageMetadata.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

const contactDestination = destinations.find(
  (destination) => destination.slug === 'amalfi-coast',
)

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.')
    .max(254, 'Email address is too long.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please add a short subject.')
    .max(120, 'Subject must be 120 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a little more detail (at least 10 characters).')
    .max(2000, 'Message must be 2,000 characters or fewer.'),
})

const fieldClassName =
  'min-h-12 w-full border border-line bg-white/70 px-4 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:bg-white aria-[invalid=true]:border-red-700'
const labelClassName =
  'mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted'

function FieldError({ id, message }) {
  if (!message) {
    return null
  }

  return (
    <p id={id} role="alert" className="mt-2 text-xs leading-5 text-red-800">
      {message}
    </p>
  )
}

function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  })

  function onValidSubmit() {
    setIsSubmitted(true)
    reset()
  }

  return (
    <>
      <PageMetadata
        title="Contact | Horizon Travel"
        description="Get in touch with Horizon Travel. This demo contact form validates your message locally but does not send or store it."
      />

      <section className="pb-14 pt-10 sm:pb-18 sm:pt-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
            <div className="max-w-xl">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Get in touch
              </p>
              <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight text-forest sm:text-6xl lg:text-7xl">
                Let’s talk about <span className="italic">your next horizon.</span>
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
                Tell us what has you dreaming. Whether you have a destination in
                mind or are just beginning to imagine, every good journey can
                start with a conversation.
              </p>
            </div>

            <div className="relative min-h-[280px] overflow-hidden bg-forest sm:min-h-[360px]">
              <ImageTreatment
                src={contactDestination.mainImage.src}
                alt={contactDestination.mainImage.alt}
                priority
                className="absolute inset-0 h-full w-full"
                imageClassName="object-[center_55%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101916]/65 via-transparent to-[#101916]/10" />
              <p className="absolute bottom-0 left-0 max-w-sm p-5 font-display text-2xl text-white sm:p-7 sm:text-3xl">
                A thoughtful plan starts by listening.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white/45 py-14 sm:py-20">
        <Container>
          <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
            <aside>
              <SectionHeading
                eyebrow="Say hello"
                title="We’d love to hear from you."
                description="The details below are sample contact information for this website demo."
              />

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <Mail
                    aria-hidden="true"
                    size={19}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-gold"
                  />
                  <div>
                    <h2 className="text-sm font-semibold text-forest">Email</h2>
                    <a
                      href="mailto:hello@horizontravel.example"
                      className="mt-1 inline-block break-all text-sm text-muted transition hover:text-forest"
                    >
                      hello@horizontravel.example
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone
                    aria-hidden="true"
                    size={19}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-gold"
                  />
                  <div>
                    <h2 className="text-sm font-semibold text-forest">Phone</h2>
                    <a
                      href="tel:+15550100140"
                      className="mt-1 inline-block text-sm text-muted transition hover:text-forest"
                    >
                      +1 (555) 010-0140
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin
                    aria-hidden="true"
                    size={19}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-gold"
                  />
                  <div>
                    <h2 className="text-sm font-semibold text-forest">Office</h2>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      25 West 24th Street
                      <br />
                      New York, NY 10010
                      <br />
                      Sample address
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock3
                    aria-hidden="true"
                    size={19}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-gold"
                  />
                  <div>
                    <h2 className="text-sm font-semibold text-forest">
                      Studio hours
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Monday–Friday, 9am–6pm ET
                      <br />
                      Sample hours
                    </p>
                  </div>
                </div>
              </div>

              <Button to="/packages" variant="secondary" className="mt-8">
                Explore our journeys
                <ArrowRight aria-hidden="true" size={16} />
              </Button>
            </aside>

            <div className="border border-line bg-[#F8F7F2] p-5 sm:p-8 lg:p-9">
              <div className="mb-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-gold-ink">
                  A note to our team
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium text-forest sm:text-4xl">
                  What’s on your mind?
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Share a few details and we’ll help you imagine what comes
                  next. This is a demo form; messages are not sent or stored.
                </p>
              </div>

              {isSubmitted ? (
                <div
                  role="status"
                  className="flex items-start gap-4 border border-forest/15 bg-white/70 p-5 sm:p-6"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-canvas">
                    <Send aria-hidden="true" size={16} />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-forest">
                      Thanks for sharing your note.
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      Your form passed validation, but no message was sent or
                      saved. This demo has no backend connected.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit(onValidSubmit)}
                  className="space-y-5"
                >
                  <div>
                    <label className={labelClassName} htmlFor="contact-name">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                      {...register('name')}
                      className={fieldClassName}
                    />
                    <FieldError
                      id="contact-name-error"
                      message={errors.name?.message}
                    />
                  </div>

                  <div>
                    <label className={labelClassName} htmlFor="contact-email">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      {...register('email')}
                      className={fieldClassName}
                    />
                    <FieldError
                      id="contact-email-error"
                      message={errors.email?.message}
                    />
                  </div>

                  <div>
                    <label className={labelClassName} htmlFor="contact-subject">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      {...register('subject')}
                      className={fieldClassName}
                    />
                    <FieldError
                      id="contact-subject-error"
                      message={errors.subject?.message}
                    />
                  </div>

                  <div>
                    <label className={labelClassName} htmlFor="contact-message">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      {...register('message')}
                      className={`${fieldClassName} min-h-36 resize-y py-3`}
                    />
                    <FieldError
                      id="contact-message-error"
                      message={errors.message?.message}
                    />
                  </div>

                  <Button type="submit" className="w-full sm:w-auto">
                    Submit demo message
                    <ArrowRight aria-hidden="true" size={16} />
                  </Button>
                  <p className="text-xs leading-5 text-muted">
                    Demo only: this message will not be sent, emailed, or
                    stored.
                  </p>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}

export default ContactPage

import { FormEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ChapterHeading } from '../components/ChapterHeading';
import { MagneticButton } from '../components/MagneticButton';
import { TornPaperNote } from '../components/TornPaperNote';
import { ScrollScene } from '../components/motion/ScrollScene';
import { DepthCard } from '../components/motion/DepthCard';
import { ThreeDReveal } from '../components/motion/ThreeDReveal';
import { useReducedMotion } from '../utils/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const { contact, brand } = portfolioData;
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const goldRectRef = useRef<SVGRectElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    const setup = (isDesktop: boolean) => {
      // Cream journal letter page rotates gently into the scene + draws gold border
      if (letterRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: letterRef.current,
            start: 'top 90%',
            end: 'top 42%',
            scrub: 0.95,
          },
        });

        tl.fromTo(
          letterRef.current,
          {
            rotateX: isDesktop ? 12 : 6,
            rotateY: isDesktop ? 7 : 0,
            scale: 0.91,
            z: isDesktop ? -100 : 0,
            opacity: 0.35,
          },
          {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            z: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
          },
          0
        );

        if (goldRectRef.current) {
          const perim = 1800;
          gsap.set(goldRectRef.current, { strokeDasharray: perim, strokeDashoffset: perim });
          tl.to(goldRectRef.current, { strokeDashoffset: 0, duration: 0.85, ease: 'none' }, 0.15);
        }
      }

      // Social ledger items emerge with staggered 3D movement (deterministic scrub)
      const socialItems = gsap.utils.toArray<HTMLElement>('[data-social-card]', socialsRef.current);
      if (socialItems.length > 0) {
        gsap.fromTo(
          socialItems,
          {
            x: -22,
            z: isDesktop ? -60 : 0,
            rotateY: isDesktop ? -12 : 0,
            opacity: 0.3,
          },
          {
            x: 0,
            z: 0,
            rotateY: 0,
            opacity: 1,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: socialsRef.current,
              start: 'top 95%',
              end: 'top 58%',
              scrub: 0.75,
            },
          }
        );
      }

      // Prominent burgundy CTA steps toward the viewer
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { scale: 0.92, z: isDesktop ? -40 : 0, opacity: 0.45 },
          {
            scale: 1,
            z: isDesktop ? 18 : 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 94%',
              end: 'top 62%',
              scrub: 0.75,
            },
          }
        );
      }

      // Final ARIA closing signature reveal
      if (footerRef.current) {
        gsap.fromTo(
          footerRef.current,
          { y: 24, rotateX: 8, opacity: 0.3 },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 96%',
              end: 'top 72%',
              scrub: 0.7,
            },
          }
        );
      }
    };

    mm.add('(min-width: 768px)', () => setup(true));
    mm.add('(max-width: 767px)', () => setup(false));

    return () => mm.revert();
  }, [reducedMotion]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const bodyText = `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    return `mailto:${contact.email}?subject=${encodeURIComponent(
      subject.trim() || 'Hello from ARIA Portfolio'
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Configurable submission: real fetch when endpoint is configured, honest mailto fallback otherwise
    if (contact.formEndpoint && contact.formEndpoint.trim().length > 0) {
      setSubmitting(true);
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error(`Submission failed with status ${res.status}`);
        }

        setStatusMessage({
          type: 'success',
          text: 'Your message has been delivered. Thank you for reaching out!',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setStatusMessage({
          type: 'error',
          text: `Could not reach the configured form endpoint. You can send directly via your email client to ${contact.email}.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // No backend endpoint configured in portfolioData.ts yet: launch verified mailto draft without faking delivery
    window.location.href = buildMailtoHref();
    setStatusMessage({
      type: 'info',
      text: `Your form is validated and your email client has been prompted to compose a draft to ${contact.email}. (To enable direct in-page delivery, set contact.formEndpoint in src/data/portfolioData.ts.)`,
    });
  };

  const handleCopyMessage = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const formatted = `To: ${contact.email}\nFrom: ${name.trim()} <${email.trim()}>\nSubject: ${subject.trim()}\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Clipboard access was unavailable. Please use the email draft button instead.',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="paper-texture-bg relative overflow-hidden border-t border-[#C49A58]/25 pb-16 pt-20 sm:pb-20 sm:pt-28"
    >
      <ScrollScene className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="preserve-3d grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Invitation, CTA & Socials */}
          <div className="preserve-3d lg:col-span-5">
            <ChapterHeading
              chapterNumber={contact.chapterNumber}
              heading={contact.heading}
              intro={contact.intro}
            />

            <div ref={ctaRef} className="gpu-3d mt-8">
              <MagneticButton
                onClick={() => {
                  const input = document.getElementById('contact-name');
                  input?.focus();
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#4A1726] px-7 py-3.5 font-sans-clean text-xs font-semibold tracking-[0.16em] text-[#F5E9DA] uppercase shadow-xl transition hover:bg-[#651F32]"
              >
                <span>{contact.ctaButton}</span>
                <span aria-hidden="true">→</span>
              </MagneticButton>
            </div>

            {/* Social Links Ledger emerging in 3D */}
            <div ref={socialsRef} className="preserve-3d mt-10 space-y-3">
              {contact.socials.map((soc) => (
                <div key={soc.label} data-social-card className="gpu-3d">
                  <DepthCard maxTilt={5} liftZ={10}>
                    <a
                      href={soc.href}
                      target={soc.href.startsWith('http') ? '_blank' : undefined}
                      rel={soc.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="parchment-sheet group flex items-center justify-between rounded-sm border border-[#C49A58]/35 px-5 py-3.5 transition hover:border-[#651F32]"
                    >
                      <div>
                        <span className="block font-sans-clean text-[10px] font-semibold tracking-[0.22em] text-[#651F32] uppercase">
                          {soc.label}
                        </span>
                        <span className="font-editorial text-lg text-[#38221E]">
                          {soc.handle}
                        </span>
                      </div>
                      <ExternalLink className="h-4 w-4 text-[#C49A58] transition group-hover:text-[#4A1726]" />
                    </a>
                  </DepthCard>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Cream Journal Letter Page rotating smoothly into the scene */}
          <div ref={letterRef} className="gpu-3d preserve-3d lg:col-span-7">
            <DepthCard maxTilt={3} liftZ={10} showSheen={false}>
              <TornPaperNote
                variant="cream"
                rotation={0}
                className="relative border border-[#C49A58]/40 p-6 shadow-2xl sm:p-9"
              >
                {/* Self-Drawing Antique Gold Border around Stationery Page */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 500 440"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-3 h-[calc(100%-24px)] w-[calc(100%-24px)]"
                >
                  <rect
                    ref={goldRectRef}
                    x="1"
                    y="1"
                    width="498"
                    height="438"
                    fill="none"
                    stroke="#C49A58"
                    strokeOpacity="0.55"
                    strokeWidth="1.4"
                  />
                </svg>

                <div className="relative z-10 mb-6 flex items-center justify-between border-b border-[#C49A58]/35 pb-3">
                  <ThreeDReveal variant="mask-up">
                    <span className="font-handwriting text-3xl text-[#651F32]">
                      Let&apos;s Connect — Write a note...
                    </span>
                  </ThreeDReveal>
                  <Mail className="h-4 w-4 text-[#C49A58]" aria-hidden="true" />
                </div>

                <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-sans-clean text-[10px] font-semibold tracking-[0.2em] text-[#4A1726] uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full rounded-sm border border-[#C49A58]/45 bg-[#FAF6F0] px-3.5 py-2.5 font-sans-clean text-sm text-[#38221E] placeholder:text-[#6C4D45]/50 focus:border-[#4A1726] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 font-sans-clean text-xs text-[#651F32]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-sans-clean text-[10px] font-semibold tracking-[0.2em] text-[#4A1726] uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 w-full rounded-sm border border-[#C49A58]/45 bg-[#FAF6F0] px-3.5 py-2.5 font-sans-clean text-sm text-[#38221E] placeholder:text-[#6C4D45]/50 focus:border-[#4A1726] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 font-sans-clean text-xs text-[#651F32]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-sans-clean text-[10px] font-semibold tracking-[0.2em] text-[#4A1726] uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Creative collaboration, role inquiry, or coffee chat"
                      aria-invalid={Boolean(errors.subject)}
                      className="mt-1.5 w-full rounded-sm border border-[#C49A58]/45 bg-[#FAF6F0] px-3.5 py-2.5 font-sans-clean text-sm text-[#38221E] placeholder:text-[#6C4D45]/50 focus:border-[#4A1726] focus:outline-none"
                    />
                    {errors.subject && (
                      <p className="mt-1 font-sans-clean text-xs text-[#651F32]">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-sans-clean text-[10px] font-semibold tracking-[0.2em] text-[#4A1726] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the chapter you'd like to build together..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full resize-y rounded-sm border border-[#C49A58]/45 bg-[#FAF6F0] px-3.5 py-2.5 font-sans-clean text-sm text-[#38221E] placeholder:text-[#6C4D45]/50 focus:border-[#4A1726] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 font-sans-clean text-xs text-[#651F32]">{errors.message}</p>
                    )}
                  </div>

                  {statusMessage && (
                    <div
                      role="status"
                      className={`rounded-sm border px-4 py-3 font-sans-clean text-xs leading-relaxed ${
                        statusMessage.type === 'error'
                          ? 'border-[#651F32] bg-[#F0D4D0]/60 text-[#4A1726]'
                          : 'border-[#C49A58]/60 bg-[#FAF3EA] text-[#38221E]'
                      }`}
                    >
                      {statusMessage.text}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-full bg-[#4A1726] px-6 py-3 font-sans-clean text-xs font-semibold tracking-[0.16em] text-[#F5E9DA] uppercase shadow-md transition hover:bg-[#651F32] disabled:opacity-60"
                    >
                      <Send className="h-3.5 w-3.5 text-[#D9A5A5]" />
                      <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 rounded-full border border-[#C49A58]/55 bg-[#FAF3EA] px-5 py-3 font-sans-clean text-xs font-medium text-[#4A1726] transition hover:border-[#651F32]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#651F32]" />
                          <span>Copied Letter</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#6C4D45]" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </TornPaperNote>
            </DepthCard>
          </div>
        </div>

        {/* Closing Book Epilogue Signature */}
        <footer
          ref={footerRef}
          className="gpu-3d mt-24 border-t border-[#C49A58]/35 pt-12 text-center"
        >
          <p className="font-editorial text-2xl italic text-[#4A1726] sm:text-3xl">
            &ldquo;{contact.closingLine}&rdquo;
          </p>

          <div className="mt-5 flex items-center justify-center gap-1.5">
            <span className="font-display text-xl tracking-[0.28em] text-[#4A1726] uppercase">
              {brand.name}
            </span>
            <span className="text-sm text-[#C49A58]" aria-hidden="true">
              ✦
            </span>
          </div>

          <p className="mt-2 font-sans-clean text-xs tracking-[0.2em] text-[#6C4D45] uppercase">
            {brand.tagline}
          </p>
        </footer>
      </ScrollScene>
    </section>
  );
}

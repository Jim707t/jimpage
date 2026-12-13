import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';

// Same scrambled address as the home page: decoded in the browser only.
const EMAIL_ENCODED = '==QbvNmLulmcv1WZu1WaqBEdjFGdu92Y';
const SUBJECT = encodeURIComponent('ai assistant / automation for my business');

function useMailto() {
  const [href, setHref] = React.useState<string | null>(null);
  React.useEffect(() => {
    const email = atob(EMAIL_ENCODED.split('').reverse().join(''));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- decode client-side only
    setHref(`mailto:${email}?subject=${SUBJECT}`);
  }, []);
  return href;
}

// ─────────────────── small building blocks ────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`relative ${className}`}
    >
      {children}
    </motion.section>
  );
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-white/70 text-lg leading-relaxed">
      <span className="text-nebula-primary">&gt;</span> {children}
    </p>
  );
}

function CtaButton({ label }: { label: string }) {
  const href = useMailto();
  return (
    <motion.a
      href={href ?? '#contact'}
      className="relative group inline-flex items-center font-mono text-sm"
      whileHover={{ scale: 1.03 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-nebula-primary to-space-accent opacity-20 blur-xl rounded-lg group-hover:opacity-40 transition-all duration-300" />
      <span className="relative bg-nebula-primary/90 group-hover:bg-nebula-primary border border-nebula-tertiary/40 rounded-lg px-5 py-3 text-white transition-all duration-200">
        {label}
        <span className="animate-pulse-slow">_</span>
      </span>
    </motion.a>
  );
}

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-nebula-glow opacity-60 blur-2xl pointer-events-none" />
      <div className="relative rounded-xl border border-nebula-tertiary/20 bg-space-dark/70 backdrop-blur-md shadow-2xl overflow-hidden">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-nebula-tertiary/10 bg-black/30">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="ml-2 font-mono text-[11px] text-white/40">{title}</span>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

// ─────────────────── the three pictures ────────────────────

function ChatMock() {
  const msgs: { me?: boolean; text: string }[] = [
    { text: 'hey how much for a fade?' },
    { me: true, text: 'a fade is $30 and takes about 40 min. want me to book you? saturday has 2:00 and 3:30 open.' },
    { text: '2:00 works' },
    { me: true, text: 'done. you\'re booked saturday at 2:00 with marco. see you then!' },
  ];
  return (
    <Window title="instagram dm · 11:04 pm">
      <div className="space-y-2.5 font-sans text-sm">
        {msgs.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 + i * 0.45 }}
            className={`flex ${m.me ? 'justify-end' : 'justify-start'}`}
          >
            <span
              className={`max-w-[80%] rounded-2xl px-3 py-2 leading-snug ${
                m.me ? 'bg-nebula-primary text-white rounded-br-sm' : 'bg-white/10 text-white/85 rounded-bl-sm'
              }`}
            >
              {m.text}
            </span>
          </motion.div>
        ))}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.2 }}
          className="pt-2 text-center font-mono text-[11px] text-nebula-tertiary/80"
        >
          ✓ booking sent to the owner&apos;s phone
        </motion.p>
      </div>
    </Window>
  );
}

function InboxMock() {
  const rows = [
    { tag: 'quote', color: 'bg-emerald-500/20 text-emerald-300', from: 'sarah k.', text: 'kitchen reno, need a price for…' },
    { tag: 'urgent', color: 'bg-rose-500/20 text-rose-300', from: 'mike d.', text: 'water leaking since this morning' },
    { tag: 'spam', color: 'bg-white/10 text-white/40', from: 'seo-pro', text: 'rank #1 on google today!!' },
  ];
  return (
    <Window title="inbox · sorted for you">
      <div className="space-y-2 font-sans text-sm">
        {rows.map((r) => (
          <div key={r.from} className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2">
            <span className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] ${r.color}`}>{r.tag}</span>
            <span className="shrink-0 text-white/80">{r.from}</span>
            <span className="truncate text-white/45">{r.text}</span>
          </div>
        ))}
        <div className="mt-3 rounded-lg border border-nebula-tertiary/25 bg-black/30 p-3">
          <p className="font-mono text-[11px] text-nebula-tertiary/80 mb-1.5">draft reply to sarah k.</p>
          <p className="text-white/75 leading-snug">
            hi sarah, thanks for reaching out! for a kitchen that size we usually start around $12k. could i come by
            tuesday or wednesday to take measurements?
          </p>
          <div className="mt-3 flex gap-2">
            <span className="rounded-md bg-nebula-primary px-3 py-1 font-mono text-xs text-white">approve &amp; send</span>
            <span className="rounded-md border border-white/15 px-3 py-1 font-mono text-xs text-white/60">edit</span>
          </div>
        </div>
      </div>
    </Window>
  );
}

function FlowMock() {
  const steps = ['new booking', 'wait until the day before', 'text reminder to the client', 'log it in your sheet'];
  return (
    <Window title="automation · runs by itself">
      <div className="flex flex-col items-stretch font-mono text-sm">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.3 }}
              className="flex items-center gap-3 rounded-lg border border-nebula-tertiary/20 bg-white/5 px-3 py-2.5"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-nebula-primary/80 text-[11px] text-white">
                {i + 1}
              </span>
              <span className="text-white/80">{s}</span>
            </motion.div>
            {i < steps.length - 1 && <div className="mx-auto h-4 w-px bg-nebula-tertiary/40" />}
          </React.Fragment>
        ))}
      </div>
    </Window>
  );
}

// ─────────────────── content ────────────────────

const SERVICES = [
  {
    name: 'ai assistant',
    price: 'from $400 setup + $30/month',
    text: 'answers your customers 24/7 on your website, instagram or facebook: prices, hours, availability, directions, "do you do ___?". it talks in your tone, knows your business, and passes real requests (bookings, complaints, big orders) straight to you.',
    example: 'a barbershop assistant that answers "how much for a fade?" at 11pm and books the client for saturday.',
    visual: <ChatMock />,
  },
  {
    name: 'email & message helper',
    price: 'from $300',
    text: 'reads incoming emails or dms, sorts them, and drafts replies for you to approve with one click. nothing goes out without you.',
    example: 'a contractor gets 30 quote requests a week. each one arrives with a draft reply and the key details already pulled out.',
    visual: <InboxMock />,
  },
  {
    name: 'custom automation',
    price: 'from $250',
    text: 'anything you repeat every day or every week, done for you.',
    list: [
      'new booking → reminder text to the client the day before',
      'every sale → added to your spreadsheet automatically',
      'new google reviews → summarized every monday',
      'new product → description and social posts written for you',
    ],
    visual: <FlowMock />,
  },
];

const ORGS = [
  {
    t: 'a help assistant for residents or students',
    d: 'answers the questions your front desk gets all day: hours, permits, forms, enrollment, deadlines. in english, spanish or any language people write in. anything it isn\'t sure about goes to a person.',
  },
  {
    t: 'inbox & request sorting for staff',
    d: 'incoming emails and requests get sorted, routed to the right office, and arrive with a draft reply. a person approves everything before it goes out.',
  },
  {
    t: 'connect your departments',
    d: 'when one office has to copy information into another office\'s system by hand, i connect them so it moves on its own. fewer emails back and forth, fewer things lost.',
  },
  {
    t: 'automatic reports',
    d: 'the weekly or monthly report someone builds by hand gets pulled together and sent automatically, with a short ai summary on top.',
  },
];

const STEPS = [
  { t: 'tell me what eats your time', d: 'one message is enough.' },
  { t: '15-min call', d: 'then a fixed price. no surprises.' },
  { t: 'test it for a week', d: '50% to start, the rest once you\'re happy.' },
  { t: 'i keep it running', d: 'updates and fixes are covered by the monthly part.' },
];

const FAQ = [
  {
    q: 'what if the ai says something wrong?',
    a: 'it only answers from what you give it (prices, hours, policies). anything it isn\'t sure about goes to you. email replies are drafts until you approve them.',
  },
  { q: 'do i need to be good with tech?', a: 'no. i set everything up and show you the one or two buttons you\'ll ever use.' },
  {
    q: 'why the monthly fee?',
    a: 'it pays for the ai itself and for me keeping it up to date when your prices, hours or menu change.',
  },
];

// ─────────────────── page ────────────────────

export default function Services() {
  return (
    <Layout>
      <Head>
        <title>AI assistants &amp; automations · Jim Nemorin</title>
        <meta
          name="description"
          content="ai assistants and automations for small businesses. you run the business, the boring repetitive part runs itself."
        />
        <meta property="og:title" content="AI assistants & automations · Jim Nemorin" />
        <meta property="og:description" content="you run the business. the boring, repetitive part runs itself." />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>

      {/* ── back to home: fixed top-left, mirrors the music button on the right ── */}
      <Link
        href="/"
        aria-label="Back to home page"
        className="fixed top-4 left-4 z-50 rounded-lg border border-gray-800 bg-black/30 px-4 py-2 font-mono text-sm text-gray-300 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-black/50"
      >
        /
      </Link>

      <div className="w-full max-w-5xl mx-auto px-4 py-10 space-y-28">
        {/* ── hero ── */}
        <Section className="text-center">
          <p className="font-mono text-xs tracking-widest uppercase text-nebula-tertiary/70 mb-4">services</p>
          <h2 className="font-mono text-2xl md:text-4xl text-white/90 leading-tight">
            <span className="text-nebula-primary">&gt;</span> i build ai assistants and automations
            <br className="hidden md:block" /> for small businesses and local organizations.
          </h2>
          <p className="mt-5 font-mono text-white/55 text-base md:text-lg">
            you run the business. the boring, repetitive part runs itself.
          </p>
          <div className="mt-8">
            <CtaButton label="tell me what eats your time" />
          </div>
        </Section>

        {/* ── services ── */}
        {SERVICES.map((s, i) => (
          <Section key={s.name}>
            <div className={`flex flex-col gap-10 md:items-center md:gap-14 ${i % 2 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
              <div className="flex-1 min-w-0">
                <p className="font-mono text-xs text-nebula-tertiary/60">0{i + 1}</p>
                <h3 className="mt-1 font-mono text-2xl text-white/90">
                  {s.name}
                  <span className="text-space-accent animate-pulse-slow">_</span>
                </h3>
                <p className="mt-2 inline-block rounded-md border border-nebula-tertiary/25 bg-space-dark/50 px-2.5 py-1 font-mono text-sm text-nebula-tertiary">
                  {s.price}
                </p>
                <p className="mt-5 font-mono text-white/70 leading-relaxed">{s.text}</p>
                {s.list && (
                  <ul className="mt-4 space-y-2 font-mono text-sm text-white/65">
                    {s.list.map((l) => (
                      <li key={l} className="flex gap-2">
                        <span className="text-nebula-primary">›</span>
                        {l}
                      </li>
                    ))}
                  </ul>
                )}
                {s.example && (
                  <p className="mt-5 border-l-2 border-nebula-primary/60 pl-4 font-mono text-sm italic text-white/55">
                    example: {s.example}
                  </p>
                )}
              </div>
              <div className="flex-1 min-w-0 md:max-w-md w-full">{s.visual}</div>
            </div>
          </Section>
        ))}

        {/* ── for schools & local government ── */}
        <Section>
          <Prompt>for schools, colleges &amp; local government</Prompt>
          <p className="mt-3 font-mono text-white/55">
            same idea, bigger inbox. i help offices that answer the same questions every day.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ORGS.map((o) => (
              <div
                key={o.t}
                className="rounded-xl border border-nebula-tertiary/15 bg-space-dark/40 backdrop-blur-md p-5"
              >
                <p className="font-mono text-white/85">
                  <span className="text-nebula-primary">›</span> {o.t}
                </p>
                <p className="mt-2 font-mono text-sm text-white/60 leading-relaxed">{o.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 font-mono text-sm text-white/55">
            based in orange, nj. give me the problem, i build it mostly remotely. fixed price, quoted after a short call.
          </p>
        </Section>

        {/* ── how it works ── */}
        <Section>
          <Prompt>how it works</Prompt>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div
                key={s.t}
                className="rounded-xl border border-nebula-tertiary/15 bg-space-dark/40 backdrop-blur-md p-5"
              >
                <span className="font-mono text-3xl text-nebula-primary/80">{i + 1}</span>
                <p className="mt-3 font-mono text-white/85">{s.t}</p>
                <p className="mt-1 font-mono text-sm text-white/55">{s.d}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── questions ── */}
        <Section>
          <Prompt>questions owners ask</Prompt>
          <div className="mt-6 space-y-3">
            {FAQ.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-nebula-tertiary/15 bg-space-dark/40 backdrop-blur-md px-5 py-4"
              >
                <summary className="cursor-pointer list-none font-mono text-white/85 flex justify-between gap-4">
                  {f.q}
                  <span className="text-nebula-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 font-mono text-sm text-white/70 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* ── contact ── */}
        <Section className="pb-16" >
          <div id="contact" className="flex flex-col md:flex-row md:items-center md:gap-12">
            <div className="flex-1 min-w-0">
              <Prompt>got something that eats your time every week?</Prompt>
              <p className="mt-3 font-mono text-white/65">
                send me one message about it. i&apos;ll tell you honestly if it can be automated and what it would cost.
              </p>
              <div className="mt-8">
                <CtaButton label="email me" />
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden md:flex flex-shrink-0 justify-center w-40"
            >
              <Image
                src="/assets/chilling_tobi_nobg.png"
                alt=""
                width={160}
                height={160}
                className="object-contain"
                style={{ filter: 'drop-shadow(0 0 20px color-mix(in srgb, var(--c-secondary) 40%, transparent)) brightness(1.05)' }}
              />
            </motion.div>
          </div>
        </Section>
      </div>
    </Layout>
  );
}

import PasswordApp from '@/components/PasswordApp'
import ThemeToggle from '@/components/ui/ThemeToggle'

const FAQ_ITEMS = [
  {
    q: 'What is a password generator?',
    a:
      'A password generator is a tool that automatically creates strong, random passwords using ' +
      'algorithms that ensure unpredictability. PASSWD.GEN uses the Web Crypto API ' +
      '(window.crypto.getRandomValues) for cryptographically secure randomness, making every ' +
      'password impossible to predict.',
  },
  {
    q: 'How do I create a strong password?',
    a:
      'A strong password should be at least 16 characters long and include uppercase letters, ' +
      'lowercase letters, numbers, and symbols. Avoid dictionary words, sequential patterns like ' +
      '"123" or "abc", and personal information. Use our free password generator to instantly ' +
      'create a strong password that meets all these criteria.',
  },
  {
    q: 'Is this password generator safe to use?',
    a:
      'Yes. Our password generator runs 100% in your browser using the Web Crypto API. Your ' +
      'generated passwords are never sent to any server, never stored in a database, and never ' +
      'logged. Even we cannot see the passwords you generate. History is stored only in ' +
      'sessionStorage and cleared automatically when you close the tab.',
  },
  {
    q: 'What makes a password cryptographically secure?',
    a:
      'A cryptographically secure password is generated using a CSPRNG (Cryptographically Secure ' +
      'Pseudo-Random Number Generator). Unlike Math.random(), which is predictable, our tool uses ' +
      'window.crypto.getRandomValues() — the same standard used in encryption and security protocols ' +
      '— ensuring true randomness that cannot be predicted or reproduced.',
  },
  {
    q: 'How long should a password be?',
    a:
      'Security experts recommend at least 12–16 characters for most accounts, and 20+ characters ' +
      'for high-value accounts like email, banking, or password managers. Our password generator ' +
      'supports lengths from 4 to 128 characters. Longer passwords have exponentially more entropy ' +
      'and are dramatically harder to crack by brute force.',
  },
  {
    q: 'What is a passphrase and is it more secure than a password?',
    a:
      'A passphrase is a sequence of random words (e.g., "correct-horse-battery-staple") that is ' +
      'long, memorable, and highly secure. A 5-word passphrase from a 2048-word list has over 55 ' +
      'bits of entropy — comparable to a complex 10-character random password — while being far ' +
      'easier to remember and type. Our tool includes a dedicated passphrase generator.',
  },
  {
    q: 'What is password entropy?',
    a:
      'Password entropy measures how unpredictable a password is, expressed in bits. It is ' +
      'calculated as: entropy = log₂(charset_size ^ password_length). Higher entropy means more ' +
      'possible combinations and a harder password to crack. Security experts recommend at least ' +
      '80 bits of entropy for strong passwords. Our strength meter displays entropy in real time ' +
      'as you configure your password.',
  },
  {
    q: 'Can I use this password generator offline?',
    a:
      'Yes. After the first page load, our password generator works completely offline. All ' +
      'generation logic runs in JavaScript within your browser with no internet connection required. ' +
      'No API calls are made at any point during password generation — the entire tool is ' +
      'self-contained in your browser.',
  },
]

export default function Home() {
  return (
    <div className="flex min-h-screen items-start justify-center pt-12 pb-16 px-4">
      <div className="w-full max-w-2xl">

        {/* ── Brand header — using <p> so <h1> belongs to the SEO section below ── */}
        <div className="relative text-center mb-8">
          <div className="absolute right-0 top-0">
            <ThemeToggle />
          </div>
          <p
            className="font-mono text-4xl font-black tracking-[0.3em] text-accent mb-2"
            style={{ textShadow: '0 0 30px var(--pw-title-glow)' }}
            aria-label="PASSWD.GEN — Password Generator"
          >
            PASSWD.GEN
          </p>
          <p className="text-xs text-muted tracking-widest uppercase font-sans">
            Cryptographically secure · 100% client-side · Zero network calls
          </p>
        </div>

        {/* ── App card ── */}
        <div className="bg-surface border border-border rounded-lg p-6 shadow-2xl">
          <PasswordApp />
        </div>

        {/* ── Footer ── */}
        <p className="text-center text-xs text-muted py-4 mt-2 font-sans">
          Open source. No tracking. No ads. No server. Your passwords never leave your browser.
        </p>

        {/* ── On-page SEO content ─────────────────────────────────────────── */}
        <section
          aria-label="About this Password Generator"
          className="mt-16 mb-8 space-y-4 font-sans"
        >
          {/* Primary H1 — contains the main keyword */}
          <h1 className="text-xl font-semibold text-text-primary">
            Free Password Generator — Strong &amp; Secure
          </h1>

          <p className="text-sm text-muted leading-relaxed">
            PASSWD.GEN is a free, cryptographically secure password generator that creates strong
            random passwords directly in your browser. Using the Web Crypto API, every password is
            generated with true randomness — no{' '}
            <code className="font-mono text-xs bg-border px-1 py-0.5 rounded">Math.random()</code>,
            no servers, no tracking. Your passwords never leave your device.
          </p>

          <h2 className="text-base font-medium text-text-dim mt-6 mb-2">
            Why Use a Password Generator?
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Weak passwords are the #1 cause of account breaches. A strong password generator
            eliminates human bias — no more &ldquo;password123&rdquo; or your pet&apos;s name. Our
            secure password generator creates complex, random passwords that are virtually impossible
            to guess or brute-force.
          </p>

          <h2 className="text-base font-medium text-text-dim mt-6 mb-2">
            How Our Secure Password Generator Works
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Our password generator uses{' '}
            <code className="font-mono text-xs bg-border px-1 py-0.5 rounded">
              window.crypto.getRandomValues()
            </code>{' '}
            — the same cryptographic standard used by banks and security systems. Choose your
            character sets, set your desired length (up to 128 characters), and generate an
            uncrackable password in milliseconds.
          </p>

          <h2 className="text-base font-medium text-text-dim mt-6 mb-2">
            Features of Our Password Generator
          </h2>
          <ul className="text-sm text-muted leading-relaxed list-disc list-inside space-y-1">
            <li>Strong random password generation with entropy measurement</li>
            <li>Real-time password strength checker with crack time estimate</li>
            <li>Passphrase generator for memorable yet secure passwords</li>
            <li>Bulk password generator — create up to 50 passwords at once</li>
            <li>Password analyzer — check the strength of your existing passwords</li>
            <li>100% free, no account required, no ads</li>
          </ul>

          <h2 className="text-base font-medium text-text-dim mt-6 mb-2">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map(({ q, a }) => (
              <div key={q}>
                <h3 className="text-sm font-medium text-text-dim mb-1">{q}</h3>
                <p className="text-sm text-muted leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}

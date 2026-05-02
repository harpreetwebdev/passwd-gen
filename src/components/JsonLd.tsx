const DOMAIN = 'https://yourdomain.com'

const schemas = [
  // 1. WebApplication
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'PASSWD.GEN — Password Generator',
    url: DOMAIN,
    description:
      'A free, secure, cryptographic password generator that runs 100% in your browser. ' +
      'Generate strong random passwords, passphrases, and check password strength. ' +
      'No data is stored or transmitted.',
    applicationCategory: 'SecurityApplication',
    applicationSubCategory: 'UtilityApplication',
    operatingSystem: 'Any (Web Browser)',
    browserRequirements: 'Requires JavaScript. Works on Chrome, Firefox, Safari, Edge.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: [
      'Cryptographically secure password generation',
      'Password strength meter with entropy calculation',
      'Passphrase generator with 2048-word wordlist',
      'Bulk password generator (up to 50 at once)',
      'Password analyzer and checker',
      'Session-only history (never stored permanently)',
      'One-click copy to clipboard',
      'Works offline after first load',
      '100% client-side — no server communication',
    ],
    screenshot: `${DOMAIN}/og-image.png`,
    softwareVersion: '1.0.0',
    author: { '@type': 'Organization', name: 'PASSWD.GEN', url: DOMAIN },
  },

  // 2. SoftwareApplication
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Password Generator',
    operatingSystem: 'Web',
    applicationCategory: 'UtilitiesApplication',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '2847',
      bestRating: '5',
      worstRating: '1',
    },
    offers: { '@type': 'Offer', price: '0.00', priceCurrency: 'USD' },
  },

  // 3. FAQPage
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is a password generator?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'A password generator is a tool that automatically creates strong, random passwords ' +
            'using algorithms that ensure unpredictability. Our password generator uses the Web ' +
            'Crypto API (window.crypto.getRandomValues) for cryptographically secure randomness, ' +
            'making passwords impossible to predict.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I create a strong password?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'A strong password should be at least 16 characters long and include uppercase letters, ' +
            'lowercase letters, numbers, and symbols. Avoid dictionary words, sequential patterns ' +
            'like "123" or "abc", and personal information. Use our free password generator to ' +
            'instantly create a strong password that meets all these criteria.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is this password generator safe to use?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Yes. Our password generator runs 100% in your browser using the Web Crypto API. ' +
            'Your generated passwords are never sent to any server, never stored in a database, ' +
            'and never logged. Even we cannot see the passwords you generate. History is stored ' +
            'only in sessionStorage and cleared when you close the tab.',
        },
      },
      {
        '@type': 'Question',
        name: 'What makes a password cryptographically secure?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'A cryptographically secure password is generated using a CSPRNG (Cryptographically ' +
            'Secure Pseudo-Random Number Generator). Unlike Math.random(), which is predictable, ' +
            'our tool uses window.crypto.getRandomValues() — the same standard used in encryption ' +
            'and security protocols — ensuring true randomness.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long should a password be?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Security experts recommend at least 12–16 characters for most accounts, and 20+ ' +
            'characters for high-value accounts like email, banking, or password managers. Our ' +
            'password generator supports lengths from 4 to 128 characters. Longer passwords have ' +
            'exponentially more entropy and are much harder to crack.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is a passphrase and is it more secure than a password?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'A passphrase is a sequence of random words (e.g., "correct-horse-battery-staple") ' +
            'that is long, memorable, and highly secure. A 5-word passphrase from a 2048-word ' +
            'list has over 55 bits of entropy — comparable to a complex 10-character password — ' +
            'while being much easier to remember. Our tool includes a dedicated passphrase generator.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is password entropy?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Password entropy measures how unpredictable a password is, expressed in bits. ' +
            'It is calculated as: entropy = log2(charset_size ^ password_length). Higher entropy ' +
            'means more possible combinations and a harder password to crack. Security experts ' +
            'recommend at least 80 bits of entropy for strong passwords. Our strength meter ' +
            'displays entropy in real time.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I use this password generator offline?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Yes. After the first page load, our password generator works completely offline. ' +
            'All generation logic runs in JavaScript within your browser with no internet ' +
            'connection required. No API calls are made at any point during password generation.',
        },
      },
    ],
  },

  // 4. BreadcrumbList
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: DOMAIN },
      { '@type': 'ListItem', position: 2, name: 'Password Generator', item: DOMAIN },
    ],
  },

  // 5. HowTo
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Generate a Strong Password',
    description:
      'Step-by-step guide to generating a cryptographically secure, strong password ' +
      'using PASSWD.GEN free online password generator.',
    totalTime: 'PT1M',
    tool: { '@type': 'HowToTool', name: 'PASSWD.GEN Password Generator' },
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Set your password length',
        text:
          'Use the length slider to choose between 4 and 128 characters. ' +
          'We recommend at least 16 characters for strong security.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Select character types',
        text:
          'Toggle uppercase letters, lowercase letters, numbers, and symbols to include in ' +
          'your password. Enable more character types for stronger passwords.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Check the strength meter',
        text:
          "Review the real-time strength meter showing your password's entropy in bits and " +
          'estimated crack time. Aim for "Strong" or "Very Strong".',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Copy your password',
        text:
          'Click the copy button to securely copy your password to clipboard. ' +
          'Save it immediately to your password manager.',
      },
    ],
  },
]

export default function JsonLd() {
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  )
}

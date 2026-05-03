export default function Home() {
  const faqs = [
    {
      q: 'How is query complexity calculated?',
      a: 'We analyze field depth, resolver count, list multipliers, and directive usage to produce a weighted complexity score aligned with common GraphQL cost analysis standards.'
    },
    {
      q: 'Can I set budget alerts for my GraphQL endpoint?',
      a: 'Yes. After subscribing you can configure cost thresholds per endpoint. You will receive alerts when queries exceed your defined budget limits.'
    },
    {
      q: 'Which GraphQL servers are supported?',
      a: 'Any GraphQL-compliant server works — Apollo, Hasura, GraphQL Yoga, AWS AppSync, and more. Just paste your query or connect your endpoint.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Analyze GraphQL Query{' '}
          <span className="text-[#58a6ff]">Complexity & Cost</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Paste any GraphQL query and get instant complexity scores, depth metrics, and cost estimates — plus actionable optimization suggestions and budget alerts for your endpoints.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Start Analyzing — $12/mo
          </a>
          <a
            href="#pricing"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            See Pricing
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { label: 'Complexity Score', desc: 'Weighted field & resolver analysis' },
            { label: 'Depth Metrics', desc: 'Nested query depth visualization' },
            { label: 'Budget Alerts', desc: 'Threshold notifications per endpoint' }
          ].map((f) => (
            <div key={f.label} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <div className="text-[#58a6ff] font-semibold mb-1">{f.label}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-2xl bg-[#161b22] border border-[#58a6ff] p-8">
          <div className="flex items-end gap-2 mb-2">
            <span className="text-4xl font-bold text-white">$12</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to keep GraphQL costs under control.</p>
          <ul className="space-y-3 mb-8">
            {[
              'Unlimited query analysis',
              'Complexity & depth scoring',
              'Cost estimation engine',
              'Optimization suggestions',
              'Budget alerts & notifications',
              'Multi-endpoint monitoring dashboard'
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full text-center px-6 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="p-6 rounded-xl bg-[#161b22] border border-[#30363d]">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-sm text-[#8b949e]">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} GraphQL Query Cost Analyzer. All rights reserved.
      </footer>
    </main>
  )
}

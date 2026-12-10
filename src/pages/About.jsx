import { education, certification } from "../data/education";

function InfoCard({ title, children }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:bg-white/10">
      <h3 className="mb-3 text-sm font-semibold tracking-wide text-slate-200">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function About() {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
        <h2 className="text-xl font-semibold md:text-2xl">About Me</h2>

        <p className="mt-3 text-sm leading-relaxed text-slate-300 max-w-3xl">
          I'm a forward deployed and full-stack engineer with 3+ years of
          hands-on experience. I take a product and make it work for a real
          business: deploy it, adapt it to how that business works, and build
          whatever is missing.
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-300 max-w-3xl">
          Recently I built Sellora, a complete e-commerce system that each
          business gets as its own dedicated copy, with its own database,
          domain and branding. Before that I built Zendo.mk, a multi-vendor
          marketplace live in North Macedonia, as the only developer in a
          four-person team: storefront, seller and admin dashboards,
          commissions and payouts. I've also done freelance work for clients
          since 2023.
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-300 max-w-3xl">
          I work mainly with Next.js, React, TypeScript, Node.js and
          PostgreSQL, and I learn fast: most of what these products needed, I
          learned while building them. I'm open to full-time forward deployed
          and full-stack roles where I can work close to customers and grow
          alongside experienced engineers.
        </p>
      </div>

      {/* Education + Certification */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Education */}
        <InfoCard title="Education">
          <div className="space-y-4">
            {education.map((e) => (
              <div key={e.degree}>
                <p className="text-sm font-medium text-slate-100">{e.degree}</p>
                <p className="mt-1 text-sm text-slate-300">{e.university}</p>
                <p className="mt-2 text-xs text-slate-400">
                  Status: {e.status} · {e.period}
                </p>
              </div>
            ))}
          </div>
        </InfoCard>

        {/* Certification */}
        <InfoCard title="Certification">
          <p className="text-sm font-medium text-slate-100">
            {certification.title}
          </p>
          <p className="mt-1 text-sm text-slate-300">
            {certification.provider}
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Date of Achievement: {certification.date}
          </p>
        </InfoCard>
      </div>
    </div>
  );
}

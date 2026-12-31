const layers = [
  {
    step: '01',
    title: 'Build the product',
    text: 'Scoping, architecture and shipping, including the unglamorous parts: queues, retries and failure states. AI goes in here where it earns its place.',
  },
  {
    step: '02',
    title: 'Build the system that grows it',
    text: 'Onboarding and activation paths, self-serve conversion and the retention loops that decide whether adoption compounds or decays.',
  },
  {
    step: '03',
    title: 'Build the people who run it',
    text: 'Training the team that owns the product and its growth loops after launch: AI literacy, workflows and playbooks, so the system keeps running without me in the room.',
  },
];

export function Layers() {
  return (
    <section className="border-t border-border bg-background py-24 md:py-36">
      <div className="shell">
        <p className="mb-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">How I work</p>
        <h2 className="display max-w-[16ch] text-[clamp(2.4rem,5vw,5.4rem)]">Three layers, built in order.</h2>
        <ol className="mt-16 grid gap-12 md:grid-cols-3">
          {layers.map((layer) => (
            <li key={layer.step} className="border-t border-border pt-6">
              <span className="text-sm tabular-nums text-accent">{layer.step}</span>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-foreground">{layer.title}</h3>
              <p className="lede mt-4 max-w-[30ch] text-base">{layer.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

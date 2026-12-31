import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { ReadOn, RisingTitle } from '@/components/Motion';
import { SitePreview } from '@/components/SitePreview';
import { usePageTitle } from '@/hooks/usePageTitle';
import veridia from '@/assets/work/full-veridia.webp';
import mnh from '@/assets/work/full-mh-eyewear.webp';
import creditrade from '@/assets/ventures/creditrade-preview.webp';

const ventures = [
  { name: 'VeriDIA', href: '/ventures/veridia', image: veridia, text: 'Sits inside a moment people already trust, the lab result, and makes it complete.' },
  { name: 'M&H Eyewear', href: '/ventures/mnh-eyewear', image: mnh, text: 'Grows by removing the doubt before a purchase, not by spending more on ads.' },
  { name: 'CrediTrade', href: '/ventures/creditrade', image: creditrade, text: 'Lets a lender see where the money goes, so lending can cost less. This one is a concept, not built yet.' },
];

export default function Ventures() {
  usePageTitle('Ventures');
  return (
    <Layout>
      <section className="shell flex flex-col justify-end pb-16 pt-32 md:min-h-[86svh] md:pt-28">
        <RisingTitle className="text-[12.4vw] md:text-[min(9.6vw,20svh)]" lines={['I used to', 'optimise funnels.']} />
        <p className="lede mt-8 max-w-[44ch] md:text-xl">Now I design products where one person's win creates the next person's.</p>
      </section>

      <section className="shell border-t border-border py-28 md:py-44">
        <ReadOn className="max-w-[26em] text-[clamp(1.6rem,3.4vw,3.6rem)] font-semibold leading-[1.22] tracking-[-0.035em]">
          Teams would win more customers, then lose them faster. They would fix the price, and nothing changed. We were treating products like machines. They are systems, and a system fails when you tune one part and ignore the rest.
        </ReadOn>
      </section>

      <section aria-labelledby="three" className="border-t border-border py-24 md:py-36">
        <h2 id="three" className="shell display text-[clamp(2.4rem,5vw,5.4rem)]">Three that work this way</h2>
        <div className="shell mt-16 space-y-24 md:space-y-40">
          {ventures.map((v, i) => (
            <article key={v.href} className={['lg:mr-[22vw]', 'lg:ml-[22vw]', 'lg:mx-[11vw]'][i]}>
              <Link to={v.href} className="focus-ring group block" aria-label={`Read the ${v.name} case study`}>
                <SitePreview src={v.image} name={v.name} className="aspect-[4/3] transition-colors group-hover:border-accent md:aspect-[16/9]" />
                <h3 className="display mt-6 text-[clamp(2.4rem,5.4vw,6rem)]">{v.name}</h3>
                <p className="lede mt-3 max-w-[46ch] md:text-xl">{v.text}</p>
                <span className="text-link mt-2 group-hover:decoration-accent">Read the case study</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}

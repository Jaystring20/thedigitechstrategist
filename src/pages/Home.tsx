import { Layout } from '@/components/Layout';
import { Hero } from '@/components/home/Hero';
import { Signal } from '@/components/home/Signal';
import { LiveSystem } from '@/components/home/LiveSystem';
import { Layers } from '@/components/home/Layers';
import { Work } from '@/components/home/Work';
import { ClientIndex } from '@/components/home/ClientIndex';
import { cases, more } from '@/data/work';
import { Path } from '@/components/home/Path';
import { Offer } from '@/components/home/Offer';

const shipped = [
  ...cases.filter((c) => ['maseto-agency', 'innerspace', 'the-discovery'].includes(c.id)),
  ...more.filter((m) => m.id === 'soteria'),
];

const Home = () => (
  <Layout>
    <Hero />
    <Signal />
    <LiveSystem />
    <Layers />
    <Work />
    <ClientIndex title="More I've shipped" items={shipped} all />
    <Path />
    <Offer />
  </Layout>
);

export default Home;

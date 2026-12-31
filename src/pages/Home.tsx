import { Layout } from '@/components/Layout';
import { Hero } from '@/components/home/Hero';
import { Signal } from '@/components/home/Signal';
import { LiveSystem } from '@/components/home/LiveSystem';
import { Work } from '@/components/home/Work';
import { ClientIndex } from '@/components/home/ClientIndex';
import { cases, more } from '@/data/work';
import { Path } from '@/components/home/Path';
import { Offer } from '@/components/home/Offer';

const shipped = [
  ...cases.filter((c) => c.id === 'innerspace' || c.id === 'the-discovery'),
  ...more.filter((m) => ['soteria', 'learning-liberation', 'bunmi-flex', 'healing'].includes(m.id)),
];

const Home = () => (
  <Layout>
    <Hero />
    <Signal />
    <LiveSystem />
    <Work />
    <ClientIndex title="More I've shipped" items={shipped} all />
    <Path />
    <Offer />
  </Layout>
);

export default Home;

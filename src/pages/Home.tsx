import { Layout } from '@/components/Layout';
import { Hero } from '@/components/home/Hero';
import { LiveSystem } from '@/components/home/LiveSystem';
import { Work } from '@/components/home/Work';
import { ClientIndex } from '@/components/home/ClientIndex';
import { Path } from '@/components/home/Path';
import { Offer } from '@/components/home/Offer';

const Home = () => (
  <Layout>
    <Hero />
    <LiveSystem />
    <Work />
    <ClientIndex />
    <Path />
    <Offer />
  </Layout>
);

export default Home;

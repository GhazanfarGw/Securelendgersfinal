import React from 'react';
import SEO from "../components/SEO";
import { organizationSchema, websiteSchema } from "../seo/site";

import Dashboard from './Dashboard'
import Header from './header'
import Footer from './Footer';
import Price from './Price';
import Exchange from './Exchanges'
import Choose from './Choose';
import Services from './OurServices'
import Trustbar from './trustbar';
import Ourclient from './Ourclients';
import Institutional from './Institutional';
import ComparisonSection from './ComparisonSection';
import Launched from './Launched';
import Discover from './Discover';
import MarketUpdate from './MarketUpdate';

function Index() {

  const schema = [organizationSchema, websiteSchema];

  return (
    <>
      <SEO
        title="Private Crypto Liquidity, OTC Desk & Digital Asset Custody | Secure Ledger Solutions"
        description="Sell or convert large crypto privately. OTC block trades, crypto-to-fiat settlement, multi-sig custody and security advisory for institutions and HNW clients."
        url="https://secureledgerssolutions.com/"
        image="https://secureledgerssolutions.com/og-image.jpg"
        schema={schema}
      />
      <Header/>
      <main>
        <Dashboard/>
        <Exchange/>
        <Launched/>
        <MarketUpdate/>
        <ComparisonSection/>  
        <Trustbar/>
        <Ourclient/>
        <Institutional/>
        <Choose/>
        <Services/>
        <Discover/>
        <Price/>
      </main>
      <Footer/>
    </>
  )
}

export default Index;

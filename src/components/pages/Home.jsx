import React, { useState } from 'react';
import Banner1 from '../Banner1';
import Deals_Offers from '../Deals_Offers';
import Home_and_outdoor from '../Home_and_outdoor';
import Banner2 from '../Banner2';
import Recommended from '../Recommended';
import OurExtraServices from '../OurExtraServices';
import FooterSection from '../Last';


import homeBanner from '../../assets/Image/backgrounds/Group969.png'
import techBanner from '../../assets/Image/backgrounds/Banner-board-800x420-2.png' 
import product1 from '../../assets/Image/interior/1.png'
import Header1 from '../Header1';


const Home = () => {
    const [homeData] = useState([
        { src: product1, title: 'Soft Chairs', price: '19' },
        { src: product1, title: 'Soft Chairs', price: '19' },
        { src: product1, title: 'Soft Chairs', price: '19' },
        { src: product1, title: 'Soft Chairs', price: '19' },
        { src: product1, title: 'Soft Chairs', price: '19' },
        { src: product1, title: 'Soft Chairs', price: '19' },
        { src: product1, title: 'Soft Chairs', price: '19' },
        { src: product1, title: 'Soft Chairs', price: '19' },
        
    ]);

    const [gadgetsData] = useState([
        { src: product1, title: 'Smart Watch', price: '100' },
        { src: product1, title: 'Smart Watch', price: '100' },
        { src: product1, title: 'Smart Watch', price: '100' },
        { src: product1, title: 'Smart Watch', price: '100' },
        { src: product1, title: 'Smart Watch', price: '100' },
        { src: product1, title: 'Smart Watch', price: '100' },
        { src: product1, title: 'Smart Watch', price: '100' },
        { src: product1, title: 'Smart Watch', price: '100' },
       
    ]);

    return (
        <div className="px-16 py-2">
          
            
            <Banner1 />
            <Deals_Offers />

            
            <Home_and_outdoor 
                title="Home and Outdoors" 
                banner={homeBanner} 
                home={homeData} 
            />

            <Home_and_outdoor 
                title="Consumer Electronics" 
                banner={techBanner} 
                gadgets={gadgetsData} 
            />

            <Banner2 />
            <Recommended />
            <OurExtraServices />
            <FooterSection />
        </div>
    );
};

export default Home;
import React from 'react';
import Banner from '../Components/Banner';
import Header from '../Components/HeaderComponents/Header';
import NewArrival from '../Components/NewArrival/NewArrival';
import Featured from '../Components/Featured/Featured';
import Subscription from '../Components/Subscription';

const MainPage = () => {
  return (
    <div>
      <div className="shadow-md shadow-green-200 z-20 relative">
        <Header />
      </div>
      <div className="px-30">
        <Banner />
        <NewArrival />
        <Featured />
      </div>
      <Subscription />
    </div>
  );
};

export default MainPage;
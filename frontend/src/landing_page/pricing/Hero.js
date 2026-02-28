import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row  p-5 mt-5 text-center">
        <h2>Charges</h2>
        <p className="text-muted fs-5 mt-3" >List of all charges and taxes</p>
      </div>
      <div className="row p-5  text-center">
        <div className="p-5 col-4 " >
            <img src="media/images/pricingEquity.svg"></img>
            <h1 className="fs-3">Free equity delivery</h1>
            <p className="text-muted mt-4">All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>
        <div className="p-5 col-4 " >
             <img src="media/images/intradayTrades.svg"></img>
             <h1 className="fs-3">Intraday and F&O trades</h1>
             <p className="text-muted mt-4">Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>
        <div className="p-5 col-4" >
             <img src="media/images/pricingEquity.svg"></img>
             <h1 className="fs-3">Free direct MF</h1>
             <p className="text-muted mt-4">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;

import React from 'react'

const Hero = () => {
  return (
    <div className='container'>
      <div style={{ padding: "6.25rem 0" }} className="row text-center">
        <h1 className='fs-3'>Charge</h1>
        <p style={{ color: "#9b9b9b" }} className='fs-5 mt-2 mb-3'>List of all charges and taxes</p>
      </div>
      <div className="row">
        <div className="col-4 text-center">
          <img className='mb-3 w-75' src="media/images\pricing0.svg" alt="" />
          <h2 className='mb-4 fs-3'>Free equity delivery</h2>
          <p style={{lineHeight: "1.8"}} className='my-3 fs-6'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>

        <div className="col-4 text-center">
          <img className='mb-3 w-75' src="media\images\intradayTrades.svg" alt="" />
          <h2 className='mb-4 fs-3'>Intraday and F&O trades</h2>
          <p style={{lineHeight: "1.8"}} className='my-3 fs-6'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>

        <div className="col-4 text-center">
          <img className='mb-3 w-75' src="media/images\pricing0.svg" alt="" />
          <h2 className='mb-4 fs-3'>Free direct MF</h2>
          <p style={{lineHeight: "1.8"}} className='my-3 fs-6'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
      </div>
    </div>
  )
}

export default Hero
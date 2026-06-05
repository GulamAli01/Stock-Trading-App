import React from 'react'

const Universe = () => {
  return (
    <div className='container pt-5 pb-3'>
      <div className="row text-center">
        <h2 className='fs-3 mb-4 pt-4'>The Zerodha Universe</h2>
        <p className='fs-5 '>Extend your trading and investment experience even further with our partner platforms</p>

        <div className="col-4 p-3 mt-5">
          <img style={{width: "12.375rem"}} src="media\images\zerodhaFundhouse.png" />
          <p style={{fontSize: "0.85rem", color: "#9b9b9b"}} className=' fw-semibold mt-3'>
            Our asset management venture
            <br />
            that is creating simple and transparent index
            <br />
            funds to help you save for your goals.

          </p>
        </div>

        <div className="col-4 p-4 mt-5">
          <img style={{width: "13.7rem"}} src="media\images\sensibullLogo.svg" />
          <p style={{fontSize: "0.85rem", color: "#9b9b9b"}} className='fw-semibold mt-3'>
            Options trading platform that lets you
            <br />
            create strategies, analyze positions, and examine
            <br />
            data points like open interest, FII/DII, and more.

          </p>
        </div>

        <div className="col-4 p-1 mt-5">
          <img style={{width: "10rem"}} src="media\images\tijori.svg" />
          <p style={{fontSize: "0.85rem", color: "#9b9b9b"}} className=' fw-semibold mt-3'>
            Investment research platform
            <br />
            that offers detailed insights on stocks,
            <br />
            sectors, supply chains, and more.
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img style={{width: "12.375rem"}} src="media\images\streakLogo.png" />
          <p style={{fontSize: "0.85rem", color: "#9b9b9b"}} className=' fw-semibold mt-3'>
            Systematic trading platform
            <br />
            that allows you to create and backtest
            <br />
            strategies without coding.
          </p>
        </div>

        <div className="col-4 p-4 mt-5">
          <img style={{width: "12.375rem"}} src="media/images/smallcaseLogo.png" />
          <p style={{fontSize: "0.85rem", color: "#9b9b9b"}} className=' fw-semibold mt-3'>
            Thematic investing platform
            <br />
            that helps you invest in diversified
            <br />
            baskets of stocks on ETFs.
          </p>
        </div>

        <div className="col-4 p-1 mt-5">
          <img style={{width: "12rem"}} src="media/images/dittoLogo.png" />
          <p style={{fontSize: "0.85rem", color: "#9b9b9b"}} className=' fw-semibold mt-3'>
            Personalized advice on life
            <br />
            and health insurance. No spam
            <br />
            and no mis-selling.
          </p>
        </div>
<button className='btn btn-primary fs-5 fw-semibold mb-5' style={{width: "203px", height: "44px", margin: "25px auto"}}>Sign up for free</button>
      </div>
    </div>
  )
}

export default Universe
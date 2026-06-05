import React from 'react'

const Hero = () => {
  return (
    <div className='container p-5' style={{padding:"0px auto 7.5rem"}}>
      <div className='row text-center'>
        <img src="media/images/homeHero.png" alt="Hero Image" className='mb-5' style={{width: "600px", margin: "0 auto"}}/>
        <h1 className='mt-5' style={{fontSize: "1.8rem", color: '#424242'}}>Invest in everything</h1>
        <p className='fs-4' style={{color: "#424242"}}>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
        <button className='btn btn-primary fs-5 fw-semibold mb-5' style={{width: "203px", height: "44px", margin: "25px auto"}}>Sign up for free</button>
      </div>
    </div>
  )
}

export default Hero
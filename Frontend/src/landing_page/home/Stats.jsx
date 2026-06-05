import React from 'react'

const Stats = () => {
  return (
    <div className='container' style={{marginTop: "5rem", padding:"0px 1.2rem 7.5rem"}}>
      <div className="row">
        <div className="col-6">
          <h2 className='fs-4' style={{color: "#424242", margin: "0px 0px 2.5rem"}}>Trust with confidence</h2>
          <h3 className='fs-5' style={{color: "#424242"}}>Customer-first always</h3>
          <p style={{color: "#666666", margin: "5px 0px 32px", fontSize: "1.1rem", lineHeight: "1.7"}}>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India's largest broker; contributing to 15% of daily retail exchange volumes in India.</p>

          <h3 className='fs-5' style={{color: "#424242"}}>No spam or gimmicks</h3>
          <p style={{color: "#666666", margin: "5px 0px 32px", fontSize: "1.1rem", lineHeight: "1.7"}}>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>

          <h3 className='fs-5' style={{color: "#424242"}}>The Zerodha universe</h3>
          <p style={{color: "#666666", margin: "5px 0px 32px", fontSize: "1.1rem", lineHeight: "1.7"}}>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>

          <h3 className='fs-5' style={{color: "#424242"}}>Do better with money</h3>
          <p style={{color: "#666666", margin: "5px 0px 0px", fontSize: "1.1rem", lineHeight: "1.7"}}>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
        </div>
        <div className="col-6">
          <img src="media\images\ecosystem.png" alt="" style={{width: "100%"}}/>
          <div className='text-center'>
            <p style={{margin: "1rem 0px 1rem", color: "#424242"}}>
            <a href="#" className='text-decoration-none' style={{fontWeight: "500", color: "#387ed1"}}>Explore our products  <i class="fa-solid fa-arrow-right-long"></i></a>
            <a href="#" className='text-decoration-none' style={{margin: "0px 0px 0px 1.5rem", fontWeight: "500", color: "#387ed1"}}>Try Kite demo  <i class="fa-solid fa-arrow-right-long"></i></a>
            </p>
              
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stats
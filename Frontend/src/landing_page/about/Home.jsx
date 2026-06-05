import React from 'react'

const Home = () => {
  return (
    <div className='container'>
      <div className="row" style={{ padding: "6.25rem 1.25rem" }}>
        <h2 className="text-center" style={{ color: "#424242", fontWeight: "500", lineHeight: "1.5", fontSize: "1.5rem" }}>We pioneered the discount broking model in India. <br />
          Now, we are breaking ground with our technology.</h2>
      </div>

      <div className='row border-top' style={{ paddingTop: "5rem" }}>
        <div className="col-md-6" style={{paddingLeft: "4rem"}}>
          <p style={{margin: "1rem 0 1rem", color: "#424242", fontSize: "1.05rem", lineHeight: "1.7"}}>We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.</p>

          <p style={{margin: "1rem 0 1rem", color: "#424242", fontSize: "1.05rem", lineHeight: "1.7"}}>Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.</p>

          <p style={{margin: "1rem 0 1rem", color: "#424242", fontSize: "1.05rem", lineHeight: "1.7"}}>Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.</p>
        </div>
        <div className="col-md-6" style={{paddingRight: "4rem"}}>
          <p style={{margin: "1rem 0 1rem", color: "#424242", fontSize: "1.05rem", lineHeight: "1.7"}}>In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.</p>

          <p style={{margin: "1rem 0 1rem", color: "#424242", fontSize: "1.05rem", lineHeight: "1.7"}}> <a className='text-decoration-none' href="">Rainmatter</a>, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.</p>

          <p style={{margin: "1rem 0 1rem", color: "#424242", fontSize: "1.05rem", lineHeight: "1.7"}}>And yet, we are always up to something new every day. Catch up on the latest updates on our <a className='text-decoration-none' href="">blog</a>  or see what the media is <a className='text-decoration-none' href="">saying about us</a> or learn more about our business and product <a className='text-decoration-none' href="">philosophies</a>.</p>
        </div>
      </div>
    </div>
  )
}

export default Home
import React from 'react'

const PageNotFound = () => {
    return (
        <div className='container p-5'>
            <div className='row text-center'>
                <h4 className='mb-3'>404</h4>
                <h2>Page Not Found!</h2>
                <h5 style={{ color: "#666666", margin: "10px 0px 20px" }}>We couldn't find the page you were looking. Visit <a className='text-decoration-none' href="/">Zerodha's Home Page</a> </h5>
            </div>
        </div>
    )
}

export default PageNotFound
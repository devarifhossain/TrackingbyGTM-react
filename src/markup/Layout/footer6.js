import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class Footer6 extends Component {
    render() {
        return (
            <>
                <footer className="site-footer">
					<div className="footer-top bg-gray-dark">
						<div className="container">
							<div className="row">
								<div className="col-5 col-lg-2 col-md-6 col-sm-6 footer-col-4">
									<div className="widget widget_services border-0">
										<h5 className="m-b30 text-white">Company</h5>
										<ul>
											<li><Link to={"./"}>Home </Link></li>
											<li><Link to={"./about-1"}>About Us</Link></li>
											<li><Link to={"./service"}>Our Services</Link></li>
											<li><Link to={"./contact"}>Contact Us</Link></li>
										</ul>
									</div>
								</div>
								<div className="col-7 col-lg-2 col-md-6 col-sm-6 footer-col-4">
									<div className="widget widget_services border-0">
										<h5 className="m-b30 text-white">Resources</h5>
										<ul>
											<li><Link to={"./services-details"}>GTM &amp; GA4 Setup</Link></li>
											<li><Link to={"./expertise"}>Platform Expertise</Link></li>
											<li><Link to={"./faqs"}>FAQ</Link></li>
											<li><Link to={"./blog-standard"}>Blog</Link></li>
										</ul>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-6 footer-col-4">
									<div className="widget widget_getintuch">
										<h5 className="m-b30 text-white">Contact us</h5>
										<ul>
											<li><i className="ti-location-pin"></i><strong>address</strong> Motijhil, Dhaka 1000, Bangladesh</li>
											<li><i className="ti-mobile"></i><strong>phone</strong>+1 (800) 555-0199 <br/>+1 (416) 555-0140 (Sun–Thu, 10–6 GMT+6)</li>
										</ul>
									</div>
								</div>
								<div className="col-lg-4 col-md-6 col-sm-6 footer-col-4 ">
									<div className="widget">
										<h5 className="m-b30 text-white">Get started</h5>
										<p className="text-capitalize m-b20">Not sure whether your tracking is accurate? Book a free 30-minute audit and we will show you exactly what is missing.</p>
										<Link to={"./contact"} className="site-button radius-xl text-white m-b5 m-r10">BOOK A FREE AUDIT</Link>
										<Link to={"./our-projects"} className="site-button radius-xl m-b5 white">VIEW CASE STUDIES</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</footer>
	
            </>
        );
    }
}

export default Footer6;

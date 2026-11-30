import React, { Component } from 'react';
// import { Link } from 'react-router-dom';
import Header from './../../Layout/Header1';
import Footer from './../../Layout/Footer1';
import PageTitle from './../../Layout/PageTitle';
import SectionCounter from './../../Element/SectionCounter';
import TestimonialCarousel from './../../Element/TestimonialCarousel';
import FormStyle from './../../Element/FormStyle';

//Images
import  about9 from './../../../images/about/pic9.jpg';
import bg2 from './../../../images/background/bg-map.jpg';
import services1 from './../../../images/our-services/pic1.jpg';
import services2 from './../../../images/our-services/pic2.jpg';
import bg1 from './../../../images/background/bg1.jpg';

import bnr from './../../../images/banner/bnr2.jpg';

class Aboutus1 extends Component {
    render() {
        return (
            <>
                <Header />
                <div className="page-content bg-white">
					<div className="dlab-bnr-inr overlay-primary" style={{ backgroundImage: "url(" + bnr + ")" }}>
						<PageTitle motherMenu='About Us' activeMenu='About Us' />
					</div>	
                    <div className="content-block">
                        <div className="section-full content-inner-2">
                            <div className="container">
                                <div className="section-head text-black text-center">
                                    <h4 className="text-gray-dark m-b10">About Tracking by GTM</h4>
                                    <h2 className="box-title m-tb0">Measurement you can trust, built by specialists<span className="bg-primary"></span></h2>
                                    <p>Tracking by GTM is a measurement agency. We plan, build and maintain Google Tag Manager, GA4 and server-side tracking for ecommerce brands, SaaS companies and lead-generation teams. Eight years in analytics, 240+ implementations shipped, and a habit of documenting everything we touch.</p>
                                </div>
                            </div>
                            <div className="container">
                                <div className="row ">
                                    <div className="col-lg-5 col-md-4 about-img">
                                        <img src={about9} data-tilt alt="" />
                                    </div>
                                    <div className="col-lg-7 col-md-8">
                                        <div className="abuot-box left row m-lr0 ">
                                            <div className="col-lg-4">
                                                <h2 className="box-title m-tb0">Our story<span className="bg-primary"></span></h2>
                                                <h4 className="text-gray-dark">Clean data, honest attribution</h4>
                                            </div>
                                            <div className="col-lg-8">
                                                <p>Tracking by GTM started in 2018 with a simple observation: the teams making the biggest budget decisions were working from numbers nobody could defend. Analytics had become a pile of tags installed by different agencies, each reporting a different version of the truth. We built a small practice around one idea — that measurement should be engineered, tested and documented like any other part of your product. Eight years later we have shipped 240+ implementations across 18 markets, and the approach has not changed.</p>
                                                <p>Most of our work starts with an audit. We map what fires today, compare it against the events your business actually needs, then rebuild the container and data layer with naming your team can read. Every engagement ends with documentation and a handover session, not a dependency.</p>
                                                <p className="m-b0">Today we work with ecommerce brands, SaaS companies and lead-generation teams between $2M and $200M in revenue. 35 platforms integrated, 98% client retention, and no black boxes.</p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
						{ /* Counetr section */ }
							<SectionCounter />
						{ /* Counetr section End*/ }
							<VisionBlog />
							
                        {/* <!-- Testimonials --> */}
                        <div className="section-full content-inner" style={{ backgroundImage: "url(" + bg2 + ")", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
                            <div className="container">
                                <div className="section-head text-center">
                                    <h2 className="box-title m-tb0">What clients say<span className="bg-primary"></span></h2>
                                    <p> Growth, engineering and marketing leads on what changed after the first month of data everyone trusts. </p>
                                </div>
                                <div className="section-content m-b30 ">
                                    <TestimonialCarousel />
                                </div>
                            </div>
                        </div>
                        {/* <!-- Testimonials END --> */}
                        <div className="section-full overlay-primary-dark bg-img-fix" style={{ backgroundImage: "url(" + bg1 + ")" }}>
                            <FormStyle />
                        </div>
                    </div>
                </div>
                <Footer />
            </>
        )
    }
}
function VisionBlog(){
	return(
		<>
			<div className="section-ful our-about-info content-inner-1 " style={{ backgroundImage: "url(" + bg2 + ")",backgroundPosition:"center" ,backgroundRepeat:"no-repeat" }}>
				<div className="container">
					<div className="section-head text-center">
						<h2 className="box-title m-tb0">Mission and vision<span className="bg-primary"></span></h2>
						<p> What we are building, and the standard we hold ourselves to on every engagement. </p>
					</div>
					<div className=" row dzseth  m-b30">
						<div className="col-lg-6 col-md-12 m-b30 about-img ">
							<img src={services1} data-tilt alt="" />
						</div>
						<div className="col-lg-6 col-md-12 m-b30 dis-tbl text-justify">
							<div className="dis-tbl-cell">
								<h3 className="box-title">Mission<span className="bg-primary"></span></h3>
								<p className="font-16">Our mission is to make measurement trustworthy. That means events that fire when they should, definitions your team agrees on, and reporting that survives a change of agency, platform or browser policy. </p>
								<p className="font-16">We do the unglamorous work: reading the container before we touch it, writing a data layer specification, testing every event against a real user journey, and leaving behind documentation someone else can follow. </p>
								<p className="font-16">We are deliberately small and senior. The consultant who scopes your project is the one who builds it, QA's it and hands it over.</p>
							</div>
						</div>
					</div>
					<div className="row dzseth column-reverse">
						<div className="col-lg-6 col-md-12 dis-tbl text-justify">
							<div className="dis-tbl-cell">
								<h3 className="box-title">Vision<span className="bg-primary"></span></h3>
								<p className="font-16">
									We want marketing and engineering to argue about strategy, not about whose dashboard is right. When the numbers are clean, the conversation moves to what to do next.
								</p>
								<p className="font-16">	
									That means privacy-first collection as the default, server-side infrastructure where it earns its keep, and a warehouse your analysts can query without waiting for a vendor.
								</p>
								<p className="font-16">
									Long term, we would rather build measurement your team owns than a retainer you cannot leave. 98% of clients stay because the work holds up, not because the contract does.
								</p>
							</div>
						</div>
						<div className="col-lg-6 col-md-12 about-img ">
							<img src={services2} data-tilt alt="" />
						</div>
					</div>
				</div>
			</div>
		</>
	)
}	

export {VisionBlog};
export default Aboutus1;
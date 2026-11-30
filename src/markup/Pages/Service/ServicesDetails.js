import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Header from './../../Layout/Header1';
import Footer from './../../Layout/Footer1';
import PageTitle from './../../Layout/PageTitle';
import SectionCounter from './../../Element/SectionCounter';
import TestimonialCarousel from './../../Element/TestimonialCarousel';
import FormStyle from './../../Element/FormStyle';

//Images
import bnr1 from './../../../images/banner/bnr4.jpg';
import bgmap from './../../../images/background/bg-map.jpg';
import bg1 from './../../../images/background/bg1.jpg';
import about from './../../../images/about/pic3.jpg';

const iconWraper=[
	{icon: <i className="flaticon-devices" />, title:'Data Layer Spec'},
	{icon: <i className="flaticon-pen" />, title:'GTM Triggers'},
	{icon: <i className="flaticon-layers" />, title:'GA4 Events'},
	{icon: <i className="flaticon-shop" />, title:'QA Test Plan'},
	{icon: <i className="flaticon-technology" />, title:'Documentation'},
	{icon: <i className="flaticon-internet" />, title:'Team Handover'},
];

const titleBlog=[
	{title1:'Google Tag Manager', title2: 'Implementation', text:'Container architecture, triggers and variables built to a written specification, with naming your team can maintain.'}, 
	{title1:'GA4 Setup', title2: '& Migration', text:'Events, parameters and conversions mapped from Universal Analytics or built from scratch, then validated against real journeys.'}, 
	{title1:'Server-Side', title2: 'Tracking', text:'A first-party tagging server for stronger conversion capture across ad blockers, Safari and ITP.'}, 
	{title1:'Conversion Tracking', title2: '& Attribution', text:'Purchases, leads and sign-ups followed from first touch to closed-won in your CRM.'}, 
	{title1:'Ecommerce', title2: 'Tracking', text:'Item-level view, cart and purchase data for Shopify, WooCommerce and Magento, reconciled with orders.'}, 
	{title1:'Consent Mode', title2: 'v2 & Privacy', text:'Consent-aware collection, modelled conversions and a documented data flow your legal team can read.'}, 
];

class ServicesDetails extends Component {


    render() {
        return (
            <>
                <Header />

                <div className="page-content bg-white">
                    {/* <!-- inner page banner --> */}
                    <div className="dlab-bnr-inr overlay-primary" style={{ backgroundImage: "url(" + bnr1 + ")" }}>
                        <PageTitle motherMenu='Service Details' activeMenu='Service Details' />
                    </div>
                    {/* <!-- inner page banner END --> */}
                    <div className="content-block">
                        {/* <!-- About Us --> */}
                        <div className="section-full content-inner exp-services">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-12">
                                        <div className="section-head text-black text-center">
                                            <h4 className="text-gray-dark font-weight-500 m-b10">Google Tag Manager & GA4</h4>
                                            <h2 className="box-title m-tb0">Implementation, done once and documented properly<span className="bg-primary"></span></h2>
                                            <p className="font-weight-300 font-18">In <strong className="text-primary">8</strong> years of measurement work we have shipped <strong className="text-yellow">240+</strong> implementations across <strong className="text-red">35</strong> platforms and <strong className="text-pink">18</strong> markets, for ecommerce brands, SaaS companies and lead-generation teams. This page covers the flagship engagement: a full GTM and GA4 build, from first audit to signed-off handover.</p>
                                        </div>
                                        <div className="row serv">
											{iconWraper.map((data,index)=>(	
												<div className="col-lg-2 col-md-4 col-sm-6 m-b30" key={index}>
													<div className="icon-bx-wraper expertise  bx-style-1 p-lr10 p-tb20 center">
														<div className="icon-bx-sm bg-primary radius m-b20">
															<Link to={"#"} className="icon-cell">{data.icon}</Link>
														</div>
														<div className="icon-content">
															<h5 className="dlab-tilte"><Link to={"#"}>{data.title}</Link></h5>
														</div>
													</div>
												</div>
											))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <!-- Our Services --> */}
                        {/* <!-- About Us --> */}
                        <div className="section-full">
                            <div className="container-fluid">
                                <div className="row dzseth">
                                    <div className="col-lg-6 col-md-12 p-a0 img-fix">
                                        <img src={about} alt="" className="img-cover" />
                                    </div>
                                    <div className="col-lg-6 col-md-12 bg-black-light p-lr0 dis-tbl">
                                        <div className="p-a30 dis-tbl-cell ">
                                            <div className="max-w500 m-auto p-tb30">
                                                <div className="row">
                                                    <div className="col-lg-12 text-white">
                                                        <h3 className="box-title m-b10">How We Work<span className="bg-primary"></span></h3>
                                                        <h5 className="m-b30">Most implementations take four to six weeks from kick-off to handover, including QA and documentation.</h5>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-lg-12 m-b30 chosesus-content">
                                                        <ul className="list-checked primary text-white">
                                                            <li><span>Audit and discovery: what fires today, what the business needs</span></li>
                                                            <li><span>Data layer specification, agreed with your developers</span></li>
                                                            <li><span>Build, QA and launch, then documentation and a handover session</span></li>
                                                        </ul>
                                                        <p>We start by reading the existing container and GA4 property in full. That usually exposes duplicate conversions, missing parameters and tags nobody owns. The findings become a written specification, which your team signs off before any code ships.</p>
                                                        <p>Full GTM and GA4 builds typically run from $4,500 to $18,000, depending on platform, market count and how much server-side work is included. Ongoing support starts at $1,200 per month. The same named lead stays with you from audit to handover.</p>
                                                        <Link to={"./project-management"} className="site-button radius-xl outline white">See the roadmap <i className="fa fa-long-arrow-right"></i></Link>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <!-- About Us End --> */}
                        {/* <!-- About Us --> */}
                        <div className="section-full content-inner">
                            <div className="container">
                                <div className="section-head text-black text-center">
                                    <h4 className="text-gray-dark m-b10">Services</h4>
                                    <h2 className="box-title m-tb0">What the engagement covers<span className="bg-primary"></span></h2>
                                    <p>Each service is delivered with the same set of artefacts: a data layer specification, tested triggers, a QA plan with recorded results, written documentation and a handover session with your team.</p>
                                </div>
                            </div>
                            <div className="container">
                                <div className="row ">
									{titleBlog.map((data,index)=>(
										<div className="col-lg-4 col-md-6 col-sm-6 m-b30" key={index}>
											<div className="icon-bx-wraper expertise  bx-style-1 p-a30 center">
												<div className="icon-content">
													<h4 className="dlab-tilte text-uppercase"><Link to={"#"}>{data.title1}	<br/>{data.title2}</Link></h4>
													<p>{data.text}</p>
													<Link to={"./contact"} className="site-button radius-xl outline outline-2">Read more</Link>
												</div>
											</div>
										</div>
									))}                                    
                                </div>
                            </div>
                        </div>
                        {/* <!-- Our Services --> */}
						{/* <!-- Why Chose Us --> */}
							<SectionCounter />
                        {/* <!-- Why Chose Us End --> */}
                        {/* <!-- Testimonials --> */}
                        <div className="section-full content-inner"   style={{ backgroundImage: "url(" + bgmap + ")", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
                            <div className="container">
                                <div className="section-head text-center">
                                    <h2 className="box-title m-tb0">What clients say<span className="bg-primary"></span></h2>
                                    <p> What changes after the first month of data everyone trusts. </p>
                                </div>
                                <div className="section-content m-b30 ">
									<TestimonialCarousel /> 
                                </div>
                            </div>
                        </div>
                        {/* <!-- Testimonials END --> */}
                        {/* <!-- Get in touch --> */}
                        <div className="section-full overlay-primary-dark bg-img-fix" style={{ backgroundImage: "url(" + bg1 + ")" }}>
                            <FormStyle />
                        </div>
                        {/* <!-- Get in touch --> */}
                    </div>
                    {/* <!-- contact area END --> */}
                </div>

                <Footer />
            </>
        )
    }
}
export default ServicesDetails;
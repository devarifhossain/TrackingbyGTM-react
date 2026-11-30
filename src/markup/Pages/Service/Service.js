import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Header from './../../Layout/Header1';
import Footer from './../../Layout/Footer1';
import PageTitle from './../../Layout/PageTitle';
import SectionCounter from './../../Element/SectionCounter';
import TestimonialCarousel from './../../Element/TestimonialCarousel';
import FormStyle from './../../Element/FormStyle';

//Images
import bnr5 from './../../../images/banner/bnr5.jpg';
import bgmap from './../../../images/background/bg-map.jpg';
import bg1 from './../../../images/background/bg1.jpg';

const iconBox = [
	{icon: <i className="flaticon-devices" />, title:'Google Tag Manager Implementation', text:'Container architecture, triggers and variables built to a written spec, with naming your team can follow.' },
	{icon: <i className="flaticon-pen" />, title:'GA4 Setup & Migration', text:'Events, parameters and conversions mapped from Universal Analytics or built from scratch, then validated.' },
	{icon: <i className="flaticon-bar-chart" />, title:'Server-Side Tracking', text:'A first-party tagging server that keeps conversions through ad blockers, Safari and ITP.' },
	{icon: <i className="flaticon-file" />, title:'Conversion Tracking & Attribution', text:'Purchases, leads and sign-ups tracked end to end, from first touch to closed-won.' },
	{icon: <i className="flaticon-notebook" />, title:'Ecommerce Tracking', text:'Item-level purchase data for Shopify, WooCommerce and Magento, checked against order records.' },
	{icon: <i className="flaticon-team" />, title:'Consent Mode v2 & Privacy', text:'Consent-aware collection with modelling-ready signals and a documented data flow.' },
	{icon: <i className="flaticon-technology" />, title:'Analytics Audits & QA', text:'A container review, event-by-event test plan and a prioritised list of fixes you can act on.' },
];

class Service extends Component {


    render() {
        return (
            <>
                <Header />

                <div className="page-content bg-white">
                    {/* <!-- inner page banner --> */}
                    <div className="dlab-bnr-inr overlay-primary" style={{ backgroundImage: "url(" + bnr5 + ")" }}>
						<PageTitle motherMenu='Our Services'  activeMenu='Our Services' />
                    </div>
                    {/* <!-- inner page banner END --> */}
                    <div className="content-block">
                        {/* <!-- About Us --> */}
                        <div className="section-full content-inner">
                            <div className="container">
                                <div className="section-head text-black text-center">
                                    <h4 className="text-gray-dark m-b10">Our Services</h4>
                                    <h2 className="box-title m-tb0">Measurement services, built to a spec<span className="bg-primary"></span></h2>
                                    <p>Seven services, one method. Every engagement starts with an audit of what is already firing, ends with documentation and a handover, and leaves your team able to maintain the work without us.</p>
                                </div>
                            </div>
                            <div className="container">
                                <div className="row ">
									{iconBox.map((data, index)=>(
										<div className="col-md-4 col-sm-6 m-b30 "  key={index}>
											<div className="icon-bx-wraper expertise  bx-style-1 p-a30 center">
												<div className="icon-lg m-b20"> <Link to={"#"} className="icon-cell">{data.icon}</Link> </div>
												<div className="icon-content">
													<h5 className="dlab-tilte text-uppercase"><Link to={"#"}>{data.title}</Link></h5>
													<p>{data.text}</p>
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
                        <div className="section-full content-inner-1">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-12">
                                        <div className="section-head text-center">
                                            <h2 className="box-title m-tb0">Pricing<span className="bg-primary"></span></h2>
                                            <p> Transparent starting points. Every quote is fixed after a scoping call, and no work begins until the scope is written down. </p>
                                        </div>
                                        {/* <!-- Pricing table-1 Columns 3 with gap --> */}
                                        <div className="section-content box-sort-in button-example">
                                            <div className="pricingtable-row">
                                                <div className="row max-w1000 m-auto">
                                                    <div className="col-sm-12 col-md-4 col-lg-4 p-lr0">
                                                        <div className="pricingtable-wrapper style1">
                                                            <div className="pricingtable-inner">
                                                                <div className="pricingtable-price">
                                                                    <div className="pricingtable-icon"><i className="flaticon-rocket-ship"></i></div>
                                                                    <h4 className="font-weight-300 m-t10 m-b0">Tracking Audit</h4>
                                                                    <span className="pricingtable-bx text-primary">$1,500</span> <span className="pricingtable-type">one-off</span>
                                                                </div>
                                                                <ul className="pricingtable-features">
                                                                    <li><i className="fa fa-check text-primary"></i> Container and GA4 review </li>
                                                                    <li><i className="fa fa-check text-primary"></i> Event-by-event findings</li>
                                                                    <li><i className="fa fa-check text-primary"></i> Three priority fixes</li>
                                                                    <li><i className="fa fa-check text-primary"></i> Written summary</li>
                                                                    <li><i className="fa fa-check text-primary"></i> 30-minute walkthrough</li>
                                                                </ul>
                                                                <div className="m-t20">
                                                                    <Link to={"./contact"} className="site-button outline outline-2 button-md">Book an audit</Link>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-sm-12 col-md-4 col-lg-4 p-lr0">
                                                        <div className="pricingtable-wrapper style1 active">
                                                            <div className="pricingtable-inner">
                                                                <div className="pricingtable-price">
                                                                    <div className="pricingtable-icon"><i className="flaticon-users"></i></div>
                                                                    <h4 className="font-weight-300 m-t10 m-b0">Implementation</h4>
                                                                    <span className="pricingtable-bx text-primary">$4,500</span> <span className="pricingtable-type">from, fixed scope</span>
                                                                </div>
                                                                <ul className="pricingtable-features">
                                                                    <li><i className="fa fa-check text-primary"></i> Data layer specification </li>
                                                                    <li><i className="fa fa-check text-primary"></i> GTM build and triggers</li>
                                                                    <li><i className="fa fa-check text-primary"></i> GA4 events and conversions</li>
                                                                    <li><i className="fa fa-check text-primary"></i> QA plan and test records</li>
                                                                    <li><i className="fa fa-check text-primary"></i> Documentation and handover</li>
                                                                </ul>
                                                                <div className="m-t20 m-b5">
                                                                    <Link to={"./contact"} className="site-button button-md">Start a project</Link>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-sm-12 col-md-4 col-lg-4 p-lr0">
                                                        <div className="pricingtable-wrapper style1">
                                                            <div className="pricingtable-inner">
                                                                <div className="pricingtable-price">
                                                                    <div className="pricingtable-icon"><i className="flaticon-bar-chart"></i></div>
                                                                    <h4 className="font-weight-300 m-t10 m-b0">Ongoing Support</h4>
                                                                    <span className="pricingtable-bx text-primary">$1,200</span> <span className="pricingtable-type">per month</span>
                                                                </div>
                                                                <ul className="pricingtable-features">
                                                                    <li><i className="fa fa-check text-primary"></i> Monitoring and alerts </li>
                                                                    <li><i className="fa fa-check text-primary"></i> Monthly release QA</li>
                                                                    <li><i className="fa fa-check text-primary"></i> New event requests</li>
                                                                    <li><i className="fa fa-check text-primary"></i> Reporting updates</li>
                                                                    <li><i className="fa fa-check text-primary"></i> Named specialist</li>
                                                                </ul>
                                                                <div className="m-t20">
                                                                    <Link to={"./contact"} className="site-button outline outline-2 button-md">Talk to us</Link>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <!-- Testimonials --> */}
                        <div className="section-full content-inner "   style={{ backgroundImage: "url(" + bgmap + ")", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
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
export default Service;
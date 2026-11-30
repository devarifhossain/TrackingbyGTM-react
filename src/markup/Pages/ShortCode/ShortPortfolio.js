import React, { Component } from 'react';
import Header from './../../Layout/Header1';
import Footer from './../../Layout/Footer1';
import PageTitle from './../../Layout/PageTitle';
import PortfolioCarousel from './../../Element/PortfolioCarousel';
import ProtfolioStyle3 from './ProtfolioStyle3';
import {GalleryGrid} from './../Protfolio/PortfolioGrid4';

import bnr1 from './../../../images/banner/bnr2.jpg';

class ShortPortfolio extends Component {


    render() {
        return (
            <>
                <Header />

                <div className="page-content bg-white">
                    {/* <!-- inner page banner --> */}
                    <div className="dlab-bnr-inr overlay-primary"  style={{ backgroundImage: "url(" + bnr1 + ")" }}>
						<PageTitle motherMenu='Case studies'  activeMenu='Our work' />
                    </div>
                    {/* <!-- inner page banner END --> */}
                    <div className="content-block">
						{/* <!-- Our Portfolio --> */}
                        <div className="section-full content-inner-2 mfp-gallery" >
                            <div className="container-fluid">
								<div className="sort-title-bx" data-name="Case study carousel">Case study carousel <i className="fa fa-angle-double-right"></i></div>
                                <div className="section-head text-center">
                                    <h4 className="text-gray-dark m-b10">Case studies</h4>
                                    <h2 className="box-title m-tb0">Measurement work we can walk<br /> you through line by line<span className="bg-primary"></span></h2>
                                    <h5>A FEW RECENT ENGAGEMENTS ACROSS ECOMMERCE, SAAS AND RETAIL</h5>
                                </div>
                                    <PortfolioCarousel />
                            </div>
                        </div>
                        {/* <!-- Our Portfolio END --> */}
                        {/* <!-- Portfolio  --> */}
                        <div className="section-full content-inner-2 portfolio text-uppercase bg-gray" id="portfolio">
                            <div className="container">
                                <div className="sort-title-bx" data-name="Filterable grid">Filterable grid <i className="fa fa-angle-double-right"></i></div>
                                <div className="row">
                                    <div className="col-lg-3">
                                        <div className="sticky-top">
                                            <h3>What we look at</h3>
                                            <ul className="list-check primary">
                                                <li>Where each conversion fires and why</li>
                                                <li>How consent changes what is collected</li>
                                                <li>Whether GA4 matches the warehouse</li>
                                                <li>Which tags nobody owns any more</li>
                                            </ul>
                                            <h3>How we deliver</h3>
                                            <ul className="list-check primary">
                                                <li>Audit first, then a written plan</li>
                                                <li>Server-side where it earns its keep</li>
                                                <li>QA before anything goes live</li>
                                                <li>Documentation your team can use</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col-lg-9 ">
                                        <GalleryGrid />
                                    </div>
                                </div>
                            </div>
                        </div>
						<ProtfolioStyle3 />
                        
                    </div>
                    {/* <!-- contact area END --> */}
                </div>

                <Footer />
            </>
        )
    }
}
export default ShortPortfolio;
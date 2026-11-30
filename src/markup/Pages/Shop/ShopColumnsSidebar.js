import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import {Accordion} from 'react-bootstrap';
import Header from './../../Layout/Header1';
import Footer from './../../Layout/Footer1';
import PageTitle from './../../Layout/PageTitle'
import {OrderDetail} from './../Login';	
import RangeSlider from './RangeSlider';

import bnr from './../../../images/banner/bnr5.jpg';
import product1 from './../../../images/product/item1.jpg';
import product2 from './../../../images/product/item2.jpg';
import product3 from './../../../images/product/item3.jpg';
import product4 from './../../../images/product/item4.jpg';
import product5 from './../../../images/product/item5.jpg';
import product6 from './../../../images/product/item6.jpg';
import product7 from './../../../images/product/item7.jpg';
import product8 from './../../../images/product/item8.jpg';
import thumb1 from './../../../images/product/thumb/item1.jpg';
import thumb2 from './../../../images/product/thumb/item2.jpg';
import thumb3 from './../../../images/product/thumb/item3.jpg';

const priceBox=[
	{image: product1, title:'Tracking Audit', price:'$1,500', was:'$1,800'},
	{image: product2, title:'GTM Implementation Sprint', price:'$4,500', was:'$6,000'},
	{image: product3, title:'GA4 Migration', price:'$6,000', was:'$7,500'},
	{image: product4, title:'Server-Side Setup', price:'$7,500', was:'$9,000'},
	{image: product5, title:'Consent Mode v2 Package', price:'$2,400', was:'$3,000'},
	{image: product6, title:'Analytics Care Plan', price:'$1,200/mo', was:'$1,500'},
	{image: product7, title:'Looker Studio Dashboard', price:'$1,800', was:'$2,400'},
	{image: product8, title:'Ecommerce Tracking Bundle', price:'$9,000', was:'$11,000'},
	{image: product1, title:'Tracking Audit', price:'$1,500', was:'$1,800'},
	{image: product2, title:'GTM Implementation Sprint', price:'$4,500', was:'$6,000'},
	{image: product3, title:'GA4 Migration', price:'$6,000', was:'$7,500'},
	{image: product4, title:'Server-Side Setup', price:'$7,500', was:'$9,000'},
];

const widgetsBox=[
	{image: thumb1, title:'Tracking Audit', was:'$1,800', price:'$1,500'},
	{image: thumb2, title:'GA4 Migration', was:'$7,500', price:'$6,000'},
	{image: thumb3, title:'Analytics Care Plan', was:'$1,500', price:'$1,200'},
];

class ShopColumnsSidebar extends Component {
	componentDidMount() {
		
		//Sidebar open and Close 
       // var Closeicon = document.querySelector('.filter-btn');
	   
        var sidebaropen = document.querySelector('.filter-left');
        var Closeicon = [].slice.call(document.querySelectorAll('.filter-btn'));
        for (var y = 0; y < Closeicon.length; y++) {
            Closeicon[y].addEventListener('click', toggleFunc);
        }

        function toggleFunc() {
			if ( (" " + sidebaropen.className + " ").replace(/[\n\t]/g, " ").indexOf(" filter-on ") > -1 ) {
				sidebaropen.classList.remove('filter-on');
				sidebaropen.classList.add('filter-off');
			}else{
				sidebaropen.classList.add('filter-on');
				sidebaropen.classList.remove('filter-off');
			}    
        }
		
	}

    render() {
        return (
            <>
                <Header />

                <div className="page-content bg-white">
                    {/* <!-- inner page banner --> */}
                    <div className="dlab-bnr-inr overlay-primary bg-pt"  style={{ backgroundImage: "url(" + bnr + ")" }}>
						<PageTitle motherMenu="Package Store" activeMenu="Package Store" />
                    </div>
                    {/* <!-- inner page banner END --> */}
                    {/* <!-- contact area --> */}
                    <div className="section-full content-inner">
                        {/* <!-- Product --> */}
                        <div className="container">
                            <div className="row sp10-sm">
                                <div className="col-lg-12 col-md-12 col-sm-12 filter-bar">
                                    <div className="filter-mobile">
                                        <div className="filter-bx">
                                            <select>
                                                <option>Sort by</option>
                                                <option>Price: low to high</option>
                                                <option>Price: high to low</option>
                                                <option>Most popular</option>
                                            </select>
                                        </div>
                                        <div className="filter-bx">
                                            <Link to={"#"} className="filter-btn black"><i className="fa fa-filter"></i> Filters</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-md-12 col-sm-12 sticky-top filter-bar">
                                    <aside className="side-bar shop-categories filter-left "  >
                                        <Link to={"#"} className="filter-btn close black"><i className="fa fa-close"></i></Link>
                                        <div className="widget recent-posts-entry">
											<div className="dlab-accordion advanced-search toggle" id="accordion1">
												<Accordion defaultActiveKey="0">
													<div className="panel"> 
														<div className="acod-head">
															<h5 className="acod-title">
																<Accordion.Toggle as={Link} variant="link" eventKey="0">Package categories</Accordion.Toggle>
															</h5>
														</div>
														<Accordion.Collapse eventKey="0">
															<div className="acod-content">
																<div className="widget widget_services">
																	<ul>
																		<li>Audits</li>
																		<li>Implementation</li>
																		<li>Server-Side</li>
																		<li>Privacy</li>
																		<li>Reporting</li>
																		<li>Care Plans</li>
																	</ul>
																</div>
															</div>
														</Accordion.Collapse>
													</div>
												</Accordion>
												<Accordion defaultActiveKey="1">
													<div className="acod-head">
														<h5 className="acod-title">
															<Accordion.Toggle as={Link} variant="link" eventKey="1">Price range</Accordion.Toggle>
														</h5>
                                                    </div>
													<Accordion.Collapse eventKey="1" >
														<div className="acod-content">
                                                            <div className="price-slide-2 range-slider">
                                                                <div className="price">
                                                                    <input type="text" id="amount-2" className="amount" readOnly="" value="$1,200 - $9,000" />
                                                                    <div id="slider-range-2">
																		<RangeSlider />
																	</div>
																	
                                                                </div>
                                                            </div>
                                                        </div>
													</Accordion.Collapse>
												</Accordion>
												<Accordion defaultActiveKey="2">
													<div className="panel">
														<div className="acod-head">
															<h5 className="acod-title">
																<Accordion.Toggle as={Link} variant="link" eventKey="2">PLATFORM</Accordion.Toggle>
															</h5>
														</div>
														<Accordion.Collapse eventKey="2" >
															<div className="acod-content">
																<h6>Select the platform</h6>
																<div className="btn-group product-item-color" data-toggle="buttons">
																	<label className="btn bg-red active">
																		<input name="options" id="option1" checked="" type="radio" />
																	</label>
																	<label className="btn bg-pink">
																		<input name="options" id="option2" type="radio" />
																	</label>
																	<label className="btn bg-yellow">
																		<input name="options" id="option3" type="radio" />
																	</label>
																	<label className="btn bg-blue">
																		<input name="options" id="option4" type="radio" />
																	</label>
																	<label className="btn bg-green">
																		<input name="options" id="option5" type="radio" />
																	</label>
																</div>
															</div>
														</Accordion.Collapse>
													</div>	
												</Accordion>
												<Accordion defaultActiveKey="3">
													<div className="panel">
														<div className="acod-head">
															<h5 className="acod-title">
																<Accordion.Toggle as={Link} variant="link" eventKey="3">ENGAGEMENT</Accordion.Toggle>
															</h5>
														</div>
														<Accordion.Collapse eventKey="3" >
															<div className="acod-content">
																<h6>Engagement type</h6>
																<div className="btn-group product-item-size" data-toggle="buttons">
																	<label className="btn active">
																		<input name="options" id="option6" checked="" type="radio" />Audit
																	</label>
																	<label className="btn">
																		<input name="options" id="option7" type="radio" /> Sprint
																	</label>
																	<label className="btn">
																		<input name="options" id="option8" type="radio" /> Build
																	</label>
																	<label className="btn">
																		<input name="options" id="option9" type="radio" /> Care
																	</label>
																	<label className="btn">
																		<input name="options" id="option10" type="radio" /> Bundle
																	</label>
																</div>
															</div>
														</Accordion.Collapse>
													</div>	
												</Accordion>
                                                <Accordion defaultActiveKey="4">
													<div className="panel">
														<div className="acod-head">
															<h5 className="acod-title">
																<Accordion.Toggle as={Link} variant="link" eventKey="4">PLATFORMS</Accordion.Toggle>
															</h5>
														</div>
														<Accordion.Collapse eventKey="4">
															<div className="acod-content">
																<div className="product-brand">
																	<div className="search-content">
																		<input id="seating1" type="checkbox" />
																		<label htmlFor="seating1" className="search-content-area">GTM</label>
																	</div>
																	<div className="search-content">
																		<input id="seating2" type="checkbox" />
																		<label htmlFor="seating2" className="search-content-area">GA4</label>
																	</div>
																	<div className="search-content">
																		<input id="seating3" type="checkbox" />
																		<label htmlFor="seating3" className="search-content-area">Meta CAPI</label>
																	</div>
																	<div className="search-content">
																		<input id="seating4" type="checkbox" />
																		<label htmlFor="seating4" className="search-content-area">Shopify</label>
																	</div>
																	<div className="search-content">
																		<input id="seating5" type="checkbox" />
																		<label htmlFor="seating5" className="search-content-area">BigQuery</label>
																	</div>
																</div>
															</div>
														</Accordion.Collapse>
													</div>	
												</Accordion>
                                                <Accordion >
													<div className="panel">
														<div className="acod-head">
															<h5 className="acod-title">
																<Accordion.Toggle as={Link} variant="link" className="collapsed" eventKey="5">POPULAR TAGS</Accordion.Toggle>
															</h5>
														</div>
														<Accordion.Collapse eventKey="5">
															<div className="acod-content">
																<div className="widget_tag_cloud radius">
																	<div className="tagcloud"> <Link to={"#"} className="mr-1">GTM</Link>
																	<Link to={"#"} className="mr-1">GA4</Link>
																	<Link to={"#"} className="mr-1">Server-side</Link>
																	<Link to={"#"} className="mr-1">Consent Mode</Link>
																	<Link to={"#"} className="mr-1">Data layer</Link>
																	<Link to={"#"} className="mr-1">Attribution</Link>
																	<Link to={"#"} className="mr-1">Ecommerce</Link>
																	<Link to={"#"} className="mr-1">BigQuery</Link>
																	<Link to={"#"} className="mr-1">Looker Studio</Link>
																	<Link to={"#"} className="mr-1">Shopify</Link>
																	<Link to={"#"} className="mr-1">Meta CAPI</Link>
																	<Link to={"#"} className="mr-1">Audits</Link>
																	<Link to={"#"} className="mr-1">Migration</Link>
																	<Link to={"#"} className="mr-1">QA</Link>
																	<Link to={"#"} className="mr-1">Privacy</Link>
																	<Link to={"#"} className="mr-1">Tracking plan</Link>
																	<Link to={"#"} className="mr-1">Analytics</Link>
																	<Link to={"#"} className="mr-1">Measurement</Link> 
																	</div>
																</div>
															</div>
														</Accordion.Collapse>
													</div>	
												</Accordion>
                                                
                                                <Accordion >
													<div className="panel">
														<div className="acod-head">
															<h5 className="acod-title">	
																<Accordion.Toggle as={Link} variant="link" className="collapsed" eventKey="6">Features</Accordion.Toggle>	
															</h5>
														</div>
														<Accordion.Collapse eventKey="6">
															<div className="acod-content">
																{widgetsBox.map((item,index)=>(
																	<div className="item-widgets-box" key={index}>
																		<div className="item-widgets-left">
																			<img src={item.image} alt={item.title} />
																		</div>
																		<div className="item-widgets-body text-black">
																			<h6 className="item-title text-uppercase font-weight-500 m-t0">
																				<Link to={"#"}>{item.title}</Link>
																			</h6>
																			<ul className="item-review text-yellow-light">
																				<li><i className="fa fa-star mr-1"></i></li>
																				<li><i className="fa fa-star mr-1"></i></li>
																				<li><i className="fa fa-star mr-1"></i></li>
																				<li><i className="fa fa-star-half-o mr-1"></i></li>
																				<li><i className="fa fa-star-o mr-1"></i></li>
																			</ul>
																			<h6 className="item-price m-b0"><del>{item.was}</del> <span className="text-primary">{item.price}</span></h6>
																		</div>
																	</div>
																))}	
															</div>
														</Accordion.Collapse>
													</div>
												</Accordion>	                                                      
                                            </div>
                                        </div>
                                    </aside>
                                </div>
                                <div className="col-lg-9 col-md-12 col-sm-12 ">
                                    <div className="row">
										{priceBox.map((data,index)=>(
											<div className="col-lg-4 col-md-6 col-sm-12 col-6 " key={index}>
												<div className="item-box m-b10">
													<div className="item-img">
														<img src={data.image} alt={data.title} />
														<div className="item-info-in center">
															<ul>
																<li><Link to={"#"} ><i className="ti-shopping-cart"></i></Link></li>
																<li><Link to={"#"} ><i className="ti-eye"></i></Link></li>
																<li><Link to={"#"} ><i className="ti-heart"></i></Link></li>
															</ul>
														</div>
													</div>
													<div className="item-info text-center text-black p-a10">
														<h6 className="item-title font-weight-500"><Link to={"#"}>{data.title}</Link></h6>
														<ul className="item-review">
															<li><i className="fa fa-star mr-1"></i></li>
															<li><i className="fa fa-star mr-1"></i></li>
															<li><i className="fa fa-star mr-1"></i></li>
															<li><i className="fa fa-star-half-o mr-1"></i></li>
															<li><i className="fa fa-star-o mr-1"></i></li>
														</ul>
														<h4 className="item-price"><del>{data.was}</del> <span className="text-primary">{data.price}</span></h4>
													</div>
												</div>
											</div>
										))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <!-- Product END --> */}
                    </div>
						<OrderDetail /> 
                </div>

                <Footer />
            </>
        )
    }
}
export default ShopColumnsSidebar;
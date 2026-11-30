import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Header from './../../Layout/Header1';
import Footer from './../../Layout/Footer1';
import PageTitle from './../../Layout/PageTitle';	
import {OrderDetail} from './../Login';
//Images
import bnr from './../../../images/banner/bnr4.jpg';
import product1 from './../../../images/product/item1.jpg';
import product2 from './../../../images/product/item2.jpg';
import product3 from './../../../images/product/item3.jpg';
import product4 from './../../../images/product/item4.jpg';
import product5 from './../../../images/product/item5.jpg';
import product6 from './../../../images/product/item6.jpg';
import product7 from './../../../images/product/item7.jpg';
import product8 from './../../../images/product/item8.jpg';

const itemBox=[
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

class ShopColumns extends Component {
    render() {
        return (
            <>
                <Header />
                <div className="page-content bg-white">
                    {/* <!-- inner page banner --> */}
                    <div className="dlab-bnr-inr overlay-primary bg-pt" style={{ backgroundImage: "url(" + bnr + ")" }}>
						<PageTitle motherMenu="Tracking Packages"  activeMenu="Tracking Packages"  />
                    </div>
                    {/* <!-- inner page banner END --> */}
                    {/* <!-- contact area --> */}
                    <div className="section-full content-inner">
                        {/* <!-- Product --> */}
                        <div className="container">
                            <div className="row">
								{itemBox.map((data,index)=>(
									<div className="col-lg-3 col-md-6 col-sm-6">
										<div className="item-box m-b10">
											<div className="item-img">
												<img src={data.image} alt={data.title} />
												<div className="item-info-in">
													<ul>
														<li><Link to={"#"}><i className="ti-shopping-cart"></i></Link></li>
														<li><Link to={"#"}><i className="ti-eye"></i></Link></li>
														<li><Link to={"#"}><i className="ti-heart"></i></Link></li>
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
													<li><i className="fa fa-star-o"></i></li>
												</ul>
												<h4 className="item-price"><del>{data.was}</del> <span className="text-primary">{data.price}</span></h4>
											</div>
										</div>
									</div>
								))}
                            </div>
                        </div>
                        {/* <!-- Product END --> */}
                    </div>
                    { /* <-- Icon Blog and Order detail--> */}
						<OrderDetail />
					{/* <-- Icon Blog and Order detail End--> */}
                </div>

                <Footer />
            </>
        )
    }
}
export default ShopColumns;
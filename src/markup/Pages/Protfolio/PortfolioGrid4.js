import React, {Component,Fragment } from 'react';
import { Link } from 'react-router-dom';
import SimpleReactLightbox from 'simple-react-lightbox';
import {SRLWrapper, useLightbox} from 'simple-react-lightbox'; 
import Header from './../../Layout/Header1';
import Footer from './../../Layout/Footer1';
import PageTitle from './../../Layout/PageTitle';

//images
import bnr1 from './../../../images/banner/bnr8.jpg';
import {box1, box2, box3, box4, box5, box6, box7, box8, box9, box10, box11, box12} from './ProtfolioFullWidth';
const imageBlog = [
	{  Large: box1 , name: 'Nordic Home', result: '12 markets, GA4 migration and server-side',  },
	{  Large: box2 , name: 'Fieldstone', result: 'First touch to closed-won attribution',  },
	{  Large: box3 , name: 'Verde Retail', result: 'Meta CAPI with consent-aware delivery',  },
	{  Large: box4 , name: 'Northline Travel', result: 'Booking funnel instrumented end to end',  },
	{  Large: box5 , name: 'Bright Clinic', result: 'Privacy-first conversion tracking',  },
	{  Large: box6 , name: 'Atlas Financial', result: 'Warehouse-first reporting in BigQuery',  },
	{  Large: box7 , name: 'Nordic Home', result: '12 markets, GA4 migration and server-side',  },
	{  Large: box8 , name: 'Fieldstone', result: 'First touch to closed-won attribution',  },
	{  Large: box9 , name: 'Verde Retail', result: 'Meta CAPI with consent-aware delivery',  },
	{  Large: box11 , name: 'Northline Travel', result: 'Booking funnel instrumented end to end', },
	{  Large: box10 , name: 'Bright Clinic', result: 'Privacy-first conversion tracking', },
	{  Large: box12 , name: 'Atlas Financial', result: 'Warehouse-first reporting in BigQuery', }, 
];

//Light Gallery on icon click 
const Iconimage = props => {
	const { openLightbox } = useLightbox()
	return (
    <Link  to={"#"} onClick={() => openLightbox(props.imageToOpen)} className="mfp-link portfolio-fullscreen" >
      <i className="ti-fullscreen icon-bx-xs"></i>
    </Link>
  )
}

class PortfolioGrid4 extends Component{
	render(){
		return(
			<Fragment>	
				<Header />
				<div className="page-content bg-white">
					{/*  banner  */}
					<div className="dlab-bnr-inr dlab-bnr-inr-sm overlay-primary bg-pt" style={{ backgroundImage: "url(" + bnr1 + ")" }}>
						<PageTitle motherMenu="Selected work"  activeMenu="Portfolio"  />
					</div>
					{/*  Section-1 Start  */}
					<div className="content-block">
						<div className="section-full content-inner-2 portfolio text-uppercase">	
							<div className="container">
								<div className="row">
									<div className="col-md-3">
										<div className="sticky-top">
											<h3>Our Mission</h3>
											<ul className="list-check primary">
												<li>Collect only data someone will act on</li>
												<li>Document every tag, trigger and variable</li>
												<li>Test against real customer journeys</li>
												<li>Hand over work your team can own</li>
											</ul>
											<h3>Core Values</h3>
											<ul className="list-check primary">
												<li>Clean data over large dashboards</li>
												<li>Honest attribution, gaps included</li>
												<li>Consent respected, not worked around</li>
												<li>Written scope, no surprises</li>
											</ul>
										</div>
									</div>
									
									<div className="col-md-9">
										<GalleryGrid />
									</div>
								</div>	
							</div>
						</div>
					</div>	
				</div>	
				<Footer />
			</Fragment>			
		)
	}
} 

function GalleryGrid(){
	return(
		<>
			<SimpleReactLightbox>
				<SRLWrapper >
					<ul className="row dlab-gallery-listing gallery-grid-4 gallery mfp-gallery port-style1">
						{imageBlog.map((item, index)=>(
							<li className="web design card-container col-lg-4 col-md-6 col-sm-6 p-a0" key={index}>
								<div className="dlab-box dlab-gallery-box">
									<div className="dlab-media dlab-img-overlay1 dlab-img-effect"> 
										<img src={item.Large} alt="" />
										<div className="overlay-bx">
											<div className="overlay-icon align-b text-white text-left">
												<div className="text-white text-left port-box">
													<h5>{item.name}</h5>
													<p>{item.result}</p>
													<Iconimage />
												</div>
											</div>
										</div>
									</div>
								</div>
							</li>
						))}		
					</ul>
				</SRLWrapper >	
			</SimpleReactLightbox>
		</>
	)
}
export {GalleryGrid};
export default PortfolioGrid4;

import React, {Component} from 'react';
import {Link} from 'react-router-dom';
import Slider from "react-slick";

import Slider1 from './../../images/main-slider/slide1.jpg';
import Slider2 from './../../images/main-slider/slide2.jpg';
import Slider3 from './../../images/main-slider/slide3.jpg';


function SampleNextArrow(props) {
  const { onClick } = props;
  return (
  	<div className="owl-nav">
		<div className="owl-next la la-angle-right"  onClick={onClick}/>
	</div>	
  );
}

function SamplePrevArrow(props) {
  const { onClick } = props;
  return (
	<div className="owl-nav">
		<div className=" owl-prev la la-angle-left" onClick={onClick} style={{zIndex:1 }}/>
	</div>
  );
}

class HomeOwlSlider extends Component{
	
	render(){
		var settings = {		
			arrows: true,
			dots: true,
            slidesToShow: 1,			
            infinite: true,
			autoplay: true,
			nextArrow: <SampleNextArrow />,
			prevArrow: <SamplePrevArrow />,
			responsive: [
				{
				  breakpoint: 1200,
				  settings: {
					slidesToShow: 1,
					
				  }
				},
				{
				  breakpoint: 991,
				  settings: {
					slidesToShow: 1,
					
				  }
				},
				{
				  breakpoint: 576,
				  settings: {
					slidesToShow: 1,
					
				  }
				}
			]
        };
		return(
			
			<Slider className="owl-slider owl-carousel owl-theme owl-none" {...settings}>
				<div className="item slide-item">
					<div className="slide-item-img"><img src={Slider1} className="w-100" alt=""/></div>
					<div className="slide-content overlay-primary">
						<div className="slide-content-box container">
							<div className="max-w600 text-white">
								<h2 className="text-white font-weight-400">Your reports say one thing.<br/> Your revenue says another. <br/></h2>
								<p>We build the tracking stack that closes the gap: a clean data layer, disciplined GTM, GA4 and server-side events your team can actually trust.</p>
								<Link to ={"./contact"} className="site-button m-r10 white button-lg">Get a Free Audit</Link>
								<Link to ={"./services-details"} className="site-button outline outline-2 button-lg">See How It Works</Link>
							</div>
						</div>
					</div>
				</div>
				<div className="item slide-item">
					<div className="slide-item-img"><img src={Slider3} className="w-100" alt=""/></div>
					<div className="slide-content overlay-primary">
						<div className="slide-content-box container">
							<div className="max-w600 text-white">
								<h2 className="text-white font-weight-400">Track every conversion.<br/> Trust every number.<br/></h2>
								<p>From ecommerce funnels to B2B lead flows, we instrument the events that matter — and leave the vanity metrics behind.</p>
								<Link to ={"./contact"} className="site-button m-r10 white button-lg">Book a Free Audit</Link>
								<Link to ={"./our-projects"} className="site-button outline outline-2 button-lg">View Case Studies</Link>
							</div>
						</div>
					</div>
				</div>
				<div className="item slide-item">
					<div className="slide-item-img"><img src={Slider2} className="w-100" alt=""/></div>
					<div className="slide-content overlay-primary">
						<div className="slide-content-box container">
							<div className="max-w600 text-white">
								<h2 className="text-white font-weight-400">Privacy-first tracking,<br/> built for what comes next. </h2>
								<p>Consent Mode v2, server-side tagging and first-party data. Measurement that survives ad blockers, Safari and every browser update.</p>
								<Link to ={"./contact"} className="site-button m-r10 white button-lg">Talk to a Specialist</Link>
								<Link to ={"./expertise"} className="site-button outline outline-2 button-lg">Our Platforms</Link>
							</div>
						</div>
					</div>
				</div>
			</Slider>	
		)
		
	}
	
}

export default HomeOwlSlider;

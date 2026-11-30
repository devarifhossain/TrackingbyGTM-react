import React, {Component} from 'react';
import {Link} from 'react-router-dom';
import Slider from "react-slick";

import Slider8 from './../../images/main-slider/slide8.jpg';
import Slider7 from './../../images/main-slider/slide7.jpg';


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

class Index5Slider extends Component{
	
	render(){
		var settings = {		
			arrows: true,
			dots: false,
            slidesToShow: 1,
			fade: true,	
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
			
			<Slider className="owl-slider owl-carousel owl-theme owl-none " {...settings}>
				<div className="item slide-item">
					<div className="slide-item-img"><img src={Slider8} className="w-100" alt=""/></div>
					<div className="slide-content ">
						<div className="slide-content-box container">
							<div className="max-w600 ">
								<h4 className="font-weight-400">Analytics audit</h4>
								<h2 className="text-Black font-weight-600">Find what your tracking is missing</h2>
								<p>We review your container, data layer and reports against real user journeys, then give you a ranked list of what to fix first — with evidence, not opinion.</p>
								<Link to ={"./contact"} className="site-button button-md radius-xl mr-2">Book an Audit</Link>
								<Link to ={"./services-details"} className="site-button button-md outline outline-2 radius-xl black">See How It Works</Link>
							</div>
						</div>
					</div>
				</div>
				<div className="item slide-item">
					<div className="slide-item-img"><img src={Slider7} className="w-100" alt=""/></div>
					<div className="slide-content ">
						<div className="slide-content-box container">
							<div className="max-w600 ">
								<h4 className="font-weight-400">QA and monitoring</h4>
								<h2 className="text-Black font-weight-600">Tested against real journeys</h2>
								<p>Every event is checked in debug mode, compared with the source system and watched after launch. Silent failures get caught before they reach a board report.</p>
								<Link to ={"./contact"} className="site-button button-md radius-xl mr-2">Talk to a Specialist</Link>
								<Link to ={"./our-projects"} className="site-button button-md outline outline-2 radius-xl black">View Case Studies</Link>
							</div>
						</div>
					</div>
				</div>
			</Slider>	
		)
		
	}
	
}

export default Index5Slider;
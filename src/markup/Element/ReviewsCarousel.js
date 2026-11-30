import React, {Component} from 'react';
import Slider from "react-slick";

//Images
import pic1 from './../../images/testimonials/pic1.jpg';
import pic2 from './../../images/testimonials/pic2.jpg';
import pic3 from './../../images/testimonials/pic3.jpg';

function SampleNextArrow(props) {
  const { onClick } = props;
  return (
  	<div className="owl-nav">
		<div className="owl-next flaticon-right-arrow"  onClick={onClick}/>
	</div>	
  );
}

function SamplePrevArrow(props) {
    const { onClick } = props;
    return (
		<div className="owl-nav">
			<div className=" owl-prev flaticon-left-arrow" onClick={onClick} style={{zIndex:1}}/>
		</div>
    );
}

class ReviewsCarousel extends Component{
	render(){
		var settings = {		
			arrows: true,
            slidesToShow: 1,		
            infinite: true,
			dots: true,
			nextArrow: <SampleNextArrow />,
			prevArrow: <SamplePrevArrow />,
			responsive: [
				{
				  breakpoint: 1200,
				  settings: {
					slidesToShow: 1,
				  }
				},
			]
        };
		return(
			<>
				<Slider className="testimonial-two-dots-bx  owl-btn-center-lr center-active-owl owl-btn-3" {...settings}>
					<div className="item">
						<div className="testimonial-9">
							<div className="testimonial-pic radius">
								<img src={pic1} alt="" width="100" height="100" />
							</div>
							<div className="testimonial-detail"> 
								<strong className="testimonial-name">Sarah Lindqvist</strong> 
								<span className="testimonial-position">Head of Growth, Nordic Home</span> 
							</div>
							<div className="testimonial-text">
								<p>Our GA4 revenue ran 18% above Shopify for a year and nobody could explain it. They found the duplicate purchase tag in a week, fixed it in two and left us a test that runs on every release. The gap is now under 2%.</p>
							</div>
						</div>
					</div>
					<div className="item">
						<div className="testimonial-9">
							<div className="testimonial-pic radius">
								<img src={pic2} alt="" width="100" height="100" />
							</div>
							<div className="testimonial-detail"> 
								<strong className="testimonial-name">Alicia Gomez</strong> 
								<span className="testimonial-position">Marketing Director, Verde Retail</span> 
							</div>
							<div className="testimonial-text">
								<p>They rebuilt our Meta and Google conversions around Consent Mode v2 without losing the reporting we depend on. Every event is documented, and our media agency finally works from the same numbers we do.</p>
							</div>
						</div>
					</div>
					<div className="item">
						<div className="testimonial-9">
							<div className="testimonial-pic radius">
								<img src={pic3} alt="" width="100" height="100" />
							</div>
							<div className="testimonial-detail"> 
								<strong className="testimonial-name">Marcus Bell</strong> 
								<span className="testimonial-position">Sales Operations Lead, Fieldstone</span> 
							</div>
							<div className="testimonial-text">
								<p>We could not connect ad spend to closed-won revenue. They instrumented the full lead path, joined it to our CRM and gave sales a dashboard that matches Salesforce to the deal. Forecasting is a different conversation now.</p>
							</div>
						</div>
					</div>
					
					
				</Slider>
			</>
		)
	}
	
}

export default ReviewsCarousel;
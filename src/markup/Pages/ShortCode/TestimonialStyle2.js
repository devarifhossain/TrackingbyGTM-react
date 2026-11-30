import React, {Component} from 'react';
import Slider from "react-slick";

//Images
import pic1 from './../../../images/testimonials/pic1.jpg';
import pic2 from './../../../images/testimonials/pic2.jpg';
import pic3 from './../../../images/testimonials/pic3.jpg';


const contentBlog =[
	{images: pic1, quote: 'They rebuilt our GA4 from the data layer up, and for the first time our board numbers match the warehouse. No drama, no slideware.', name: 'Sarah Lindqvist', role: 'Nordic Home'}, 
	{images: pic2, quote: 'Consent Mode v2 could have cost us reporting. They set it up so delivery stayed accurate and our legal team was comfortable.', name: 'Alicia Gomez', role: 'Verde Retail'}, 
	{images: pic3, quote: 'Our booking funnel finally reports every step. We can see where people leave, what it costs us, and which channel brought them in.', name: 'Tom Whitaker', role: 'Northline Travel'}, 
	{images: pic2, quote: 'Attribution used to be a guessing game. Now a lead can be followed from first touch to closed-won, in one place, without a spreadsheet.', name: 'Marcus Bell', role: 'Fieldstone'}, 
]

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

class TestimonialStyle2 extends Component{
	render(){
		var settings = {		
			arrows: true,
            slidesToShow: 3,		
            infinite: true,
			dots: true,
			nextArrow: <SampleNextArrow />,
			prevArrow: <SamplePrevArrow />,
			responsive: [
				{
				  breakpoint: 1200,
				  settings: {
					slidesToShow: 3,
				  }
				},
				{
				  breakpoint: 1024,
				  settings: {
					slidesToShow: 3,
				  }
				},
				{
				  breakpoint: 991,
				  settings: {
					slidesToShow: 2,
				  }
				},
				{
				  breakpoint: 480,
				  settings: {
					slidesToShow:1,
				  }
				}
			]
        };
		return(
			<>
				<Slider className="dots-style-center owl-btn-center-lr testimonial-box   owl-btn-3 btn-white owl-dots-black-full " {...settings}>
					{contentBlog.map((item,index)=>(
						<div className="item p-a5 p-3" key={index}>
							<div className="testimonial-9">
								<div className="testimonial-pic radius style1"><img src={item.images} width="100" height="100" alt="" /></div>
								<div className="m-b0">
									<p>{item.quote}</p>
								</div>
								<div className="testimonial-detail"> <strong className="testimonial-name">{item.name}</strong> <span className="testimonial-position">{item.role}</span> </div>
							</div>
						</div>
					))}					
				</Slider>
			</>
		)
	}
	
}

export default TestimonialStyle2;
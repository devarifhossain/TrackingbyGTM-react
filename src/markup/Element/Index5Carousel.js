import React, {Component} from 'react';
import Slider from "react-slick";

//Images
import test1 from './../../images/testimonials/pic1.jpg';
import test2 from './../../images/testimonials/pic2.jpg';


const contentBlog =[
	{images: test1, name: 'Sarah Lindqvist', role: 'Head of Growth, Nordic Home', text: 'The audit found two purchase events firing on the same order. Within a month we had one number everyone trusted, from Shopify through to Looker Studio.' }, 
	{images: test2, name: 'Alicia Gomez', role: 'Marketing Director, Verde Retail', text: 'They documented every event and tested it on staging before launch. Our first post-migration board report finally matched the shop.' }, 
	{images: test1, name: 'Tom Whitaker', role: 'Head of Performance, Northline Travel', text: 'QA is where they earn their fee. Nine broken events were caught in a week, and the booking funnel has been stable ever since.' },  
]

/* function SampleNextArrow(props) {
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
}  */

class Index5Carousel extends Component{
	render(){
		var settings = {		
			arrows: false,
            slidesToShow: 2,		
            infinite: true,
			dots: false,
			responsive: [
				{
				  breakpoint: 1200,
				  settings: {
					slidesToShow: 2,
				  }
				},
				{
				  breakpoint: 1024,
				  settings: {
					slidesToShow: 2	,
				  }
				},
				{
				  breakpoint: 991,
				  settings: {
					slidesToShow: 1,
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
				<Slider className="testimonial-box item-center1 owl-loaded owl-theme owl-carousel owl-none mfp-gallery owl-dots-black-full" {...settings}>
					{contentBlog.map((data,index)=>(
						<div className="testimonial-8">
							<div className="testimonial-text">
								<p>{data.text}</p>
							</div>
							<div className="testimonial-detail clearfix">
								<div className="testimonial-pic radius shadow">
									<img src={data.images} width="100" height="100" alt="" />
								</div>
								<h5 className="testimonial-name m-t0 m-b5">{data.name}</h5> 
								<span>{data.role}</span> 
							</div>
						</div>
					))}					
				</Slider>
			</>
		)
	}
	
}

export default Index5Carousel;
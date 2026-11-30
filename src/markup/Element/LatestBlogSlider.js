import React, {Component} from 'react';
import {Link} from 'react-router-dom';
import Slider from "react-slick";

//Images
import pic1 from './../../images/blog/grid/pic1.jpg';
import pic2 from './../../images/blog/grid/pic2.jpg';
import pic3 from './../../images/blog/grid/pic3.jpg';
import pic4 from './../../images/blog/grid/pic4.jpg';


const contentBlog =[
	{images: pic1, title: 'Why your GA4 conversions never match your CRM', date: '18 Feb', year: '2026', author: 'Arif Hossain',}, 
	{images: pic2, title: 'The data layer events every Shopify store should track', date: '04 Mar', year: '2026', author: 'Maya Chen',}, 
	{images: pic3, title: 'Server-side tagging: a practical setup guide', date: '27 Jan', year: '2026', author: 'Maya Chen',}, 
	{images: pic4, title: 'How to audit a GTM container in 30 minutes', date: '02 Apr', year: '2026', author: 'Daniel Okafor',}, 
	{images: pic2, title: 'Consent Mode v2 without losing your data', date: '19 May', year: '2026', author: 'Priya Raman',}, 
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

class LatestBlogSlider extends Component{
	render(){
		var settings = {		
			arrows: true,
            slidesToShow: 4,		
            infinite: true,
			dots: false,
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
				<Slider className="dots-style-center img-carousel owl-carousel owl-btn-center-lr owl-btn-3 " {...settings}>
					{contentBlog.map((item,index)=>(
						<div className="item p-3" key={index}>
							<div className="blog-post blog-grid blog-rounded blog-effect1">
								<div className="dlab-post-media dlab-img-effect "> <Link to={"#"}><img src={item.images} alt="" /></Link> </div>
								<div className="dlab-info p-a20 border-1">
									<div className="dlab-post-title ">
										<h5 className="post-title font-weight-500"><Link to={"#"}>{item.title}</Link></h5>
									</div>
									<div className="dlab-post-meta ">
										<ul>
											<li className="post-date"> <i className="fa fa-comments"></i><strong>{item.date}</strong> <span> {item.year}</span> </li>
											<li className="post-author"><i className="fa fa-user"></i>By <Link to={"#"}>{item.author}</Link> </li>
										</ul>
									</div>
									<div className="dlab-post-text">
									   <p>Practical notes from the team that builds and tests these stacks.</p>
									</div>
								   <div className="dlab-post-readmore"> 
										<Link to={"#"} title="READ MORE" rel="bookmark" className="site-button-link black outline">READ MORE 
											<i className="ti-arrow-right"></i>
										</Link> 
									</div>
								</div>
							</div>
						</div>
					))}					
				</Slider>
			</>
		)
	}
	
}

export default LatestBlogSlider;
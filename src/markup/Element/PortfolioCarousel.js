import React, {Component} from 'react';
import {Link} from 'react-router-dom';
import Slider from "react-slick";
import SimpleReactLightbox from 'simple-react-lightbox';
import {SRLWrapper, useLightbox} from 'simple-react-lightbox';

//Images
import pic1 from './../../images/project/pic1.jpg';
import pic2 from './../../images/project/pic2.jpg';
import pic3 from './../../images/project/pic3.jpg';
import pic4 from './../../images/project/pic4.jpg';

const contentBlog =[
	{images: pic1, name: 'Nordic Home', tag: 'Ecommerce', desc: 'GA4 migration and server-side tracking for a 12-market retailer.'},
	{images: pic2, name: 'Fieldstone', tag: 'B2B SaaS', desc: 'Lead attribution from first touch through to closed-won in the CRM.'},
	{images: pic3, name: 'Verde Retail', tag: 'Retail', desc: 'Meta CAPI and consent-aware event delivery across web and app.'},
	{images: pic4, name: 'Northline Travel', tag: 'Travel', desc: 'Booking funnel instrumentation with a single source of truth.'},
	{images: pic2, name: 'Bright Clinic', tag: 'Healthcare', desc: 'HIPAA-aware conversion tracking without third-party cookies.'},	
]
//Light Gallery on icon click 
const Iconimage = props => {
	const { openLightbox } = useLightbox()
	return (
    <Link  to={"#"} onClick={() => openLightbox(props.imageToOpen)} className="mfp-link" title="View project screenshot">
      <i className="ti-fullscreen icon-bx-xs"></i>
    </Link>
  )
}


class PortfolioCarousel extends Component{
	render(){
		var settings = {		
			arrows: false,
            slidesToShow: 4,	
			speed: 3000,
			navSpeed: 3000,	
            infinite: true,
			autoplay: true,
			responsive: [
				{
				  breakpoint: 1200,
				  settings: {
					slidesToShow: 4,
				  }
				},
				{
				  breakpoint: 1024,
				  settings: {
					slidesToShow: 3,
				  }
				},
				{
				  breakpoint: 768,
				  settings: {
					slidesToShow: 2,
				  }
				},
				{
				  breakpoint: 480,
				  settings: {
					slidesToShow: 1,
				  }
				}
			]
        };
		return(
			<>
				<SimpleReactLightbox>
					<SRLWrapper >
						<Slider className="img-carousel-content owl-carousel text-center text-white owl-none " {...settings}>
							{contentBlog.map((item, index)=>(
								<div className="item p-3" key={index}>
									<div className="dlab-box portfolio-box">
										<div className="dlab-media dlab-img-effect dlab-img-overlay1"> <img src={item.images} alt={item.name} />
											<div className="dlab-info-has p-a15 bg-primary">
												<Link to={"#"} className="site-button outline radius-xl white pull-left">{item.tag}</Link>
												<Link to={"./project-details"} className="site-button outline radius-xl white pull-right">View Site</Link>
											</div>
											<div className="overlay-bx">
												<div className="overlay-icon text-white"> 
													<h5>{item.name}</h5>
													<p className="m-b10">{item.desc}</p>
													<Iconimage />
													<Link to={"./project-details"}><i className="ti-arrow-top-right icon-bx-xs"></i></Link>
												</div>
											</div>
										</div>
									</div>
								</div>
							))}	
						</Slider>
					</SRLWrapper >
				</SimpleReactLightbox>
			</>
		)
	}
	
}

export default PortfolioCarousel;

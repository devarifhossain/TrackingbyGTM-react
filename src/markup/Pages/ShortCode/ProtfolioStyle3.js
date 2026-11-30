import React, {Component,useState,useEffect,Fragment } from 'react';
import { Link } from 'react-router-dom';
import SimpleReactLightbox from 'simple-react-lightbox';
import {SRLWrapper, useLightbox} from 'simple-react-lightbox'; 
import Masonry from 'react-masonry-component';

//images
import box1 from './../../../images/portfolio/image_1.jpg';
import box2 from './../../../images/portfolio/image_2.jpg';
import box3 from './../../../images/portfolio/image_3.jpg';
import box4 from './../../../images/portfolio/image_4.jpg';
import box5 from './../../../images/portfolio/image_5.jpg';
import box6 from './../../../images/portfolio/image_6.jpg';
import box7 from './../../../images/portfolio/image_7.jpg';
import box8 from './../../../images/portfolio/image_8.jpg';

const imageBlog = [
	{  Large: box1 , tag: ['Ecommerce',] , title: 'Nordic Home', subtitle: 'GA4 migration and server-side' },
	{  Large: box2 , tag: ['SaaS', ] , title: 'Fieldstone', subtitle: 'Lead attribution to closed-won' }, 
	{  Large: box3 , tag: ['Retail', ] , title: 'Verde Retail', subtitle: 'Meta CAPI, consent-aware' }, 
	{  Large: box4 , tag: ['Travel', ], title: 'Northline Travel', subtitle: 'Booking funnel instrumentation' },
	{  Large: box5 , tag: ['Healthcare', ], title: 'Bright Clinic', subtitle: 'Privacy-first conversion tracking' }, 
	{  Large: box6 , tag: ['SaaS' ], title: 'Atlas Financial', subtitle: 'Warehouse-first reporting' }, 
	{  Large: box7 , tag: ['Ecommerce', 'Retail'	] , title: 'Nordic Home', subtitle: 'Checkout events reconciled' }, 
	{  Large: box8 , tag: ['SaaS','Ecommerce',] , title: 'Atlas Financial', subtitle: 'Consent Mode v2 rollout' }, 
	
]

//Light Gallery on icon click 
const Iconimage = props => {
	const { openLightbox } = useLightbox()
	return (
    <Link  to={"#"} onClick={() => openLightbox(props.imageToOpen)} className="mfp-link portfolio-fullscreen" >
      <i className="ti-fullscreen icon-bx-xs"></i>
    </Link>
  )
}

// Masonry section
const masonryOptions = {                                          
    transitionDuration: 0
};

const imagesLoadedOptions = { background: '.my-bg-image-el' }
// Masonry section end

const TagLi = ({name, handlesettag, tagActive}) => {                                                               
	return ( 
			
		<li className={` tag ${tagActive ? 'btn active' : 'btn'}` } onClick={() => handlesettag(name)} >
			<input type="radio" />
			<Link to={"#"} className="site-button-secondry radius-sm" ><span>{name} {''}</span> </Link>
		</li> 
	);
};


class ProtfolioStyle3 extends Component{
	render(){
		return(
			<Fragment>
				<div className="section-full bg-white content-inner-1 portfolio">
					<div className="container-fluid">
						<div className="sort-title-bx" data-name="Masonry case studies">Masonry case studies <i className="fa fa-angle-double-right"></i></div>
						<PortfolioItem />
					</div>
				</div>		
			</Fragment>			
		)
	}
} 
function PortfolioItem(){
	const [tag, setTag] = useState('All');
	const [filteredImages, setFilterdImages] = useState([]);
	
	useEffect( () => {
		tag === 'All' ? setFilterdImages(imageBlog) : setFilterdImages(imageBlog.filter( image => image.tag.find(element => element === tag)))
	}, [tag])	
	
	return(
		<>		
			<div className="max-w600 m-auto text-center m-b30">
				<h6 className="m-t0">Selected engagements</h6>
				<h2 className="m-t0">Every build starts with a question worth answering</h2>
			</div>
			<div className="site-filters clearfix center  m-b40">
				<ul className="filters" data-toggle="buttons">
					<TagLi name="All"  handlesettag={setTag} tagActive={ tag === 'All' ? true : false }	/>
					<TagLi name="Ecommerce"  handlesettag={setTag} tagActive={ tag === 'Ecommerce' ? true : false }	/>
					<TagLi name="SaaS" handlesettag={setTag} tagActive={ tag === 'SaaS' ? true : false }	 />
					<TagLi name="Retail"  handlesettag={setTag} tagActive={ tag === 'Retail' ? true : false }	/>
					<TagLi name="Travel"  handlesettag={setTag} tagActive={ tag === 'Travel' ? true : false }	/>
					<TagLi name="Healthcare"  handlesettag={setTag} tagActive={ tag === 'Healthcare' ? true : false }	/>
				</ul>
			</div>
			<div className="clearfix">	
				<SimpleReactLightbox>
					<SRLWrapper >
						<ul id="masonry" className="dlab-gallery-listing gallery-grid-4 gallery mfp-gallery port-style1">
							<Masonry
								className={'my-gallery-class'} // default ''
								options={masonryOptions} // default {}
								disableImagesLoaded={false} // default false
								updateOnEachImageLoad={false} // default false and works only if disableImagesLoaded is false
								imagesLoadedOptions={imagesLoadedOptions} // default {}
							>
								{filteredImages.map((item, index)=>(
									<li className=" card-container col-lg-3 col-md-6 col-xs-6 col-sm-6 p-a0" key={index}>
										<div className="dlab-box dlab-gallery-box">
											<div className="dlab-media dlab-img-overlay1 dlab-img-effect"> 
												<img src={item.Large} alt="" />
												<div className="overlay-bx">
													<div className="overlay-icon align-b text-white text-left">
														<div className="text-white text-left port-box">
															<h5>{item.title}</h5>
															<p>{item.subtitle}</p>
															<Iconimage />
														</div>
													</div>
												</div>
											</div>
										</div>
									</li>
								))}	
							</Masonry>	
						</ul>
					</SRLWrapper>
				</SimpleReactLightbox>	
			</div>				
		</>
	);
}
export {PortfolioItem};
export default ProtfolioStyle3;

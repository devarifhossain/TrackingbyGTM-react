import React,{Component} from 'react';
import {Link} from 'react-router-dom';
import SidebarCarousel from './SidebarCarousel';
import SimpleReactLightbox, {SRLWrapper} from 'simple-react-lightbox';

//Images
import pic1 from './../../images/blog/recent-blog/pic1.jpg';
import pic2 from './../../images/blog/recent-blog/pic2.jpg';
import pic3 from './../../images/blog/recent-blog/pic3.jpg';
import gallery1 from './../../images/gallery/pic1.jpg';
import gallery2 from './../../images/gallery/pic2.jpg';
import gallery3 from './../../images/gallery/pic3.jpg';
import gallery4 from './../../images/gallery/pic4.jpg';
import gallery5 from './../../images/gallery/pic5.jpg';
import gallery7 from './../../images/gallery/pic7.jpg';
import gallery8 from './../../images/gallery/pic8.jpg';
import gallery9 from './../../images/gallery/pic9.jpg';

const widgetPost =  [
	{image: pic1, title: 'Why your GA4 conversions never match your CRM', author: 'Priya Raman', comments: '6', },
	{image: pic2, title: 'Server-side tagging: a practical setup guide', author: 'Maya Chen', comments: '4', },
	{image: pic3, title: 'Consent Mode v2 without losing your data', author: 'Daniel Okafor', comments: '9', },
];
const postThum = [
	{images: gallery1}, {images: gallery2}, {images: gallery3 }, {images: gallery4}, 
	{images: gallery5}, {images: gallery7}, {images: gallery8}, {images: gallery9}, 
];


class Sidebar extends Component{
	render(){
		return(
			<>
				<aside className="side-bar">
					<div className="widget">
						<h5 className="widget-title style-1">Search</h5>
						<div className="search-bx style-1">
							<form role="search" method="post">
								<div className="input-group">
									<input name="text" className="form-control" placeholder="Search articles and events..." type="text" />
									<span className="input-group-btn">
										<button type="submit" className="fa fa-search text-primary"></button>
									</span>
								</div>
							</form>
						</div>
					</div>
					<div className="widget recent-posts-entry">
						<h5 className="widget-title style-1">Recent Posts</h5>
						<div className="widget-post-bx">
							{widgetPost.map((item,index)=>(
								<div className="widget-post clearfix" key={index}>
									<div className="dlab-post-media"> <img src={item.image} width="200" height="143" alt="" /> </div>
									<div className="dlab-post-info">
										<div className="dlab-post-header">
											<h6 className="post-title"><Link to={"/blog-details"}>{item.title}</Link></h6>
										</div>
										<div className="dlab-post-meta">
											<ul>
												<li className="post-author">By {item.author}</li>
												<li className="post-comment"><i className="fa fa-comments"></i> {item.comments}</li>
											</ul>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>

					<div className="widget widget-newslatter">
						<h5 className="widget-title style-1">Free tracking audit</h5>
						<div className="news-box">
							<p>Send us your site and container. We will review the events, consent setup and reporting, then reply with written findings.</p>
							<Link to={"./contact"} className="site-button btn-block radius-no">Get a free tracking audit</Link>
						</div>
					</div>
					<div className="widget widget-newslatter">
						<h5 className="widget-title style-1">Newsletter</h5>
						<div className="news-box">
							<p>One short email a month on GA4 changes, consent and tracking that survives an audit.</p>
							<form className="dzSubscribe" action="script/mailchamp.php" method="post">
								<div className="dzSubscribeMsg"></div>
								<div className="input-group">
									<input name="dzEmail" required="required" type="email" className="form-control" placeholder="Your email address" />
									<button name="submit" value="Submit" type="submit" className="site-button btn-block radius-no">Subscribe</button>
								</div>
							</form>
						</div>
					</div>	
					<div className="widget widget_gallery gallery-grid-4">
						<h5 className="widget-title style-1">Our services</h5>
						<ul>
							<SimpleReactLightbox>
								<SRLWrapper>
									{postThum.map((data,index)=>(
										<li key={index}>
											<div className="dlab-post-thum">
												<img src={data.images} alt="" />
											</div>
										</li>
									))}
								</SRLWrapper>
							</SimpleReactLightbox>	
						</ul>
					</div>
					<div className="widget widget_archive">
						<h5 className="widget-title style-1">Categories List</h5>
						<ul>
							<li><Link to={"#"}>GTM</Link></li>
							<li><Link to={"#"}>GA4</Link></li>
							<li><Link to={"#"}>Server-Side</Link></li>
							<li><Link to={"#"}>Privacy</Link></li>
							<li><Link to={"#"}>Attribution</Link></li>
						</ul>
					</div>
					<div className="widget widget-project">
						<h5 className="widget-title style-1">Recent work</h5>
							<SidebarCarousel /> 
					</div>
					<div className="widget widget_tag_cloud radius">
						<h5 className="widget-title style-1">Tags</h5>
						<div className="tagcloud">
							<Link to={"#"} className="mr-1">GTM</Link>
							<Link to={"#"} className="mr-1">GA4</Link>
							<Link to={"#"} className="mr-1">Consent Mode</Link>
							<Link to={"#"} className="mr-1">Server-side</Link>
							<Link to={"#"} className="mr-1">Data layer</Link>
							<Link to={"#"} className="mr-1">Attribution</Link>
							<Link to={"#"} className="mr-1">BigQuery</Link>
							<Link to={"#"} className="mr-1">Ecommerce</Link>
							<Link to={"#"} className="mr-1">Meta CAPI</Link>
							<Link to={"#"} className="mr-1">Looker Studio</Link>
							<Link to={"#"} className="mr-1">Shopify</Link>
							<Link to={"#"} className="mr-1">Audits</Link>
							<Link to={"#"} className="mr-1">Privacy</Link>
							<Link to={"#"} className="mr-1">QA</Link>
							<Link to={"#"} className="mr-1">B2B SaaS</Link>
							<Link to={"#"} className="mr-1">Conversions</Link>
							<Link to={"#"} className="mr-1">Tag governance</Link>
							<Link to={"#"} className="mr-1">DebugView</Link>
						</div>
					</div>
				</aside>
			</>
		)
	}
}
export default Sidebar;
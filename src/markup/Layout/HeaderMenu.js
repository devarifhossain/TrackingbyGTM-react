import React,{Component} from 'react';
import {Link} from 'react-router-dom';

class HeaderMenu extends Component{
	render(){
		return(
			<>
				<ul className="nav navbar-nav">
					<li className="active"><Link to={'./'} className="dez-page">Home</Link></li>
					<li><Link to={'#'}>Services <i className="fa fa-chevron-down"></i></Link>
						<ul className="sub-menu left">
							<li><Link to={'./service'} className="dez-page">All Services</Link></li>
							<li><Link to={'./services-details'} className="dez-page">GTM &amp; GA4 Implementation</Link></li>
							<li><Link to={'./expertise'} className="dez-page">Platform Expertise</Link></li>
							<li><Link to={'./project-management'} className="dez-page">Tracking Roadmap</Link></li>
						</ul>
					</li>
					<li><Link to={'#'}>Company <i className="fa fa-chevron-down"></i></Link>
						<ul className="sub-menu left">
							<li><Link to={'./about-1'} className="dez-page">About Us</Link></li>
							<li><Link to={'./team'} className="dez-page">Our Team</Link></li>
							<li><Link to={'./our-projects'} className="dez-page">Case Studies</Link></li>
							<li><Link to={'./project-details'} className="dez-page">Case Study Details</Link></li>
							<li><Link to={'./faqs'} className="dez-page">FAQ</Link></li>
						</ul>
					</li>
					<li><Link to={'#'}>Insights <i className="fa fa-chevron-down"></i></Link>
						<ul className="sub-menu left">
							<li><Link to={'./blog-standard'} className="dez-page">Blog</Link></li>
							<li><Link to={'./blog-details'} className="dez-page">Blog Details</Link></li>
						</ul>
					</li>
					<li><Link to={'./contact'} className="dez-page">Contact</Link></li>
				</ul>
			</>
		)
	}
}
export default HeaderMenu;

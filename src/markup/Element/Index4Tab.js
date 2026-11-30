import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import { TabContent, TabPane, } from 'reactstrap';
import classnames from 'classnames';

import about4 from './../../images/about/pic4.jpg';

const Index4Tab = () =>{
	const [activeTab, setActiveTab] = useState('1');

    const toggle = tab => {
        if (activeTab !== tab) setActiveTab(tab);
    }	
	return(
		<>
			<div className="dez-tabs">
				<div className="m-auto text-center tab-market">
					<ul className="nav nav-tabs">
						<li>
							<Link to ={"#"} className= {classnames({ active : activeTab === '3'}) + ''} onClick={() => { toggle('3'); }}>
								<i className="ti-ruler-pencil"></i><span className="title-head">Conversion Tracking</span>
							</Link>
						</li>
						<li>
							<Link to ={"#"} className= {classnames({ active : activeTab === '2'}) + ''} onClick={() => { toggle('2'); }}>
								<i className="ti-desktop"></i><span className="title-head">Paid Media Attribution</span>
							</Link>
						</li>
						<li>
							<Link to ={"#"} className= {classnames({ active : activeTab === '1'}) + ''} onClick={() => { toggle('1'); }}>
								<i className="ti-mobile"></i><span className="title-head">GTM Implementation</span>
							</Link>
						</li>
						<li>
							<Link to ={"#"} className= {classnames({ active : activeTab === '4'}) + ''} onClick={() => { toggle('4'); }}>
								<i className="ti-bar-chart"></i><span className="title-head">Ecommerce Tracking</span>
							</Link>
						</li>
					</ul>
				</div>
				<div className="tab-content m-t50 text-white">
					<TabContent activeTab={activeTab}>
						<TabPane tabId="1">
							<div id="web-design" className="tab-pane show fade">
								<div className="row">
									<div className="col-lg-8 m-b30">
										<div className="box">
											<h3 className="font-40"><span className="font-weight-300">One container.</span> Every conversion.</h3>
											<p>Purchase, lead, sign-up and add-to-cart events defined once and reused everywhere. We test each one against a real journey, compare it with the source system and write down the gap. When Meta, Google Ads and GA4 disagree, you get an explanation and a fix rather than a footnote.</p>
											<Link to={"./services-details"} className="site-button radius-xl button-md">Read More</Link>
										</div>
									</div>
									<div className="col-lg-4">
										<img src={about4} className="radius-sm" alt="" />
									</div>
								</div>
							</div>
						</TabPane>	
						<TabPane tabId="2">
							<div id="web-development" className="tab-pane show fade">
								<div className="row">
									<div className="col-lg-4 m-b30">
										<img src={about4} className="radius-sm" alt="" />
									</div>
									<div className="col-lg-8">
										<div className="box">
											<h3 className="font-40"><span className="font-weight-300">Attribution you can</span> take to finance</h3>
											<p>We connect platform spend to the outcomes your business records: orders, qualified leads and closed-won deals. That means deduplicated conversions, consistent UTM rules and a clear line between modelled and observed data. You see which channels earn credit, and where the numbers disagree, before a budget meeting rather than after.</p>
											<Link to={"./services-details"} className="site-button radius-xl button-md">Read More</Link>
										</div>
									</div>
								</div>
							</div>
						</TabPane>	
						<TabPane tabId="3">
							<div id="mobile-app" className="tab-pane active show fade">
								<div className="row">
									<div className="col-lg-8 m-b30">
										<div className="box">
											<h3 className="font-40"><span className="font-weight-300">A container built</span> to a written plan</h3>
											<p>Not whatever the last agency left behind. We name events consistently, keep tags and triggers readable, and separate environments so a test never reaches production. Every release is versioned, annotated and reversible, with a short README that tells the next developer what each tag does and why it exists.</p>
											<Link to={"./services-details"} className="site-button radius-xl button-md">Read More</Link>
										</div>
									</div>
									<div className="col-lg-4">
										<img src={about4} className="radius-sm" alt="" />
									</div>
								</div>
							</div>
						</TabPane>	
						<TabPane tabId="4">
							<div id="internet-marketing" className="tab-pane show fade">
								<div className="row">
									<div className="col-lg-4 m-b30">
										<img src={about4} className="radius-sm" alt="" />
									</div>
									<div className="col-lg-8">
										<div className="box">
											<h3 className="font-40"><span className="font-weight-300">Ecommerce events that</span> match the warehouse</h3>
											<p>Item-level detail, currency, tax and shipping handled the way your store actually works. Purchases and refunds reconcile with Shopify or your custom stack, and the same event model feeds GA4, Google Ads, Meta and your warehouse. One definition, one number, fewer arguments in the weekly trading meeting.</p>
											<Link to={"./services-details"} className="site-button radius-xl button-md">Read More</Link>
										</div>
									</div>
								</div>
							</div>
						</TabPane>	
					</TabContent>		
				</div>
			</div>	
		</>
	)
} 

export default Index4Tab;
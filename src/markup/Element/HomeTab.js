import React,{Fragment,  useState} from 'react';
import {Link} from 'react-router-dom';
import { TabContent, TabPane, } from 'reactstrap';
import classnames from 'classnames';

//Images
import pic5 from './../../images/about/pic5.jpg';
import pic6 from './../../images/about/pic6.jpg';
import pic7 from './../../images/about/pic7.jpg';
import pic8 from './../../images/about/pic8.jpg';

const HomeTab = (props) => {
	const [activeTab, setActiveTab] = useState('1');

    const toggle = tab => {
        if (activeTab !== tab) setActiveTab(tab);
    }
	  
	return(
		<Fragment>			
			<div className="container-fluid">
				<div className="dlab-tabs choseus-tabs">
					<ul className="nav row justify-content-center"  id="myTab" role="tablist">
						<li>
							<Link to ={"#"} className= {classnames({ active : activeTab === '1'}) + ''} onClick={() => { toggle('1'); }}><span className="title-head">Decisions, Not Dashboards</span></Link>
						</li>
						<li>
							<Link to ={"#"}	className={classnames({active:activeTab === '2'}) + ''} onClick={()=>{ toggle('2');}}><span className="title-head">Senior Specialists Only</span></Link>
						</li>
						<li>
							<Link to ={"#"}	className={classnames({active:activeTab === '3'}) + ''} onClick={()=>{ toggle('3');}}><span className="title-head">Platform Agnostic</span></Link>
						</li>
						<li>
							<Link to ={"#"}	className={classnames({active:activeTab === '4'}) + ''} onClick={()=>{ toggle('4');}}><span className="title-head">Fixed Scope, Fixed Price</span></Link>
						</li>
					</ul>
				</div>	
			</div>
			<div className="container">
				<div className="tab-content chosesus-content">
					<div id="cost" className="tab-pane active">
						<TabContent activeTab={activeTab}>
							<TabPane tabId="1">
								<div className="row p-tb50">
									<div className="col-lg-6 m-b10 col-md-4 about-img " >
										<img src={pic5} alt="" />
									</div>
									<div className="col-lg-6 col-md-8 text-white">
										<div className="p-l30 " >
											<h4 className="font-weight-300">Measurement that answers business questions</h4>
											<ul className="list-checked primary">
												<li><span>Every event tied to a decision someone actually makes</span></li>
												<li><span>Revenue and pipeline reporting your finance team recognises</span></li>
												<li><span>Dashboards trimmed to the five numbers that matter</span></li>
											</ul>
										</div>
										<div className="abuot-box p-lr30">
											<p>Most analytics accounts collect data nobody opens. We start from the decisions your team needs to make — then instrument only what supports them. Fewer events, documented clearly, owned by someone who will still be here next quarter.</p>
										</div>
									</div>
								</div>
							</TabPane>
							<TabPane tabId="2">
								<div className="row p-tb50">
									<div className="col-lg-6 col-md-4 about-img">
										<img src={pic6} alt="" />
									</div>
									<div className="col-lg-6 col-md-8 text-white">
										<div className="p-l30">
											<h4 className="font-weight-300">You work with the people who do the work</h4>
											<ul className="list-checked primary">
												<li><span>No junior hand-off after the sales call</span></li>
												<li><span>A named lead on every engagement</span></li>
												<li><span>Documentation written for your in-house team</span></li>
											</ul>
										</div>
										<div className="abuot-box p-lr30">
											<p>Our team is deliberately small and senior. The specialist who audits your container is the one who builds it, tests it and hands it over. That keeps context intact and avoids the usual agency relay race.</p>
										</div>
									</div>
								</div>
							</TabPane>
							<TabPane tabId="3">
								<div className="row p-tb50">
									<div className="col-lg-6 col-md-4 about-img">
										<img src={pic7} alt="" />
									</div>
									<div className="col-lg-6 col-md-8 text-white">
										<div className="p-l30">
											<h4 className="font-weight-300">One measurement layer, many tools</h4>
											<ul className="list-checked primary">
												<li><span>GA4, Ads, Meta CAPI, TikTok, LinkedIn and CRM</span></li>
												<li><span>Warehouse delivery with BigQuery or Snowflake</span></li>
												<li><span>Works alongside your existing stack</span></li>
											</ul>
										</div>
										<div className="abuot-box p-lr30">
											<p>We are not tied to a single vendor. Your data layer is built once, documented once, and then routed wherever it needs to go — today's ad platforms and whatever replaces them next year.</p>
										</div>
									</div>
								</div>
							</TabPane>
							<TabPane tabId="4">
								<div className="row p-tb50">
									<div className="col-lg-6 col-md-4 about-img">
										<img src={pic8} alt="" />
									</div>
									<div className="col-lg-6 col-md-8 text-white">
										<div className="p-l30">
											<h4 className="font-weight-300">No surprise invoices</h4>
											<ul className="list-checked primary">
												<li><span>A written scope before any work starts</span></li>
												<li><span>Fixed price for audits and implementation</span></li>
												<li><span>Clear change requests if scope grows</span></li>
											</ul>
										</div>
										<div className="abuot-box p-lr30">
											<p>Tracking projects go sideways when requirements are vague. Ours begin with a documented audit, a prioritised backlog and a fixed quote. You always know what is included, what it costs and when it ships.</p>
										</div>
									</div>
								</div>
							</TabPane>
							
						</TabContent>
					</div>	
				</div>
			</div>	
		</Fragment>
	)
	
}	
export default HomeTab;

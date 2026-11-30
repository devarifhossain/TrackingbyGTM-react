import React,{Fragment,  useState} from 'react';
import {Link} from 'react-router-dom';
import { TabContent, TabPane, } from 'reactstrap';
import classnames from 'classnames';

import test1 from './../../../images/testimonials/pic1.jpg';
import test2 from './../../../images/testimonials/pic2.jpg';
import test3 from './../../../images/testimonials/pic3.jpg';

const commentBlog = [
	{image: test1, }, {image: test2, }, {image: test3, } 
];          
            
const TabStyle1 = (props) => {
	const [activeTab, setActiveTab] = useState('1');

    const toggle = tab => {
        if (activeTab !== tab) setActiveTab(tab);
    }
	  
	return(
		<Fragment>			
			
                <div className="row">
					<div className="col-md-12">
						<div className="dlab-tabs product-description tabs-site-button">
							<ul className="nav nav-tabs">
								<li>
									<Link to={"#"} className= {classnames({ active : activeTab === '1'}) + ''} onClick={() => { toggle('1'); }}><i className="fa fa-globe"></i> Implementation</Link>
								</li>
								<li>
									<Link to={"#"}	className={classnames({active:activeTab === '2'}) + ''} onClick={()=>{ toggle('2');}}><i className="fa fa-photo"></i> What you get</Link>
								</li>
								<li>
									<Link to={"#"}	className={classnames({active:activeTab === '3'}) + ''} onClick={()=>{ toggle('3');}}><i className="fa fa-cog"></i> Client review</Link>
								</li>
								
							</ul>
						
							<TabContent activeTab={activeTab}>
								<TabPane tabId="1">
									<p className="m-b10">A GTM build starts with your funnel, not the container. We list the questions your team asks about campaigns, checkout and retention, then map each one to an event that is worth collecting.</p>
									<p>Nothing ships until it has been seen in debug mode and compared with the platform it reports to. That means a written QA sheet, a named owner for every tag, and a handover session so your team can edit the container without us.</p>
									<ul className="list-check primary">
										<li>Every event, trigger and variable is named to your convention, not ours, so the container still makes sense in a year.</li>
										<li>Consent Mode v2 states are tested before launch, so paid media keeps reporting accurately while privacy choices are respected.</li>
									</ul>
								</TabPane>
								<TabPane tabId="2">
									<table className="table table-bordered" >
										<tr>
											<td>Scope</td>
											<td>GA4 setup and migration</td>
										</tr>
										<tr>
											<td>Platforms</td>
											<td>GTM, GA4, BigQuery</td>
										</tr>
										<tr>
											<td>Satisfaction</td>
											<td><span className="rating-bx"> <i className="fa fa-star"></i> <i className="fa fa-star"></i> <i className="fa fa-star"></i> <i className="fa fa-star-o"></i> <i className="fa fa-star-o"></i> </span> </td>
										</tr>
										<tr>
											<td>Timeline</td>
											<td>4–8 weeks</td>
										</tr>
										<tr>
											<td>Data layer</td>
											<td>Documented and versioned</td>
										</tr>
										<tr>
											<td>QA</td>
											<td>Debug mode and platform checks</td>
										</tr>
										<tr>
											<td>Handover</td>
											<td>Walkthrough and recordings</td>
										</tr>
										<tr>
											<td>Support</td>
											<td>Retainer from $1,200/month</td>
										</tr>
										<tr>
											<td>Documentation</td>
											<td>Event map and container notes</td>
										</tr>
									</table>
								</TabPane>
								<TabPane tabId="3">
									<div id="comments" >
										<ol className="commentlist">
											{commentBlog.map((item,index)=>(
												<li className="comment" key={index}>
													<div className="comment_container"> <img className="avatar avatar-60 photo" src={item.image} alt="" />
														<div className="comment-text">
															<div className="star-rating">
																<div data-rating='3'> <i className="fa fa-star" data-alt="1" title="regular"></i> <i className="fa fa-star" data-alt="2" title="regular"></i> <i className="fa fa-star-o" data-alt="3" title="regular"></i> <i className="fa fa-star-o" data-alt="4" title="regular"></i> <i className="fa fa-star-o" data-alt="5" title="regular"></i> </div>
															</div>
															<p className="meta"> <strong className="author">Sarah Lindqvist</strong> <span><i className="fa fa-clock-o"></i> March 12, 2025</span> </p>
															<div className="description">
																<p>They found three broken purchase events in the first week and fixed them without pausing our campaigns. The handover notes are the clearest we have had from any agency.</p>
															</div>
														</div>
													</div>
												</li>
											))}
										</ol>
									</div>
									<div id="review_form_wrapper">
										<div id="review_form">
											<div id="respond" className="comment-respond">
												<h3 className="comment-reply-title" id="reply-title">Leave a review</h3>
												<form className="comment-form" method="post" >
													<div className="comment-form-author">
														<label>Name <span className="required">*</span></label>
														<input type="text" aria-required="true" size="30" value="" name="author" id="author" />
													</div>
													<div className="comment-form-email">
														<label>Email <span className="required">*</span></label>
														<input type="text" aria-required="true" size="30" value="" name="email" id="email" />
													</div>
													<div className="comment-form-comment">
														<label>Your Review</label>
														<textarea aria-required="true" rows="8" cols="45" name="comment" id="comment"></textarea>
													</div>
													<div className="form-submit">
														<input type="submit" value="Submit" className="site-button" id="submit" name="submit" />
													</div>
												</form>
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
export default TabStyle1;
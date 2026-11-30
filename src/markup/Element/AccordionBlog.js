import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import { Accordion, } from 'react-bootstrap';
	
const defaultAccordion = [
	{
	  title: '1. What does a tracking audit actually cover?',
	  text:
		'We review tags, triggers, variables, consent settings and event naming, then test the main journeys against real data and send written findings with priorities.',
	},
	{
	  title: '2. How long does a GTM implementation take?',
	  text:
		'Most builds run three to six weeks, depending on the number of platforms and how much of the data layer already exists. Server-side work adds roughly a week.',
	},
	{
	  title: '3. Do we need server-side tagging?',
	  text:
		'Not always. It helps when you need longer cookie life, cleaner event data or consent-aware delivery to ad platforms. We assess it against cost before recommending it.',
	},
	{
	  title: '4. How does Consent Mode v2 affect reporting?',
	  text:
		'Consent Mode limits what is collected until a visitor agrees. Reporting then relies on modelled data, so totals shift by market and should be read with that in mind.',
	},
	{
	  title: '5. Can you work with our in-house developers?',
	  text:
		'Yes. Most engagements include a handover: documented container conventions, a data layer spec and a short session with the team who will own the work.',
	},
		
]	
const AccordionBlog = () => {
	const [activeDefault, setActiveDefault] = useState(0)
	return(
		<Accordion className="accordion dlab-accordion faq-1 box-sort-in m-b30"  defaultActiveKey="-1">
			{defaultAccordion.map((d, i) => (
			   <div className="panel">
					<div className="acod-head">
						<h6 className="acod-title">
							<Accordion.Toggle as={Link} variant="link"
								className={` ${ activeDefault === i ? '' : 'collapsed'}`}
								onClick={() =>
									setActiveDefault(activeDefault === i ? -1 : i)
								} eventKey={`${i}`}>	
								 {d.title}		
							</Accordion.Toggle>
						</h6>	
					</div>
						
				<Accordion.Collapse eventKey={`${i}`} className="acod-body">
				  <div className="acod-content">
					{d.text}
					</div>
				</Accordion.Collapse>
			  </div>
			))}
		</Accordion>	
	)
}
export {defaultAccordion};
export default AccordionBlog;
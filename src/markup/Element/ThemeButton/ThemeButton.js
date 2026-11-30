import React,{Component} from 'react';			
import {Link} from 'react-router-dom';

export default class ThemeButton extends Component{
	render(){
		return(
			<>
				<Link to="./contact" className="bt-buy-now theme-btn"><i className="ti-calendar"></i><span>Free Audit</span></Link>
				<a href="mailto:office.tbgtm@gmail.com" className="bt-support-now theme-btn"><i className="ti-headphone-alt"></i><span>Support</span></a>
			</>
		)
	}	
}

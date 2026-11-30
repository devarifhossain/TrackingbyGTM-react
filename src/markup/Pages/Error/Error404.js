import React, {  useEffect } from 'react';
import { Link } from 'react-router-dom';

import bnr1 from '../../../images/banner/bnr1.jpg';


const Error404 =()=> {
	let resizeMargin = () => {
		var bgImag =  "background-image: url("+ bnr1 + ");";
		var screenHeight = window.innerHeight;
		document.getElementsByClassName('full-height')[0].setAttribute("style", bgImag+'height:'+screenHeight+'px;'); 
	};
		
	useEffect(() => {
		resizeMargin();
		window.addEventListener('resize', resizeMargin);
	}, []);
	return (
		<>
			<div className="dlab-bnr-inr full-height overlay-black-dark" style={{ backgroundImage: "url(" + bnr1 + ")" }}>
				<div className="container">
					<div className="dlab-bnr-inr-entry align-m">
						<div className="row max-w700 dz_error-404 text-white m-auto">
							<div className="col-lg-4 m-tb30">
								<div className="dz_error" style={{backgroundColor:'#6cc000'}}>404</div>
							</div>
							<div className="col-lg-8 m-b30">
								<h2 className="error-head">We could not find that page</h2>
								<p className="font-16">
									The page may have moved, or the link you followed may be out of date. Nothing has broken on your side.</p>
								<p className="font-16">Start again from the homepage, or email office.tbgtm@gmail.com and we will help you find it.</p>
								<Link to={"./"} className="site-button">Back To Home</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
    
}
export default Error404;

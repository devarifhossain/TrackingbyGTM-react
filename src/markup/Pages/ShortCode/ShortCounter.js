import React, { Component } from 'react';
import CountUp from 'react-countup';
import Header from './../../Layout/Header1';
import Footer from './../../Layout/Footer1';
import PageTitle from './../../Layout/PageTitle'
import Radial from './Radial';
import Radial2 from './Radial2';
import Radial3 from './Radial3';

import bnr from './../../../images/banner/bnr2.jpg';
import bnr2 from './../../../images/background/bg1.jpg';

import about1 from './../../../images/about/about1.jpg';
import about2 from './../../../images/about/about2.jpg';

const counterBlog = [
	{icon: <i className="ti-bag m-r10" />, num: '8',  title: 'Years in analytics',},	
	{icon: <i className="ti-user m-r10" />, num: '240',    title: 'Implementations shipped',},	
	{icon: <i className="flaticon-users m-r10" />, num: '35',   title: 'Platforms integrated',},	
	{icon: <i className="ti-mobile m-r10" />, num: '18', title: 'Markets served',},	
];
const counterBlog2 = [
	{ num: '8',  title: 'Years in analytics',},	
	{ num: '240',  title: 'Implementations shipped',},	
	{ num: '98',  title: 'Client retention (%)',},		
];
const counterBlog3 = [
	{icon: <i className="icon flaticon-bar-chart text-primary" />, num: '4922',  title: 'Events tracked daily', num2: '7652',},	
	{icon: <i className="icon flaticon-avatar text-primary" />, num: '2934',    title: 'Data layer pushes', num2: '4562',},	
	{icon: <i className="icon flaticon-file text-primary" />, num: '2296',   title: 'Tags QA tested',num2: '3569', },	
	{icon: <i className="icon flaticon-pen text-primary" />, num: '1343', title: 'Reports delivered', num2: '2089', },	
];


class ShortCounter extends Component {
    render() {
        return (
            <>
                <Header />

                <div className="page-content bg-white">
                    {/* <!-- inner page banner --> */}
                    <div className="dlab-bnr-inr overlay-primary" style={{ backgroundImage: "url(" + bnr + ")" }}>
						<PageTitle motherMenu= 'Counter' activeMenu='Counter' />
                    </div>
                    {/* <!-- inner page banner END --> */}
                    <div className="content-block">
                        <div className="section-full content-inner">
                            <div className="sort-title-bx" data-name="Radial percentage counters">Radial percentage counters <i className="fa fa-angle-double-right"></i></div>
                            <div className="container">
                                <div className="row">
                                    <div className="col-xl-4 col-lg-12  align-self-center " >
                                        <h5>Our numbers</h5>
                                        <h2 className="font-weight-700">Eight years of measurement work, across 240 implementations</h2>
                                    </div>
                                    <div className="col-xl-8 col-lg-12 ">
                                        <div className="row">
                                            <div className="col-lg-4 col-md-4 col-sm-6">
                                                <div className="icon-bx-wraper bx-style-1 p-t10 p-b30 p-lr20 m-b30 center br-col-b1 bg-white">
													<Radial />
                                                    <div className="icon-content">
                                                        <h5 className="font-weight-500">Audits passed first time</h5>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-4 col-sm-6">
                                                <div className="icon-bx-wraper bx-style-1 p-t10 p-b30 p-lr20 m-b30 center br-col-b1 bg-white">
													<Radial2 />
                                                    <div className="icon-content">
                                                        <h5 className="font-weight-500">Clients on retainer</h5>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-4 col-sm-6 ">
                                                <div className="icon-bx-wraper bx-style-1 p-t10 p-b30 p-lr20 m-b30 center br-col-b1 bg-white">
                                                    
													<Radial3 />
                                                    <div className="icon-content">
                                                        <h5 className="font-weight-500">Reports automated</h5>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="section-full content-inner overlay-primary bg-img-fix text-white" style={{ backgroundImage: "url(" + bnr2 + ")" }}>
                            <div className="sort-title-bx text-white" data-name="Inline counters with icons">Inline counters with icons <i className="fa fa-angle-double-right"></i></div>
                            <div className="container">
                                <div className="row">
                                    {counterBlog.map((data,index)=>(
										<div className="col-lg-3 col-md-6 col-sm-6 p-a30">
											<h2 className="m-t0 m-b10 font-weight-400 font-45">{data.icon}<span className="counter"><CountUp end={data.num} duration={4}/></span>+</h2>
											<h4 className="font-weight-300 m-t0">{data.title}</h4>
										</div>
									))}
                                </div>
                            </div>
                        </div>
                        <div className="section-full content-inner bg-img-fix ">
                            <div className="sort-title-bx" data-name="Number cards with copy">Number cards with copy <i className="fa fa-angle-double-right"></i></div>
                            <div className="container">
                                <ConsultingBlog />
							</div>	
                        </div>
                        <div className="section-full content-inner overlay-primary bg-img-fix text-white" style={{ backgroundImage: "url(" + bnr2 + ")" }}>
                            <div className="sort-title-bx text-white" data-name="Compact counter row">Compact counter row <i className="fa fa-angle-double-right"></i></div>
                            <div className="container">
                                <div className="section-content">
                                    <div className="row">
										{counterBlog3.map((data,index)=>(
											<div className="col-lg-3 col-md-6 col-sm-6 m-b30">
												<div className="counter-style-1">
													<div className="">
														{data.icon}
														<span className="counter"><CountUp end={data.num} duration={4}/></span>
													</div>
													<span className="counter-text">{data.title}</span>
												</div>
											</div>
										))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="section-full content-inner">
                            <div className="sort-title-bx" data-name="Secondary counter figures">Secondary counter figures <i className="fa fa-angle-double-right"></i></div>
                            <div className="container">
                                <div className="row">
									{counterBlog3.map((data,index)=>(
										<div className="col-lg-3 col-md-6 col-sm-6 m-b30">
											<div className="counter-style-1">
												<div className="">
													{data.icon}
													<span className="counter"><CountUp end={data.num2} duration={4}/></span>
												</div>
												<span className="counter-text">{data.title}</span>
											</div>
										</div>
									))}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <!-- contact area END --> */}
                </div>

                <Footer />
            </>
        )
    }
}
function ConsultingBlog(){
	return(
		<>
			<div className="row m-b30">
				<div className="col-lg-4 col-md-12 align-self-center" >
					<h5>Our numbers</h5>
					<h2 className="font-weight-700">Eight years of measurement work, across 240 implementations</h2>
				</div>
				<div className="col-lg-8 col-md-12">
					<div className="row">
						{counterBlog2.map((data,index)=>(	
							<div className="col-lg-4 col-md-4 col-sm-6">
								<div className="icon-bx-wraper bx-style-1 p-tb30 p-lr20 m-b30 center br-col-b1 bg-white">
									<h2 className="counter font-45"><CountUp end={data.num} duration={4}/></h2>
									<div className="icon-content">
										<h5 className="font-weight-500">{data.title}</h5>
										<p className="m-b0 font-14">A tracked event is only useful when it answers a real question.</p>
									</div>
								</div>
							</div>
						))}	  
					</div>
				</div>
			</div>
			<div className="row">
				<div className="col-lg-6 col-md-6 col-sm-6 m-b30">
					<img src={about1} className="radius-sm" alt="" />
				</div>
				<div className="col-lg-6 col-md-6 col-sm-6 m-b30 ">
					<img src={about2} className="radius-sm" alt="" />
				</div>
			</div>
		</>
	)
}
export {ConsultingBlog};
export default ShortCounter;
import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import Header from './../../Layout/Header1';
import Footer from './../../Layout/Footer1';
import PageTitle from './../../Layout/PageTitle';

//Images
import bnr1 from './../../../images/banner/bnr2.jpg';
import thum1 from './../../../images/blog/default/thum1.jpg';
import thum2 from './../../../images/blog/default/thum2.jpg';
import thum3 from './../../../images/blog/default/thum3.jpg';
import thum4 from './../../../images/blog/default/thum4.jpg';

const imageBlog=[
	{image: thum1, title: 'Why your GA4 conversions never match your CRM', date: '12 Feb', year: '2026', author: 'Priya Raman', category: 'Attribution',
		excerpt: 'Two systems, two definitions of a conversion and no shared key between them. How to trace the gap, split it into causes and close most of it.'},
	{image: thum2, title: 'Server-side tagging: a practical setup guide', date: '27 Jan', year: '2026', author: 'Maya Chen', category: 'Server-Side',
		excerpt: 'A staging container, one cloud endpoint and a short list of events. What a server-side build really involves, in the order it happens.'},
	{image: thum3, title: 'Consent Mode v2 without losing your data', date: '04 Mar', year: '2026', author: 'Daniel Okafor', category: 'Privacy',
		excerpt: 'Consent Mode is not a switch you flip once. A working model for consent state, modelled conversions and reporting you can defend.'},
	{image: thum4, title: 'The data layer events every Shopify store should track', date: '18 Mar', year: '2026', author: 'Daniel Okafor', category: 'Ecommerce',
		excerpt: 'Nine events, one naming rule and a clean schema. The smallest data layer that still answers real ecommerce questions.'},
	{image: thum1, title: 'How to audit a GTM container in 30 minutes', date: '02 Apr', year: '2026', author: 'Maya Chen', category: 'GTM',
		excerpt: 'A repeatable pass through tags, triggers and variables that finds duplicate firing, orphan tags and missing consent checks.'},
	{image: thum2, title: 'Attribution is broken. Here is what to measure instead.', date: '21 Apr', year: '2026', author: 'Arif Hossain', category: 'GA4',
		excerpt: 'Last click is a story about the last click. A practical alternative built on incrementality, blended CAC and clean first-touch data.'},
];

class BlogStandard extends Component {
    render() {
        return (
            <>
                <Header />
                <div className="page-content bg-white">
                    {/* <!-- inner page banner --> */}
                    <div className="dlab-bnr-inr dlab-bnr-inr-sm overlay-primary bg-pt" style={{ backgroundImage: "url(" + bnr1 + ")" }}>
                        <PageTitle motherMenu='Insights' activeMenu='All articles' />
                    </div>
                    {/* <!-- inner page banner END --> */}
                    {/* <!-- contact area --> */}
                    <div className="content-area">
                        <div className="container max-w900">
                            {/* <!-- Blog large img --> */}
								<BlogPost />
							
                            {/* <!-- Blog large img END --> */}
                            {/* <!-- Pagination start --> */}
                            <div className="pagination-bx clearfix text-center">
                                <ul className="pagination">
                                    <li className="previous"><Link to={"#"}><i className="ti-arrow-left"></i> Prev</Link></li>
                                    <li className="active"><Link to={"#"}>1</Link></li>
                                    <li><Link to={"#"}>2</Link></li>
                                    <li><Link to={"#"}>3</Link></li>
                                    <li className="next"><Link to={"#"}>Next <i className="ti-arrow-right"></i></Link></li>
                                </ul>
                            </div>
                            {/* <!-- Pagination END --> */}
                        </div>
                    </div>
                </div>

                <Footer />
            </>
        )
    }
}

function BlogPost(){
	return(
		<>
			{imageBlog.map((item,index)=>(
				<div className="blog-post blog-lg" key={index}>
					<div className="dlab-post-media dlab-img-effect zoom-slow">
						<Link to={"#"}><img src={item.image} alt="" /></Link> 
					</div>
					<div className="dlab-post-info">
						<div className="dlab-post-title ">
							<h4 className="post-title"><Link to={"/blog-details"}>{item.title}</Link></h4>
						</div>
						<div className="dlab-post-meta">
							<ul className="d-flex align-items-center">
								<li className="post-date"> <i className="fa fa-calendar"></i><strong>{item.date}</strong> <span> {item.year}</span> </li>
								<li className="post-author"><i className="fa fa-user"></i>By <Link to={"#"}>{item.author}</Link> </li>
								<li className="post-comment"><i className="fa fa-comments"></i><Link to={"#"}>{item.category}</Link> </li>
							</ul>
						</div>
						<div className="dlab-post-text">
							<p>
								{item.excerpt}
							</p>
						</div>
						<div className="dlab-post-readmore blog-share">
							<Link to={"/blog-details"} title="READ MORE" rel="bookmark" className="site-button outline outline-1">READ MORE
								<i className="fa fa-long-arrow-right m-l5"></i>
							</Link>
							<div className="share-btn">
								<ul className="clearfix">
									<li><Link to={"#"} className="site-button sharp"><i className="fa fa-facebook"></i></Link></li>
									<li><Link to={"#"} className="site-button sharp"><i className="fa fa-google-plus"></i></Link></li>
									<li><Link to={"#"} className="site-button sharp"><i className="fa fa-linkedin"></i></Link></li>
									<li><Link to={"#"} className="site-button sharp"><i className="fa fa-twitter"></i></Link></li>
									<li className="share-button"><Link to={"#"} className="site-button sharp"><i className="fa fa-share-alt"></i></Link></li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			))}	
		</>
	)
}
export {BlogPost};
export default BlogStandard;
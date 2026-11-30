import React from 'react';

import services1  from './../../../images/our-services/pic1.jpg';
import services2  from './../../../images/our-services/pic2.jpg';
import services3  from './../../../images/our-services/pic3.jpg';
import services4  from './../../../images/our-services/pic4.jpg';

import work1 from './../../../images/our-work/pic1.jpg';
import work2 from './../../../images/our-work/pic2.jpg';
import work3 from './../../../images/our-work/pic3.jpg';
import work4 from './../../../images/our-work/pic4.jpg';


const wraperBlog = [
	{icon: <i className="ti-headphone-alt" />, title: 'Google Tag Manager'}, 
	{icon: <i className="ti-ruler-pencil" />, title: 'GA4 measurement'}, 
	{icon: <i className="ti-desktop" />, title: 'Server-side tracking'}, 
];

const wraperBox2= [
	{icon: <i className="ti-desktop" />, title:'Container strategy',},
	{icon: <i className="ti-ruler-pencil" />, title:'Event QA',},
	{icon: <i className="ti-palette" />, title:'Data layer design',},
	{icon: <i className="ti-file" />, title:'Ongoing support',},
];

const dlabBox=[
	{icon: <i className="ti-ruler-pencil" />, title:'Conversion tracking', image: services1,  },
	{icon: <i className="ti-heart" />, title:'Consent Mode v2', image: services2,  },
	{icon: <i className="ti-brush-alt" />, title:'Ecommerce tracking', image: services3,  },
	{icon: <i className="ti-mouse-alt" />, title:'Analytics audits', image: services4,  },
];

const wraperBox3 = [
	{icon: <i className="flaticon-devices" />, title:'GTM implementation'  },
	{icon: <i className="flaticon-pen" />, title:'GA4 migration'  },
	{icon: <i className="flaticon-bar-chart" />, title:'Server-side tracking'  },
	{icon: <i className="flaticon-file" />, title:'Attribution setup'  },
	{icon: <i className="flaticon-notebook" />, title:'Ecommerce tracking'  },
	{icon: <i className="flaticon-team" />, title:'Analytics QA'  },
];

const wraperBox4=[
	{icon: <i className="flaticon-devices" />, title: 'GTM containers'},
	{icon: <i className="flaticon-pen " />, title: 'GA4 properties'},
	{icon: <i className="flaticon-layers" />, title: 'Server-side'},
	{icon: <i className="flaticon-shop" />, title: 'Data layer'},
	{icon: <i className="flaticon-technology" />, title: 'Consent Mode'},
	{icon: <i className="flaticon-internet" />, title: 'Reporting'},
];

const dlabBox2 =[
	{icon: <i className="flaticon-diamond" />, title:'Nordic Home', image: work1,  },
	{icon: <i className="flaticon-pen" />, title:'Fieldstone', image: work2,  },
	{icon: <i className="flaticon-file" />, title:'Verde Retail', image: work3,  },
	{icon: <i className="flaticon-bar-chart" />, title:'Atlas Financial', image: work4,  },
];

const wraperBox5= [
	{icon: <i className="ti-check-box" />, title: 'Consent Mode v2',},
	{icon: <i className="ti-user" />, title: 'Senior specialists',},
	{icon: <i className="ti-headphone-alt" />, title: 'Documented handover',},
];

const wraperBox6 = [
	{icon: <i className="flaticon-bar-chart" />, title: 'Clean data',},
	{icon: <i className="flaticon-trophy" />, title: 'Honest attribution',},
	{icon: <i className="flaticon-devices" />, title: 'No black boxes',},
];
const wraperBox7 = [
	{icon: <i className="flaticon-pen" />, title: 'Audit-led',},
	{icon: <i className="flaticon-diamond" />, title: 'Specific',},
	{icon: <i className="flaticon-devices" />, title: 'Documented',},
];

const wraperBox8 = [
	{icon1: <i className="flaticon-trophy" /> , title1: 'GA4 migration', icon2: <i className="flaticon-technology" />, title2: 'Server-side tagging',},
	{icon1: <i className="flaticon-bar-chart" />, title1: 'Consent Mode v2', icon2: <i className="flaticon-devices" />, title2: 'Conversion tracking',},
	{icon1: <i className="flaticon-trophy" />, title1: 'Ecommerce tracking', icon2: <i className="flaticon-technology" />, title2: 'Attribution modelling',},
	{icon1: <i className="flaticon-bar-chart" />, title1: 'Analytics audits', icon2: <i className="flaticon-devices" />, title2: 'Looker Studio reporting',},
];



export {
	wraperBlog, 
	wraperBox2, 
	wraperBox3, 
	wraperBox4, 
	wraperBox5, 
	wraperBox6, 
	wraperBox7, 
	wraperBox8, 
	dlabBox,
	dlabBox2,
};

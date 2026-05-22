import strategyImg from "../images/Screenshot 2025-12-19 112901.png";
import designImg from "../images/tv.png";
import devImg from "../images/tv2.png";

const servicesData = [
  {
    image: strategyImg,
    title: "Strategy",
    links: [
      { name: "Content Strategy", path: "/services/content-strategy" },
      { name: "Search Engine Optimization", path: "/services/seo" },
      { name: "Social Media Marketing", path: "/services/social-media" },
      { name: "Creative Campaign", path: "/services/campaign" }
    ]
  },
  {
    image: designImg,
    title: "Design",
    links: [
      { name: "Brand Identity & Design", path: "/services/branding" },
      { name: "Website Design", path: "/services/web-design" },
      { name: "UI/UX Design", path: "/services/uiux" },
      { name: "Illustration", path: "/services/illustration" }
    ]
  },
  {
    image: devImg,
    title: "Development",
    links: [
      { name: "Website Development", path: "/services/web-dev" },
      { name: "Mobile App Development", path: "/services/mobile-dev" },
      { name: "E-commerce Web Development", path: "/services/ecommerce" },
      { name: "WordPress Development", path: "/services/wordpress" },
      { name: "Technology Consulting", path: "/services/consulting" }
    ]
  }
];

export default servicesData;
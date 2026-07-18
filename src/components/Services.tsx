import React,{useState} from "react";
import "./Styles.css";

interface IServiceProps {}

const services = [
    {
        "id":"Technology Solutions",
        "image":"https://img.magnific.com/premium-photo/it-solutions-your-fingertips-hand-interacts-with-holographic-interface-showcasing-it-service_160896-870.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        "id":"Business Consulting",
        "image":"https://img.magnific.com/premium-photo/business-consulting-services_160896-871.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        "id":"Healthcare Services",
        "image":"https://img.magnific.com/premium-photo/healthcare-services_160896-872.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        "id":"Digital Marketing",
        "image":"https://img.magnific.com/premium-photo/digital-marketing-services_160896-873.jpg?semt=ais_hybrid&w=740&q=80"
    }
];

const technologySolutions = [
    "Software Development",
    "Web & Mobile App Development",
    "AI Solutions",
    "Cloud",
    "Cyber Security",
    "UI/UX Design",
    "QA & Software Testing",
    "IT Infrastructure Management",
    "Managed IT Services",
    "Devops Services",
    "Custom Software Development",
    "Software Product Development",
    "Software Maintenance & Support",
]

const businessConsulting = [
    "Staffing",
    "HR Solutions",
    "Payroll",
    "Project Management",
    "Consulting Services",
    "Permanent Recruitment",
    "Contract Staffing",
    "Executive Search",
    "Recruitment Process Outsourcing",
    "Business Strategy",
    "Training & Development",
    "Vendor Management",
    "Process Outsourcing",
]

const healthcareServices = [
    "Medical coding",
    "Medical billing",
    "Revenue cycle management",
    "Medical transcription",
    "Healthcare Staffing",
    "Healthcare IT Solutions",
    "Healthcare Analytics",
    "HIPAA & Compliance Services",
    "AI-Powered Healthcare Solutions",
]

const digitalServices = [
    "Digital Marketing",
    "Branding & Identity Design",
    "Search Engine Optimization (SEO)",
    "Search Engine Marketing (SEM)",
    "Performance Marketing",
    "Email Marketing",
    "Content Marketing",
    "E-commerce Solutions",
    "Website Maintenance & Support",
    "Social Media Marketing",
    "Conversion Rate Optimization (CRO)",
    "Marketing Optimization",
    "Analytics & Performance Reporting",
]

// const technologySolutionsFn = () => {
//     return(
//         <p>
//             {technologySolutions.map((solution, index) => (
//                 <p key={index}>{solution}</p>
//             ))}
//         </p>
//     )
// }

// const digitalServicesFn = () => {
//     return(
//         <ul>
//             {digitalServices.map((service, index) => (
//                 <li key={index}>{service}</li>
//             ))}
//         </ul>
//     )
// }

// const businessConsultingFn = () => {
//     return(
//         <ul>
//             {businessConsulting.map((consulting, index) => (
//                 <li key={index}>{consulting}</li>
//             ))}
//         </ul>
//     )
// }

// const healthcareServicesFn = () => {
//     return(
//         <ul>
//             {healthcareServices.map((service, index) => (
//                 <li key={index}>{service}</li>
//             ))}
//         </ul>
//     )
// }

const serviceDetails: Record<string, string[]> = {
    "Technology Solutions": technologySolutions,
    "Business Consulting": businessConsulting,
    "Healthcare Services": healthcareServices,
    "Digital Marketing": digitalServices,
};

const renderServiceDetails = (serviceId: string, showAllServices: boolean) => {
    if (!showAllServices) return null;

    const details = serviceDetails[serviceId];
    if (!details?.length) return null;

    return (
        <ul className="service-detail-list">
            {details.map((item, index) => (
                <li key={`${serviceId}-${index}`}>{item}</li>
            ))}
        </ul>
    );
};

const ourServices = (showAllServices: boolean) => {
    return (
        <div className="services-grid">
            {services.map((service) => (
                <article key={service.id} className="service-card">
                    <div className="service-image-container">
                        <img className="service-image" src={service.image} alt={service.id} />
                    </div>
                    <h3 className="service-card-title">{service.id}</h3>
                    {renderServiceDetails(service.id, showAllServices)}
                </article>
            ))}
        </div>
    );
};

const Services = ({}: IServiceProps) => {
    const [is_services_open, setIsServicesOpen] = useState(false);
    const [show_all_services, setShowAllServices] = useState(false);

    return (
        <section className="services-section">
            <div className="services-header">
                <div>
                    <h2>Our Services</h2>
                    <p className="services-description">
                        Explore expert solutions for technology, business consulting, healthcare, and digital marketing.
                    </p>
                </div>

                <div className="services-controls">
                    <button
                        className="services-button primary"
                        onClick={() => setIsServicesOpen(!is_services_open)}
                    >
                        {is_services_open ? "Hide Services" : "Show Services"}
                    </button>
                    <button
                        className="services-button secondary"
                        onClick={() => setShowAllServices(!show_all_services)}
                        disabled={!is_services_open}
                    >
                        {show_all_services ? "Hide Details" : "Show Details"}
                    </button>
                </div>
            </div>

            {is_services_open && ourServices(show_all_services)}
        </section>
    );
};

export default Services;
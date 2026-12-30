import {Link as RouterLink } from "react-router-dom";
function SectionHeading({label, title, linkText, linkTo}) {
    return (
        <div className="section-heading">
            <div>
                <p className="section-label">{label}</p>
                <h2>{title}</h2>
            </div>
            {linkText && <RouterLink to={linkTo}>{linkText}</RouterLink>}
        </div>
    );
}

export default SectionHeading;
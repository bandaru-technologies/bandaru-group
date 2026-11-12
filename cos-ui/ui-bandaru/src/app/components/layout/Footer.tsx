// layout/Footer.tsx
'use client'
import { useState } from 'react';
import ToggleSwitch from './../toggleSwitch/toggleSwitch';

type Props = {
  dictionary: any;
};

const footerData = {
  "footer": {
    showLinkFarm: false,
    "columns": [
      {
        "title": "eCommerce",
        "links": [
          { "label": "Products", "url": "/products", "target": "_blank" },
          { "label": "Orders", "url": "/orders", "target": "_blank" },
          { "label": "Details", "url": "/#", "target": "_blank" },
          { "label": "Changelog", "url": "/#", "target": "_blank" }
        ]
      },
      {
        "title": "Company",
        "links": [
          { "label": "About Us", "url": "/about", "target": "_blank" },
          { "label": "Careers", "url": "/careers", "target": "_blank" },
          { "label": "Press Kit", "url": "/press", "target": "_blank" },
          { "label": "Blog", "url": "/blog", "target": "_blank" }
        ]
      },
      {
        "title": "Support",
        "links": [
          { "label": "Help Center", "url": "/help", "target": "_blank" },
          { "label": "Contact Us", "url": "/contact", "target": "_blank" },
          { "label": "Community Forum", "url": "/forum", "target": "_blank" }
        ]
      }
    ],
    "copyright": "© 2026 Company Name. All rights reserved.",
  }
}


export default function Footer({
  dictionary,
}: Props) {
  const [isLinkFarmVisible, setLinkFarmVisible] = useState(false);

  return (
    <footer className="footer">
      <div className="footer-info">
        <div className="footer-left">
          <span>
            © {new Date().getFullYear()} My Application.{' '}
            {dictionary.footer.copyright}
          </span>
        </div>

        <ToggleSwitch
          isLinkFarmVisible={isLinkFarmVisible} 
          setLinkFarmVisible={setLinkFarmVisible} 
         />

        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact</a>
        </div>
      </div>

{/* Showing the Link Farm */}
      <div className="footer-linkFarm">
{/* Container for the link columns */}
      {(isLinkFarmVisible || footerData.footer.showLinkFarm) && <div className="linkFarm">
        {footerData.footer.columns.map((column, colIndex) => (
          <div className="linkFarmCols" key={colIndex} >
            <h3 className="colHdr">
              {column.title}
            </h3>
            <ul className="colWrapper">
              {column.links.map((link, linkIndex) => (
                <li key={linkIndex} className="linkHolder">
                  <a 
                    href={link.url} 
                    target={link.target} 
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>}
      </div>

    </footer>
  );
}

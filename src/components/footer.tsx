import React from "react";
import { Link } from "react-router-dom";
import { Container } from "@/components/container";
import { Facebook, Instagram, Linkedin, Twitter} from "lucide-react";
import { MainRoutes } from "@/lib/helpers";

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  hoverColor: string;
}

const SocialLink: React.FC<SocialLinkProps> = ({ href, icon, hoverColor }) =>
{
  return (
    <a 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`hover:${hoverColor}`}
    >
      {icon}
    </a>
  );
};

interface FooterLinkProps {
  to: string;
  children: React.ReactNode;
}

const FooterLink: React.FC<FooterLinkProps> = ({ to, children }) => {
  return (
    <li>
      <Link 
      to={to}
      className="hover:underline text-gray-300 hover:text-gray-100"
      /> 
      {children}

    </li>
  );
};

export const Footer = () => {
  return (
    <div className="w-full bg-black text-gray-300 hover:text-gray-100 py-5 mt-2">
    <Container>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/*First column links*/}
        <div>
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {MainRoutes.map((route) => (
              <FooterLink key={route.href} to={route.href}>
                {route.label}
              </FooterLink>

            ))}

          </ul>
        </div>
        {/*second column: about us */}
        <div>
          <h3 className="font-bold text-lg mb-4">
            About Us

          </h3>
          <p>
            we are commited to helping your full potential with AI-powered tools. Our platform offers
            a wide ange of resources to improve your interview skills and chances of success.                                         
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Services</h3>
          <ul>
            <FooterLink to="/services/interview-prep">
            Interview Preparation
            </FooterLink>
            <FooterLink to="/services/Career-coaching">
            Career Coaching
            </FooterLink>
            <FooterLink to="/services/resume-building">
            Resume Building
            </FooterLink>

          </ul>
        </div>

        {/*Fourth Column:Address and Social Media*/}
        <div>
          <h3 className="font-bold text-lg mb-4">Contact Us</h3>
          <p className="mb-4">123 AI Street, Tech City, 12345</p>
          <div className="flex gap-4">
            <SocialLink href="https://facebook.com"
            icon={<Facebook size={24} />}
            hoverColor="text-blue-500"
            />

            <SocialLink href="https://twitter.com"
            icon={<Twitter size={24} />}
            hoverColor="text-blue-500"
            />

            <SocialLink href="https://instagram.com"
            icon={<Instagram size={24} />}
            hoverColor="text-blue-500"
            />

            <SocialLink href="https://linkedin.com"
            icon={<Linkedin size={24} />}
            hoverColor="text-blue-500"
            />
          </div>
        </div>

      </div>

    </Container>
    </div>
  )
}
export default Footer;
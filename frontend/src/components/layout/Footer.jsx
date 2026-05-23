import { 
  PhoneIcon, 
  MapPinIcon,
  EnvelopeIcon
} from '@heroicons/react/24/solid';

export default function Footer() {
  const supportInfo = {
    phone: {
      hours: "7 Days a week from 10 am to 8 pm",
      number: "01711742751"
    },
    location: {
      title: "Store Locator",
      link: "Find Our Stores"
    }
  };

  const aboutLinks = [
    { name: "About us", href: "#" },
    { name: "Our Story", href: "#" },
    { name: "Refund Policy", href: "#" }
  ];

  const categories = [
    { name: "Oil", href: "#" },
    { name: "Rice", href: "#" },
    { name: "Spices", href: "#" },
    { name: "Tea", href: "#" },
    { name: "Sugar", href: "#" },
    { name: "Pulses", href: "#" },
    { name: "Flour", href: "#" }
  ];

  const accountLinks = [
    { name: "Log In", href: "#" },
    { name: "Register", href: "#" }
  ];

  const companyInfo = {
    name: "Faizan Consumer",
    address: "Faizan Bhaban, Near Charmonai Madrasha, Charmonai, Barishal",
    mobile: "01886018098",
    email: "faizanconsumer@gmail.com"
  };

  const socialLinks = [
    { 
      name: "WhatsApp", 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
        </svg>
      ), 
      href: "#" 
    },
    { 
      name: "Facebook", 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ), 
      href: "#" 
    },
    { 
      name: "Instagram", 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C8.396 0 7.989.013 7.041.048 6.094.082 5.48.204 4.955.388a5.426 5.426 0 0 0-1.962 1.277A5.392 5.392 0 0 0 1.716 3.627c-.184.526-.306 1.14-.34 2.087C1.341 6.662 1.328 7.069 1.328 10.69s.013 4.028.048 4.975c.034.947.156 1.561.34 2.087a5.392 5.392 0 0 0 1.277 1.962 5.426 5.426 0 0 0 1.962 1.277c.526.184 1.14.306 2.087.34.947.034 1.354.048 4.975.048s4.028-.014 4.975-.048c.947-.034 1.561-.156 2.087-.34a5.426 5.426 0 0 0 1.962-1.277 5.392 5.392 0 0 0 1.277-1.962c.184-.526.306-1.14.34-2.087.034-.947.048-1.354.048-4.975s-.014-4.028-.048-4.975c-.034-.947-.156-1.561-.34-2.087a5.392 5.392 0 0 0-1.277-1.962A5.426 5.426 0 0 0 18.982 1.7c-.526-.184-1.14-.306-2.087-.34C16.047.013 15.64 0 12.017 0zM12.017 2.17c3.578 0 4.004.014 5.418.048.847.034 1.307.156 1.613.26.405.158.694.347.998.652.305.304.494.593.652.998.104.306.226.766.26 1.613.034 1.414.048 1.84.048 5.418s-.014 4.004-.048 5.418c-.034.847-.156 1.307-.26 1.613a2.69 2.69 0 0 1-.652.998 2.69 2.69 0 0 1-.998.652c-.306.104-.766.226-1.613.26-1.414.034-1.84.048-5.418.048s-4.004-.014-5.418-.048c-.847-.034-1.307-.156-1.613-.26a2.69 2.69 0 0 1-.998-.652 2.69 2.69 0 0 1-.652-.998c-.104-.306-.226-.766-.26-1.613-.034-1.414-.048-1.84-.048-5.418s.014-4.004.048-5.418c.034-.847.156-1.307.26-1.613.158-.405.347-.694.652-.998.304-.305.593-.494.998-.652.306-.104.766-.226 1.613-.26 1.414-.034 1.84-.048 5.418-.048zm0 3.69a6.125 6.125 0 1 0 0 12.25 6.125 6.125 0 0 0 0-12.25zm0 10.08a3.955 3.955 0 1 1 0-7.91 3.955 3.955 0 0 1 0 7.91zm7.782-10.32a1.43 1.43 0 1 1-2.86 0 1.43 1.43 0 0 1 2.86 0z"/>
        </svg>
      ), 
      href: "#" 
    },
    { 
      name: "YouTube", 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ), 
      href: "#" 
    }
  ];

  return (
    <footer className="bg-[#FF6600] text-white relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/background.jpg)',
          backgroundRepeat: 'repeat'
        }}
      ></div>
      
      <div className="mx-[10%] py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[18%_1fr_1fr_1fr_1fr] gap-8">
          
          {/* Support Section */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-white tracking-wide">SUPPORT</h3>
            
            <div className="space-y-3">
              <div className="border-2 border-white/20 rounded-full px-4 py-3 transition-all duration-300 hover:border-white/50 cursor-pointer w-full">
                <div className="flex items-center space-x-3">
                  <PhoneIcon className="h-4 w-4 text-white flex-shrink-0" />
                  <div className="w-px h-6 bg-white/30"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/80 text-xs whitespace-nowrap overflow-hidden text-ellipsis">{supportInfo.phone.hours}</p>
                    <a href={`tel:${supportInfo.phone.number}`} className="text-white font-medium text-base whitespace-nowrap">
                      {supportInfo.phone.number}
                    </a>
                  </div>
                </div>
              </div>
               
              <div className="border-2 border-white/20 rounded-full px-4 py-3 transition-all duration-300 hover:border-white/50 cursor-pointer w-full">
                <div className="flex items-center space-x-3">
                  <MapPinIcon className="h-4 w-4 text-white flex-shrink-0" />
                  <div className="w-px h-6 bg-white/30"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/80 text-xs whitespace-nowrap overflow-hidden text-ellipsis">{supportInfo.location.title}</p>
                    <a href="#" className="text-white font-medium text-sm whitespace-nowrap">
                      {supportInfo.location.link}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* About Us Section */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-white tracking-wide">ABOUT US</h3>
            <ul className="space-y-3">
              {aboutLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/80 hover:text-white transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Section */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-white tracking-wide">CATEGORIES</h3>
            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category.name}>
                  <a href={category.href} className="text-white/80 hover:text-white transition-colors duration-200">
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* My Account Section */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-white tracking-wide">MY ACCOUNT</h3>
            <ul className="space-y-3">
              {accountLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/80 hover:text-white transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Connected Section */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-white tracking-wide">STAY CONNECTED</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-white font-medium mb-2">{companyInfo.name}</h4>
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  {companyInfo.address}
                </p>
              </div>
              
              <div>
                <p className="text-white/80 text-sm mb-1">Mobile No:</p>
                <a href={`tel:${companyInfo.mobile}`} className="text-white font-medium">
                  {companyInfo.mobile}
                </a>
              </div>
              
              <div>
                <p className="text-white/80 text-sm mb-1">Email:</p>
                <a href={`mailto:${companyInfo.email}`} className="text-white font-medium break-all">
                  {companyInfo.email}
                </a>
              </div>
              
              <div className="flex space-x-3 pt-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors duration-200 text-white"
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

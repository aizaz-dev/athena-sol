"use client";
import React from "react";
import "./Header.scss";
import {
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { Popover } from "@headlessui/react";


const products = [
  {
    name: "Web Development",
    description: "web solutions",
    href: "/services/web-development",
  },
  {
    name: "Customized AI Chatbot Development Services",
    description: "Extend your functionality",
    href: "/services/customized-ai-chatbot-development",
  },
  {
    name: "Custom Software Development",
    description: "Tailor-made software",
    href: "/services/custom-software-development",
  },
  {
    name: "Browser Extension Development",
    description: "Automate your tasks",
    href: "/services/browser-extension-development",
  },
  {
    name: "Chromium-Based Browser Development",
    description: "Integrate third-party tools",
    href: "/services/chromium-based-browser-development",
  },
  {
    name: "Convert Figma to Next.js",
    description: "Design to code conversion",
    href: "/services/convert-figma-to-nextjs",
  },
  {
    name: "Mobile App Development",
    description: "iOS and Android apps",
    href: "/services/mobile-app-development",
  },
  {
    name: "Consultation and Training",
    description: "Expert guidance",
    href: "/services/consultation-and-training",
  },
];

export default function Header() {

  return (
    <>
      <header className="header-main">
        <nav className="nav-container" aria-label="Global">
          <div className="nav-brand">
            <Link className="brand-title" href="/">
              ATHENA SOLS
            </Link>
          </div>
          


          {/* Desktop Navigation */}
          <div className="desktop-nav">
            <Popover className="nav-dropdown">
              <Popover.Button className="dropdown-trigger">
                <Link className="nav-link" href="/services">
                  Services
                </Link>
                <ChevronDownIcon
                  aria-hidden="true"
                  className="dropdown-icon"
                />
              </Popover.Button>

              <Popover.Panel className="dropdown-panel">
                <div className="dropdown-content">
                  {products.map((item) => (
                    <div key={item.name} className="dropdown-item">
                      <div className="item-content">
                        <Link href={item.href} className="item-link">
                          {item.name}
                          <span className="item-overlay" />
                        </Link>
                        <p className="item-description">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Popover.Panel>
            </Popover>
            
            <Link className="nav-link" href="/solution">
              Solutions
            </Link>
            <Link className="nav-link" href="/industries">
              Industries
            </Link>
            <Link className="nav-link" href="/portfolio">
              Portfolio
            </Link>
            <Link className="nav-link" href="/company">
              Company
            </Link>
            <Link className="nav-link" href="/resourse">
              Resources
            </Link>
            <Link className="nav-cta-button" href="/contact">
              Contact
            </Link>
          </div>
        </nav>
      </header>


    </>
  );
}

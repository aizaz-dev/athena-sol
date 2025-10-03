"use client"
import React, { useEffect } from "react";
import "../../Solutions/AugmentITteam/Augemnt.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";

function Augment() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);

  return (
    <div className="main_Augment">
      <div className="Augment-headings">
        <div className="Augment-text" data-aos="fade-up">
          <h1>Augment your IT team with Athena Solutions </h1>
          <p>
            Need skilled software teams to fill talent gaps? Our IT Staff
            Augmentation offers ready-to-go AI teams for your business needs..
          </p>
          <Link href="/contact">
          <button className="Augment_btn">Let&apos;s Connect</button>          
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Augment;

import React from 'react'
import Team_1 from '/public/irfan-malik-1.webp';
import Team_2 from '/public/team-3.webp';
import Team_3 from '/public/team-6.webp'
import '../Components/OurTeam.scss'

function OurTeam() {
  return (
    <div>
        <div className="main-conainer">
            <h2>Meet Our Management Team</h2>
            <div className="team">
                <div className="card">
                    <img src={Team_1} alt="" />
                    <div className="card-text">
                        <h6>Irfan Malik</h6>
                        <p>Founder & Seo</p>
                    </div>
                </div>
                <div className="card">
                    <img src={Team_2} alt="" />
                    <div className="card-text">
                        <h6>Irfan Malik</h6>
                        <p>Founder & Seo</p>
                    </div>
                </div>
                <div className="card">
                    <img src={Team_3} alt="" />
                    <div className="card-text">
                        <h6>Irfan Malik</h6>
                        <p>Founder & Seo</p>
                    </div>
                </div>

            </div>
        </div>
    </div>
  )
}

export default OurTeam
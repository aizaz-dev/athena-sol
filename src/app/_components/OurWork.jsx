import React from 'react';
import './OurWork.scss';
import ourwork_1 from '/industry-Specialists/software-world.webp';
import ourwork_2 from '/industry-Specialists/our_work.webp';
import ourwork_3 from '/industry-Specialists/our_work2.webp';

function OurWork() {
  return (
    <div>
        <div className="main_container">
            <div className="ourWork">
                <div className="text-box">
              <h4>Industry Specialists Commend Our Work</h4>
              <p>Various platforms acknowledge our work and recognize the value of our contributions to the field.</p>

                </div>
                <div className="img-box">
                <img src={ourwork_1} alt="" />
                <img src={ourwork_2} alt="" />
                <img src={ourwork_3} alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default OurWork
import React from 'react';
import '../../ContactUs/Card/Concard.scss'

function Concard() {
   const  ContactData = [
        {
            id : 1 ,
            ContactImg: '/UAE.jpg',
            countryName: 'UAE',
            CountryAdres: 'Business Center 1, M Floor, The Meydan Hotel, Nad, Al Sheba, Dubai',
            CountryCon: '+971-568-136-243'
        },
        {
            id : 2 ,
            ContactImg: '/Pak.jpg',
            countryName: 'Pak',
            CountryAdres: 'Building # 15, Civic Centre Block D 2 Phase 1, Johar Town, Lahore',
            CountryCon: '+971-568-136-243'
        },
        {
            id : 3 ,
            ContactImg: 'Usa.jpg',
            countryName: 'USA',
            CountryAdres: '30 N Gould St Suite R, Sheridan, WY 82801, United States',
            CountryCon: '+971-568-136-243'
        },
        {
            id : 4 ,
            ContactImg: 'UK.jpg',
            countryName: 'UK',
            CountryAdres: '108 Cross Deep, Twickenham TW1 4RB,United Kingdom',
            CountryCon: '+971-568-136-243'
        }
    ]
    return (
        <div className='bg-color'>
        <div className='contact_card-container'>
            <div className="contact_card">
                {
                    ContactData.map((item)=>{
                       return <div key={item.id} className="cards">
                            <div className="countries">
                                <img src={item.ContactImg} alt="" />
                                <span className='country_name'>{item.countryName}</span>
                            </div>
                            <p className='country_adress'>{item.CountryAdres} <br /><span className='country-ph'>{item.CountryCon}</span></p>

                        </div>
                    })
                }
            </div>
        </div>
        </div>
    )
}

export default Concard
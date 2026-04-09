import Image from 'next/image';
import React from 'react';

const AboutPage = () => {
    return (
        <div>
            <h2>Thsi is About Page</h2>
            <Image width='500' height='300' src='/don.png' alt='don pik'></Image>
            
        </div>
    );
};

export default AboutPage;
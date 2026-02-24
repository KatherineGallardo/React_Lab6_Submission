import React from 'react';

const Footer = () => {
    //set equal to my company date
    const companyName = 'CodeCraft Labs';

    //get Date
    const date = new Date();
    
    //from the Date get the year 
    const year = date.getFullYear();

    // what do you want the header function to do?
    return (
        <footer>
            <p>&copy; {`${year} ${companyName}. All rights reserved.`} </p>
        </footer>
    );
    
};

export default Footer;


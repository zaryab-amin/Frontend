import React from 'react';
import { Link } from 'react-router-dom';
import "./style.css"

const NotFound: React.FC = () => {
    return (
        <div className="not-found-container">
            <h1 className='font-bold'>404</h1>
            <p className='font-semi-bold text-gray-600'>Page Not Found</p>
            <Link to="/" className='!text-[14px]'>Go Home</Link>
        </div>
    );
};

export default NotFound;

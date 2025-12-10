import React, { useState, useEffect } from 'react';
import "./css/Loader.css";
export default function Loader() {

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const delay = 1000; // Durée de chargement simulée en millisecondes

        setTimeout(() => {
            setIsLoading(false); // Fin du chargement
        }, delay);
    }, []);


    return (
        <div>
            {isLoading ? (
                <div className="spinner-container">
                    <div className="spinner"></div>
                </div>
            ) : (
                <div>
                    {/* Le reste de votre contenu */}
                </div>
            )}
        </div>
    )
}

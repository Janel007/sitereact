import React from 'react'
import {Outlet} from "react-router-dom";
import Navbar from "./Component/Navbar.jsx";
import Footer from "./Component/Footer.jsx";
import TopPage from "./Component/TopPage.jsx";

export default function Root() {

    return (
        <div>
            <Navbar />
            <TopPage />
            <Outlet />
            <Footer />
        </div>
    );
}

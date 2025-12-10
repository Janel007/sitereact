import React from 'react'
import TopPage from "../Component/TopPage.jsx";
import Carousel1 from "../Component/Carousel1.jsx";
import Carousel2 from "../Component/Carousel2.jsx";
import Carousel3 from "../Component/Carousel3.jsx";
import Carousel4 from "../Component/Carousel4.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";
import Commentaire from "./Commentaire.jsx";

export default function Carte() {

    /*
    const config = {
        baseImageUrl: "https://example.com/images",
    };

    export default config;
     */

    const upup = () => {
        window.scrollTo(0, 0);
    };

    return (
        <>
            <TopPage />
            <Loader />
            <div className="container">
                <h1 className="display-4 mb-4"
                    style={{fontFamily: "Cambria", textAlign: "center", marginTop: "50px", textDecoration: "underline"}} >Les
                    délices du GreenFood</h1>

                <div className="container-fluid">
                    <div className="row d-flex py-5">
                        <div className="col-md-5 col-lg-5">
                            <div id="carouselExampleRide" className="carousel slide" data-bs-ride="false">
                                <div className="carousel-inner">
                                    <div className="carousel-item">
                                        <img src="image/Logo%205%20.jpeg" className="d-block w-100" style={{width: "100px", height: "450px"}} alt="..."/>
                                    </div>
                                    <div className="carousel-item">
                                        <img src="image/Logo%206.png" className="d-block w-100" style={{width: "100px", height: "450px"}} alt="..."/>
                                    </div>
                                    <div className="carousel-item">
                                        <img src="image/images%20(1).png" className="d-block w-100" style={{width: "100px", height: "450px"}} alt="..."/>
                                    </div>
                                    <div className="carousel-item active">
                                        <img src="image/Logo%204.jpeg" className="d-block w-100" style={{width: "100px", height: "450px"}} alt="..."/>
                                    </div>
                                </div>
                                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleRide"
                                        data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Previous</span>
                                </button>
                                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleRide"
                                        data-bs-slide="next">
                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Next</span>
                                </button>
                            </div>
                        </div>
                        <div className="col-md-7 col-lg-7" style={{overflowY: "scroll"}}>
                            <p className="fs-3 fw-light mb-4 pt-4 ps-4">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores
                                aut deserunt dolorum ducimus, ea earum eveniet id ipsum molestias mollitia nam, numquam placeat porro quaerat
                                quo sed sequi. Adipisci aspernatur et nostrum officia provident! Autem enim iusto nam pariatur
                                quam qui quis sit vitae? Adipisci consequatur consequuntur cupiditate debitis dicta, fugiat hic
                                mollitia nulla optio perferendis praesentium quidem quisquam repellat sed similique veritatis
                                voluptatem fystreb atembois dolor vel!</p>
                        </div>
                    </div>
                </div>

                <p style={{fontFamily:"Cambria", textAlign: "center", marginTop: "50px", textDecoration: "underline"}}
                    className="fs-1 shadow mt-3 p-2 text-center bg-dark-subtle" id="Nos entrees et apperitifs">Nos
                    entrées et appéritifs</p>

                <Carousel1 />

                <p className="fs-1 shadow mt-5 p-2 text-center bg-dark-subtle"
                    style={{fontFamily:"Cambria", textAlign: "center", marginTop: "50px", textDecoration: "underline"}}
                    id="Nos plats">Nos plats</p>

                <Carousel2 />

                <p className="fs-1 shadow mt-5 p-2 text-center bg-dark-subtle"
                    style={{fontFamily:"Cambria", textAlign: "center", marginTop: "50px", textDecoration: "underline"}}
                    id="Nos desserts"> Nos desserts</p>

                <Carousel3 />

                <p style={{fontFamily:"Cambria", textAlign: "center", marginTop: "50px", textDecoration: "underline"}}
                    id="Nos cocktails"
                    className="fs-1 shadow mt-3 p-2 text-center bg-dark-subtle">Nos Cocktails</p>

                <Carousel4 />
            </div>
            <div className="container">
                <p className="fs-1 fw-bold shadow mt-5 p-2 text-center bg-dark-subtle marge">Notre Priorité</p>
                <div className="row column-gap-5 row-gap-5 justify-content-around mb-5">
                    <div className="card text-bg-light mb-4 col-md-6 col-lg-3 rotating-element1"
                        style={{backgroundImage: "url('image/Logo 2.png')", backgroundSize: "cover"}}>
                        <div className="card-body">
                            <h5 className="card-title text-white fs-3">Vous Aidez</h5>
                            <p className="card-text text-white mt-3">Some quick example text to build on the card
                                title and make up the bulk of the card's content.</p>
                        </div>
                    </div>
                    <div className="card text-bg-light mb-4 col-md-6 col-lg-3 rotating-element2"
                        style={{backgroundImage: "url('image/Logo 3.png')", backgroundSize: "cover"}}>
                        <div className="card-body">
                            <h5 className="card-title text-white fs-3">Vous satisfaire</h5>
                            <p className="card-text text-white mt-3">Some quick example text to build on the card
                                title and make up the bulk of the card's content.</p>
                        </div>
                    </div>
                    <div className="card text-bg-light mb-4 col-md-6 col-lg-3 rotating-element3"
                        style={{backgroundImage: "url('../../public/image2/b9bb1c8954d14a0197f7aa350ed2a651.png')", backgroundSize: "cover"}}>
                        <div className="card-body">
                            <h5 className="card-title text-white fs-3">Vous faire plaisir</h5>
                            <p className="card-text text-white mt-3">Some quick example text to build on the card
                                title and make up the bulk of the card's content.</p>
                        </div>
                    </div>
                </div>
            </div>
            <p className="text-end text-danger display-5 my-3 me-4">Bonne Dégustation !!!</p>

            <button className="btn" onClick={upup}>
                <img src="image/up.png" className="upgo" alt="..."/>
            </button>
        </>
    )
}


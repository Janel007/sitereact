import React from 'react'

export default function Reservation() {
    return (
        <>
            <button className="btn btn-success" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" >Réservez</button>
            <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
                <div className="offcanvas-header">
                    <h3 className="offcanvas-title" id="offcanvasRightLabel">RESERVATION</h3>

                </div>
                <div className="offcanvas-body">
                    <div className="row">
                        <div className="mb-3" style={{backgroundColor: "darkgreen"}}>
                            <h3 className="text-center text-light mb-5 mt-3"
                            >Réservez Maintenant !</h3>
                            <p className="text-center fs-5 mb-5"
                               style={{backgroundColor: "gray", color: "white", height: "35px"}}>~ Entrez-vos
                                informations ~</p>

                            <form className="row g-3">
                                <div className="row g-3 mb-2">
                                    <div className="col">
                                        <label htmlFor="inputNom" className="form-label text-light"> Nom</label>
                                        <input type="text" className="form-control bg-transparent text-light"
                                               id="inputNom" placeholder=" Votre nom" required/>
                                    </div>
                                    <div className="col">
                                        <label htmlFor="inputEmail" className="form-label text-light">Email</label>
                                        <input type="email" className="form-control bg-transparent text-light"
                                               id="inputEmail" placeholder=" Votre nom" required/>
                                    </div>
                                </div>
                                <div className="row g-3 mb-2">
                                    <div className="col">
                                        <label htmlFor="inputEmail" className="form-label text-light">Commande</label>
                                        <input type="email" className="form-control bg-transparent text-light"
                                               id="inputEmail" placeholder="Votre Commande" required/>
                                    </div>
                                </div>
                                <div className="row g-3 mb-2">
                                    <div className="col">
                                        <label className="form-label text-light"> Nombre de personne</label>
                                        <select className="form-select bg-black bg-transparent"
                                                aria-label="Nombre de personne" required>
                                            <option selected className=" bg-transparent">Nombre de personne</option>
                                            <option value="1">1</option>
                                            <option value="2">2</option>
                                            <option value="3">3</option>
                                            <option value="4">4</option>
                                            <option value="5">5</option>
                                            <option value="6">6</option>
                                            <option value="7">7</option>
                                            <option value="8">8</option>
                                            <option value="9">9</option>
                                            <option value="Plus">Plus</option>
                                        </select>
                                    </div>
                                    <div className="col">
                                        <label htmlFor="numero" className="form-label text-light"> Numero</label>
                                        <input type="tel" className="form-control bg-transparent text-light"
                                               placeholder="Votre numero" id="numero" required/>
                                    </div>

                                </div>
                                <div className="row g-3 mb-2">
                                    <div className="col">
                                        <label htmlFor="inputZip" className="form-label text-light">Choisir une
                                            date</label>
                                        <input id="inputZip" type="date"
                                               className="form-control bg-transparent text-light" placeholder="date"
                                               required/>
                                    </div>
                                    <div>
                                        <label htmlFor="heure" className="form-label text-light"> une heure</label>
                                        <input type="time" id="heure" className="form-control bg-transparent text-light"
                                               placeholder="heure" aria-label="heure" required/>
                                    </div>
                                    <label htmlFor="paiement" className="form-label text-light">Mode de paiement :</label>
                                    <select id="paiement" className="form-select bg-transparent"
                                            aria-label="Nombre de personne" required>
                                        <option selected className=" bg-transparent">Aucun</option>
                                        <option value="1">Carte banquaire</option>
                                        <option value="2">Cash</option>
                                        <option value="3">Chèque</option>
                                        <option value="1">Bitcoïn</option>
                                        <option value="2">Orange money</option>
                                        <option value="3">Mtn Mobile money</option>
                                        <option value="1">Autres</option>

                                    </select>
                                </div>

                                <button type="submit" className="btn btn-outline-primary text-light w-50 ms-2 mb-3">Réserver
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

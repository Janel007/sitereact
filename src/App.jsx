import React from 'react'
import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";
import Root from "./Root.jsx";
import ErrorPage from "./Pages/ErrorPage.jsx";
import Accueil from "./Pages/Accueil.jsx";
import Carte from "./Pages/Carte.jsx";
import Blog from "./Pages/Blog.jsx";
import Reservation from "./Pages/Reservation.jsx";
import Actualites from "./Pages/Actualites.jsx";
import Inscription2 from "./Pages/Inscription2.jsx";
import Recettes from "./Pages/Recettes.jsx";
import Blog2 from "./Pages/Blog2.jsx";
import ProduitItem from "./Pages/ProduitItem.jsx";
import ProduitItem2 from "./Pages/ProduitItem2.jsx";
import ProduitItem3 from "./Pages/ProduitItem3.jsx";
import Panier from "./Pages/Panier.jsx";
import Blog3 from "./Pages/Blog3.jsx";
import Detailsrecette from "./Pages/Detailsrecette.jsx";
import Detailsrecette2 from "./Pages/Detailsrecette2.jsx";
import Detailsrecette3 from "./Pages/Detailsrecette3.jsx";
import Detailsrecette4 from "./Pages/Detailsrecette4.jsx";
import Connexion from "./Pages/Connexion.jsx";


export default function App() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Root />,
            errorElement: <ErrorPage />,
            children: [
                {
                    path: "",
                    element: <Accueil />,
                },
                {
                    path: "Carte",
                    element: <Carte />,
                },
                {
                    path: "Blog",
                    element: <Blog />
                },
                {
                    path: "Blog2",
                    element: <Blog2 />,
                },
                {
                    path: "Blog3",
                    element: <Blog3 />,
                },
                {
                    path: "Reservation",
                    element: <Reservation />,
                },
                {
                    path: "Actualites",
                    element: <Actualites />,
                },
                {
                    path: "Inscription2",
                    element: <Inscription2 />,
                },
                {
                    path: "Connexion",
                    element: <Connexion />,
                },
                {
                    path: "Recettes",
                    element: <Recettes />,
                },
                {
                    path: "Panier",
                    element: <Panier />,
                },
                {
                    path: "produit/:id",
                    element: <ProduitItem/>,
                },
                {
                    path: "produit2/:id",
                    element: <ProduitItem2/>,
                },
                {
                    path: "produit3/:id",
                    element: <ProduitItem3/>,
                },
                {
                    path: "Detailsrecette",
                    element: <Detailsrecette/>,
                },
                {
                    path: "Detailsrecette2",
                    element: <Detailsrecette2/>,
                },
                {
                    path: "Detailsrecette3",
                    element: <Detailsrecette3/>,
                },
                {
                    path: "Detailsrecette4",
                    element: <Detailsrecette4/>,
                }
            ],
        },
    ]);

    return (
        <RouterProvider router={router} />
    )
}

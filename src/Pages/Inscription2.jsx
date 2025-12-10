import React, {useState} from 'react'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import {json, Link} from "react-router-dom";
import Connexion from "./Connexion.jsx";
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";


const schema = yup
    .object({
        nom:yup.string().required('ce champ en obligatoire'),

        email : yup.string().required('ce champ est obligatoire')
            .matches(/^[\w\.-]+@[\w\.-]+\.\w+$/,'entrer email une valide') ,

        password: yup.string().required('ce champ est obligatoire')
            .max(12, 'maximum 12 caracteres'),

    })
    .required()

export default function Inscription2() {

    const [successMessage, setSuccessMessage] = useState("");

    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm({
        resolver: yupResolver(schema),
    })

    const [load, setLoad] = useState(false);


        const onSubmit = (data) => {

            // Manipulation des données du formulaire

            reset(); /* ceci me permet de reinitialiser le formulaire*/

            // Récupérer les enregistrements précédents depuis le localStorage
            const storedData = localStorage.getItem('registrationData');
            const previousRecords = storedData ? JSON.parse(storedData) : [];

            // Ajouter le nouvel enregistrement aux enregistrements précédents
            const newRecords = [...previousRecords, data];

            // Stocker les enregistrements dans le localStorage
            localStorage.setItem('registrationData', JSON.stringify(newRecords));
            localStorage.setItem('user',json.s)

            const userName = data.nom;

            const message = `Merci ${userName}, pour votre enregistrement sur notre site!`;

            setSuccessMessage(message);
        }
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit1 = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                const data = await response.json();
                console.log('User registered:', data);
                alert('Inscription réussie');
            } else {
                alert('Erreur lors de l\'inscription');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Erreur lors de l\'inscription');
        }
    };

    return (
        <>
            <TopPage />
            <Loader />
            <main className="container-fluid">
                <h1 className="text-center">Créer Un Compte ...</h1>
                <div className="container bg-success-subtle mt-3 mb-5 rounded-5">
                    <div className="row">
                        <div className="col-lg-5 col-md-5 d-flex align-items-center">
                            <div style={{margin:'20%'}}>
                                <h4  style={{fontFamily:'lobster,sans-serif',color:'black',textAlign:'center'}}>GreenFood</h4>
                                <h1 className='pt-2' style={{fontFamily:'roboto,sans-serif',color:'black',textAlign:'center'}}>BIENVENUE</h1>
                                <p className='pt-2' style={{fontFamily:'roboto,sans-serif',color:'black',textAlign:'center'}}>Sur la page d'inscription</p>
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-7">
                            <h4 style={{fontFamily: 'roboto,sans-serif', textAlign: 'center', color:'white'}} className='mt-3'>
                                Inscription
                            </h4>
                            <form onSubmit={handleSubmit1} style={{margin: '3%'}}>
                    <span>
                                <input {...register("nom")} type="text" className="form-control text-primary px-3" value={formData.username}  name="username"
                                       onChange={handleChange}
                                       style={{ height: '40px'}}
                                       placeholder="Entrez votre nom"
                                />
                            </span>
                                <p style={{color:'red'}}>{errors.email?.message}</p><br/>
                                <span>
                                <input {...register("email")} type="email" className="form-control text-primary px-3" name="email"
                                       value={formData.email}
                                       onChange={handleChange}
                                       style={{ height: '40px'}}
                                       placeholder='Entre votre email'/>
                            </span>
                                <p style={{color:'red'}}>{errors.email?.message}</p><br/>
                                <span>
                                <input {...register("password")} type="password" className="form-control text-primary px-3" name="password"
                                       value={formData.password}
                                       onChange={handleChange}
                                       style={{ height: '40px'}} placeholder='Mot de passe'/>
                           </span>
                                <p style={{color:'red'}}>{errors.email?.message}</p><br/>
                                <button className="btn btn-outline-success mt-3 mb-3" type="submit">S'inscrire
                                </button>
                                <Link to='/Connexion' className='mb-5 ms-5' style={{textDecoration:'underline'}}>Vous avez déja un compte </Link>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )

}


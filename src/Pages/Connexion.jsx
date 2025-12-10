 import React, {useState} from 'react'
import {Link, Outlet} from "react-router-dom";// Importez votre image
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import {toast} from "sonner";


const schema = yup
    .object({
        email : yup.string().required('ce champ est obligatoire')
            .matches(/^[\w\.-]+@[\w\.-]+\.\w+$/,'entrer email une valide') ,
        password: yup.string().required('ce champ est obligatoire')
            .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=])(?!.*\s).{8,}$/, 'elle doit contenir des caracteres,des minuscules et majuscules')
            .max(12, 'maximum 12 caracteres'),

    })
    .required()
export default function Connexion() {

    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })

    const onSubmit = (data) => {

        reset(); /* ceci me permet de reinitialiser le formulaire*/
        toast.success("Vous êtes connecté !");

        // Comparaison des informations d'identification avec celles stockées dans le localStorage
        const storedUsername = localStorage.getItem('email');
        const storedPassword = localStorage.getItem('password');

        if (data.email === storedUsername && data.password === storedPassword) {
            setIsAuthenticated(true);
            history.push('/');
        } else {
            setIsAuthenticated(false);
            // Gérer l'échec de l'authentification, afficher un message d'erreur, etc.
        }

    };

    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [welcomeMessage, setWelcomeMessage] = useState('');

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
            const response = await fetch('http://localhost:5000/users');
            const users = await response.json();

            const user = users.find(user => user.username === formData.username && user.password === formData.password);

            if (user) {
                setIsLoggedIn(true);
                setWelcomeMessage(`Bienvenue, ${user.username}!`);
            } else {
                alert('Nom d\'utilisateur ou mot de passe incorrect.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Erreur lors de la connexion.');
        }
    };

    return (
        <div>
            <header className="App-header">
                {!isLoggedIn ? (
                    <main className="container-fluid">
                        <h1 className="text-center">Connectez Vous ...</h1>
                        <div className="container bg-success-subtle mb-5 rounded-5">
                            <div className="row" style={{height:'20%'}}>
                                <div className="col-lg-6 col-md-6">
                                    <div style={{margin:'20%'}}>
                                        <h4  style={{fontFamily:'lobster,sans-serif',color:'black',textAlign:'center'}}>GreenFood</h4>
                                        <h1 className='pt-2' style={{fontFamily:'roboto,sans-serif',color:'black',textAlign:'center'}}>BIENVENUE</h1>
                                        <p className='pt-2' style={{fontFamily:'roboto,sans-serif',color:'black',textAlign:'center'}}>Sur l'espace de connexion</p>
                                    </div>
                                </div>
                                <div className="col-md-6 col-lg-6">

                                    <h4 style={{fontFamily:'roboto,sans-serif',textAlign:'center', color:'white'}} className='mt-5'>Connexion</h4>

                                    <form onSubmit={handleSubmit1} style={{margin:'10%'}}>
                           <span>
                                <input {...register("email")}type="text" className="form-control text-success px-3" name="username"
                                       value={formData.username}
                                       onChange={handleChange} style={{height:'40px'}} placeholder="Votre nom d'utilisateur..." />
                           </span>
                                        <p style={{color:'red'}}>{errors.email?.message}</p><br/>
                                        <span>
                                <input {...register("password")} type="password" className="form-control text-success px-3" name="password"
                                       value={formData.password}
                                       onChange={handleChange} style={{height:'40px'}} placeholder='Votre mot de passe...'/>
                           </span>
                                        <p style={{color:'red'}}>{errors.password?.message}</p><br/>
                                        <button className="btn btn-outline-success" type="submit">Connexion</button>
                                        <Link to='/inscription2' className='mb-5 ms-5' style={{textDecoration:'underline'}}>Vous n'avez pas encore de compte </Link>
                                    </form>


                                    <Outlet/>
                                </div>
                            </div>
                        </div>
                    </main>
                ):(
                    <div>{welcomeMessage}</div>
                )}
            </header>
        </div>
    )
}



import React from 'react'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import emailjs from '@emailjs/browser'
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";
import Connexion from "./Connexion.jsx";

const schema = yup
    .object({
        firstName: yup.string().required("ce champ est obligatoire"),
        email: yup.string().required("ce champ est obligatoire").email('Entrer un email valide'),
        password: yup.string().required("ce champ est obligatoire"),

    })
    .required()
export default function Inscription() {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })
    const onSubmit = (data) => {
        const templateParams = {
            firstName: data.firstName,
            email: data.email,
            password: data.password,

        };

        emailjs.send('service_qfy9sph', 'template_ewt92zg', templateParams,'cg1DaJpha8ZhXviPK')
            .then(function(response) {
                alert('SUCCESS!', response.status, response.text);
            }, function(error) {
                alert('FAILED...', error);
            });
    }


    return (
        <>
            <TopPage />
            <Loader />
            <main className="container  mt-3 mb-5">
                <h1 className="text-center">Créer un compte</h1>
                <div className="row">
                    <div className="d-block justify-content-center">
                        <form onSubmit={handleSubmit(onSubmit)} className="mx-auto">
                            <div className="mb-3">
                                <input  {...register("firstName")} type="text" className="form-control w-50" id="nom"placeholder="Entrez votre Nom..."/>
                                <span className='text-danger'>{errors.firstName?.message}</span>
                            </div>
                            <div className="mb-3">
                                <input  {...register("email")} type="email" className="form-control w-50" id="exampleFormControlInput1" placeholder="Entrez votre Email..."/>
                                <span className='text-danger'>{errors.email?.message}</span>
                            </div>

                            <div className="mb-3">
                                <input  {...register("password")} type="password" className="form-control w-50" id="exampleFormControlInput1" placeholder="Entrez votre mot de passe..."/>
                                <span className='text-danger'>{errors.password?.message}</span>
                            </div>

                            <button type="submit" className="btn btn-warning">Envoyer</button>
                        </form>
                    </div>
                </div>
            </main>

        </>
    )
}

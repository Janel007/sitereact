import * as yup from "yup";
import React, {useState} from "react";
import {yupResolver} from "@hookform/resolvers/yup";
import {useForm} from "react-hook-form";
import emailjs from "@emailjs/browser";
import {toast} from "sonner";
import {useStore} from "../../store.jsx";
import {FaMinus, FaPlus, FaTrashAlt} from "react-icons/fa";
import TopPage from "../Component/TopPage.jsx";
import Loader from "../Component/Loader.jsx";
import "../Component/css/Upup.css";


const schema = yup.object({
        firstName: yup.string().required("ce champ est obligatoire"),
        city: yup.string().required("ce champ est obligatoire")
            .min(5,'5 caractere minimun'),
        address: yup.string().required("ce champ est obligatoire et doit etre valide"),
        telephone: yup.string().required("ce champ est obligatoire")
            .matches(/^\+237\d{9}$/,'Entrer un numero valide'),
    })
    .required()

export default function Cart() {

    const [show, setShow] = useState(false);
    const [load, setLoad] = useState(false);

    const CARD = useStore((state) => state.CARD)
    const updateProduit = useStore((state) => state.updateProduit)
    const resetCARD = useStore((state) => state.resetCARD)

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm({
        resolver: yupResolver(schema),
    })
    const onSubmit = (data) => {
        setLoad(true)
        const templateParams = {
            nomClient:data.firstName,
            villeClient:data.city,
            addressClient:data.address,
            telClient:data.telephone,
        };

        emailjs.send('service_ba4edhs', 'template_3uzyvmi', templateParams,'cg1DaJpha8ZhXviPK').then(
            (response) => {
                setShow(false)
                reset()
                setLoad(false)
                resetCARD()
                toast.success('Merci pour votre achat, nous vous contacterons pour la livraison')

            },
            (error) => {
                console.log('FAILED...', error);
            },
        );
    }


    function delPro(id) {
        let update = CARD.filter(item=>item.id!==id)
        updateProduit(update)
    }

    function addQte(id) {

        let addQuantity = CARD.map((item)=>{
            return(item.id===id)?{
                ...item,
                qte: item.qte+1
            }:item
        })
        updateProduit(addQuantity)
    }

    function removeQte(id) {

        let qteProduit=CARD.find(item=>item.id===id)
        if (qteProduit.qte>1){
            let removeQuantity = CARD.map((item)=>{
                return(item.id===id)?{
                    ...item,
                    qte: item.qte-1
                }:item
            })
            updateProduit(removeQuantity)
        }

    }
    const upup = () => {
        window.scrollTo(0, 0);
    };

    return (
       <>
           <TopPage />
           <Loader />
           <main className="container mt-3">
               <h1 className="fs-1 fw-bold shadow mt-5 p-2 text-center bg-dark-subtle">Vos Produits Commandés</h1>

               {
                   CARD.length===0?(
                       <div className="mb-5">
                           <p className="text-center mt-5 p-2 display-6">Aucun produit commandé pour l'instant !!!</p>
                       </div>
                   ):(
                       <div className="row d-flex justifiy-content-center my-5">
                           <div className="col-lg-9">
                               <div className="table-responsive">
                                   <table className="table">
                                       <thead>
                                       <tr>
                                           <th scope="col">Nom</th>
                                           <th scope="col">Prix</th>
                                           <th scope="col">Catégorie</th>
                                           <th scope="col">Image</th>
                                           <th scope="col">Action</th>
                                           <th scope="col"></th>
                                       </tr>
                                       </thead>
                                       <tbody>
                                       {
                                           CARD.map((item,index)=>{
                                               return(
                                                   <tr key={index}>
                                                       <th scope="row">{item.title}</th>
                                                       <td>{item.price} FCFA</td>
                                                       <td>{item.category}</td>
                                                       <td>
                                                           <img src={item.image} style={{width: "300px", height: "220px"}} alt="" width={200}/>
                                                       </td>
                                                       <td>
                                                           <div className="hstack gap-1">
                                                               <span role="button" onClick={()=>addQte(item.id)}><FaPlus /></span>

                                                               <div className="p-2">{item.qte}</div>

                                                               <span className="" role="button" onClick={()=>removeQte(item.id)}><FaMinus /></span>
                                                           </div>
                                                       </td>
                                                       <td>
                                                           <span className="btn-danger ms-auto"role="button" onClick={()=>delPro(item.id)}><FaTrashAlt /></span>
                                                       </td>
                                                   </tr>
                                               )
                                           })
                                       }
                                       </tbody>
                                   </table>
                               </div>
                           </div>

                           <div className="col-lg-3">
                               <span className="display-6">Total : </span>
                               <span className="fs-3 fw-bold">
                                {
                                    CARD.reduce((somme,item)=>{
                                        return somme + (item.qte * item.price)
                                    },0)
                                }{' '} FCFA
                            </span>

                               <button className='btn btn-success mt-3' onClick={()=>setShow(true)}>Payer Maintenant</button>

                               <form className={`my-3 ${!show && 'd-none'}`} onSubmit={handleSubmit(onSubmit)}>

                                   <div className="mb-3">
                                       <input {...register("firstName")}type="text"className='form-control'placeholder='Nom...'/>
                                       <p className='text-danger'>{errors.firstName?.message}</p>
                                   </div>

                                   <div className="mb-3">
                                       <input {...register("city")}type="text"className='form-control'placeholder='ville...'/>
                                       <p className='text-danger'>{errors.city?.message}</p>
                                   </div>

                                   <div className="mb-3">
                                       <input {...register("address")}type="text"className='form-control'placeholder='Address...'/>
                                       <p className='text-danger'>{errors.address?.message}</p>
                                   </div>

                                   <div className="mb-3">
                                       <input {...register("telephone")}type="tel"className='form-control'placeholder='Numero telephone...'/>
                                       <p className='text-danger'>{errors.telephone?.message}</p>
                                   </div>

                                   <button className="btn btn-outline-success w-100" type='submit'>
                                       Envoyer
                                   </button>
                                   {load && <p className='text-success'>Envoi...</p>}
                               </form>
                           </div>
                       </div>
                   )
               }

           </main>
           <button className="btn" onClick={upup}>
               <img src="image/up.png" className="upgo" alt="..."/>
           </button>
       </>
    )
}
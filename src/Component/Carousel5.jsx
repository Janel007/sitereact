import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.scss";
import "slick-carousel/slick/slick-theme.css";
import "../Pages/css/styles.css";
export default function Carousel5() {

    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 1.07,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        vertical: true,
        verticalSwiping: true,
        beforeChange: function(currentSlide, nextSlide) {
            console.log("before change", currentSlide, nextSlide);
        },
        afterChange: function(currentSlide) {
            console.log("after change", currentSlide);
        }
    };

    return (
        <div className="slider-container">
            <Slider {...settings}>
                <div>
                    <img src="../../public/image2/salade-tomates-colorees-au-pesto-oignons-basilic_2829-5895.avif" alt="..." style={{width: "100%", height: "500px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/lettrage-vegetalien-vue-dessus-fabrique-partir-legumes-fond-blanc_23-2148290829.jpg" alt="..." style={{width: "100%", height: "500px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/salade-fruits-mer-aux-anneaux-calamars_155003-428.jpg" alt="..." style={{width: "100%", height: "500px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/fruits-frais-baies-table-du-banquet_103124-14.avif" alt="..." style={{width: "100%", height: "500px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/feuille-basilic-frit-epice-fruits-mer-riz_74190-3577.avif" alt="..." style={{width: "100%", height: "500px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/salade-pates-aux-tomates-cerises-feuilles-basilic-frais_2829-13601.avif" alt="..." style={{width: "100%", height: "500px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/ci-dessus-arrangement-vue-aliments-sains-fond-bois_23-2148287512.jpg" alt="..." style={{width: "100%", height: "500px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/salade-legumes-frais_1339-5121.avif" alt="..." style={{width: "100%", height: "500px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
                <div>
                    <img src="../../public/image2/salade-epicee-au-saumon_1339-2816.avif" alt="..." style={{width: "100%", height: "500px", paddingTop: "20px", paddingBottom: "20px"}}/>
                </div>
            </Slider>
        </div>
    )
}

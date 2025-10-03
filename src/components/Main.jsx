import React, { useState } from "react"


const Main = () => {
    const items = [
        "https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
        "https://www.autonhoitokauppa.fi/images/products/cg-ampari-clear-2_orig.jpg",
        "https://cdn.britannica.com/18/137318-050-29F7072E/rooster-Rhode-Island-Red-roosters-chicken-domestication.jpg"
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const goToNext = () => {
        setCurrentIndex ((prevIndex) =>
            prevIndex === items.length - 1 ? 0 : prevIndex + 1
        );
    };

    const goToPrev = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? items.length - 1 : prevIndex -1
        );
    };

    return(
        <div className="carousel-container">
            <button onClick={goToPrev}>⬅️</button>
            <img src={items[currentIndex]} alt={`Slide ${currentIndex + 1}`} />
            <button onClick={goToNext}>➡️</button>
        </div>
    )
}

export default Main;
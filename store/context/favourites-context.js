import { createContext } from "react";
import { useState } from "react";


export const FavouritesContext = createContext({

    ids:[],
    addFavourite: (id)=>{},
    removeFavourite: (id) => {}

});

const FavoriteContextProvider = ({children}) =>{

    const [favMealIds,setfavMealIds]=useState([])

    const addFavourite=(id)=>{

        setfavMealIds((favourites)=>[...favourites,id])
    }

    const removeFavourite=(id)=>{

        setfavMealIds((favs)=>favs.filter((fav)=>fav!=id))
    }

    const values={
        ids:favMealIds,
        addFavourite:addFavourite,
        removeFavourite:removeFavourite
    }

    return <FavouritesContext.Provider value={values}>{children}</FavouritesContext.Provider>

}

export default FavoriteContextProvider;
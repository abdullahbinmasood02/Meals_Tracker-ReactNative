import { View,Text,StyleSheet,FlatList } from "react-native"
import { useContext } from "react"
import { FavouritesContext } from "../store/context/favourites-context"
import MealsList from "../components/MealsList/MealsList"


const Favourites = () =>{

    const favourites=useContext(FavouritesContext)

    return(

       <MealsList isFavScreen={true} IDS={favourites.ids}/>
    )

}

export default Favourites
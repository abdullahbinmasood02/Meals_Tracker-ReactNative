import { MEALS,CATEGORIES } from "../dummy-data/dummy-data";  
import { StyleSheet,View,Text,FlatList } from "react-native";
import MealItem from "../components/MealsList/MealItem";
import {useLayoutEffect } from "react";
import MealsList from "../components/MealsList/MealsList";

const MealOverview = ({route,navigation}) =>{

    useLayoutEffect(()=>{
        const category=getCategory()
        navigation.setOptions({
        title:category.title
    })
    },[route.params.categoryID,navigation])

     const getCategory=()=>{

        return CATEGORIES.find((category)=>{

            return category.id===route.params.categoryID;
        })
    }

    

    return(

        <MealsList isFavScreen={false} IDS={[route.params.categoryID]}/>
       
    )



}



export default MealOverview;
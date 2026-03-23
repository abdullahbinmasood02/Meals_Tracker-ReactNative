import { MEALS,CATEGORIES } from "../dummy-data/dummy-data";  
import { StyleSheet,View,Text,FlatList } from "react-native";
import MealItem from "../components/MealItem";
import {useLayoutEffect } from "react";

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

    
    

    const filterMeals=()=>{

        let data=MEALS.filter((meal)=>{

            return meal.categoryIds.includes(route.params.categoryID)
        })

        return data;
    }

    return(


        <View style={styles.appContainer}>

            <FlatList
            style={styles.flatlist}
            // contentContainerStyle={{alignItems:'center'}}
            data={filterMeals()}
            renderItem={({item})=>{

                return(

                
                    <MealItem item={item}/>
                )
            }}
            keyExtractor={(item)=>item.id.toString()}
            
            
            
            
            />



        </View>
    )



}

const styles=StyleSheet.create({

    appContainer:{

        flex:1,
        
        
        marginTop:30
    },
    flatlist:{
        flex:1,
        width:'100%'
        
    }
})

export default MealOverview;
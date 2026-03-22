import { MEALS } from "../dummy-data/dummy-data";  
import { StyleSheet,View,Text,FlatList } from "react-native";
import MealItem from "../components/MealItem";


const MealOverview = ({route}) =>{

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
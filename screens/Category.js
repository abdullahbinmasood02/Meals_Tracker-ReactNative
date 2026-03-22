import {StyleSheet, FlatList,Text,View } from "react-native";
import { CATEGORIES } from "../dummy-data/dummy-data";
import MealOverview from "./MealOverview";
import CategoryTile from "../components/CategoryTile";


const Category = (props) =>{

    const Onpress=(id)=>{

        props.navigation.navigate("Meal OverView",{

            categoryID:id
        });
    
                    
    
                }
    return(

        <View style={styles.appContainer}>

            <FlatList
            data={CATEGORIES}
            renderItem={
                ({item})=>{

                    return(

                        
                        <CategoryTile onPress={Onpress} categoryID={item.id} color={item.color} title={item.title}/>


                    )
                }
            }
            keyExtractor={(item)=>item.id.toString()}
            numColumns={2}
            
            
            
            
            />


        </View>
    )

}


const styles=StyleSheet.create({

    appContainer:{

        flex:1,
        
        marginTop:50,
        
    }
})

export default Category;
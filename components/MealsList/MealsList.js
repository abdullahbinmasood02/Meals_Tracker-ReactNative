import {FlatList,View,Text,StyleSheet} from 'react-native'
import MealItem from './MealItem'
import { MEALS } from '../../dummy-data/dummy-data'

const MealsList = ({IDS,isFavScreen}) =>{

   let data=""
    
    

    const filterMeals=()=>{

        if(isFavScreen){

             data=MEALS.filter((meal)=>{

            return IDS.some(id=>meal.id===id)})

        }

        else{

            data=MEALS.filter((meal)=>{

            return IDS.some(id=>meal.categoryIds.includes(id))
        })
        }

        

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


    flatlist:{
        flex:1,
        width:'100%'
        
    },
    appContainer:{

        flex:1,
        
        
        marginTop:30
    }
})



export default MealsList;
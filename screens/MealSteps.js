import { Button,Image,View,Text,StyleSheet,FlatList } from "react-native";
import { useEffect } from "react";
import { useLayoutEffect } from "react";
import IconButton from "../components/IconButton";

const MealSteps=({navigation,route})=>{


    const headerButton = () =>{

        console.log("pressed")
    }

    useLayoutEffect(()=>{

        navigation.setOptions({
            title:route.params.mealName,
            headerRight:()=>{

                return <IconButton icon="star" color="white" onPress={headerButton}/>
                
            
            }
    
        })

    },[route.params.mealName,navigation,headerButton])
    return(

        <View style={styles.appContainer}>

            <View style={styles.detailsContainer}>

                <Image source={{uri:route.params.mealImage}} style={styles.Image}/>


                <FlatList
                data={route.params.MealSteps}
                contentContainerStyle={{alignItems:'center',padding:20}}
                keyExtractor={(item,index)=>index.toString()}
                renderItem={({item,index})=>{

                    return(

                        <Text>
                            {index+1}. {item}
                        </Text>
                    )
                }}
            
            
           
                />
            </View>

        </View>
    )


}

const styles=StyleSheet.create({

    appContainer:{

        flex:1,
       
    },
    detailsContainer:{

        backgroundColor:'white',
        margin:20

    },
     Image:{

        height:200,
        width:'100%',
        borderRadius:10,
        padding:20,
        borderBottomColor:'grey',
        borderBottomWidth:5
    }
})


export default MealSteps;
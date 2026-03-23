import { Image,View,StyleSheet,Text, Pressable } from "react-native";
import { Button } from "react-native";
import { useNavigation } from "@react-navigation/native";

const MealItem= ({item}) => {

    const navigation=useNavigation()

    return(

        <View style={styles.itemContainer}>

            <View style={styles.ImageContainer}>

                <Image style={styles.Image} source={{uri:item.imageUrl}}/>

                
            </View>





            <Text style={styles.Title}>
                {item.title}
    
        </Text>

        <View style={styles.detailsContainer}>

            <Text style={styles.text}>Duration: {item.duration}</Text>
            <Text style={styles.text}>Complexity: {item.complexity}</Text>
            <Text style={styles.text}>Affordability: {item.affordability}</Text>
            <Text style={styles.text}>Gluten Free: {item.isGlutenFree ? "Yes" : "No"}</Text>
            <Text style={styles.text}>Vegan: {item.isVegan ? "Yes" : "No"}</Text>
            <Text style={styles.text}>Vegetarian: {item.isVegatarian ? "Yes" : "No"}</Text>
            <Text style={styles.text}>Lactose Free: {item.isLactoseFree ? "Yes" : "No"}</Text>

        </View>

        <View>
            <Pressable onPress={()=>{

                navigation.navigate("Meal Steps",{id:item.id,mealName:item.title,MealSteps:item.steps,mealImage:item.imageUrl})
            }} style={({pressed})=>pressed?[styles.Button,{opacity:0.85}]:[styles.Button]}>

                <Text style={{padding:10,fontFamily:'AmericanTypewriter-Condensed',color:'white'}}>
                    View Preparation Steps
                </Text>

            </Pressable>
        </View>



        </View>
    )

}

const styles=StyleSheet.create({

    itemContainer:{

        
        borderRadius:5,
        shadowColor:'black',
        shadowOffset:{width:0,height:2},
        shadowOpacity:0.15,
        shadowRadius:3,
        elevation:4,
        backgroundColor:'white',
        width:'80%',
        alignSelf:'center',
        alignItems:'center',
        marginBottom:10

    },
    Button:{

        borderRadius:4,
        borderColor:'#4f4d4d',
        borderWidth:3,
        marginBottom:10,
        backgroundColor:'black'
    },

    Title:{

        fontSize:'20',
        fontFamily:'Academy Engraved LET'
  
       
    },
    text:{

        fontFamily:'AcademyEngravedLetPlain',
        fontSize:15,
        marginTop:20
    },

    ImageContainer:{

        padding:10,
        width:'100%'
        
    },
    Image:{

        height:200,
        width:'100%',
        borderRadius:10
    },
    detailsContainer:{

        borderColor:'#D3D3D3',
        borderWidth:2,
        width: '80%',
        alignItems:'center',
        marginBottom:20,
       
    }
})

export default MealItem;
import { Platform,StyleSheet,View,Text,Pressable } from "react-native";


const CategoryTile = (props) =>{


    return(

        <View style={styles.gridItem}>

            <Pressable onPress={()=>props.onPress(props.categoryID)} android_ripple={{color:"#ccc"}} style={({pressed})=>pressed?[styles.Button,styles.buttonPressed]:[styles.Button]}>

                <View style={[styles.innerContainer,{backgroundColor:props.color}]}>
                    <Text style={styles.Title}>

                        {
                        props.title
                        }

                    </Text>
                </View>

            </Pressable>
        </View>
    )

}


const styles=StyleSheet.create({

    gridItem:{

        flex:1,
        margin:10,
        height:150,
        borderRadius:15,
        elevation:4,
        shadowColor:'black',
        shadowOffset:{width:0,height:2},
        shadowOpacity:0.25,
        shadowRadius:4,
        width:'40%',
        backgroundColor:'white',
        elevation:4,
        overflow:Platform.OS=='ios'?'visible':'hidden',
        
    },
    innerContainer:{

        flex:1,
        padding:16,
        justifyContent:'center',
        alignItems:'center',
        borderRadius:8
    },
    Button:{
        flex:1
    },
    Title:{
        fontWeight:'bold',
        fontSize:17
    },
    buttonPressed:{
        opacity:0.15
    }
})


export default CategoryTile;
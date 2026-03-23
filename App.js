import Category from "./screens/Category";
import { View ,StyleSheet} from "react-native";
import { StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {createStackNavigator} from '@react-navigation/stack'
import MealOverview from "./screens/MealOverview";
import MealSteps from "./screens/MealSteps";
import { Text,Button} from "react-native";
import {createDrawerNavigator} from '@react-navigation/drawer'
import Favourites from "./screens/Favourites";
import {Ionicons} from '@expo/vector-icons'
import FavoriteContextProvider from './store/context/favourites-context'


const Stack = createStackNavigator();
const Drawer=createDrawerNavigator();


const DrawerNavigator = () =>{

  return  <Drawer.Navigator screenOptions={{ headerStyle:{backgroundColor:'#351401'},
        headerTintColor:'white',
        sceneContainerStyle:{backgroundColor:'#3f2f25'},
        drawerContentStyle:{backgroundColor:'#3f2f25'},
        drawerInactiveTintColor:'white',
        drawerActiveTintColor:'#351401',
        drawerActiveBackgroundColor:'#7e695c'
        
        }}>

    <Drawer.Screen name="Meal Categories" component={Category} options={{

      drawerIcon:({color,size})=>{
        return <Ionicons name="list" color={color} size={size}/>
      }
    }}/>
    <Drawer.Screen name="Favourites" component={Favourites} options={{

      drawerIcon:({color,size})=>{
        return <Ionicons name="star" color={color} size={size}/>
      }
    }}/>


    

  </Drawer.Navigator>
}

const App = () =>{


  return(
<>
    <StatusBar style='light'/>
    <View style={styles.appContainer}>
    <FavoriteContextProvider>
      <NavigationContainer>

        <Stack.Navigator screenOptions={{
            headerStyle:{backgroundColor:'#351401'},
          headerTintColor:'white',
          cardStyle:{backgroundColor:'#3f2f25'}
                }}>
          <Stack.Screen name="Drawer screen" component={DrawerNavigator}
          options={{headerShown:false}}/>
          <Stack.Screen name="Meal OverView" component={MealOverview}/>
          <Stack.Screen name="Meal Steps" component={MealSteps}/>
        </Stack.Navigator>
      </NavigationContainer>
    </FavoriteContextProvider>

    </View>
    </>

  )
}

const styles=StyleSheet.create({

  appContainer:{

    backgroundColor:'#24180f',
    flex:1
  }
})

export default App;
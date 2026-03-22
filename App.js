import Category from "./screens/Category";
import { View ,StyleSheet} from "react-native";
import { StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {createStackNavigator} from '@react-navigation/stack'
import MealOverview from "./screens/MealOverview";

const Stack = createStackNavigator();


const App = () =>{


  return(
<>
    <StatusBar style='light'/>
    <View style={styles.appContainer}>

    <NavigationContainer>

      <Stack.Navigator>
        <Stack.Screen name="Meal Categories" component={Category}/>
        <Stack.Screen name="Meal OverView" component={MealOverview}/>
        
      </Stack.Navigator>
    </NavigationContainer>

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
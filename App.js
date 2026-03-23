import Category from "./screens/Category";
import { View ,StyleSheet} from "react-native";
import { StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {createStackNavigator} from '@react-navigation/stack'
import MealOverview from "./screens/MealOverview";
import MealSteps from "./screens/MealSteps";
import { Text,Button} from "react-native";


const Stack = createStackNavigator();


const App = () =>{


  return(
<>
    <StatusBar style='light'/>
    <View style={styles.appContainer}>

    <NavigationContainer>

      <Stack.Navigator screenOptions={{
          headerStyle:{backgroundColor:'#351401'},
        headerTintColor:'white',
        cardStyle:{backgroundColor:'#3f2f25'}
              }}>
        <Stack.Screen name="Meal Categories" component={Category}/>
        <Stack.Screen name="Meal OverView" component={MealOverview}/>
        <Stack.Screen name="Meal Steps" component={MealSteps}/>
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
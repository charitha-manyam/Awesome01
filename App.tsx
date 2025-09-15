import React from 'react'


import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text } from 'react-native';

function App(){
  return(
    <SafeAreaView style={{flex:1}}>
    <View style={{alignItems:'center', marginTop:50}}>

    <Text style={{ flex:2,alignItems:'center', color:'red' ,marginTop:50}}>Hello World !</Text>
    <Text style={{alignItems:'center',color:'blue', marginTop:50}}>Hello World !</Text>
    <Text style={{alignItems:'center', color:'green',marginTop:50}}>Hello World !</Text>
    </View>
      </SafeAreaView>
  )
}
export default App;

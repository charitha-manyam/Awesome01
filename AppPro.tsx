import React from 'react'
import {
    View,
    Text,
    StyleSheet,
    useColorScheme
} from 'react-native'
import {JSX} from'react'
function AppPro(): JSX.Element{
    const isDarkMode=useColorScheme()==='dark';
    return(
<View style={styles.container}>
    <Text style={isDarkMode ? styles.whiteText :styles.darkText}>Hello World </Text>
</View>
    )
}
const styles=StyleSheet.create({
    container:{
        flex:1,
        alignItems:'flex-end',
        justifyContent:'center'
    },
    whiteText:{
        color:'#FFFFFF'
    },
    darkText:{
        color:'#000000'
    }
})
export default AppPro;
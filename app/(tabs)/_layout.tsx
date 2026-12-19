import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
const purple = '#A855F7';
export default function TabLayout() {
 return <Tabs screenOptions={{headerShown:false,tabBarStyle:{backgroundColor:'#11111B',borderTopColor:'#282538',height:70,paddingTop:8,paddingBottom:10},tabBarActiveTintColor:purple,tabBarInactiveTintColor:'#88869A',tabBarLabelStyle:{fontSize:11,fontWeight:'600'}}}>
 <Tabs.Screen name="index" options={{title:'Home',tabBarIcon:({color,size})=><Ionicons name="home" color={color} size={size}/>}}/>
 <Tabs.Screen name="explore" options={{title:'Explore',tabBarIcon:({color,size})=><Ionicons name="compass" color={color} size={size}/>}}/>
 <Tabs.Screen name="create" options={{title:'Create',tabBarIcon:({color,size})=><Ionicons name="add-circle" color={color} size={size+7}/>}}/>
 <Tabs.Screen name="reels" options={{title:'Reels',tabBarIcon:({color,size})=><Ionicons name="play-circle" color={color} size={size}/>}}/>
 <Tabs.Screen name="profile" options={{title:'Profile',tabBarIcon:({color,size})=><Ionicons name="person-circle" color={color} size={size}/>}}/>
 </Tabs>;
}

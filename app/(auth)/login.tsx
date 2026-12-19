import React,{useState} from 'react';
import {View,Text,TextInput,TouchableOpacity,KeyboardAvoidingView,Platform,ScrollView} from 'react-native';
import {useRouter} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
const bg='#0B0B12',card='#171723',purple='#A855F7',muted='#A5A1B5';
export default function Login(){
 const router=useRouter(); const [identity,setIdentity]=useState(''); const [password,setPassword]=useState(''); const [show,setShow]=useState(false);
 return <KeyboardAvoidingView style={{flex:1,backgroundColor:bg}} behavior={Platform.OS==='ios'?'padding':undefined}><ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center',padding:26}}>
 <View style={{alignItems:'center',marginBottom:34}}><View style={{width:76,height:76,borderRadius:24,backgroundColor:'#28163E',borderWidth:1,borderColor:purple,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:31,fontWeight:'900',color:'#D8B4FE'}}>CH</Text></View><Text style={{fontSize:30,fontWeight:'900',color:'white',marginTop:16}}>Creator<Text style={{color:'#C084FC'}}>Hub</Text></Text><Text style={{color:muted,marginTop:7}}>One Platform. Every Creator.</Text></View>
 <Text style={{color:'white',fontSize:25,fontWeight:'800'}}>Welcome back 👋</Text><Text style={{color:muted,marginTop:7,marginBottom:25}}>Sign in to continue your creator journey.</Text>
 <Text style={{color:'#E9E5F0',fontWeight:'700',marginBottom:8}}>Email or mobile number</Text><TextInput value={identity} onChangeText={setIdentity} placeholder="Enter email or mobile number" placeholderTextColor="#777386" autoCapitalize="none" keyboardType="email-address" style={{backgroundColor:card,borderWidth:1,borderColor:'#302B40',borderRadius:14,padding:16,color:'white',marginBottom:17}}/>
 <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:8}}><Text style={{color:'#E9E5F0',fontWeight:'700'}}>Password</Text><TouchableOpacity onPress={()=>router.push('/(auth)/otp')}><Text style={{color:'#C084FC',fontWeight:'700'}}>Forgot password?</Text></TouchableOpacity></View>
 <View style={{backgroundColor:card,borderWidth:1,borderColor:'#302B40',borderRadius:14,flexDirection:'row',alignItems:'center',paddingRight:14,marginBottom:22}}><TextInput value={password} onChangeText={setPassword} placeholder="Enter password" placeholderTextColor="#777386" secureTextEntry={!show} style={{flex:1,padding:16,color:'white'}}/><TouchableOpacity onPress={()=>setShow(!show)}><Ionicons name={show?'eye-off-outline':'eye-outline'} color={muted} size={21}/></TouchableOpacity></View>
 <TouchableOpacity onPress={()=>router.replace('/(tabs)')} style={{backgroundColor:purple,borderRadius:14,padding:16,alignItems:'center'}}><Text style={{color:'white',fontWeight:'900',fontSize:16}}>Sign In</Text></TouchableOpacity>
 <View style={{flexDirection:'row',alignItems:'center',marginVertical:24}}><View style={{height:1,backgroundColor:'#302B40',flex:1}}/><Text style={{color:muted,marginHorizontal:12}}>OR</Text><View style={{height:1,backgroundColor:'#302B40',flex:1}}/></View>
 <TouchableOpacity onPress={()=>router.push('/(auth)/otp')} style={{borderWidth:1,borderColor:'#5B3B7B',borderRadius:14,padding:15,alignItems:'center'}}><Text style={{color:'#E9D5FF',fontWeight:'800'}}>Continue with OTP</Text></TouchableOpacity>
 <View style={{flexDirection:'row',justifyContent:'center',marginTop:26}}><Text style={{color:muted}}>New to CreatorHub? </Text><TouchableOpacity onPress={()=>router.push('/(auth)/signup')}><Text style={{color:'#C084FC',fontWeight:'900'}}>Create account</Text></TouchableOpacity></View>
 <Text style={{color:'#777386',fontSize:11,textAlign:'center',marginTop:28}}>By continuing, you agree to our Terms & Privacy Policy.</Text>
 </ScrollView></KeyboardAvoidingView>;
}

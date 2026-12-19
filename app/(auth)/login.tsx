import React,{useState} from 'react';
import {View,Text,TextInput,TouchableOpacity,KeyboardAvoidingView,Platform,ScrollView,Alert} from 'react-native';
import {useRouter} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {supabase} from '../../lib/supabase';
const bg='#0B0B12',card='#171723',purple='#A855F7',muted='#A5A1B5';
export default function Login(){
 const router=useRouter(); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [show,setShow]=useState(false); const [busy,setBusy]=useState(false);
 const signIn=async()=>{if(!email.trim()||!password){Alert.alert('Missing details','Enter your email and password.');return;}setBusy(true);const {error}=await supabase.auth.signInWithPassword({email:email.trim().toLowerCase(),password});setBusy(false);if(error){Alert.alert('Sign in failed',error.message);return;}router.replace('/(tabs)');};
 const reset=async()=>{if(!email.trim()){Alert.alert('Enter email','Enter your email address first.');return;}const {error}=await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase());Alert.alert(error?'Unable to send reset email':'Check your email',error?.message??'Password reset instructions have been sent.');};
 return <KeyboardAvoidingView style={{flex:1,backgroundColor:bg}} behavior={Platform.OS==='ios'?'padding':undefined}><ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center',padding:26}}>
 <View style={{alignItems:'center',marginBottom:34}}><View style={{width:76,height:76,borderRadius:24,backgroundColor:'#28163E',borderWidth:1,borderColor:purple,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:31,fontWeight:'900',color:'#D8B4FE'}}>CH</Text></View><Text style={{fontSize:30,fontWeight:'900',color:'white',marginTop:16}}>Creator<Text style={{color:'#C084FC'}}>Hub</Text></Text><Text style={{color:muted,marginTop:7}}>One Platform. Every Creator.</Text></View>
 <Text style={{color:'white',fontSize:25,fontWeight:'800'}}>Welcome back 👋</Text><Text style={{color:muted,marginTop:7,marginBottom:25}}>Sign in to continue your creator journey.</Text>
 <Text style={{color:'#E9E5F0',fontWeight:'700',marginBottom:8}}>Email address</Text><TextInput value={email} onChangeText={setEmail} placeholder="Enter your email" placeholderTextColor="#777386" autoCapitalize="none" keyboardType="email-address" style={{backgroundColor:card,borderWidth:1,borderColor:'#302B40',borderRadius:14,padding:16,color:'white',marginBottom:17}}/>
 <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:8}}><Text style={{color:'#E9E5F0',fontWeight:'700'}}>Password</Text><TouchableOpacity onPress={reset}><Text style={{color:'#C084FC',fontWeight:'700'}}>Forgot password?</Text></TouchableOpacity></View>
 <View style={{backgroundColor:card,borderWidth:1,borderColor:'#302B40',borderRadius:14,flexDirection:'row',alignItems:'center',paddingRight:14,marginBottom:22}}><TextInput value={password} onChangeText={setPassword} placeholder="Enter password" placeholderTextColor="#777386" secureTextEntry={!show} style={{flex:1,padding:16,color:'white'}}/><TouchableOpacity onPress={()=>setShow(!show)}><Ionicons name={show?'eye-off-outline':'eye-outline'} color={muted} size={21}/></TouchableOpacity></View>
 <TouchableOpacity disabled={busy} onPress={signIn} style={{backgroundColor:purple,borderRadius:14,padding:16,alignItems:'center',opacity:busy?0.6:1}}><Text style={{color:'white',fontWeight:'900',fontSize:16}}>{busy?'Signing in...':'Sign In'}</Text></TouchableOpacity>
 <View style={{flexDirection:'row',justifyContent:'center',marginTop:26}}><Text style={{color:muted}}>New to CreatorHub? </Text><TouchableOpacity onPress={()=>router.push('/(auth)/signup')}><Text style={{color:'#C084FC',fontWeight:'900'}}>Create account</Text></TouchableOpacity></View>
 <Text style={{color:'#777386',fontSize:11,textAlign:'center',marginTop:28}}>By continuing, you agree to our Terms & Privacy Policy.</Text>
 </ScrollView></KeyboardAvoidingView>;
}

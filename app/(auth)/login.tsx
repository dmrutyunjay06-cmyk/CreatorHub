import React,{useState} from 'react';
import {View,Text,TextInput,TouchableOpacity,KeyboardAvoidingView,Platform,ScrollView,Alert} from 'react-native';
import {useRouter} from 'expo-router';
import {supabase} from '../../lib/supabase';
const bg='#0B0B12',card='#171723',purple='#A855F7',muted='#A5A1B5';
export default function Login(){
 const router=useRouter(); const [email,setEmail]=useState(''); const [busy,setBusy]=useState(false);
 const sendCode=async()=>{
  const address=email.trim().toLowerCase();
  if(!address||!/^\S+@\S+\.\S+$/.test(address)){Alert.alert('Enter a valid email','Please enter your registered email address.');return;}
  setBusy(true);
  const {error}=await supabase.auth.signInWithOtp({email:address,options:{shouldCreateUser:false}});
  setBusy(false);
  if(error){Alert.alert('Could not send OTP',error.message);return;}
  router.push({pathname:'/(auth)/otp',params:{email:address,mode:'login'}});
 };
 return <KeyboardAvoidingView style={{flex:1,backgroundColor:bg}} behavior={Platform.OS==='ios'?'padding':undefined}><ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center',padding:26}}>
 <View style={{alignItems:'center',marginBottom:34}}><View style={{width:76,height:76,borderRadius:24,backgroundColor:'#28163E',borderWidth:1,borderColor:purple,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:31,fontWeight:'900',color:'#D8B4FE'}}>CH</Text></View><Text style={{fontSize:30,fontWeight:'900',color:'white',marginTop:16}}>Creator<Text style={{color:'#C084FC'}}>Hub</Text></Text><Text style={{color:muted,marginTop:7}}>One Platform. Every Creator.</Text></View>
 <Text style={{color:'white',fontSize:25,fontWeight:'800'}}>Welcome back 👋</Text><Text style={{color:muted,marginTop:7,marginBottom:25}}>Sign in securely with a one-time email code.</Text>
 <Text style={{color:'#E9E5F0',fontWeight:'700',marginBottom:8}}>Registered email address</Text><TextInput value={email} onChangeText={setEmail} placeholder="Enter your email" placeholderTextColor="#777386" autoCapitalize="none" autoCorrect={false} keyboardType="email-address" style={{backgroundColor:card,borderWidth:1,borderColor:'#302B40',borderRadius:14,padding:16,color:'white',marginBottom:20}}/>
 <TouchableOpacity disabled={busy} onPress={sendCode} style={{backgroundColor:purple,borderRadius:14,padding:16,alignItems:'center',opacity:busy?0.6:1}}><Text style={{color:'white',fontWeight:'900',fontSize:16}}>{busy?'Sending OTP...':'Send Login OTP'}</Text></TouchableOpacity>
 <View style={{flexDirection:'row',justifyContent:'center',marginTop:26}}><Text style={{color:muted}}>New to CreatorHub? </Text><TouchableOpacity onPress={()=>router.push('/(auth)/signup')}><Text style={{color:'#C084FC',fontWeight:'900'}}>Create account</Text></TouchableOpacity></View>
 <Text style={{color:'#777386',fontSize:11,textAlign:'center',marginTop:28}}>Your email address must already be registered.</Text>
 </ScrollView></KeyboardAvoidingView>;
}

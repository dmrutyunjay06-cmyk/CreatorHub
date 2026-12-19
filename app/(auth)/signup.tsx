import React,{useState} from 'react';
import {View,Text,TextInput,TouchableOpacity,ScrollView,Alert} from 'react-native';
import {useRouter} from 'expo-router';
import {supabase} from '../../lib/supabase';
const bg='#0B0B12',card='#171723',purple='#A855F7',muted='#A5A1B5';
export default function Signup(){
 const router=useRouter();
 const [name,setName]=useState('');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [busy,setBusy]=useState(false);
 const field=(label:string,value:string,set:(v:string)=>void,placeholder:string,keyboardType:any='default')=><View style={{marginBottom:15}}><Text style={{color:'#E9E5F0',fontWeight:'700',marginBottom:8}}>{label}</Text><TextInput value={value} onChangeText={set} placeholder={placeholder} placeholderTextColor="#777386" keyboardType={keyboardType} autoCapitalize={label==='Email address'?'none':'words'} secureTextEntry={label==='Password'} style={{backgroundColor:card,borderWidth:1,borderColor:'#302B40',borderRadius:14,padding:15,color:'white'}}/></View>;
 const create=async()=>{
  if(!name.trim()||!email.trim()||password.length<6){Alert.alert('Check your details','Enter your name, a valid email and a password with at least 6 characters.');return;}
  if(busy)return;
  setBusy(true);
  try{
   const result=await Promise.race([
    supabase.auth.signUp({email:email.trim().toLowerCase(),password,options:{data:{full_name:name.trim()}}}),
    new Promise<never>((_,reject)=>setTimeout(()=>reject(new Error('The signup request timed out. Please check your internet connection and try again.')),15000))
   ]);
   const {data,error}=result;
   if(error){Alert.alert('Signup failed',error.message);return;}
   if(data.session){router.replace('/(tabs)');return;}
   Alert.alert('Check your email','Your account request was accepted. If email confirmation is enabled, open the confirmation link in your inbox, then sign in with your password.',[{text:'OK',onPress:()=>router.replace('/(auth)/login')}]);
  }catch(e:any){
   Alert.alert('Unable to create account',e?.message||'Something went wrong. Please try again.');
  }finally{setBusy(false);}
 };
 return <ScrollView style={{flex:1,backgroundColor:bg}} contentContainerStyle={{padding:25,paddingTop:60}}>
  <Text style={{color:'#C084FC',fontWeight:'900',fontSize:18}}>CH · CreatorHub</Text>
  <Text style={{color:'white',fontSize:27,fontWeight:'900',marginTop:24}}>Create your account</Text>
  <Text style={{color:muted,marginTop:7,marginBottom:25}}>Join creators. Share your story. Grow together.</Text>
  {field('Full name',name,setName,'Your name')}
  {field('Email address',email,setEmail,'you@example.com','email-address')}
  {field('Password',password,setPassword,'At least 6 characters')}
  <TouchableOpacity disabled={busy} onPress={create} style={{backgroundColor:purple,borderRadius:14,padding:16,alignItems:'center',marginTop:8,opacity:busy?0.6:1}}>
   <Text style={{color:'white',fontWeight:'900',fontSize:16}}>{busy?'Creating account...':'Create Account'}</Text>
  </TouchableOpacity>
  <View style={{flexDirection:'row',justifyContent:'center',marginTop:24}}>
   <Text style={{color:muted}}>Already have an account? </Text>
   <Text onPress={()=>router.replace('/(auth)/login')} style={{color:'#C084FC',fontWeight:'900'}}>Sign in</Text>
  </View>
 </ScrollView>;
}
import React,{useState} from 'react';
import {View,Text,TextInput,TouchableOpacity,ScrollView} from 'react-native';
import {useRouter} from 'expo-router';
import {supabase} from '../../lib/supabase';
const bg='#0B0B12',card='#171723',purple='#A855F7',muted='#A5A1B5';
export default function Signup(){
 const router=useRouter();
 const [name,setName]=useState('');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 const [messageType,setMessageType]=useState<'error'|'success'>('error');
 const field=(label:string,value:string,set:(v:string)=>void,placeholder:string,keyboardType:any='default')=><View style={{marginBottom:15}}><Text style={{color:'#E9E5F0',fontWeight:'700',marginBottom:8}}>{label}</Text><TextInput value={value} onChangeText={v=>{set(v);setMessage('');}} placeholder={placeholder} placeholderTextColor="#777386" keyboardType={keyboardType} autoCapitalize={label==='Email address'?'none':'words'} autoCorrect={false} secureTextEntry={label==='Password'} style={{backgroundColor:card,borderWidth:1,borderColor:'#302B40',borderRadius:14,padding:15,color:'white'}}/></View>;
 const create=async()=>{
  setMessage('');
  if(!name.trim()||!email.trim()||password.length<6){setMessageType('error');setMessage('Enter your full name, a valid email and a password with at least 6 characters.');return;}
  if(busy)return;
  setBusy(true);
  let timer:ReturnType<typeof setTimeout>|undefined;
  try{
   const request=supabase.auth.signUp({email:email.trim().toLowerCase(),password,options:{data:{full_name:name.trim()}}});
   const timeout=new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(new Error('The request took longer than 15 seconds. Check your connection and Supabase project settings, then try again.')),15000);});
   const {data,error}=await Promise.race([request,timeout]);
   if(error){setMessageType('error');setMessage(error.message);return;}
   if(data.session){router.replace('/(tabs)');return;}
   setMessageType('success');
   setMessage(data.user?.identities?.length===0?'This email may already be registered. Please sign in or use Forgot password.':'Account request received. Check your inbox (and Spam folder) for the confirmation email, then sign in.');
  }catch(e:any){
   setMessageType('error');
   setMessage(e?.message||'Unable to create your account. Please try again.');
  }finally{
   if(timer)clearTimeout(timer);
   setBusy(false);
  }
 };
 return <ScrollView style={{flex:1,backgroundColor:bg}} contentContainerStyle={{padding:25,paddingTop:60}}>
  <Text style={{color:'#C084FC',fontWeight:'900',fontSize:18}}>CH · CreatorHub</Text>
  <Text style={{color:'white',fontSize:27,fontWeight:'900',marginTop:24}}>Create your account</Text>
  <Text style={{color:muted,marginTop:7,marginBottom:25}}>Join creators. Share your story. Grow together.</Text>
  {field('Full name',name,setName,'Your name')}
  {field('Email address',email,setEmail,'you@example.com','email-address')}
  {field('Password',password,setPassword,'At least 6 characters')}
  {message? <View accessibilityRole="alert" style={{backgroundColor:messageType==='error'?'#3A1820':'#153323',borderWidth:1,borderColor:messageType==='error'?'#9F3548':'#287A4B',borderRadius:12,padding:13,marginBottom:14}}><Text style={{color:messageType==='error'?'#FFB4C0':'#A7F3C0',lineHeight:21}}>{message}</Text>{messageType==='success'?<TouchableOpacity onPress={()=>router.replace('/(auth)/login')} style={{marginTop:10}}><Text style={{color:'#D8B4FE',fontWeight:'900'}}>Go to Sign In</Text></TouchableOpacity>:null}</View>:null}
  <TouchableOpacity disabled={busy} onPress={create} style={{backgroundColor:purple,borderRadius:14,padding:16,alignItems:'center',marginTop:8,opacity:busy?0.6:1}}>
   <Text style={{color:'white',fontWeight:'900',fontSize:16}}>{busy?'Creating account...':'Create Account'}</Text>
  </TouchableOpacity>
  <View style={{flexDirection:'row',justifyContent:'center',marginTop:24}}>
   <Text style={{color:muted}}>Already have an account? </Text>
   <Text onPress={()=>router.replace('/(auth)/login')} style={{color:'#C084FC',fontWeight:'900'}}>Sign in</Text>
  </View>
 </ScrollView>;
}
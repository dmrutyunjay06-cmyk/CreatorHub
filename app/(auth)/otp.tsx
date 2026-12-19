import React,{useState} from 'react';
import {View,Text,TextInput,TouchableOpacity,Alert} from 'react-native';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {supabase} from '../../lib/supabase';
const purple='#A855F7',muted='#A5A1B5';
export default function OTP(){
 const router=useRouter();
 const params=useLocalSearchParams<{email:string;mode?:string}>();
 const email=typeof params.email==='string'?params.email:'';
 const mode=params.mode==='login'?'login':'signup';
 const [otp,setOtp]=useState(''); const [busy,setBusy]=useState(false);
 const verify=async()=>{
  if(!email||otp.length!==6){Alert.alert('Enter code','Enter the 6-digit code sent to your email.');return;}
  setBusy(true);
  const {error}=await supabase.auth.verifyOtp({email,type:mode==='login'?'email':'signup',token:otp});
  setBusy(false);
  if(error){Alert.alert('Verification failed',error.message);return;}
  router.replace('/(tabs)');
 };
 const resend=async()=>{
  if(!email)return;
  setBusy(true);
  const {error}=mode==='login'
   ?await supabase.auth.signInWithOtp({email,options:{shouldCreateUser:false}})
   :await supabase.auth.resend({type:'signup',email});
  setBusy(false);
  Alert.alert(error?'Could not resend':'Code sent',error?.message??'A new verification code has been sent.');
 };
 return <View style={{flex:1,backgroundColor:'#0B0B12',padding:25,justifyContent:'center'}}>
 <Text style={{color:'#C084FC',fontWeight:'900',fontSize:18}}>CH · CreatorHub</Text>
 <Text style={{color:'white',fontSize:27,fontWeight:'900',marginTop:30}}>{mode==='login'?'Login verification':'Verify your email'}</Text>
 <Text style={{color:muted,marginTop:9,lineHeight:21}}>Enter the 6-digit code sent to {email||'your email address'}.</Text>
 <TextInput value={otp} onChangeText={v=>setOtp(v.replace(/[^0-9]/g,'').slice(0,6))} keyboardType="number-pad" maxLength={6} placeholder="• • • • • •" placeholderTextColor="#777386" style={{marginTop:28,backgroundColor:'#171723',borderWidth:1,borderColor:'#5B3B7B',borderRadius:15,padding:18,color:'white',fontSize:24,letterSpacing:12,textAlign:'center'}}/>
 <TouchableOpacity disabled={busy} onPress={verify} style={{backgroundColor:purple,borderRadius:14,padding:16,alignItems:'center',marginTop:20,opacity:busy?0.6:1}}><Text style={{color:'white',fontWeight:'900'}}>{busy?'Verifying...':'Verify & Continue'}</Text></TouchableOpacity>
 <Text onPress={resend} style={{color:'#C084FC',fontWeight:'800',textAlign:'center',marginTop:22}}>Resend OTP</Text>
 </View>;
}

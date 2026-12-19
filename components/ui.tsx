import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const C={bg:'#090910',surface:'#151421',surface2:'#211D30',purple:'#A855F7',pink:'#EC4899',text:'#FFFFFF',muted:'#A5A1B5',line:'#302B40'};

export function BrandMark({size=38}:any){
  return <View style={{width:size,height:size,borderRadius:size*.32,backgroundColor:'#211238',borderWidth:2,borderColor:C.pink,alignItems:'center',justifyContent:'center',shadowColor:C.purple,shadowOpacity:.55,shadowRadius:9,elevation:5}}>
    <View style={{width:size*.66,height:size*.66,borderRadius:size*.23,backgroundColor:C.purple,alignItems:'center',justifyContent:'center'}}>
      <Ionicons name="play" size={size*.39} color="#FFFFFF" style={{marginLeft:2}}/>
    </View>
  </View>;
}

export function Screen({children}:any){return <View style={s.screen}>{children}</View>}

export function Heading({right}:any){
  return <View style={s.heading}>
    <View style={{flexDirection:'row',alignItems:'center',gap:9}}>
      <BrandMark size={34}/>
      <View><Text style={s.logo}>Creator<Text style={{color:'#C084FC'}}>Hub</Text></Text><Text style={s.tagline}>CREATE · CONNECT · COLLABORATE</Text></View>
    </View>
    {right}
  </View>;
}

export function Avatar({name,size=48}:any){return <View style={[s.avatar,{width:size,height:size,borderRadius:size/2}]}><Text style={{color:'#fff',fontWeight:'800',fontSize:size*.32}}>{String(name).slice(0,2).toUpperCase()}</Text></View>}
export function Card({children}:any){return <View style={s.card}>{children}</View>}
export const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:C.bg,paddingHorizontal:16,paddingTop:12},
 heading:{height:54,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
 logo:{fontSize:22,fontWeight:'900',color:C.text,letterSpacing:-.8},
 tagline:{fontSize:8,color:'#B9B2C9',letterSpacing:1.05,marginTop:1,fontWeight:'700'},
 title:{fontSize:25,fontWeight:'900',color:C.text,marginTop:10,marginBottom:14},
 muted:{color:C.muted,fontSize:12},
 card:{backgroundColor:C.surface,borderRadius:20,padding:14,marginBottom:14,borderWidth:1,borderColor:'#30263F'},
 avatar:{backgroundColor:'#49306C',borderWidth:2,borderColor:C.purple,alignItems:'center',justifyContent:'center'}
});

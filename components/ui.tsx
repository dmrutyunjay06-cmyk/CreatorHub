import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
export const C={bg:'#0B0B12',surface:'#171723',surface2:'#211D30',purple:'#A855F7',pink:'#D946EF',text:'#FFFFFF',muted:'#A5A1B5',line:'#302B40'};
export function Screen({children}:any){return <View style={s.screen}>{children}</View>}
export function Heading({right}:any){return <View style={s.heading}><Text style={s.logo}>◉ <Text style={{color:C.purple}}>CreatorHub</Text></Text>{right}</View>}
export function Avatar({name,size=48}:any){return <View style={[s.avatar,{width:size,height:size,borderRadius:size/2}]}><Text style={{color:'#fff',fontWeight:'800',fontSize:size*.32}}>{String(name).slice(0,2).toUpperCase()}</Text></View>}
export function Card({children}:any){return <View style={s.card}>{children}</View>}
export const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:C.bg,paddingHorizontal:16,paddingTop:12},
 heading:{height:48,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
 logo:{fontSize:22,fontWeight:'900',color:C.text,letterSpacing:-.7},
 title:{fontSize:25,fontWeight:'900',color:C.text,marginTop:10,marginBottom:14},
 muted:{color:C.muted,fontSize:12},
 card:{backgroundColor:C.surface,borderRadius:20,padding:14,marginBottom:14,borderWidth:1,borderColor:'#242235'},
 avatar:{backgroundColor:'#49306C',borderWidth:2,borderColor:C.purple,alignItems:'center',justifyContent:'center'}
});

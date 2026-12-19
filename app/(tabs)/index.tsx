import React from 'react';
import {ScrollView,View,Text,TouchableOpacity} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {Screen,Heading,Avatar,Card,C,s} from '../../components/ui';
const stories=['Your Story','travel_odia','foodie_bls','creative_sh','vlogger_ar'];
export default function Home(){return <Screen><Heading right={<View style={{flexDirection:'row',gap:18}}><Ionicons name="search" size={23} color="white"/><Ionicons name="notifications-outline" size={23} color="white"/></View>}/><ScrollView showsVerticalScrollIndicator={false}>
<ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginVertical:14}}>{stories.map(x=><View key={x} style={{alignItems:'center',marginRight:15}}><Avatar name={x} size={58}/><Text style={{color:C.muted,fontSize:10,marginTop:6}}>{x}</Text></View>)}</ScrollView>
<Card><View style={{flexDirection:'row',alignItems:'center',gap:10,marginBottom:12}}><Avatar name="BT" size={38}/><View style={{flex:1}}><Text style={{color:C.text,fontWeight:'800'}}>baleshwar_traveller</Text><Text style={s.muted}>Balasore, Odisha · 2h ago</Text></View><Ionicons name="ellipsis-horizontal" color="white" size={20}/></View>
<View style={{height:220,borderRadius:15,backgroundColor:'#244C4A',alignItems:'center',justifyContent:'center'}}><Ionicons name="image-outline" size={48} color="#D9E8E4"/><Text style={{color:'#D9E8E4',marginTop:8}}>Your post preview appears here</Text></View>
<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:14}}><View style={{flexDirection:'row',gap:18}}><Ionicons name="heart-outline" size={23} color="#F472B6"/><Ionicons name="chatbubble-outline" size={22} color="white"/><Ionicons name="paper-plane-outline" size={22} color="white"/></View><Ionicons name="bookmark-outline" size={22} color="white"/></View>
<Text style={{color:C.text,fontWeight:'700',marginTop:10}}>1.8K likes</Text><Text style={{color:C.muted,marginTop:4}}>Boita Bandana vibes ✨ Our culture, our Odisha ❤️</Text></Card>
<Text style={s.title}>Suggested creators</Text><Card><View style={{flexDirection:'row',alignItems:'center',gap:12}}><Avatar name="OD" size={46}/><View style={{flex:1}}><Text style={{color:C.text,fontWeight:'800'}}>odia_visuals</Text><Text style={s.muted}>Travel · Culture · Cinematic</Text></View><TouchableOpacity style={{backgroundColor:C.purple,padding:10,borderRadius:12}}><Text style={{color:'white',fontWeight:'700'}}>Follow</Text></TouchableOpacity></View></Card>
</ScrollView></Screen>}

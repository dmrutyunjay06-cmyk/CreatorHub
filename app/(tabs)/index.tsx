import React,{useCallback,useEffect,useState} from 'react';
import {ScrollView,View,Text,TouchableOpacity,RefreshControl,ActivityIndicator,Alert} from 'react-native';
import {useRouter} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {Screen,Heading,Avatar,Card,C,s} from '../../components/ui';
import {supabase} from '../../lib/supabase';
import {getCurrentUser,ensureProfile,formatCount} from '../../lib/social';

type Post={id:string;user_id:string;caption:string;media_url:string|null;media_type:string;created_at:string;profile?:any;likes:number;comments:number;liked:boolean;saved:boolean};
export default function Home(){
 const router=useRouter();const [posts,setPosts]=useState<Post[]>([]);const [user,setUser]=useState<any>(null);const [loading,setLoading]=useState(true);const [refreshing,setRefreshing]=useState(false);
 const load=useCallback(async()=>{
  try{
   const u=await getCurrentUser();if(!u){router.replace('/(auth)/login');return;}setUser(u);await ensureProfile(u);
   const {data,error}=await supabase.from('posts').select('*').order('created_at',{ascending:false}).limit(40);if(error)throw error;
   const rows=data||[];const ids=rows.map((p:any)=>p.id);const userIds=[...new Set(rows.map((p:any)=>p.user_id))];
   const [profiles,likes,comments,mine,saved]=await Promise.all([
    userIds.length?supabase.from('profiles').select('id,username,full_name,avatar_url').in('id',userIds):Promise.resolve({data:[]}),
    ids.length?supabase.from('post_likes').select('post_id').in('post_id',ids):Promise.resolve({data:[]}),
    ids.length?supabase.from('comments').select('post_id').in('post_id',ids):Promise.resolve({data:[]}),
    ids.length?supabase.from('post_likes').select('post_id').eq('user_id',u.id).in('post_id',ids):Promise.resolve({data:[]}),
    ids.length?supabase.from('saved_posts').select('post_id').eq('user_id',u.id).in('post_id',ids):Promise.resolve({data:[]})
   ]);
   const pmap=new Map((profiles.data||[]).map((x:any)=>[x.id,x]));
   setPosts(rows.map((p:any)=>({...p,profile:pmap.get(p.user_id),likes:(likes.data||[]).filter((x:any)=>x.post_id===p.id).length,comments:(comments.data||[]).filter((x:any)=>x.post_id===p.id).length,liked:(mine.data||[]).some((x:any)=>x.post_id===p.id),saved:(saved.data||[]).some((x:any)=>x.post_id===p.id)})));
  }catch(e:any){Alert.alert('CreatorHub',e.message||'Could not load feed.');}finally{setLoading(false);setRefreshing(false);}
 },[router]);
 useEffect(()=>{load();},[load]);
 const toggleLike=async(p:Post)=>{if(!user)return;const next=!p.liked;setPosts(old=>old.map(x=>x.id===p.id?{...x,liked:next,likes:x.likes+(next?1:-1)}:x));const q=next?supabase.from('post_likes').insert({post_id:p.id,user_id:user.id}):supabase.from('post_likes').delete().eq('post_id',p.id).eq('user_id',user.id);const {error}=await q;if(error){Alert.alert('Like failed',error.message);load();}};
 const toggleSave=async(p:Post)=>{if(!user)return;const next=!p.saved;setPosts(old=>old.map(x=>x.id===p.id?{...x,saved:next}:x));const q=next?supabase.from('saved_posts').insert({post_id:p.id,user_id:user.id}):supabase.from('saved_posts').delete().eq('post_id',p.id).eq('user_id',user.id);const {error}=await q;if(error){Alert.alert('Save failed',error.message);load();}};
 return <Screen><Heading right={<View style={{flexDirection:'row',gap:18}}><TouchableOpacity onPress={()=>router.push('/(tabs)/explore')}><Ionicons name="search" size={23} color="white"/></TouchableOpacity><TouchableOpacity onPress={()=>router.push('/messages')}><Ionicons name="chatbubble-ellipses-outline" size={23} color="white"/></TouchableOpacity></View>}/><ScrollView showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={()=>{setRefreshing(true);load();}} tintColor={C.purple}/>}>
 <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginVertical:16}}><Text style={{color:'white',fontSize:18,fontWeight:'900'}}>Your creator feed</Text><TouchableOpacity onPress={()=>router.push('/(tabs)/create')}><Text style={{color:'#C084FC',fontWeight:'800'}}>+ Create post</Text></TouchableOpacity></View>
 {loading?<ActivityIndicator color={C.purple} size="large" style={{marginTop:35}}/>:posts.length===0?<Card><Ionicons name="images-outline" size={38} color={C.purple}/><Text style={{color:'white',fontWeight:'800',fontSize:16,marginTop:10}}>Your feed starts here</Text><Text style={[s.muted,{marginTop:5}]}>Follow creators or publish your first post. Real posts from real CreatorHub accounts will appear here.</Text><TouchableOpacity onPress={()=>router.push('/(tabs)/explore')} style={{backgroundColor:C.purple,padding:12,borderRadius:12,marginTop:15,alignSelf:'flex-start'}}><Text style={{color:'white',fontWeight:'800'}}>Discover creators</Text></TouchableOpacity></Card>:posts.map(p=><Card key={p.id}>
 <View style={{flexDirection:'row',alignItems:'center',gap:10,marginBottom:12}}><Avatar name={p.profile?.username||'CH'} size={40}/><View style={{flex:1}}><Text style={{color:C.text,fontWeight:'800'}}>{p.profile?.full_name||p.profile?.username||'Creator'}</Text><Text style={s.muted}>@{p.profile?.username||'creator'}</Text></View><Text style={s.muted}>{new Date(p.created_at).toLocaleDateString()}</Text></View>
 {p.media_url?<View style={{height:230,borderRadius:14,overflow:'hidden',backgroundColor:C.surface2,alignItems:'center',justifyContent:'center'}}><Text style={{color:C.muted}}>Media preview</Text></View>:null}
 {p.caption?<Text style={{color:C.text,lineHeight:21,marginTop:p.media_url?12:0}}>{p.caption}</Text>:null}
 <View style={{flexDirection:'row',alignItems:'center',gap:20,marginTop:14}}>
 <TouchableOpacity onPress={()=>toggleLike(p)} style={{flexDirection:'row',alignItems:'center',gap:6}}><Ionicons name={p.liked?'heart':'heart-outline'} size={23} color={p.liked?'#F472B6':'white'}/><Text style={{color:C.muted}}>{formatCount(p.likes)}</Text></TouchableOpacity>
 <TouchableOpacity onPress={()=>router.push({pathname:'/messages',params:{postId:p.id}})} style={{flexDirection:'row',alignItems:'center',gap:6}}><Ionicons name="chatbubble-outline" size={21} color="white"/><Text style={{color:C.muted}}>{p.comments}</Text></TouchableOpacity>
 <View style={{flex:1}}/><TouchableOpacity onPress={()=>toggleSave(p)}><Ionicons name={p.saved?'bookmark':'bookmark-outline'} size={22} color={p.saved?C.purple:'white'}/></TouchableOpacity>
 </View></Card>)}
 </ScrollView></Screen>;
}

import React from 'react';
import {AbsoluteFill,Img,staticFile,useCurrentFrame,registerRoot,Composition} from 'remotion'
const pos={position:'absolute'},step=(t,len)=>1-Math.pow(1-Math.max(0,Math.min(1,t/len)),3)
function Page({i,t}) {
 const enter=step(t+1,10),box=step(t-3,9),hi=step(t-7,9)
 if(t<0)return null
 const shift=(1-step(t-11,15))*(i===0?328:0)
 return <>
 <div style={{...pos,top:(i?834:72)+shift+325*(1-enter),left:i?282:62,width:738,height:i?822:888,backgroundColor:'#fff',borderTop:'8px solid #111',overflow:'hidden',boxShadow:'-7px 12px 35px #0008',opacity:Math.min(1,1.55*enter)}}>
 <Img src={staticFile('full'+i+'.png')} style={{width:738}}/>
 <div style={{...pos,left:564,top:205,width:152*hi,height:42,mixBlendMode:'multiply',background:'#65ffbd',transform:'rotate(-1deg)'}}/>
 </div>
 <div style={{...pos,top:(i?1289:524)+shift,left:i?56:422,transform:'translateX('+((1-box)*(i?-315:315))+'px)',opacity:box,width:596,height:247,boxSizing:'border-box',background:'radial-gradient(ellipse at 55% 89%,#464543,#2d302f 72%)',boxShadow:'0 12px 34px #0009,inset 0 1px 0 #ffffff30',border:'15px solid #171a19',borderRadius:54,color:'#ffedce',fontFamily:'"PingFang SC",sans-serif',fontWeight:900,padding:'21px 36px',lineHeight:1.18}}>
 <div style={{fontSize:60,letterSpacing:2,WebkitTextStroke:'1.4px'}}>{i?'亲爱的安先生':'薛辉小清新'}</div>
 <div style={{fontSize:43,display:'flex',gap:14,alignItems:'baseline',marginTop:5,whiteSpace:'nowrap'}}>粉丝指数 <span style={{colorScheme:"dark",fontWeight:800,fontSize:70,color:'#61efb5',letterSpacing:-2,fontFamily:'"Avenir Next", "PingFang SC"',WebkitTextStroke:'1.6px',opacity:step(t-5,5)}}>{i?'230.8':'290.3'}<span style={{fontSize:52}}>万+</span></span></div>
 </div>
 </>
}
function Scene(){
 const f=useCurrentFrame()
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 48%,#454d48,#272e2b 67%,#111615 100%)'}}>
 <svg style={{...pos,inset:0}} width="1080" height="1920">
 <defs><pattern id="hx" width="210" height="121.244" patternUnits="userSpaceOnUse"><path d="M0 60.62L35 0H105L140 60.62H210 M0 60.62L35 121.24H105L140 60.62" fill="none" stroke="#0e1412" strokeWidth="4" opacity=".65"/><path d="M1 62L36 2H104L138 62H210" fill="none" stroke="#fff" opacity=".09"/></pattern>
 <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".38" numOctaves="3"/></filter></defs>
 <rect width="1080" height="1920" fill="url(#hx)"/><rect width="1080" height="1920" filter="url(#paper)" opacity=".14"/></svg>
 <div style={{...pos,inset:0,transform:'scale('+(1+0.022*f/102)+')'}}>
 <Page i={0} t={f+2}/><Page i={1} t={f-18}/>
 </div>
 <div style={{...pos,bottom:0,width:1080,height:330,background:'linear-gradient(transparent,#101514 59%)'}}/>
 </AbsoluteFill>
}
registerRoot(()=> <Composition id="Screens" component={Scene} width={1080} height={1920} fps={30} durationInFrames={103}/>)

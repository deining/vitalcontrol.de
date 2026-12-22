/*******************************************************************************
*
* V I T A L C O N T R O L    D E M O N S T R A T I O N    A P P
*
*                                             specification: Urban GmbH & Co. KG
*                                         programming: Tara Systems GmbH, Munich
*
********************************************************************************
*
* Urban VitalControl is a novel equipment for digital health control of farm
* animals suitable for a variety of documentation and monitoring tasks.
*
* The device combines an RFID reader for animal transponders with a rectal
* fever thermometer. Data transfer and exchange is possible via USB, WiFi
* or bluetooth
*
* VitalControl device is developed and distributed by Urban GmbH & Co.KG:
* https://www.urbanonline.de
*
* For further information visit the product home page:
* https://www.vitalcontrol.de
*
* This file is part of demonstration application developed in order to be able
* to demonstrate the use of the device to both interested parties and 
* prospective customers.
*
* The demonstration application is browser based and can be run from inside any
*  WebGL enabled web browser (Firefox, Chrome, Edge, ...):
*
* Version  : 13.03
* Profile  : WebGLDemonstrator
* Platform : Web.WebGL.RGBA8888
*
*******************************************************************************/

var index;if(!index)throw new Error("The application file '_project.js' isn't yet loaded!"
);if(index.acg)throw new Error("The unit file 'Views.js' included twice!");index.
acg=(function(){var A=index;var C={};
var Cg=[1,1];var BC=[0,0];var E_=[0,0,0,0];var Hu="\uFEFF";var I6="No matrix to perform 3D transformation";
var IC="Can not display the warp aspect of the superior group. Endless recursive "+
"dependency.";
C.C_={KW:null,Aly:1,Alx:1,AR:0xFFFFFFFF,Kx:function(C2,aClip,aOffset,Cl,aBlend){var
B;var AgQ=this.Alx;var AgR=this.Aly;var AdW=A.abf(this.Ew,aOffset);var AdX=A.abf(
this.EH,aOffset);var Al0;var Al1;var B6=this.AR;if(A.aaX(AdW,AdX))return;aBlend=
aBlend&&((this.U&0x2)===0x2);Cl=Cl+1;Al0=Al1=B6;if(Cl<256){Al0=(Al0&0x00FFFFFF)|((((
Cl*((Al0>>24)&0xFF))>>8)&0xFF)<<24);Al1=(Al1&0x00FFFFFF)|((((Cl*((Al1>>24)&0xFF)
)>>8)&0xFF)<<24);}if((AgQ===1)&&(AgR===1))C2.AvG(aClip,AdW,AdX,Al0,Al1,aBlend);else
C2.BjH(aClip,AdW,AdX,AgQ,AgR,Al0,Al1,aBlend);},GetExtent:function(){var AgQ=this.
Alx;var AgR=this.Aly;var AdW=this.Ew;var AdX=this.EH;if(((AgQ===1)&&(AgR===1))||
A.aaX(AdW,AdX))return A.Core.AkE.GetExtent.call(this);var Ai0=AgQ/2;var Ai1=AgR/
2;var Ap0=AdW[0];var Ap1=AdW[1];var Ap2=AdX[0];var Ap3=AdX[1];var Ki=Ap2-Ap0;var
Kj=Ap3-Ap1;var I_=Math.sqrt((Ki*Ki)+(Kj*Kj));Ki=Ki/I_;Kj=Kj/I_;var BdS=Ap0+(Kj*Ai0
);var BdT=Ap1-(Ki*Ai0);var AKg=Ap2+(Kj*Ai1);var AKh=Ap3-(Ki*Ai1);var AKi=Ap2-(Kj
*Ai1);var AKj=Ap3+(Ki*Ai1);var AKk=Ap0-(Kj*Ai0);var AKl=Ap1+(Ki*Ai0);var left=BdS;
var right=BdS;var top=BdT;var bottom=BdT;if(AKg<left)left=AKg;if(AKi<left)left=AKi;
if(AKk<left)left=AKk;if(AKg>right)right=AKg;if(AKi>right)right=AKi;if(AKk>right)
right=AKk;if(AKh<top)top=AKh;if(AKj<top)top=AKj;if(AKl<top)top=AKl;if(AKh>bottom
)bottom=AKh;if(AKj>bottom)bottom=AKj;if(AKl>bottom)bottom=AKl;var Az=[left|0,top|
0,right|0,bottom|0];Az=[].concat(Az.slice(0,2),A.abf(Az.slice(2,4),Cg));return Az;
},R3:function(G){var B;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));},A$V:function(E){var B;if(E<1)E=1;if(E===this.Aly)return;if(!!this.Ab&&((this.
U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Aly=E;if(!!this.Ab&&((this.U&0x1
)===0x1))this.Ab.Bj(this.GetClipping());if(((E!==1)||(this.Alx!==1))&&!this.KW){
this.KW=A.aaL(A.aci.AtB);if(this.KW.Og)A.zV([this,this.R3],this.KW,0);}if(((E===
1)&&(this.Alx===1))&&!!this.KW){if(this.KW.Og)A.z9([this,this.R3],this.KW,0);this.
KW=null;}},A$U:function(E){var B;if(E<1)E=1;if(E===this.Alx)return;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Alx=E;if(!!this.Ab&&((this.
U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if(((E!==1)||(this.Aly!==1))&&!this.
KW){this.KW=A.aaL(A.aci.AtB);if(this.KW.Og)A.zV([this,this.R3],this.KW,0);}if(((
E===1)&&(this.Aly===1))&&!!this.KW){if(this.KW.Og)A.z9([this,this.R3],this.KW,0);
this.KW=null;}},NF:function(E){var B;if(E<1)E=1;if((E===this.Alx)&&(E===this.Aly
))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.
Alx=E;this.Aly=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if((E!==1)&&!this.KW){this.KW=A.aaL(A.aci.AtB);if(this.KW.Og)A.zV([this,this.
R3],this.KW,0);}if((E===1)&&!!this.KW){if(this.KW.Og)A.z9([this,this.R3],this.KW
,0);this.KW=null;}},L:function(E){var B;if(E===this.AR)return;this.AR=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());},Af:function(E){if(E)this.
Ct(0x400,0x0);else this.Ct(0x0,0x400);},Ft:function(){var B;return((this.U&0x1)===
0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},_Init:function(
aArg){A.Core.AkE._Init.call(this,aArg);this.__proto__=C.C_;},_Mark:function(D){var
B;A.Core.AkE._Mark.call(this,D);if((B=this.KW)&&(B._cycle!=D))B._Mark(B._cycle=D
);},_className:"Views::Line"};C.AL={AN3:0xFFFFFFFF,AN4:0xFFFFFFFF,AN8:0xFFFFFFFF
,AN7:0xFFFFFFFF,AR:0xFFFFFFFF,Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;var DF=
this.AN7;var DQ=this.AN8;var DL=this.AN3;var DP=this.AN4;var B6=this.AR;aBlend=aBlend&&((
this.U&0x2)===0x2);Cl=Cl+1;if((((DF===DQ)&&(DL===DP))&&(DF===DL))&&(DF===0xFFFFFFFF
))DF=DQ=DL=DP=B6;else if(B6!==0xFFFFFFFF){DF=(DF&0x00FFFFFF)|((((((DF>>24)&0xFF)
*(((B6>>24)&0xFF)+1))>>8)&0xFF)<<24);DF=(DF&0xFFFFFF00)|((((DF&0xFF)*((B6&0xFF)+
1))>>8)&0xFF);DF=(DF&0xFFFF00FF)|((((((DF>>8)&0xFF)*(((B6>>8)&0xFF)+1))>>8)&0xFF
)<<8);DF=(DF&0xFF00FFFF)|((((((DF>>16)&0xFF)*(((B6>>16)&0xFF)+1))>>8)&0xFF)<<16);
DQ=(DQ&0x00FFFFFF)|((((((DQ>>24)&0xFF)*(((B6>>24)&0xFF)+1))>>8)&0xFF)<<24);DQ=(DQ&
0xFFFFFF00)|((((DQ&0xFF)*((B6&0xFF)+1))>>8)&0xFF);DQ=(DQ&0xFFFF00FF)|((((((DQ>>8
)&0xFF)*(((B6>>8)&0xFF)+1))>>8)&0xFF)<<8);DQ=(DQ&0xFF00FFFF)|((((((DQ>>16)&0xFF)
*(((B6>>16)&0xFF)+1))>>8)&0xFF)<<16);DL=(DL&0x00FFFFFF)|((((((DL>>24)&0xFF)*(((B6>>
24)&0xFF)+1))>>8)&0xFF)<<24);DL=(DL&0xFFFFFF00)|((((DL&0xFF)*((B6&0xFF)+1))>>8)&
0xFF);DL=(DL&0xFFFF00FF)|((((((DL>>8)&0xFF)*(((B6>>8)&0xFF)+1))>>8)&0xFF)<<8);DL=(
DL&0xFF00FFFF)|((((((DL>>16)&0xFF)*(((B6>>16)&0xFF)+1))>>8)&0xFF)<<16);DP=(DP&0x00FFFFFF
)|((((((DP>>24)&0xFF)*(((B6>>24)&0xFF)+1))>>8)&0xFF)<<24);DP=(DP&0xFFFFFF00)|((((
DP&0xFF)*((B6&0xFF)+1))>>8)&0xFF);DP=(DP&0xFFFF00FF)|((((((DP>>8)&0xFF)*(((B6>>8
)&0xFF)+1))>>8)&0xFF)<<8);DP=(DP&0xFF00FFFF)|((((((DP>>16)&0xFF)*(((B6>>16)&0xFF
)+1))>>8)&0xFF)<<16);}if(Cl<256){DF=(DF&0x00FFFFFF)|((((Cl*((DF>>24)&0xFF))>>8)&
0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((Cl*((DQ>>24)&0xFF))>>8)&0xFF)<<24);DL=(DL&0x00FFFFFF
)|((((Cl*((DL>>24)&0xFF))>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF
))>>8)&0xFF)<<24);}C2.AvU(aClip,A.abh(this.M,aOffset),DF,DQ,DP,DL,aBlend);},Aw7:
function(E){var B;if(E===this.AN3)return;this.AN3=E;if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},Aw8:function(E){var B;if(E===this.AN4)return;this.AN4=
E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Aw_:function(E){var B;
if(E===this.AN8)return;this.AN8=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(
this.M);},Aw9:function(E){var B;if(E===this.AN7)return;this.AN7=E;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);},L:function(E){var B;if(E===this.AR)return;
this.AR=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Ft:function(){
var B;return((this.U&0x1)===0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.
Ct(0x0,0x1);},_Init:function(aArg){A.Core.Ex._Init.call(this,aArg);this.__proto__=
C.AL;},_className:"Views::Rectangle"};C.BY={Width:1,AR:0xFFFFFFFF,Kx:function(C2
,aClip,aOffset,Cl,aBlend){var B;var DF;var DQ;var DL;var DP;var B6=this.AR;aBlend=
aBlend&&((this.U&0x2)===0x2);Cl=Cl+1;DF=DQ=DL=DP=B6;if(Cl<256){DF=(DF&0x00FFFFFF
)|((((Cl*((DF>>24)&0xFF))>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((Cl*((DQ>>24)&0xFF
))>>8)&0xFF)<<24);DL=(DL&0x00FFFFFF)|((((Cl*((DL>>24)&0xFF))>>8)&0xFF)<<24);DP=(
DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF))>>8)&0xFF)<<24);}C2.BjF(aClip,A.abh(this.M
,aOffset),this.Width,DF,DQ,DP,DL,aBlend);},NF:function(E){var B;if(E<0)E=0;if(E===
this.Width)return;this.Width=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.
M);},L:function(E){var B;if(E===this.AR)return;this.AR=E;if(!!this.Ab&&((this.U&
0x1)===0x1))this.Ab.Bj(this.M);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(
0x0,0x1);},_Init:function(aArg){A.Core.Ex._Init.call(this,aArg);this.__proto__=C.
BY;},_className:"Views::Border"};C.N$={timer:null,Al:null,M_:-1,AR:0xFFFFFFFF,AvH:
0x1F,Ud:0,Dy:0,AnO:A.wf,VZ:false,Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;var
NP=this.Ud;if(this.M_>=0)NP=this.M_;if(!this.Al||(NP>=this.Al.NoOfFrames))return;
this.Al.Update();var DF;var DQ;var DP;var DL;var B6=this.AR;var Kq=(((Cl+1)*255)>>
8)+1;var OB=this.AvH;var Az=A.abh(this.M,aOffset);var ALJ=A.abe([Az[2]-Az[0],Az[
3]-Az[1]],this.AnO);aBlend=aBlend&&((this.U&0x2)===0x2);DF=DQ=DL=DP=B6;if(Kq<256
){DF=(DF&0x00FFFFFF)|((((((DF>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((((
DQ>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((((DP>>24)&0xFF)*Kq)>>8)&
0xFF)<<24);DL=(DL&0x00FFFFFF)|((((((DL>>24)&0xFF)*Kq)>>8)&0xFF)<<24);}if(((this.
AnO[0]>0)&&(ALJ[0]>0))&&!((OB&0x5)===0x5)){var d=((this.Al.FrameSize[0]/3)|0)-ALJ[
0];if(((OB&0x1)===0x1)){if(aClip[2]>Az[2])aClip=A.abN(aClip,Az[2]);if(d>0)Az=A.abN(
Az,Az[2]+d);OB=OB|0x4;}else if(((OB&0x4)===0x4)){if(aClip[0]<Az[0])aClip=[].concat(
Az[0],aClip.slice(1,4));if(d>0)Az=[].concat(Az[0]-d,Az.slice(1,4));OB=OB|0x1;}else{
if(aClip[0]<Az[0])aClip=[].concat(Az[0],aClip.slice(1,4));if(aClip[2]>Az[2])aClip=
A.abN(aClip,Az[2]);if(d>0){Az=[].concat(Az[0]-((d/2)|0),Az.slice(1,4));Az=A.abN(
Az,(Az[2]+d)-((d/2)|0));}OB=OB|0x5;}}if(((this.AnO[1]>0)&&(ALJ[1]>0))&&!((OB&0xA
)===0xA)){var d=((this.Al.FrameSize[1]/3)|0)-ALJ[1];if(((OB&0x2)===0x2)){if(aClip[
3]>Az[3])aClip=[].concat(aClip.slice(0,3),Az[3]);if(d>0)Az=[].concat(Az.slice(0,
3),Az[3]+d);OB=OB|0x8;}else if(((OB&0x8)===0x8)){if(aClip[1]<Az[1])aClip=A.abP(aClip
,Az[1]);if(d>0)Az=A.abP(Az,Az[1]-d);OB=OB|0x2;}else{if(aClip[1]<Az[1])aClip=A.abP(
aClip,Az[1]);if(aClip[3]>Az[3])aClip=[].concat(aClip.slice(0,3),Az[3]);if(d>0){Az=
A.abP(Az,Az[1]-((d/2)|0));Az=[].concat(Az.slice(0,3),(Az[3]+d)-((d/2)|0));}OB=OB|
0xA;}}C2.BjE(aClip,this.Al,NP,Az,OB,DF,DQ,DP,DL,aBlend);},R3:function(G){var B;if(
!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},My:function(G){var B;var NP=
this.M_;var TK=0;if(!!this.Al)TK=this.Al.NoOfFrames*this.Al.FrameDelay;if((!!this.
timer&&(this.M_<0))&&(TK>0))this.Dy=this.timer.Bp-(this.Ud*this.Al.FrameDelay);if(
!!this.timer&&(TK>0)){var Av=(this.timer.Bp-this.Dy)|0;NP=(Av/this.Al.FrameDelay
)|0;if(Av>=TK){NP=NP%this.Al.NoOfFrames;this.Dy=this.timer.Bp-(Av%TK);}}if(((NP!==
this.M_)&&!!this.Ab)&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);this.M_=NP;if(!TK&&
!!this.timer){A.z9([this,this.My],this.timer,0);this.timer=null;}},L:function(E){
var B;if(E===this.AR)return;this.AR=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.
Bj(this.M);},ZK:function(E){var B;if(this.VZ===E)return;this.VZ=E;this.M_=-1;if(
!E&&!!this.timer){A.z9([this,this.My],this.timer,0);this.timer=null;}if(E){this.
timer=A._GetAutoObject(A.acl.AeE);A.zV([this,this.My],this.timer,0);A.pe([this,this.
My],this);}if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},A_8:function(
E){var B;if(E===this.AvH)return;this.AvH=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.M);},Cx:function(E){var B;if(E<0)E=0;if((E===this.Ud)&&(this.M_===-1)
)return;this.Ud=E;if(!this.timer)this.M_=-1;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.M);},Ax:function(E){var B;if(E===this.Al)return;if(!!this.Al&&this.Al.
Og)A.z9([this,this.R3],this.Al,0);this.Al=E;this.M_=-1;if(!!E&&E.Og)A.zV([this,this.
R3],E,0);if(this.VZ){this.ZK(false);this.ZK(true);}if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1
);},A$n:function(E){var B;if(E[0]<0)E=[0,E[1]];if(E[1]<0)E=[E[0],0];if(A.aaX(E,this.
AnO))return;this.AnO=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&!((this.AvH&0xF)===
0xF))this.Ab.Bj(this.M);},_Init:function(aArg){A.Core.Ex._Init.call(this,aArg);this.
__proto__=C.N$;},_Mark:function(D){var B;A.Core.Ex._Mark.call(this,D);if((B=this.
timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Al)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Views::Frame"};C.Ap={timer:null,Al:null,Dy:0,M_:0,AR:0xFFFFFFFF
,Ks:0x12,Ud:0,G$:255,VZ:false,Abt:false,Kx:function(C2,aClip,aOffset,Cl,aBlend){
var B;var NP=this.Ud;if(this.M_>=0)NP=this.M_;if(!this.Al||(NP>=this.Al.NoOfFrames
))return;this.Al.Update();var AE=this.De();var C8=this.Al.FrameSize;if((AE[0]>=AE[
2])||(AE[1]>=AE[3]))return;var DF;var DQ;var DP;var DL;var B6=this.AR;var Kq=(((
Cl+1)*this.G$)>>8)+1;aBlend=aBlend&&((this.U&0x2)===0x2);DF=DQ=DL=DP=B6;if(Kq<256
){DF=(DF&0x00FFFFFF)|((((((DF>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((((
DQ>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((((DP>>24)&0xFF)*Kq)>>8)&
0xFF)<<24);DL=(DL&0x00FFFFFF)|((((((DL>>24)&0xFF)*Kq)>>8)&0xFF)<<24);}if(A.aaX([
AE[2]-AE[0],AE[3]-AE[1]],C8))C2.A60(aClip,this.Al,NP,A.abh(this.M,aOffset),A.abe(
this.M.slice(0,2),AE.slice(0,2)),DF,DQ,DP,DL,aBlend);else C2.Bp5(aClip,this.Al,NP
,A.abh(AE,aOffset),[].concat(BC,C8),DF,DQ,DP,DL,aBlend,true);},R3:function(G){var
B;if(((this.Abt&&!!this.Al)&&(this.Al.FrameSize[0]>0))&&(this.Al.FrameSize[1]>0)
)this.H(this.De());if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},My:function(
G){var B;var NP=this.M_;var TK=0;if(!!this.Al)TK=this.Al.NoOfFrames*this.Al.FrameDelay;
if((!!this.timer&&(this.M_<0))&&(TK>0))this.Dy=this.timer.Bp-(this.Ud*this.Al.FrameDelay
);if(!!this.timer&&(TK>0)){var Av=(this.timer.Bp-this.Dy)|0;NP=(Av/this.Al.FrameDelay
)|0;if(Av>=TK){NP=NP%this.Al.NoOfFrames;this.Dy=this.timer.Bp-(Av%TK);}}if(((NP!==
this.M_)&&!!this.Ab)&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);this.M_=NP;if(!TK&&
!!this.timer){A.z9([this,this.My],this.timer,0);this.timer=null;}},Jk:function(E
){if(E===this.Abt)return;this.Abt=E;if(((E&&!!this.Al)&&(this.Al.FrameSize[0]>0)
)&&(this.Al.FrameSize[1]>0))this.H(this.De());},L:function(E){var B;if(E===this.
AR)return;this.AR=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},ZK:function(
E){var B;if(this.VZ===E)return;this.VZ=E;this.M_=-1;if(!E&&!!this.timer){A.z9([this
,this.My],this.timer,0);this.timer=null;}if(E){this.timer=A._GetAutoObject(A.acl.
AeE);A.zV([this,this.My],this.timer,0);A.pe([this,this.My],this);}if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);},A6:function(E){var B;if(E===this.Ks)return;
this.Ks=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Cx:function(E){
var B;if(E<0)E=0;if((E===this.Ud)&&(this.M_===-1))return;this.Ud=E;if(!this.timer
)this.M_=-1;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Ax:function(
E){var B;if(E===this.Al)return;if(!!this.Al&&this.Al.Og)A.z9([this,this.R3],this.
Al,0);this.Al=E;this.M_=-1;if(!!E&&E.Og)A.zV([this,this.R3],E,0);if(this.VZ){this.
ZK(false);this.ZK(true);}if(((this.Abt&&!!E)&&(E.FrameSize[0]>0))&&(E.FrameSize[
1]>0))this.H(this.De());if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},
C1:function(E){var B;if(E>255)E=255;if(E<0)E=0;if(E===this.G$)return;this.G$=E;if(
!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Af:function(E){if(E)this.Ct(
0x400,0x0);else this.Ct(0x0,0x400);},Ft:function(){var B;return((this.U&0x1)===0x1
);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},De:function(){var
B;if(!this.Al)return E_;var Bu=this.Ks;var C8=this.Al.FrameSize;var Bf=this.M;var
width=Bf[2]-Bf[0];var height=Bf[3]-Bf[1];if(!C8[0]||!C8[1])return E_;var Di=[0,0
,width,height];var B7=Di;if(((Bu&0x40)===0x40)){var A5d=((((Di[2]-Di[0])<<16)+((
C8[0]/2)|0))/C8[0])|0;var ABG=((((Di[3]-Di[1])<<16)+((C8[1]/2)|0))/C8[1])|0;var Ajo=
A5d;if(ABG>Ajo)Ajo=ABG;B7=A.abL(B7,((C8[0]*Ajo)+32768)>>16);B7=A.abI(B7,((C8[1]*
Ajo)+32768)>>16);}else if(((Bu&0x80)===0x80)){var A5d=((((Di[2]-Di[0])<<16)+((C8[
0]/2)|0))/C8[0])|0;var ABG=((((Di[3]-Di[1])<<16)+((C8[1]/2)|0))/C8[1])|0;var Ajo=
A5d;if(ABG<Ajo)Ajo=ABG;B7=A.abL(B7,((C8[0]*Ajo)+32768)>>16);B7=A.abI(B7,((C8[1]*
Ajo)+32768)>>16);}else if(!((Bu&0x100)===0x100))B7=A.abK(B7,C8);if((B7[2]-B7[0])
!==(Di[2]-Di[0])){if(((Bu&0x4)===0x4))B7=A.abM(B7,Di[2]-(B7[2]-B7[0]));else if(((
Bu&0x2)===0x2))B7=A.abM(B7,(Di[0]+(((Di[2]-Di[0])/2)|0))-(((B7[2]-B7[0])/2)|0));
}if((B7[3]-B7[1])!==(Di[3]-Di[1])){if(((Bu&0x20)===0x20))B7=A.abO(B7,Di[3]-(B7[3
]-B7[1]));else if(((Bu&0x10)===0x10))B7=A.abO(B7,(Di[1]+(((Di[3]-Di[1])/2)|0))-(((
B7[3]-B7[1])/2)|0));}B7=A.abh(B7,Bf.slice(0,2));return B7;},Bl8:function(){return this.
AR;},ATn:function(){return this.Ud;},_Init:function(aArg){A.Core.Ex._Init.call(this
,aArg);this.__proto__=C.Ap;},_Mark:function(D){var B;A.Core.Ex._Mark.call(this,D
);if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Al)&&(B._cycle
!=D))B._Mark(B._cycle=D);},_className:"Views::Image"};C.Text={B_:null,Eq:null,CL:
A.jV,String:A.jV,Oz:null,AmO:A.wf,Jn:0,Oo:0,Ac$:0,Bs:A.wf,Ks:0x12,AR:0xFFFFFFFF,
AfX:false,Abt:false,YJ:false,AOS:false,H5:false,Ln:function(){if(!!this.Oz){this.
A3h(this.Oz);this.Oz=null;}},Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;if((this.
CL===A.jV)||!this.B_)return;var Bu=this.Ks;var font=this.B_;var Di=A.abh(this.M,
aOffset);var DF;var DQ;var DP;var DL;var col=this.AR;var Kq=(((Cl+1)*255)>>8)+1;
var Kp=this.CL.charCodeAt(0)||0;var AE=A.abh(this.De(),aOffset);var Br=[Di[0]-AE[
0],(Di[1]-AE[1])-font.Ascent];if(Kp<1)return;DF=DQ=DL=DP=col;if(Kq<256){DF=(DF&0x00FFFFFF
)|((((((DF>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((((DQ>>24)&0xFF)*
Kq)>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((((DP>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DL=(
DL&0x00FFFFFF)|((((((DL>>24)&0xFF)*Kq)>>8)&0xFF)<<24);}if(((Bu&0x80)===0x80)){if(
this.Akr())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if((Kp===1)&&!((Bu&0x40)===
0x40)){C2.A7p(aClip,font,this.CL,2,(this.CL.charCodeAt(1)||0)-1,Di,Br,0,0,DF,DQ,
DP,DL,true);return;}var leading=font.Leading;if(this.Oo>0)leading=(this.Oo-font.
Ascent)-font.Descent;var Abb=(font.Ascent+font.Descent)+leading;var Bz1=aClip[1]-
AE[1];var Bz2=aClip[3]-AE[1];var A2t=AE[2]-AE[0];var Dj=0;var O=1;var B6=this.CL.
charCodeAt(1)||0;while(((Dj+Abb)<Bz1)&&(B6>0)){O=O+B6;Dj=Dj+Abb;B6=this.CL.charCodeAt(
O)||0;}while((Dj<Bz2)&&(B6>0)){var Mu=A.abe(Br,[0,Dj]);var AmH=0;var Pz=false;if(((((
Bu&0x40)===0x40)&&((this.CL.charCodeAt((O+B6)-1)||0)!==0x0A))&&((this.CL.charCodeAt(
O+1)||0)!==0x0A))&&((this.CL.charCodeAt(O+B6)||0)!==0x00))Pz=true;if(Pz&&!!(Bu&0x6
)){var AqE=O+B6;var AzK=this.CL.indexOf(String.fromCharCode(0x20),O+1);var AzL=this.
CL.indexOf(String.fromCharCode(0xA0),O+1);if(((AzK<0)||(AzK>=AqE))&&((AzL<0)||(AzL>=
AqE)))Pz=false;}if(Pz)AmH=A2t;else if(((Bu&0x4)===0x4))Mu=[(Mu[0]-A2t)+font.YN(this.
CL,O+1,B6-1),Mu[1]];else if(((Bu&0x2)===0x2))Mu=[(Mu[0]-((A2t/2)|0))+((font.YN(this.
CL,O+1,B6-1)/2)|0),Mu[1]];C2.A7p(aClip,font,this.CL,O+1,B6-1,Di,Mu,AmH,0,DF,DQ,DP
,DL,true);O=O+B6;Dj=Dj+Abb;B6=this.CL.charCodeAt(O)||0;}},H:function(E){var B;if(
A.aaY(E,this.M))return;var Bhg;Bhg=((B=this.M)[2]-B[0])!==(E[2]-E[0]);if((((Bhg&&
!this.Ac$)&&this.AfX)&&this.H5)&&!((this.U&0x2000)===0x2000)){this.CL=A.jV;this.
H5=false;A.pe([this,this.PA],this);}if(((this.YJ&&this.H5)&&!A.aaX([(B=this.M)[2
]-B[0],B[3]-B[1]],[E[2]-E[0],E[3]-E[1]]))&&!((this.U&0x2000)===0x2000)){this.CL=
A.jV;this.H5=false;A.pe([this,this.PA],this);}A.Core.Ex.H.call(this,E);A.pe([this
,this.Ajh],this);},BzT:function(aBidi,aRowStart,aRowEnd,aIndex){if(!aBidi)return aIndex;
aIndex=A.z1(aBidi,aRowStart,aRowEnd,aIndex);return aIndex;},BzS:function(aBidi,aRowStart
,aRowEnd,aIndex){if(!aBidi)return aIndex;aIndex=A.z0(aBidi,aRowStart,aRowEnd,aIndex
);return aIndex;},A3h:function(aBidi){if(!aBidi)return;A.rB(aBidi);},BAc:function(
aSize){var bidi=null;bidi=A.v3(aSize);return bidi;},Ajh:function(G){A.pe(this.Eq
,this);},PA:function(G){A.pe([this,this.X6],this);},X6:function(G){var B;if(this.
H5)return;var width=(B=this.M)[2]-B[0];var height=(B=this.M)[3]-B[1];var XY=-1;var
font=this.B_;if((!!font&&!!!font.Ascent)&&!!!font.Descent)font=null;if(this.AfX){
if(this.Ac$>0)XY=this.Ac$;else if(!this.Abt)XY=width-(this.Jn*2);else XY=width;if(
XY<0)XY=1;}if(!!this.Oz){this.A3h(this.Oz);this.Oz=null;}this.H5=true;if((this.String
!==A.jV)&&!!font){var length=this.String.length;if(this.AOS)this.Oz=this.BAc(length
);this.CL=font.Bpq(this.String,0,XY,length,this.Oz);if(!!this.Oz&&!this.Bk0()){this.
A3h(this.Oz);this.Oz=null;}}else this.CL=A.jV;this.AmO=BC;if(((this.YJ&&(this.CL
!==A.jV))&&!this.Abt)&&!!font){var Bu=this.Ks;var leading=font.Leading;var IN=this.
CL;var ALD=this.Akr();if(((Bu&0x80)===0x80)){if(ALD)Bu=(Bu&~0x80)|0x4;else Bu=(Bu&
~0x80)|0x1;}if(this.Oo>0)leading=(this.Oo-font.Ascent)-font.Descent;var ABB=(font.
Ascent+font.Descent)+leading;var Kp=IN.charCodeAt(0)||0;var Amm=((height+leading
)/ABB)|0;var A2H=false;var AKo=false;if(Amm<=0)Amm=1;if(Kp>Amm){var Be=0;var ABC=
0;var ALB=Kp-1;var Lc;var NQ=IN.length;var tmp=A.jV;if(!!(Bu&0x110)&&!!(Bu&0x28)
)Bu&=~0x110;if(!!(Bu&0x110))Bu&=~0x28;if(((Bu&0x20)===0x20))ABC=Kp-Amm;else if(((
Bu&0x10)===0x10)||((Bu&0x100)===0x100)){ABC=((Kp-Amm)/2)|0;ALB=(ABC+Amm)-1;}else
ALB=Amm-1;A2H=ABC>0;AKo=ALB<(Kp-1);for(Lc=1;Be<ABC;Be=Be+1)Lc=Lc+(IN.charCodeAt(
Lc)||0);if(AKo)for(NQ=Lc;Be<ALB;Be=Be+1)NQ=NQ+(IN.charCodeAt(NQ)||0);if(A2H){var
I_=IN.charCodeAt(Lc)||0;tmp=(Hu+A.abW(IN,Lc,I_))+Hu;tmp=A.abQ(tmp,0,(I_+2)&0xFFFF
);Lc=Lc+I_;if((tmp.charCodeAt(I_)||0)===0x0A){tmp=A.abQ(tmp,I_,0xFEFF);tmp=A.abQ(
tmp,I_+1,0x0A);}if((tmp.charCodeAt(2)||0)===0x0A){tmp=A.abQ(tmp,2,0xFEFF);tmp=A.
abQ(tmp,1,0x0A);}else tmp=A.abQ(tmp,1,0xFEFF);}tmp=tmp+A.abW(IN,Lc,NQ-Lc);if(AKo&&(
NQ>=Lc)){var I_=IN.charCodeAt(NQ)||0;var QU=(Hu+A.abW(IN,NQ,I_))+Hu;QU=A.abQ(QU,
0,(I_+2)&0xFFFF);QU=A.abQ(QU,1,0xFEFF);if((QU.charCodeAt(I_)||0)===0x0A){QU=A.abQ(
QU,I_,0xFEFF);QU=A.abQ(QU,I_+1,0x0A);}if((QU.charCodeAt(2)||0)===0x0A){QU=A.abQ(
QU,2,0xFEFF);QU=A.abQ(QU,1,0x0A);}else QU=A.abQ(QU,1,0xFEFF);tmp=tmp+QU;}IN=String.
fromCharCode(Amm&0xFFFF)+tmp;}var Be=0;var inx=1;var AK$=width-(this.Jn*2);if(this.
AfX&&(this.Ac$>0))AK$=this.Ac$;Kp=IN.charCodeAt(0)||0;for(;Be<Kp;Be=Be+1){var AmF=
A2H&&!Be;var AmG=AKo&&(Be===(Kp-1));var XN=false;var XO=false;var AuX=ALD;if((ALD&&
AmF)&&!AmG){AmF=false;AmG=true;}else if((ALD&&AmG)&&!AmF){AmG=false;AmF=true;}var
X7=inx+1;var I_=IN.charCodeAt(inx)||0;var Lc=X7;var NQ=(X7+I_)-2;var A3w=-1;var A3x=-
1;if(!this.AfX&&(font.YN(IN,X7,I_-1)>AK$)){var Apz=Bu;if(((Apz&0x2)===0x2)&&!!(Apz&
0x5))Apz&=~0x2;if(((Apz&0x2)===0x2))Apz&=~0x5;if(((Apz&0x4)===0x4))XN=true;else if(((
Apz&0x2)===0x2)){XN=true;XO=true;}else XO=true;}if((IN.charCodeAt(Lc)||0)===0x0A
)Lc=Lc+1;if((IN.charCodeAt(NQ)||0)===0x0A)NQ=NQ-1;while(XN&&((IN.charCodeAt(Lc)||
0)===0xFEFF))Lc=Lc+1;while(XO&&((IN.charCodeAt(NQ)||0)===0xFEFF))NQ=NQ-1;XN=XN&&
!AmG;XO=XO&&!AmF;while((((XN||XO)||AmF)||AmG)&&(Lc<NQ)){if((XN&&(AuX||!XO))||AmF
){if(A3w>0)IN=A.abQ(IN,A3w,0xFEFF);IN=A.abQ(IN,Lc,0x2026);A3w=Lc;Lc=Lc+1;AuX=!AuX;
AmF=false;if(font.YN(IN,X7,I_-1)<=AK$){XN=false;XO=false;}else XN=XN||!XO;}if((XO&&(
!AuX||!XN))||AmG){if(A3x>0)IN=A.abQ(IN,A3x,0xFEFF);IN=A.abQ(IN,NQ,0x2026);A3x=NQ;
NQ=NQ-1;AuX=!AuX;AmG=false;if(font.YN(IN,X7,I_-1)<=AK$){XN=false;XO=false;}else XO=
XO||!XN;}}inx=inx+I_;}this.AmO=[font.A7U(IN),((IN.charCodeAt(0)||0)*ABB)-leading
];this.CL=IN;}if(this.Abt&&(this.CL!==A.jV)){var AuJ=[this.Jn,0];this.U=this.U|0x2000;
this.H(A.abg(A.aaT(this.De(),AuJ),this.Bs));this.U=this.U&~0x2000;}if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);A.pe([this,this.Ajh],this);},Bnx:function(
E){if(E===this.AOS)return;this.AOS=E;this.CL=A.jV;this.H5=false;A.pe([this,this.
PA],this);},Hq:function(E){if(E<0)E=0;if(this.Jn===E)return;this.Jn=E;this.CL=A.
jV;this.H5=false;A.pe([this,this.PA],this);},AxG:function(E){var B;if(E<0)E=0;if(
this.Oo===E)return;this.Oo=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.
M);if(this.YJ){this.CL=A.jV;this.H5=false;A.pe([this,this.PA],this);}if(this.Abt&&
this.H5)this.H(A.abg(this.De(),this.Bs));if(this.H5)A.pe([this,this.Ajh],this);}
,Bnw:function(E){if(E===this.YJ)return;this.YJ=E;if(((this.AfX&&!!!this.Ac$)||E)||
!!this.Eq)this.U=this.U&~0x100;else this.U=this.U|0x100;this.CL=A.jV;this.H5=false;
A.pe([this,this.PA],this);},Rm:function(E){if(A.aa0(E,this.Eq))return;this.Eq=E;
if(((!!!this.Ac$&&this.AfX)||!!E)||this.YJ)this.U=this.U&~0x100;else this.U=this.
U|0x100;},Jk:function(E){if(E===this.Abt)return;this.Abt=E;if(E&&this.YJ){this.CL=
A.jV;this.H5=false;A.pe([this,this.PA],this);}if(E&&this.H5){var AuJ=[this.Jn,0];
this.U=this.U|0x2000;this.H(A.abg(A.aaT(this.De(),AuJ),this.Bs));this.U=this.U&~
0x2000;}},Bo9:function(E){if(E<0)E=0;if(E===this.Ac$)return;this.Ac$=E;if(this.AfX&&
this.H5){this.CL=A.jV;this.H5=false;A.pe([this,this.PA],this);}if(((!!!E&&this.AfX
)||this.YJ)||!!this.Eq)this.U=this.U&~0x100;else this.U=this.U|0x100;},LC:function(
E){if(E===this.AfX)return;this.AfX=E;if(this.H5){this.CL=A.jV;this.H5=false;A.pe([
this,this.PA],this);}if(((E&&!!!this.Ac$)||this.YJ)||!!this.Eq)this.U=this.U&~0x100;
else this.U=this.U|0x100;},Gi:function(E){var B;if(A.aaX(E,this.Bs))return;this.
Bs=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);if(this.H5)A.pe([this
,this.Ajh],this);},A6:function(E){var B;if(E===this.Ks)return;this.Ks=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);if(this.YJ){this.CL=A.jV;this.H5=false;
A.pe([this,this.PA],this);}if(this.H5)A.pe([this,this.Ajh],this);},R:function(E){
if(E===this.String)return;this.String=E;this.CL=A.jV;this.H5=false;A.pe([this,this.
PA],this);},S:function(E){if(E===this.B_)return;this.B_=E;this.CL=A.jV;this.H5=false;
A.pe([this,this.PA],this);},L:function(E){var B;if(E===this.AR)return;this.AR=E;
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Af:function(E){if(E)this.
Ct(0x400,0x0);else this.Ct(0x0,0x400);},Ft:function(){var B;return((this.U&0x1)===
0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},Akr:function(
){if(!this.H5)this.X6(this);if(!this.Oz)return false;var result=false;var bidi=this.
Oz;result=A.v2(bidi);return result;},Bk0:function(){if(!this.H5)this.X6(this);if(
!this.Oz)return false;var result=false;var bidi=this.Oz;result=A.zZ(bidi);return result;
},AHq:function(aIndex){if(((this.String===A.jV)||!this.B_)||this.YJ)return BC;if(
!this.H5)this.X6(this);if(aIndex<0)aIndex=0;var BBy=(this.CL.charCodeAt(0)||0)-1;
var Mx=this.CL.charCodeAt(1)||0;var inx=1;var Ajt=2;var Be=0;var col=-1;var CC=true;
aIndex=aIndex+2;while((Be<BBy)&&((inx+Mx)<=aIndex)){inx=inx+Mx;Be=Be+1;Ajt=Ajt+1;
aIndex=aIndex+1;Mx=this.CL.charCodeAt(inx)||0;}if(aIndex>(inx+Mx))aIndex=inx+Mx;
if(!!this.Oz)aIndex=(inx+this.BzS(this.Oz,(inx+1)-Ajt,(inx+Mx)-Ajt,(aIndex-inx)-
1))+1;for(;aIndex>inx;inx=inx+1){var II=this.CL.charCodeAt(inx+1)||0;if(CC)col=col+
1;CC=(II!==0xFEFF)&&(II!==0x0A);}return[col,Be];},Aoj:function(Apo){if(((this.String===
A.jV)||!this.B_)||this.YJ)return 0;if(!this.H5)this.X6(this);var Be=Apo[1];var col=
Apo[0];var inx=1;var Ajt=2;var Kp=this.CL.charCodeAt(0)||0;var Mx=this.CL.charCodeAt(
1)||0;if(Be>=Kp){Be=Kp-1;col=this.CL.length;}if(Be<0){Be=0;col=0;}if(col<0)col=0;
while((Be>0)&&(Mx>0)){inx=inx+Mx;Be=Be-1;Ajt=Ajt+1;Mx=this.CL.charCodeAt(inx)||0;
}var XW=inx;var ALC=(inx-Ajt)+1;var AqE=(ALC+Mx)-1;var ABm=false;while((col>=0)&&(
Mx>1)){var II=this.CL.charCodeAt(inx+1)||0;inx=inx+1;Mx=Mx-1;ABm=(II===0xFEFF)||(
II===0x0A);if(!ABm){col=col-1;XW=inx;}}if((!ABm&&(col>=0))&&((this.CL.charCodeAt(
inx+1)||0)===0x00))ABm=true;if(ABm)XW=XW+1;XW=XW-Ajt;if(!!this.Oz)XW=ALC+this.BzT(
this.Oz,ALC,AqE,XW-ALC);return XW;},AUU:function(K$){var B;if((this.String===A.jV
)||!this.B_)return BC;if(!this.H5)this.X6(this);var AE=this.De();if((AE[0]>=AE[2
])||(AE[1]>=AE[3]))return BC;var font=this.B_;var Bu=this.Ks;var Kp=this.CL.charCodeAt(
0)||0;var leading=font.Leading;if(K$[1]<AE[1])K$=[K$[0],AE[1]];if(K$[1]>=AE[3])K$=[
K$[0],AE[3]-1];if(this.Oo>0)leading=(this.Oo-font.Ascent)-font.Descent;var Abb=(
font.Ascent+font.Descent)+leading;var Be=((K$[1]-AE[1])/Abb)|0;var NY=this.ADG(Be
);var Mx=NY.length;var Pz=false;if(((Bu&0x80)===0x80)){if(this.Akr())Bu=(Bu&~0x80
)|0x4;else Bu=(Bu&~0x80)|0x1;}if(((Bu&0x40)===0x40)&&(Be<(Kp-1)))Pz=true;if((Pz&&(
NY.indexOf(String.fromCharCode(0x20),0)<0))&&(NY.indexOf(String.fromCharCode(0xA0
),0)<0))Pz=false;if(Pz){var inx=1;var AqD=Be;while(AqD>0){inx=inx+(this.CL.charCodeAt(
inx)||0);AqD=AqD-1;}if(((this.CL.charCodeAt(inx+1)||0)===0x0A)||((this.CL.charCodeAt((
inx+(this.CL.charCodeAt(inx)||0))-1)||0)===0x0A))Pz=false;}var AmH=0;var Et=0;if(
Pz)AmH=AE[2]-AE[0];else if(((Bu&0x4)===0x4))Et=(AE[2]-AE[0])-font.YN(NY,0,Mx);else
if(((Bu&0x2)===0x2))Et=(((AE[2]-AE[0])/2)|0)-((font.YN(NY,0,Mx)/2)|0);var col=font.
BkC(NY,0,Mx,(K$[0]-AE[0])-Et,AmH);if(col<0)col=0;return[col,Be];},AfD:function(Apo
){var B;if((this.String===A.jV)||!this.B_)return BC;if(!this.H5)this.X6(this);var
Kp=this.CL.charCodeAt(0)||0;var font=this.B_;var Bu=this.Ks;var Be=Apo[1];var col=
Apo[0];if(Be>=Kp){Be=Kp-1;col=this.CL.length;}if(Be<0){Be=0;col=0;}var NY=this.ADG(
Be);var Mx=NY.length;var AE=this.De();var Pz=false;var leading=font.Leading;if(((
Bu&0x80)===0x80)){if(this.Akr())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if(((Bu&
0x40)===0x40)&&(Be<(Kp-1)))Pz=true;if((Pz&&(NY.indexOf(String.fromCharCode(0x20)
,0)<0))&&(NY.indexOf(String.fromCharCode(0xA0),0)<0))Pz=false;if(Pz){var inx=1;var
AqD=Be;while(AqD>0){inx=inx+(this.CL.charCodeAt(inx)||0);AqD=AqD-1;}if(((this.CL.
charCodeAt(inx+1)||0)===0x0A)||((this.CL.charCodeAt((inx+(this.CL.charCodeAt(inx
)||0))-1)||0)===0x0A))Pz=false;}if(this.Oo>0)leading=(this.Oo-font.Ascent)-font.
Descent;var Dj=(AE[1]+(Be*((font.Ascent+font.Descent)+leading)))+font.Ascent;var
AmH=0;var Et=AE[0];if(Pz)AmH=AE[2]-AE[0];else if(((Bu&0x4)===0x4))Et=AE[2]-font.
YN(NY,0,Mx);else if(((Bu&0x2)===0x2))Et=(Et+(((AE[2]-AE[0])/2)|0))-((font.YN(NY,
0,Mx)/2)|0);var pos=font.Bky(NY,0,Mx,col,AmH);if(pos<0)pos=0;return[Et+pos,Dj];}
,APz:function(Ad){var B;if((this.String===A.jV)||!this.B_)return E_;if(!this.H5)
this.X6(this);var Kp=this.CL.charCodeAt(0)||0;var font=this.B_;if((Ad<0)||((Ad>=
Kp)&&(Ad>0)))return E_;var Bu=this.Ks;var inx=1;var leading=font.Leading;var Bf=
this.M;var width=Bf[2]-Bf[0];var height=Bf[3]-Bf[1];width=width-(this.Jn*2);if(((
Bu&0x80)===0x80)){if(this.Akr())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if(this.
Oo>0)leading=(this.Oo-font.Ascent)-font.Descent;var Dj=Ad*((font.Ascent+font.Descent
)+leading);var Et=0;while(Ad>0){inx=inx+(this.CL.charCodeAt(inx)||0);Ad=Ad-1;}var
ABD=(this.CL.charCodeAt(inx)||0)-1;var Bhh=font.YN(this.CL,inx+1,ABD);var A4$=font.
A74(this.CL,inx+1,ABD);var AqF=Bhh;var Abb=font.Ascent+font.Descent;var ABR=(Kp*((
font.Ascent+font.Descent)+leading))-leading;if(!Kp)ABR=Abb;if((((this.CL.charCodeAt((
inx+ABD)+1)||0)===0x00)||((this.CL.charCodeAt(inx+ABD)||0)===0x0A))||((this.CL.charCodeAt(
inx+1)||0)===0x0A))Bu=Bu&~0x40;if(((Bu&0x40)===0x40)){var AqE=(inx+1)+ABD;var AzK=
this.CL.indexOf(String.fromCharCode(0x20),inx+1);var AzL=this.CL.indexOf(String.
fromCharCode(0xA0),inx+1);if(((AzK>=0)&&(AzK<AqE))||((AzL>=0)&&(AzL<AqE)))AqF=width;
}if((!!(Bu&0x110)&&!!(Bu&0x28))&&(ABR>height))Bu&=~0x110;if(!!(Bu&0x110))Bu&=~0x28;
if((((Bu&0x2)===0x2)&&!!(Bu&0x5))&&(AqF>width))Bu&=~0x2;if(((Bu&0x2)===0x2))Bu&=
~0x5;if(((Bu&0x4)===0x4))Et=width-AqF;else if(((Bu&0x2)===0x2))Et=((width/2)|0)-((
AqF/2)|0);if(((Bu&0x20)===0x20))Dj=Dj+(height-ABR);else if(((Bu&0x100)===0x100))
Dj=((Dj+((height/2)|0))-((ABR/2)|0))+(((this.B_.Descent-this.B_.Ascent)/2)|0);else
if(((Bu&0x10)===0x10))Dj=(Dj+((height/2)|0))-((ABR/2)|0);Et=(Et+A4$[0])+this.Jn;
AqF=(AqF+(A4$[2]-A4$[0]))-Bhh;var B7;{var BgK=[Bf[0]+Et,Bf[1]+Dj];B7=[].concat(BgK
,A.abf(BgK,[AqF,Abb]));}return A.abh(B7,this.Bs);},ADG:function(Ad){if((this.String===
A.jV)||!this.B_)return A.jV;if(!this.H5)this.X6(this);var Kp=this.CL.charCodeAt(
0)||0;var inx=1;if((!this.B_||(Ad<0))||(Ad>=Kp))return A.jV;while(Ad>0){inx=inx+(
this.CL.charCodeAt(inx)||0);Ad=Ad-1;}var X7=inx;var Auo=inx+(this.CL.charCodeAt(
inx)||0);var II=0x00;do{X7=X7+1;II=this.CL.charCodeAt(X7)||0;}while(((II===0xFEFF
)||(II===0x0A))&&(X7<=Auo));do{Auo=Auo-1;II=this.CL.charCodeAt(Auo)||0;}while(((
II===0xFEFF)||(II===0x0A))&&(X7<=Auo));var NY=A.abW(this.CL,X7,(Auo-X7)+1);var Ap8;
for(Ap8=NY.indexOf(String.fromCharCode(0xFEFF),0);Ap8>=0;Ap8=NY.indexOf(String.fromCharCode(
0xFEFF),Ap8+1)){var XW=Ap8+1;while((NY.charCodeAt(XW)||0)===0xFEFF)XW=XW+1;NY=A.
ab1(NY,Ap8,XW-Ap8);}return NY;},De:function(){var B;if((this.String===A.jV)||!this.
B_)return E_;if(!this.H5)this.X6(this);if(this.CL===A.jV)return E_;var leading=this.
B_.Leading;var ABB=(this.B_.Ascent+this.B_.Descent)+this.B_.Leading;if(this.Oo>0
){leading=(this.Oo-this.B_.Ascent)-this.B_.Descent;ABB=this.Oo;}if(A.aaX(this.AmO
,BC))this.AmO=[this.B_.A7U(this.CL),this.AmO[1]];this.AmO=[this.AmO[0],((this.CL.
charCodeAt(0)||0)*ABB)-leading];var Bu=this.Ks;var Bf=this.M;var AuJ=this.Jn;var
width=Bf[2]-Bf[0];var height=Bf[3]-Bf[1];var Di=[AuJ,0,width-AuJ,height];var B7=[
].concat(Di.slice(0,2),A.abf(Di.slice(0,2),this.AmO));if(((Bu&0x80)===0x80)){if(
this.Akr())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if(((Bu&0x40)===0x40)){var XY=
this.Ac$;if(XY<=0)XY=width-(this.Jn*2);if(XY<0)XY=0;if(XY>(B7[2]-B7[0]))B7=A.abL(
B7,XY);}if((!!(Bu&0x110)&&!!(Bu&0x28))&&((B7[3]-B7[1])>(Di[3]-Di[1])))Bu&=~0x110;
if(!!(Bu&0x110))Bu&=~0x28;if((((Bu&0x2)===0x2)&&!!(Bu&0x5))&&((B7[2]-B7[0])>(Di[
2]-Di[0])))Bu&=~0x2;if(((Bu&0x2)===0x2))Bu&=~0x5;if((B7[2]-B7[0])!==(Di[2]-Di[0]
)){if(((Bu&0x4)===0x4))B7=A.abM(B7,Di[2]-(B7[2]-B7[0]));else if(((Bu&0x2)===0x2)
)B7=A.abM(B7,(Di[0]+(((Di[2]-Di[0])/2)|0))-(((B7[2]-B7[0])/2)|0));}if((B7[3]-B7[
1])!==(Di[3]-Di[1])){if(((Bu&0x20)===0x20))B7=A.abO(B7,Di[3]-(B7[3]-B7[1]));else
if(((Bu&0x100)===0x100))B7=A.abO(B7,((Di[1]+(((Di[3]-Di[1])/2)|0))-(((B7[3]-B7[1
])/2)|0))+(((this.B_.Descent-this.B_.Ascent)/2)|0));else if(((Bu&0x10)===0x10))B7=
A.abO(B7,(Di[1]+(((Di[3]-Di[1])/2)|0))-(((B7[3]-B7[1])/2)|0));}B7=A.abh(B7,Bf.slice(
0,2));return A.abh(B7,this.Bs);},_Init:function(aArg){A.Core.Ex._Init.call(this,
aArg);this.__proto__=C.Text;},_Done:function(){this.Ln();this.__proto__=A.Core.Ex;
A.Core.Ex._Done.call(this);},_Mark:function(D){var B;A.Core.Ex._Mark.call(this,D
);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Eq)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);},_className:"Views::Text"};C.Avs={attrString:null,AttrSet:
null,String:A.jV,Ks:0x12,Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;if(!this.
attrString||!this.AttrSet)return;var AE=this.De();Cl=Cl+1;if((AE[0]>=AE[2])||(AE[
1]>=AE[3]))return;C2.BjC(aClip,this.AttrSet,this.attrString,A.abh(this.M,aOffset
),A.abe(this.M.slice(0,2),AE.slice(0,2)),(Cl*255)>>8,(Cl*255)>>8,(Cl*255)>>8,(Cl
*255)>>8,true);},H:function(E){var B;if(A.aaY(E,this.M))return;if(((((B=this.M)[
2]-B[0])!==(E[2]-E[0]))&&!!this.attrString)&&!((this.U&0x2000)===0x2000)){this.attrString=
null;A.pe([this,this.PA],this);}A.Core.Ex.H.call(this,E);A.pe([this,this.Ajh],this
);},Ajh:function(G){},X6:function(G){var B;var AMh;AMh=(B=this.M)[2]-B[0];if(AMh<
0)AMh=1;if((this.String===A.jV)||!this.AttrSet)this.attrString=null;if((!this.attrString&&(
this.String!==A.jV))&&!!this.AttrSet)this.attrString=A._NewObject(A.Graphics.A6q
,0);if(!!this.attrString)this.attrString.Bpp(this.AttrSet,this.String,AMh,false);
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);A.pe([this,this.Ajh],this);
},PA:function(G){A.pe([this,this.X6],this);},Bhb:function(G){var B;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);},A6:function(E){var B;E&=~0x140;if(E===this.
Ks)return;this.Ks=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);A.pe([
this,this.Ajh],this);},R:function(E){if(this.String===E)return;this.String=E;this.
attrString=null;A.pe([this,this.PA],this);},A_K:function(E){if(this.AttrSet===E)
return;if(!!this.AttrSet){A.z9([this,this.Bhb],this.AttrSet,0);A.z9([this,this.PA
],this.AttrSet,1);}this.AttrSet=E;this.attrString=null;if(!!this.AttrSet){A.zV([
this,this.Bhb],this.AttrSet,0);A.zV([this,this.PA],this.AttrSet,1);}A.pe([this,this.
PA],this);},De:function(){var B;if((this.String===A.jV)||!this.AttrSet)return E_;
if(!this.attrString)this.X6(this);if(!this.attrString)return E_;var Bu=this.Ks;var
C8=this.attrString.BkD();var Di=A.aaT(this.M,BC);var B7=[].concat(Di.slice(0,2),
A.abf(Di.slice(0,2),C8));if(!C8[0]||!C8[1])return E_;if(((Bu&0x80)===0x80)){if(this.
attrString.Akr())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if((B7[2]-B7[0])!==(Di[
2]-Di[0])){if(((Bu&0x4)===0x4))B7=A.abM(B7,Di[2]-(B7[2]-B7[0]));else if(((Bu&0x2
)===0x2))B7=A.abM(B7,(Di[0]+(((Di[2]-Di[0])/2)|0))-(((B7[2]-B7[0])/2)|0));}if((B7[
3]-B7[1])!==(Di[3]-Di[1])){if(((Bu&0x20)===0x20))B7=A.abO(B7,Di[3]-(B7[3]-B7[1])
);else if(((Bu&0x10)===0x10))B7=A.abO(B7,(Di[1]+(((Di[3]-Di[1])/2)|0))-(((B7[3]-
B7[1])/2)|0));}return B7;},_Init:function(aArg){A.Core.Ex._Init.call(this,aArg);
this.__proto__=C.Avs;this.U=0x3;},_Mark:function(D){var B;A.Core.Ex._Mark.call(this
,D);if((B=this.attrString)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AttrSet
)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Views::AttrText"};C.AoH={Ai5:
null,FN:null,AiS:0,AiR:0,Vt:A.wf,Cm:A.abi(4,3,0,null),AHm:A.wf,TG:0,Aqj:0,J8:function(
E){if(A.aaX(E,this.KK))return;A.Core.ZW.J8.call(this,E);this.Cm.Set(3,0,E[0]);this.
Cm.Set(3,1,E[1]);this.Cm.Set(3,2,1);this.TG=0x45;this.FN=null;A.pe([this,this.AjB
],this);},KH:function(E){if(A.aaX(E,this.MY))return;A.Core.ZW.KH.call(this,E);this.
Cm.Set(2,0,E[0]);this.Cm.Set(2,1,E[1]);this.Cm.Set(2,2,1);this.TG=0x45;this.FN=null;
A.pe([this,this.AjB],this);},DE:function(E){if(A.aaX(E,this.EH))return;A.Core.ZW.
DE.call(this,E);this.Cm.Set(1,0,E[0]);this.Cm.Set(1,1,E[1]);this.Cm.Set(1,2,1);this.
TG=0x45;this.FN=null;A.pe([this,this.AjB],this);},DO:function(E){if(A.aaX(E,this.
Ew))return;A.Core.ZW.DO.call(this,E);this.Cm.Set(0,0,E[0]);this.Cm.Set(0,1,E[1]);
this.Cm.Set(0,2,1);this.TG=0x45;this.FN=null;A.pe([this,this.AjB],this);},A2z:function(
){return;},AjB:function(G){var B;this.Ai5=null;if(this.TG===0x00)return;if(this.
TG===0x45){var Ld=A._NewObject(A.Graphics.AyD,0);Ld=Ld.AOv(this.Cm.Get(0,0),this.
Cm.Get(0,1),this.Cm.Get(1,0),this.Cm.Get(1,1),this.Cm.Get(2,0),this.Cm.Get(2,1),
this.Cm.Get(3,0),this.Cm.Get(3,1));if(!!Ld){Ld.ACE(0,0);this.Cm.Set(0,2,Ld.Vb*240
);Ld.ACE(1,0);this.Cm.Set(1,2,Ld.Vb*240);Ld.ACE(1,1);this.Cm.Set(2,2,Ld.Vb*240);
Ld.ACE(0,1);this.Cm.Set(3,2,Ld.Vb*240);}this.A2z();}if((((this.TG===0x4D)&&!!this.
FN)&&!!this.Vt[0])&&!!this.Vt[1]){var Ajw=[].concat(BC,this.Vt);var Ajv=this.AHm;
var Agu=Ajw[0]-Ajv[0];var Az=Ajw[2]-Ajv[0];var D$=Ajw[1]-Ajv[1];var RQ=Ajw[3]-Ajv[
1];this.FN.Afz(Agu,D$);this.Cm.Set(0,0,this.FN.Qo+this.AiR);this.Cm.Set(0,1,this.
FN.Qp+this.AiS);this.Cm.Set(0,2,this.FN.Vb);this.FN.Afz(Az,D$);this.Cm.Set(1,0,this.
FN.Qo+this.AiR);this.Cm.Set(1,1,this.FN.Qp+this.AiS);this.Cm.Set(1,2,this.FN.Vb);
this.FN.Afz(Az,RQ);this.Cm.Set(2,0,this.FN.Qo+this.AiR);this.Cm.Set(2,1,this.FN.
Qp+this.AiS);this.Cm.Set(2,2,this.FN.Vb);this.FN.Afz(Agu,RQ);this.Cm.Set(3,0,this.
FN.Qo+this.AiR);this.Cm.Set(3,1,this.FN.Qp+this.AiS);this.Cm.Set(3,2,this.FN.Vb);
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Ew=[(this.
Cm.Get(0,0)+0.5)|0,(this.Cm.Get(0,1)+0.5)|0];this.EH=[(this.Cm.Get(1,0)+0.5)|0,(
this.Cm.Get(1,1)+0.5)|0];this.MY=[(this.Cm.Get(2,0)+0.5)|0,(this.Cm.Get(2,1)+0.5
)|0];this.KK=[(this.Cm.Get(3,0)+0.5)|0,(this.Cm.Get(3,1)+0.5)|0];this.A2z();}this.
Aqj=this.TG;this.TG=0x00;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));},BoW:function(E){if(A.aaX(E,this.AHm))return;this.AHm=E;if((this.Aqj!==0x45)&&(
this.TG===0x00)){this.TG=this.Aqj;A.pe([this,this.AjB],this);}},Ar8:function(Fl){
var B;if(!!!this.Ai5){this.Ai5=A._NewObject(A.Graphics.A8r,0);this.Ai5.AOv(this.
Cm.Get(0,0),this.Cm.Get(0,1),this.Cm.Get(1,0),this.Cm.Get(1,1),this.Cm.Get(2,0),
this.Cm.Get(2,1),this.Cm.Get(3,0),this.Cm.Get(3,1));}if(!this.Ai5.Afz(Fl))return BC;
var AqK=[].concat(BC,this.Vt);var Et=this.Ai5.Qo*(AqK[2]-AqK[0]);var Dj=this.Ai5.
Qp*(AqK[3]-AqK[1]);return A.abf([Et|0,Dj|0],AqK.slice(0,2));},Bbb:function(Bc7,Mn
){var B;this.Ai5=null;if(!Mn)throw new Error(I6);if(!this.FN)this.FN=A._NewObject(
A.Graphics.AyD,0);this.FN.Biy(Mn);this.AiR=Bc7[0];this.AiS=Bc7[1];this.Aqj=0x4D;
this.TG=0x00;if(!this.Vt[0]||!this.Vt[1])return;var Ajw=[].concat(BC,this.Vt);var
Ajv=this.AHm;var Agu=Ajw[0]-Ajv[0];var Az=Ajw[2]-Ajv[0];var D$=Ajw[1]-Ajv[1];var
RQ=Ajw[3]-Ajv[1];this.FN.Afz(Agu,D$);this.Cm.Set(0,0,this.FN.Qo+this.AiR);this.Cm.
Set(0,1,this.FN.Qp+this.AiS);this.Cm.Set(0,2,this.FN.Vb);this.FN.Afz(Az,D$);this.
Cm.Set(1,0,this.FN.Qo+this.AiR);this.Cm.Set(1,1,this.FN.Qp+this.AiS);this.Cm.Set(
1,2,this.FN.Vb);this.FN.Afz(Az,RQ);this.Cm.Set(2,0,this.FN.Qo+this.AiR);this.Cm.
Set(2,1,this.FN.Qp+this.AiS);this.Cm.Set(2,2,this.FN.Vb);this.FN.Afz(Agu,RQ);this.
Cm.Set(3,0,this.FN.Qo+this.AiR);this.Cm.Set(3,1,this.FN.Qp+this.AiS);this.Cm.Set(
3,2,this.FN.Vb);if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping()
);this.Ew=[(this.Cm.Get(0,0)+0.5)|0,(this.Cm.Get(0,1)+0.5)|0];this.EH=[(this.Cm.
Get(1,0)+0.5)|0,(this.Cm.Get(1,1)+0.5)|0];this.MY=[(this.Cm.Get(2,0)+0.5)|0,(this.
Cm.Get(2,1)+0.5)|0];this.KK=[(this.Cm.Get(3,0)+0.5)|0,(this.Cm.Get(3,1)+0.5)|0];
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.A2z();},_Init:
function(aArg){A.Core.ZW._Init.call(this,aArg);(this.Cm=[]).__proto__=C.AoH.Cm;this.
__proto__=C.AoH;this.U=0x3;},_Mark:function(D){var B;A.Core.ZW._Mark.call(this,D
);if((B=this.Ai5)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.FN)&&(B._cycle!=
D))B._Mark(B._cycle=D);},_className:"Views::WarpView"};C.AWD={Fy:null,bitmap:null
,P:null,G$:255,Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;if(!this.bitmap)return;
this.bitmap.Update();var NS=aOffset[0];var NT=aOffset[1];var AE=[].concat(BC,this.
Vt);aBlend=aBlend&&((this.U&0x2)===0x2);Cl=Cl+1;var BfG;var BfH;var BfI;var BfJ;
var BBJ=this.G$;BfG=BfH=BfI=BfJ=BBJ;var Al0=255|(255<<8)|(255<<16)|((((Cl*BfG)>>
8)&0xFF)<<24);var Al1=255|(255<<8)|(255<<16)|((((Cl*BfH)>>8)&0xFF)<<24);var BzU=
255|(255<<8)|(255<<16)|((((Cl*BfI)>>8)&0xFF)<<24);var BzV=255|(255<<8)|(255<<16)|((((
Cl*BfJ)>>8)&0xFF)<<24);aClip=A.aaV(aClip,A.abh(E_,aOffset));C2.Aid(aClip,this.bitmap
,0,this.Cm.Get(0,0)+NS,this.Cm.Get(0,1)+NT,this.Cm.Get(0,2),this.Cm.Get(1,0)+NS,
this.Cm.Get(1,1)+NT,this.Cm.Get(1,2),this.Cm.Get(2,0)+NS,this.Cm.Get(2,1)+NT,this.
Cm.Get(2,2),this.Cm.Get(3,0)+NS,this.Cm.Get(3,1)+NT,this.Cm.Get(3,2),AE,Al0,Al1,
BzU,BzV,aBlend,true);},G7:function(CP){if(!this.P||!this.Fy)return null;var BQ=(
A.Core.AeA.isPrototypeOf(CP)?CP:null);var D7=(A.Core.Arn.isPrototypeOf(CP)?CP:null
);if(!BQ&&!D7)return null;var FA=BC;var B2=this.Fy.Ab;while(!!B2&&(B2!==this.P)){
FA=A.abe(FA,B2.M.slice(0,2));B2=B2.Ab;}var X=this.Fy;if(!!BQ&&!BQ.Down)this.Fy=null;
if(!!BQ){BQ.H8=A.abf(this.Ar8(BQ.H8),FA);BQ.Oa=A.abf(this.Ar8(BQ.Oa),FA);return X.
G7(BQ);}if(!!D7){var BBN=A.abf(this.Ar8(A.abe(D7.H8,D7.DJ)),FA);D7.H8=A.abf(this.
Ar8(D7.H8),FA);D7.Oa=A.abf(this.Ar8(D7.Oa),FA);D7.DJ=A.abe(D7.H8,BBN);return X.G7(
D7);}return C.AoH.G7.call(this,CP);},YE:function(Dd,BK,Ox,AaJ,Adr,Adq){var B;if(
!this.P||!((this.P.U&0x18)===0x18))return null;var pos=A.aaI(Dd);pos=this.Ar8(pos
);var AqK=[].concat(BC,this.Vt);if(!A.wa(AqK,pos))return null;var JQ=this.P.YE(A.
abh(A.abh([0,0,Dd[2]-Dd[0],Dd[3]-Dd[1]],pos),this.P.M.slice(0,2)),BK,Ox,AaJ,null
,Adq);if(!!JQ)this.Fy=JQ.Ck;else this.Fy=null;if(!!this.Fy)return A._NewObject(A.
Core.Avz,0).Initialize(this,BC);return null;},R3:function(G){var B;var BfK=this.
Vt;if(!!this.P)this.bitmap=this.P.FJ;else this.bitmap=null;if(!!this.bitmap)this.
Vt=this.bitmap.FrameSize;else this.Vt=BC;if(((A.aaX(BfK,this.Vt)||((this.Aqj===0x45
)&&(this.TG===0x00)))&&!!this.Ab)&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if(((this.Aqj!==0x45)&&(this.TG===0x00))&&!A.aaX(BfK,this.Vt)){this.TG=this.Aqj;
A.pe([this,this.AjB],this);}},C1:function(E){var B;if(E===this.G$)return;this.G$=
E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());},Bn1:function(
E){if(E===this.P)return;if(!!E&&(E===this.Ab))throw new Error(IC);if(!!this.P){A.
z9([this,this.R3],this.P,0);this.bitmap=null;}this.P=E;if(!!E){A.zV([this,this.R3
],E,0);this.bitmap=E.FJ;}this.R3(this);},AwW:function(){return this.G$;},_Init:function(
aArg){C.AoH._Init.call(this,aArg);this.__proto__=C.AWD;},_Mark:function(D){var B;
C.AoH._Mark.call(this,D);if((B=this.Fy)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.bitmap)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.P)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Views::WarpGroup"};C.AeL={HC:null,AR:0xFFFFFFFF,DJ:A.wf
,APf:false,Ln:function(){this.A2S();},Kx:function(C2,aClip,aOffset,Cl,aBlend){if(
!this.HC)return;var DF;var DQ;var DL;var DP;var B6=this.AR;Cl=Cl+1;DF=DQ=DL=DP=B6;
if(Cl<256){DF=(DF&0x00FFFFFF)|((((Cl*((DF>>24)&0xFF))>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF
)|((((Cl*((DQ>>24)&0xFF))>>8)&0xFF)<<24);DL=(DL&0x00FFFFFF)|((((Cl*((DL>>24)&0xFF
))>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF))>>8)&0xFF)<<24);}C2.
AeL(aClip,this.HC,A.abh(this.M,aOffset),this.APf,this.DJ,DF,DQ,DP,DL,true,true,0
);},A2S:function(){return;},AjC:function(G){var B;if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},L:function(E){var B;if(E===this.AR)return;this.AR=E;if((
!!this.Ab&&((this.U&0x1)===0x1))&&!!this.HC)this.Ab.Bj(this.M);},An_:function(E){
var B;if(A.aaX(E,this.DJ))return;this.DJ=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&
!!this.HC)this.Ab.Bj(this.M);},BnW:function(E){var B;if(E===this.APf)return;this.
APf=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&!!this.HC)this.Ab.Bj(this.M);},ZQ:function(
E){var B;if(E===this.HC)return;if(!!this.HC)A.z9([this,this.AjC],this.HC,0);this.
HC=E;if(!!this.HC)A.zV([this,this.AjC],this.HC,0);if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1
);},_Init:function(aArg){A.Core.Ex._Init.call(this,aArg);this.__proto__=C.AeL;},
_Done:function(){this.Ln();this.__proto__=A.Core.Ex;A.Core.Ex._Done.call(this);}
,_Mark:function(D){var B;A.Core.Ex._Mark.call(this,D);if((B=this.HC)&&(B._cycle!=
D))B._Mark(B._cycle=D);},_className:"Views::FillPath"};C.Hs={HC:null,AR:0xFFFFFFFF
,DJ:A.wf,Width:1,Ln:function(){this.A2S();},Kx:function(C2,aClip,aOffset,Cl,aBlend
){if(!this.HC)return;var DF;var DQ;var DL;var DP;var B6=this.AR;Cl=Cl+1;DF=DQ=DL=
DP=B6;if(Cl<256){DF=(DF&0x00FFFFFF)|((((Cl*((DF>>24)&0xFF))>>8)&0xFF)<<24);DQ=(DQ&
0x00FFFFFF)|((((Cl*((DQ>>24)&0xFF))>>8)&0xFF)<<24);DL=(DL&0x00FFFFFF)|((((Cl*((DL>>
24)&0xFF))>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF))>>8)&0xFF)<<
24);}C2.Hs(aClip,this.HC,A.abh(this.M,aOffset),false,this.DJ,this.Width,0,0,0,3,
DF,DQ,DP,DL,true,true);},A2S:function(){return;},AjC:function(G){var B;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},L:function(E){var B;if(E===this.AR
)return;this.AR=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&!!this.HC)this.Ab.Bj(this.
M);},An_:function(E){var B;if(A.aaX(E,this.DJ))return;this.DJ=E;if((!!this.Ab&&((
this.U&0x1)===0x1))&&!!this.HC)this.Ab.Bj(this.M);},NF:function(E){var B;if(E<0)
E=0;if(E===this.Width)return;this.Width=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&
!!this.HC)this.Ab.Bj(this.M);},ZQ:function(E){var B;if(E===this.HC)return;if(!!this.
HC)A.z9([this,this.AjC],this.HC,0);this.HC=E;if(!!this.HC)A.zV([this,this.AjC],this.
HC,0);if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Y:function(E){if(E
)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},_Init:function(aArg){A.Core.Ex._Init.call(
this,aArg);this.__proto__=C.Hs;},_Done:function(){this.Ln();this.__proto__=A.Core.
Ex;A.Core.Ex._Done.call(this);},_Mark:function(D){var B;A.Core.Ex._Mark.call(this
,D);if((B=this.HC)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Views::StrokePath"
};C.BFX={A59:0x1,A58:0x2,A5_:0x4,A6b:0x8,A6a:0x10,A5$:0x20,BHf:0x40,BHg:0x80,BHq:
0x100};C.BHv={A59:0x1,A58:0x2,A5_:0x4,A6b:0x8,A6a:0x10,A5$:0x20,BEs:0x40,BEr:0x80
,BEx:0x100};C.BGC={Normal:0,BG$:1,BG9:2,BG_:3};
C._Init=function(){C.C_.__proto__=A.Core.AkE;C.AL.__proto__=A.Core.Ex;C.BY.__proto__=
A.Core.Ex;C.N$.__proto__=A.Core.Ex;C.Ap.__proto__=A.Core.Ex;C.Text.__proto__=A.Core.
Ex;C.Avs.__proto__=A.Core.Ex;C.AoH.__proto__=A.Core.ZW;C.AWD.__proto__=C.AoH;C.AeL.
__proto__=A.Core.Ex;C.Hs.__proto__=A.Core.Ex;};C._ReInit=function(){};C.DK=function(
D){};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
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
var Cg=[1,1];var BC=[0,0];var E_=[0,0,0,0];var Ht="\uFEFF";var I6="No matrix to perform 3D transformation";
var IB="Can not display the warp aspect of the superior group. Endless recursive "+
"dependency.";
C.C_={KW:null,Alx:1,Alw:1,AR:0xFFFFFFFF,Kx:function(C2,aClip,aOffset,Cl,aBlend){var
B;var AgQ=this.Alw;var AgR=this.Alx;var AdU=A.abf(this.Ev,aOffset);var AdV=A.abf(
this.EG,aOffset);var Al0;var Al1;var B6=this.AR;if(A.aaX(AdU,AdV))return;aBlend=
aBlend&&((this.U&0x2)===0x2);Cl=Cl+1;Al0=Al1=B6;if(Cl<256){Al0=(Al0&0x00FFFFFF)|((((
Cl*((Al0>>24)&0xFF))>>8)&0xFF)<<24);Al1=(Al1&0x00FFFFFF)|((((Cl*((Al1>>24)&0xFF)
)>>8)&0xFF)<<24);}if((AgQ===1)&&(AgR===1))C2.AvE(aClip,AdU,AdV,Al0,Al1,aBlend);else
C2.BjE(aClip,AdU,AdV,AgQ,AgR,Al0,Al1,aBlend);},GetExtent:function(){var AgQ=this.
Alw;var AgR=this.Alx;var AdU=this.Ev;var AdV=this.EG;if(((AgQ===1)&&(AgR===1))||
A.aaX(AdU,AdV))return A.Core.AkD.GetExtent.call(this);var AiZ=AgQ/2;var Ai0=AgR/
2;var ApY=AdU[0];var ApZ=AdU[1];var Ap0=AdV[0];var Ap1=AdV[1];var Ki=Ap0-ApY;var
Kj=Ap1-ApZ;var I_=Math.sqrt((Ki*Ki)+(Kj*Kj));Ki=Ki/I_;Kj=Kj/I_;var BdR=ApY+(Kj*AiZ
);var BdS=ApZ-(Ki*AiZ);var AKf=Ap0+(Kj*Ai0);var AKg=Ap1-(Ki*Ai0);var AKh=Ap0-(Kj
*Ai0);var AKi=Ap1+(Ki*Ai0);var AKj=ApY-(Kj*AiZ);var AKk=ApZ+(Ki*AiZ);var left=BdR;
var right=BdR;var top=BdS;var bottom=BdS;if(AKf<left)left=AKf;if(AKh<left)left=AKh;
if(AKj<left)left=AKj;if(AKf>right)right=AKf;if(AKh>right)right=AKh;if(AKj>right)
right=AKj;if(AKg<top)top=AKg;if(AKi<top)top=AKi;if(AKk<top)top=AKk;if(AKg>bottom
)bottom=AKg;if(AKi>bottom)bottom=AKi;if(AKk>bottom)bottom=AKk;var Az=[left|0,top|
0,right|0,bottom|0];Az=[].concat(Az.slice(0,2),A.abf(Az.slice(2,4),Cg));return Az;
},R5:function(G){var B;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));},A$T:function(E){var B;if(E<1)E=1;if(E===this.Alx)return;if(!!this.Ab&&((this.
U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Alx=E;if(!!this.Ab&&((this.U&0x1
)===0x1))this.Ab.Bj(this.GetClipping());if(((E!==1)||(this.Alw!==1))&&!this.KW){
this.KW=A.aaL(A.aci.Atz);if(this.KW.Of)A.zV([this,this.R5],this.KW,0);}if(((E===
1)&&(this.Alw===1))&&!!this.KW){if(this.KW.Of)A.z9([this,this.R5],this.KW,0);this.
KW=null;}},A$S:function(E){var B;if(E<1)E=1;if(E===this.Alw)return;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Alw=E;if(!!this.Ab&&((this.
U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if(((E!==1)||(this.Alx!==1))&&!this.
KW){this.KW=A.aaL(A.aci.Atz);if(this.KW.Of)A.zV([this,this.R5],this.KW,0);}if(((
E===1)&&(this.Alx===1))&&!!this.KW){if(this.KW.Of)A.z9([this,this.R5],this.KW,0);
this.KW=null;}},NC:function(E){var B;if(E<1)E=1;if((E===this.Alw)&&(E===this.Alx
))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.
Alw=E;this.Alx=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if((E!==1)&&!this.KW){this.KW=A.aaL(A.aci.Atz);if(this.KW.Of)A.zV([this,this.
R5],this.KW,0);}if((E===1)&&!!this.KW){if(this.KW.Of)A.z9([this,this.R5],this.KW
,0);this.KW=null;}},L:function(E){var B;if(E===this.AR)return;this.AR=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());},Af:function(E){if(E)this.
Ct(0x400,0x0);else this.Ct(0x0,0x400);},Ft:function(){var B;return((this.U&0x1)===
0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},_Init:function(
aArg){A.Core.AkD._Init.call(this,aArg);this.__proto__=C.C_;},_Mark:function(D){var
B;A.Core.AkD._Mark.call(this,D);if((B=this.KW)&&(B._cycle!=D))B._Mark(B._cycle=D
);},_className:"Views::Line"};C.AL={AN2:0xFFFFFFFF,AN3:0xFFFFFFFF,AN7:0xFFFFFFFF
,AN6:0xFFFFFFFF,AR:0xFFFFFFFF,Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;var DF=
this.AN6;var DQ=this.AN7;var DK=this.AN2;var DP=this.AN3;var B6=this.AR;aBlend=aBlend&&((
this.U&0x2)===0x2);Cl=Cl+1;if((((DF===DQ)&&(DK===DP))&&(DF===DK))&&(DF===0xFFFFFFFF
))DF=DQ=DK=DP=B6;else if(B6!==0xFFFFFFFF){DF=(DF&0x00FFFFFF)|((((((DF>>24)&0xFF)
*(((B6>>24)&0xFF)+1))>>8)&0xFF)<<24);DF=(DF&0xFFFFFF00)|((((DF&0xFF)*((B6&0xFF)+
1))>>8)&0xFF);DF=(DF&0xFFFF00FF)|((((((DF>>8)&0xFF)*(((B6>>8)&0xFF)+1))>>8)&0xFF
)<<8);DF=(DF&0xFF00FFFF)|((((((DF>>16)&0xFF)*(((B6>>16)&0xFF)+1))>>8)&0xFF)<<16);
DQ=(DQ&0x00FFFFFF)|((((((DQ>>24)&0xFF)*(((B6>>24)&0xFF)+1))>>8)&0xFF)<<24);DQ=(DQ&
0xFFFFFF00)|((((DQ&0xFF)*((B6&0xFF)+1))>>8)&0xFF);DQ=(DQ&0xFFFF00FF)|((((((DQ>>8
)&0xFF)*(((B6>>8)&0xFF)+1))>>8)&0xFF)<<8);DQ=(DQ&0xFF00FFFF)|((((((DQ>>16)&0xFF)
*(((B6>>16)&0xFF)+1))>>8)&0xFF)<<16);DK=(DK&0x00FFFFFF)|((((((DK>>24)&0xFF)*(((B6>>
24)&0xFF)+1))>>8)&0xFF)<<24);DK=(DK&0xFFFFFF00)|((((DK&0xFF)*((B6&0xFF)+1))>>8)&
0xFF);DK=(DK&0xFFFF00FF)|((((((DK>>8)&0xFF)*(((B6>>8)&0xFF)+1))>>8)&0xFF)<<8);DK=(
DK&0xFF00FFFF)|((((((DK>>16)&0xFF)*(((B6>>16)&0xFF)+1))>>8)&0xFF)<<16);DP=(DP&0x00FFFFFF
)|((((((DP>>24)&0xFF)*(((B6>>24)&0xFF)+1))>>8)&0xFF)<<24);DP=(DP&0xFFFFFF00)|((((
DP&0xFF)*((B6&0xFF)+1))>>8)&0xFF);DP=(DP&0xFFFF00FF)|((((((DP>>8)&0xFF)*(((B6>>8
)&0xFF)+1))>>8)&0xFF)<<8);DP=(DP&0xFF00FFFF)|((((((DP>>16)&0xFF)*(((B6>>16)&0xFF
)+1))>>8)&0xFF)<<16);}if(Cl<256){DF=(DF&0x00FFFFFF)|((((Cl*((DF>>24)&0xFF))>>8)&
0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((Cl*((DQ>>24)&0xFF))>>8)&0xFF)<<24);DK=(DK&0x00FFFFFF
)|((((Cl*((DK>>24)&0xFF))>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF
))>>8)&0xFF)<<24);}C2.AvS(aClip,A.abh(this.M,aOffset),DF,DQ,DP,DK,aBlend);},Aw5:
function(E){var B;if(E===this.AN2)return;this.AN2=E;if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},Aw6:function(E){var B;if(E===this.AN3)return;this.AN3=
E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Aw8:function(E){var B;
if(E===this.AN7)return;this.AN7=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(
this.M);},Aw7:function(E){var B;if(E===this.AN6)return;this.AN6=E;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);},L:function(E){var B;if(E===this.AR)return;
this.AR=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Ft:function(){
var B;return((this.U&0x1)===0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.
Ct(0x0,0x1);},_Init:function(aArg){A.Core.Ew._Init.call(this,aArg);this.__proto__=
C.AL;},_className:"Views::Rectangle"};C.BY={Width:1,AR:0xFFFFFFFF,Kx:function(C2
,aClip,aOffset,Cl,aBlend){var B;var DF;var DQ;var DK;var DP;var B6=this.AR;aBlend=
aBlend&&((this.U&0x2)===0x2);Cl=Cl+1;DF=DQ=DK=DP=B6;if(Cl<256){DF=(DF&0x00FFFFFF
)|((((Cl*((DF>>24)&0xFF))>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((Cl*((DQ>>24)&0xFF
))>>8)&0xFF)<<24);DK=(DK&0x00FFFFFF)|((((Cl*((DK>>24)&0xFF))>>8)&0xFF)<<24);DP=(
DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF))>>8)&0xFF)<<24);}C2.BjC(aClip,A.abh(this.M
,aOffset),this.Width,DF,DQ,DP,DK,aBlend);},NC:function(E){var B;if(E<0)E=0;if(E===
this.Width)return;this.Width=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.
M);},L:function(E){var B;if(E===this.AR)return;this.AR=E;if(!!this.Ab&&((this.U&
0x1)===0x1))this.Ab.Bj(this.M);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(
0x0,0x1);},_Init:function(aArg){A.Core.Ew._Init.call(this,aArg);this.__proto__=C.
BY;},_className:"Views::Border"};C.N_={timer:null,Al:null,M7:-1,AR:0xFFFFFFFF,AvF:
0x1F,Ud:0,Dy:0,AnM:A.wf,VY:false,Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;var
NO=this.Ud;if(this.M7>=0)NO=this.M7;if(!this.Al||(NO>=this.Al.NoOfFrames))return;
this.Al.Update();var DF;var DQ;var DP;var DK;var B6=this.AR;var Kq=(((Cl+1)*255)>>
8)+1;var OB=this.AvF;var Az=A.abh(this.M,aOffset);var ALI=A.abe([Az[2]-Az[0],Az[
3]-Az[1]],this.AnM);aBlend=aBlend&&((this.U&0x2)===0x2);DF=DQ=DK=DP=B6;if(Kq<256
){DF=(DF&0x00FFFFFF)|((((((DF>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((((
DQ>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((((DP>>24)&0xFF)*Kq)>>8)&
0xFF)<<24);DK=(DK&0x00FFFFFF)|((((((DK>>24)&0xFF)*Kq)>>8)&0xFF)<<24);}if(((this.
AnM[0]>0)&&(ALI[0]>0))&&!((OB&0x5)===0x5)){var d=((this.Al.FrameSize[0]/3)|0)-ALI[
0];if(((OB&0x1)===0x1)){if(aClip[2]>Az[2])aClip=A.abN(aClip,Az[2]);if(d>0)Az=A.abN(
Az,Az[2]+d);OB=OB|0x4;}else if(((OB&0x4)===0x4)){if(aClip[0]<Az[0])aClip=[].concat(
Az[0],aClip.slice(1,4));if(d>0)Az=[].concat(Az[0]-d,Az.slice(1,4));OB=OB|0x1;}else{
if(aClip[0]<Az[0])aClip=[].concat(Az[0],aClip.slice(1,4));if(aClip[2]>Az[2])aClip=
A.abN(aClip,Az[2]);if(d>0){Az=[].concat(Az[0]-((d/2)|0),Az.slice(1,4));Az=A.abN(
Az,(Az[2]+d)-((d/2)|0));}OB=OB|0x5;}}if(((this.AnM[1]>0)&&(ALI[1]>0))&&!((OB&0xA
)===0xA)){var d=((this.Al.FrameSize[1]/3)|0)-ALI[1];if(((OB&0x2)===0x2)){if(aClip[
3]>Az[3])aClip=[].concat(aClip.slice(0,3),Az[3]);if(d>0)Az=[].concat(Az.slice(0,
3),Az[3]+d);OB=OB|0x8;}else if(((OB&0x8)===0x8)){if(aClip[1]<Az[1])aClip=A.abP(aClip
,Az[1]);if(d>0)Az=A.abP(Az,Az[1]-d);OB=OB|0x2;}else{if(aClip[1]<Az[1])aClip=A.abP(
aClip,Az[1]);if(aClip[3]>Az[3])aClip=[].concat(aClip.slice(0,3),Az[3]);if(d>0){Az=
A.abP(Az,Az[1]-((d/2)|0));Az=[].concat(Az.slice(0,3),(Az[3]+d)-((d/2)|0));}OB=OB|
0xA;}}C2.BjB(aClip,this.Al,NO,Az,OB,DF,DQ,DP,DK,aBlend);},R5:function(G){var B;if(
!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Mv:function(G){var B;var NO=
this.M7;var TK=0;if(!!this.Al)TK=this.Al.NoOfFrames*this.Al.FrameDelay;if((!!this.
timer&&(this.M7<0))&&(TK>0))this.Dy=this.timer.Bp-(this.Ud*this.Al.FrameDelay);if(
!!this.timer&&(TK>0)){var Av=(this.timer.Bp-this.Dy)|0;NO=(Av/this.Al.FrameDelay
)|0;if(Av>=TK){NO=NO%this.Al.NoOfFrames;this.Dy=this.timer.Bp-(Av%TK);}}if(((NO!==
this.M7)&&!!this.Ab)&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);this.M7=NO;if(!TK&&
!!this.timer){A.z9([this,this.Mv],this.timer,0);this.timer=null;}},L:function(E){
var B;if(E===this.AR)return;this.AR=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.
Bj(this.M);},ZI:function(E){var B;if(this.VY===E)return;this.VY=E;this.M7=-1;if(
!E&&!!this.timer){A.z9([this,this.Mv],this.timer,0);this.timer=null;}if(E){this.
timer=A._GetAutoObject(A.acl.AeC);A.zV([this,this.Mv],this.timer,0);A.pe([this,this.
Mv],this);}if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},A_6:function(
E){var B;if(E===this.AvF)return;this.AvF=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.M);},Cx:function(E){var B;if(E<0)E=0;if((E===this.Ud)&&(this.M7===-1)
)return;this.Ud=E;if(!this.timer)this.M7=-1;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.M);},Ax:function(E){var B;if(E===this.Al)return;if(!!this.Al&&this.Al.
Of)A.z9([this,this.R5],this.Al,0);this.Al=E;this.M7=-1;if(!!E&&E.Of)A.zV([this,this.
R5],E,0);if(this.VY){this.ZI(false);this.ZI(true);}if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1
);},A$l:function(E){var B;if(E[0]<0)E=[0,E[1]];if(E[1]<0)E=[E[0],0];if(A.aaX(E,this.
AnM))return;this.AnM=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&!((this.AvF&0xF)===
0xF))this.Ab.Bj(this.M);},_Init:function(aArg){A.Core.Ew._Init.call(this,aArg);this.
__proto__=C.N_;},_Mark:function(D){var B;A.Core.Ew._Mark.call(this,D);if((B=this.
timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Al)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Views::Frame"};C.Ap={timer:null,Al:null,Dy:0,M7:0,AR:0xFFFFFFFF
,Ks:0x12,Ud:0,G_:255,VY:false,Abq:false,Kx:function(C2,aClip,aOffset,Cl,aBlend){
var B;var NO=this.Ud;if(this.M7>=0)NO=this.M7;if(!this.Al||(NO>=this.Al.NoOfFrames
))return;this.Al.Update();var AE=this.De();var C8=this.Al.FrameSize;if((AE[0]>=AE[
2])||(AE[1]>=AE[3]))return;var DF;var DQ;var DP;var DK;var B6=this.AR;var Kq=(((
Cl+1)*this.G_)>>8)+1;aBlend=aBlend&&((this.U&0x2)===0x2);DF=DQ=DK=DP=B6;if(Kq<256
){DF=(DF&0x00FFFFFF)|((((((DF>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((((
DQ>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((((DP>>24)&0xFF)*Kq)>>8)&
0xFF)<<24);DK=(DK&0x00FFFFFF)|((((((DK>>24)&0xFF)*Kq)>>8)&0xFF)<<24);}if(A.aaX([
AE[2]-AE[0],AE[3]-AE[1]],C8))C2.A6V(aClip,this.Al,NO,A.abh(this.M,aOffset),A.abe(
this.M.slice(0,2),AE.slice(0,2)),DF,DQ,DP,DK,aBlend);else C2.Bp2(aClip,this.Al,NO
,A.abh(AE,aOffset),[].concat(BC,C8),DF,DQ,DP,DK,aBlend,true);},R5:function(G){var
B;if(((this.Abq&&!!this.Al)&&(this.Al.FrameSize[0]>0))&&(this.Al.FrameSize[1]>0)
)this.H(this.De());if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Mv:function(
G){var B;var NO=this.M7;var TK=0;if(!!this.Al)TK=this.Al.NoOfFrames*this.Al.FrameDelay;
if((!!this.timer&&(this.M7<0))&&(TK>0))this.Dy=this.timer.Bp-(this.Ud*this.Al.FrameDelay
);if(!!this.timer&&(TK>0)){var Av=(this.timer.Bp-this.Dy)|0;NO=(Av/this.Al.FrameDelay
)|0;if(Av>=TK){NO=NO%this.Al.NoOfFrames;this.Dy=this.timer.Bp-(Av%TK);}}if(((NO!==
this.M7)&&!!this.Ab)&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);this.M7=NO;if(!TK&&
!!this.timer){A.z9([this,this.Mv],this.timer,0);this.timer=null;}},Jk:function(E
){if(E===this.Abq)return;this.Abq=E;if(((E&&!!this.Al)&&(this.Al.FrameSize[0]>0)
)&&(this.Al.FrameSize[1]>0))this.H(this.De());},L:function(E){var B;if(E===this.
AR)return;this.AR=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},ZI:function(
E){var B;if(this.VY===E)return;this.VY=E;this.M7=-1;if(!E&&!!this.timer){A.z9([this
,this.Mv],this.timer,0);this.timer=null;}if(E){this.timer=A._GetAutoObject(A.acl.
AeC);A.zV([this,this.Mv],this.timer,0);A.pe([this,this.Mv],this);}if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);},A6:function(E){var B;if(E===this.Ks)return;
this.Ks=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Cx:function(E){
var B;if(E<0)E=0;if((E===this.Ud)&&(this.M7===-1))return;this.Ud=E;if(!this.timer
)this.M7=-1;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Ax:function(
E){var B;if(E===this.Al)return;if(!!this.Al&&this.Al.Of)A.z9([this,this.R5],this.
Al,0);this.Al=E;this.M7=-1;if(!!E&&E.Of)A.zV([this,this.R5],E,0);if(this.VY){this.
ZI(false);this.ZI(true);}if(((this.Abq&&!!E)&&(E.FrameSize[0]>0))&&(E.FrameSize[
1]>0))this.H(this.De());if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},
C1:function(E){var B;if(E>255)E=255;if(E<0)E=0;if(E===this.G_)return;this.G_=E;if(
!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Af:function(E){if(E)this.Ct(
0x400,0x0);else this.Ct(0x0,0x400);},Ft:function(){var B;return((this.U&0x1)===0x1
);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},De:function(){var
B;if(!this.Al)return E_;var Bu=this.Ks;var C8=this.Al.FrameSize;var Bf=this.M;var
width=Bf[2]-Bf[0];var height=Bf[3]-Bf[1];if(!C8[0]||!C8[1])return E_;var Di=[0,0
,width,height];var B7=Di;if(((Bu&0x40)===0x40)){var A4_=((((Di[2]-Di[0])<<16)+((
C8[0]/2)|0))/C8[0])|0;var ABF=((((Di[3]-Di[1])<<16)+((C8[1]/2)|0))/C8[1])|0;var Ajn=
A4_;if(ABF>Ajn)Ajn=ABF;B7=A.abL(B7,((C8[0]*Ajn)+32768)>>16);B7=A.abI(B7,((C8[1]*
Ajn)+32768)>>16);}else if(((Bu&0x80)===0x80)){var A4_=((((Di[2]-Di[0])<<16)+((C8[
0]/2)|0))/C8[0])|0;var ABF=((((Di[3]-Di[1])<<16)+((C8[1]/2)|0))/C8[1])|0;var Ajn=
A4_;if(ABF<Ajn)Ajn=ABF;B7=A.abL(B7,((C8[0]*Ajn)+32768)>>16);B7=A.abI(B7,((C8[1]*
Ajn)+32768)>>16);}else if(!((Bu&0x100)===0x100))B7=A.abK(B7,C8);if((B7[2]-B7[0])
!==(Di[2]-Di[0])){if(((Bu&0x4)===0x4))B7=A.abM(B7,Di[2]-(B7[2]-B7[0]));else if(((
Bu&0x2)===0x2))B7=A.abM(B7,(Di[0]+(((Di[2]-Di[0])/2)|0))-(((B7[2]-B7[0])/2)|0));
}if((B7[3]-B7[1])!==(Di[3]-Di[1])){if(((Bu&0x20)===0x20))B7=A.abO(B7,Di[3]-(B7[3
]-B7[1]));else if(((Bu&0x10)===0x10))B7=A.abO(B7,(Di[1]+(((Di[3]-Di[1])/2)|0))-(((
B7[3]-B7[1])/2)|0));}B7=A.abh(B7,Bf.slice(0,2));return B7;},Bl5:function(){return this.
AR;},ATk:function(){return this.Ud;},_Init:function(aArg){A.Core.Ew._Init.call(this
,aArg);this.__proto__=C.Ap;},_Mark:function(D){var B;A.Core.Ew._Mark.call(this,D
);if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Al)&&(B._cycle
!=D))B._Mark(B._cycle=D);},_className:"Views::Image"};C.Text={B_:null,Eq:null,CL:
A.jV,String:A.jV,Oz:null,AmM:A.wf,Jn:0,On:0,Ac9:0,Bs:A.wf,Ks:0x12,AR:0xFFFFFFFF,
AfV:false,Abq:false,YF:false,AOR:false,H4:false,Ln:function(){if(!!this.Oz){this.
A3d(this.Oz);this.Oz=null;}},Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;if((this.
CL===A.jV)||!this.B_)return;var Bu=this.Ks;var font=this.B_;var Di=A.abh(this.M,
aOffset);var DF;var DQ;var DP;var DK;var col=this.AR;var Kq=(((Cl+1)*255)>>8)+1;
var Kp=this.CL.charCodeAt(0)||0;var AE=A.abh(this.De(),aOffset);var Br=[Di[0]-AE[
0],(Di[1]-AE[1])-font.Ascent];if(Kp<1)return;DF=DQ=DK=DP=col;if(Kq<256){DF=(DF&0x00FFFFFF
)|((((((DF>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((((DQ>>24)&0xFF)*
Kq)>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((((DP>>24)&0xFF)*Kq)>>8)&0xFF)<<24);DK=(
DK&0x00FFFFFF)|((((((DK>>24)&0xFF)*Kq)>>8)&0xFF)<<24);}if(((Bu&0x80)===0x80)){if(
this.Akq())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if((Kp===1)&&!((Bu&0x40)===
0x40)){C2.A7k(aClip,font,this.CL,2,(this.CL.charCodeAt(1)||0)-1,Di,Br,0,0,DF,DQ,
DP,DK,true);return;}var leading=font.Leading;if(this.On>0)leading=(this.On-font.
Ascent)-font.Descent;var Aa_=(font.Ascent+font.Descent)+leading;var BzY=aClip[1]-
AE[1];var BzZ=aClip[3]-AE[1];var A2q=AE[2]-AE[0];var Dj=0;var O=1;var B6=this.CL.
charCodeAt(1)||0;while(((Dj+Aa_)<BzY)&&(B6>0)){O=O+B6;Dj=Dj+Aa_;B6=this.CL.charCodeAt(
O)||0;}while((Dj<BzZ)&&(B6>0)){var Mr=A.abe(Br,[0,Dj]);var AmF=0;var Pz=false;if(((((
Bu&0x40)===0x40)&&((this.CL.charCodeAt((O+B6)-1)||0)!==0x0A))&&((this.CL.charCodeAt(
O+1)||0)!==0x0A))&&((this.CL.charCodeAt(O+B6)||0)!==0x00))Pz=true;if(Pz&&!!(Bu&0x6
)){var AqC=O+B6;var AzH=this.CL.indexOf(String.fromCharCode(0x20),O+1);var AzI=this.
CL.indexOf(String.fromCharCode(0xA0),O+1);if(((AzH<0)||(AzH>=AqC))&&((AzI<0)||(AzI>=
AqC)))Pz=false;}if(Pz)AmF=A2q;else if(((Bu&0x4)===0x4))Mr=[(Mr[0]-A2q)+font.YJ(this.
CL,O+1,B6-1),Mr[1]];else if(((Bu&0x2)===0x2))Mr=[(Mr[0]-((A2q/2)|0))+((font.YJ(this.
CL,O+1,B6-1)/2)|0),Mr[1]];C2.A7k(aClip,font,this.CL,O+1,B6-1,Di,Mr,AmF,0,DF,DQ,DP
,DK,true);O=O+B6;Dj=Dj+Aa_;B6=this.CL.charCodeAt(O)||0;}},H:function(E){var B;if(
A.aaY(E,this.M))return;var Bhd;Bhd=((B=this.M)[2]-B[0])!==(E[2]-E[0]);if((((Bhd&&
!this.Ac9)&&this.AfV)&&this.H4)&&!((this.U&0x2000)===0x2000)){this.CL=A.jV;this.
H4=false;A.pe([this,this.PA],this);}if(((this.YF&&this.H4)&&!A.aaX([(B=this.M)[2
]-B[0],B[3]-B[1]],[E[2]-E[0],E[3]-E[1]]))&&!((this.U&0x2000)===0x2000)){this.CL=
A.jV;this.H4=false;A.pe([this,this.PA],this);}A.Core.Ew.H.call(this,E);A.pe([this
,this.Ajg],this);},BzQ:function(aBidi,aRowStart,aRowEnd,aIndex){if(!aBidi)return aIndex;
aIndex=A.z1(aBidi,aRowStart,aRowEnd,aIndex);return aIndex;},BzP:function(aBidi,aRowStart
,aRowEnd,aIndex){if(!aBidi)return aIndex;aIndex=A.z0(aBidi,aRowStart,aRowEnd,aIndex
);return aIndex;},A3d:function(aBidi){if(!aBidi)return;A.rB(aBidi);},Bz$:function(
aSize){var bidi=null;bidi=A.v3(aSize);return bidi;},Ajg:function(G){A.pe(this.Eq
,this);},PA:function(G){A.pe([this,this.X2],this);},X2:function(G){var B;if(this.
H4)return;var width=(B=this.M)[2]-B[0];var height=(B=this.M)[3]-B[1];var XU=-1;var
font=this.B_;if((!!font&&!!!font.Ascent)&&!!!font.Descent)font=null;if(this.AfV){
if(this.Ac9>0)XU=this.Ac9;else if(!this.Abq)XU=width-(this.Jn*2);else XU=width;if(
XU<0)XU=1;}if(!!this.Oz){this.A3d(this.Oz);this.Oz=null;}this.H4=true;if((this.String
!==A.jV)&&!!font){var length=this.String.length;if(this.AOR)this.Oz=this.Bz$(length
);this.CL=font.Bpn(this.String,0,XU,length,this.Oz);if(!!this.Oz&&!this.BkX()){this.
A3d(this.Oz);this.Oz=null;}}else this.CL=A.jV;this.AmM=BC;if(((this.YF&&(this.CL
!==A.jV))&&!this.Abq)&&!!font){var Bu=this.Ks;var leading=font.Leading;var IN=this.
CL;var ALC=this.Akq();if(((Bu&0x80)===0x80)){if(ALC)Bu=(Bu&~0x80)|0x4;else Bu=(Bu&
~0x80)|0x1;}if(this.On>0)leading=(this.On-font.Ascent)-font.Descent;var ABA=(font.
Ascent+font.Descent)+leading;var Kp=IN.charCodeAt(0)||0;var Amm=((height+leading
)/ABA)|0;var A2E=false;var AKn=false;if(Amm<=0)Amm=1;if(Kp>Amm){var Bd=0;var ABB=
0;var ALA=Kp-1;var Lc;var NP=IN.length;var tmp=A.jV;if(!!(Bu&0x110)&&!!(Bu&0x28)
)Bu&=~0x110;if(!!(Bu&0x110))Bu&=~0x28;if(((Bu&0x20)===0x20))ABB=Kp-Amm;else if(((
Bu&0x10)===0x10)||((Bu&0x100)===0x100)){ABB=((Kp-Amm)/2)|0;ALA=(ABB+Amm)-1;}else
ALA=Amm-1;A2E=ABB>0;AKn=ALA<(Kp-1);for(Lc=1;Bd<ABB;Bd=Bd+1)Lc=Lc+(IN.charCodeAt(
Lc)||0);if(AKn)for(NP=Lc;Bd<ALA;Bd=Bd+1)NP=NP+(IN.charCodeAt(NP)||0);if(A2E){var
I_=IN.charCodeAt(Lc)||0;tmp=(Ht+A.abW(IN,Lc,I_))+Ht;tmp=A.abQ(tmp,0,(I_+2)&0xFFFF
);Lc=Lc+I_;if((tmp.charCodeAt(I_)||0)===0x0A){tmp=A.abQ(tmp,I_,0xFEFF);tmp=A.abQ(
tmp,I_+1,0x0A);}if((tmp.charCodeAt(2)||0)===0x0A){tmp=A.abQ(tmp,2,0xFEFF);tmp=A.
abQ(tmp,1,0x0A);}else tmp=A.abQ(tmp,1,0xFEFF);}tmp=tmp+A.abW(IN,Lc,NP-Lc);if(AKn&&(
NP>=Lc)){var I_=IN.charCodeAt(NP)||0;var QV=(Ht+A.abW(IN,NP,I_))+Ht;QV=A.abQ(QV,
0,(I_+2)&0xFFFF);QV=A.abQ(QV,1,0xFEFF);if((QV.charCodeAt(I_)||0)===0x0A){QV=A.abQ(
QV,I_,0xFEFF);QV=A.abQ(QV,I_+1,0x0A);}if((QV.charCodeAt(2)||0)===0x0A){QV=A.abQ(
QV,2,0xFEFF);QV=A.abQ(QV,1,0x0A);}else QV=A.abQ(QV,1,0xFEFF);tmp=tmp+QV;}IN=String.
fromCharCode(Amm&0xFFFF)+tmp;}var Bd=0;var inx=1;var AK_=width-(this.Jn*2);if(this.
AfV&&(this.Ac9>0))AK_=this.Ac9;Kp=IN.charCodeAt(0)||0;for(;Bd<Kp;Bd=Bd+1){var AmD=
A2E&&!Bd;var AmE=AKn&&(Bd===(Kp-1));var XJ=false;var XK=false;var AuV=ALC;if((ALC&&
AmD)&&!AmE){AmD=false;AmE=true;}else if((ALC&&AmE)&&!AmD){AmE=false;AmD=true;}var
X3=inx+1;var I_=IN.charCodeAt(inx)||0;var Lc=X3;var NP=(X3+I_)-2;var A3s=-1;var A3t=-
1;if(!this.AfV&&(font.YJ(IN,X3,I_-1)>AK_)){var Apx=Bu;if(((Apx&0x2)===0x2)&&!!(Apx&
0x5))Apx&=~0x2;if(((Apx&0x2)===0x2))Apx&=~0x5;if(((Apx&0x4)===0x4))XJ=true;else if(((
Apx&0x2)===0x2)){XJ=true;XK=true;}else XK=true;}if((IN.charCodeAt(Lc)||0)===0x0A
)Lc=Lc+1;if((IN.charCodeAt(NP)||0)===0x0A)NP=NP-1;while(XJ&&((IN.charCodeAt(Lc)||
0)===0xFEFF))Lc=Lc+1;while(XK&&((IN.charCodeAt(NP)||0)===0xFEFF))NP=NP-1;XJ=XJ&&
!AmE;XK=XK&&!AmD;while((((XJ||XK)||AmD)||AmE)&&(Lc<NP)){if((XJ&&(AuV||!XK))||AmD
){if(A3s>0)IN=A.abQ(IN,A3s,0xFEFF);IN=A.abQ(IN,Lc,0x2026);A3s=Lc;Lc=Lc+1;AuV=!AuV;
AmD=false;if(font.YJ(IN,X3,I_-1)<=AK_){XJ=false;XK=false;}else XJ=XJ||!XK;}if((XK&&(
!AuV||!XJ))||AmE){if(A3t>0)IN=A.abQ(IN,A3t,0xFEFF);IN=A.abQ(IN,NP,0x2026);A3t=NP;
NP=NP-1;AuV=!AuV;AmE=false;if(font.YJ(IN,X3,I_-1)<=AK_){XJ=false;XK=false;}else XK=
XK||!XJ;}}inx=inx+I_;}this.AmM=[font.A7Q(IN),((IN.charCodeAt(0)||0)*ABA)-leading
];this.CL=IN;}if(this.Abq&&(this.CL!==A.jV)){var AuH=[this.Jn,0];this.U=this.U|0x2000;
this.H(A.abg(A.aaT(this.De(),AuH),this.Bs));this.U=this.U&~0x2000;}if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);A.pe([this,this.Ajg],this);},Bnu:function(
E){if(E===this.AOR)return;this.AOR=E;this.CL=A.jV;this.H4=false;A.pe([this,this.
PA],this);},Hp:function(E){if(E<0)E=0;if(this.Jn===E)return;this.Jn=E;this.CL=A.
jV;this.H4=false;A.pe([this,this.PA],this);},AxE:function(E){var B;if(E<0)E=0;if(
this.On===E)return;this.On=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.
M);if(this.YF){this.CL=A.jV;this.H4=false;A.pe([this,this.PA],this);}if(this.Abq&&
this.H4)this.H(A.abg(this.De(),this.Bs));if(this.H4)A.pe([this,this.Ajg],this);}
,Bnt:function(E){if(E===this.YF)return;this.YF=E;if(((this.AfV&&!!!this.Ac9)||E)||
!!this.Eq)this.U=this.U&~0x100;else this.U=this.U|0x100;this.CL=A.jV;this.H4=false;
A.pe([this,this.PA],this);},Rn:function(E){if(A.aa0(E,this.Eq))return;this.Eq=E;
if(((!!!this.Ac9&&this.AfV)||!!E)||this.YF)this.U=this.U&~0x100;else this.U=this.
U|0x100;},Jk:function(E){if(E===this.Abq)return;this.Abq=E;if(E&&this.YF){this.CL=
A.jV;this.H4=false;A.pe([this,this.PA],this);}if(E&&this.H4){var AuH=[this.Jn,0];
this.U=this.U|0x2000;this.H(A.abg(A.aaT(this.De(),AuH),this.Bs));this.U=this.U&~
0x2000;}},Bo6:function(E){if(E<0)E=0;if(E===this.Ac9)return;this.Ac9=E;if(this.AfV&&
this.H4){this.CL=A.jV;this.H4=false;A.pe([this,this.PA],this);}if(((!!!E&&this.AfV
)||this.YF)||!!this.Eq)this.U=this.U&~0x100;else this.U=this.U|0x100;},LC:function(
E){if(E===this.AfV)return;this.AfV=E;if(this.H4){this.CL=A.jV;this.H4=false;A.pe([
this,this.PA],this);}if(((E&&!!!this.Ac9)||this.YF)||!!this.Eq)this.U=this.U&~0x100;
else this.U=this.U|0x100;},Gi:function(E){var B;if(A.aaX(E,this.Bs))return;this.
Bs=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);if(this.H4)A.pe([this
,this.Ajg],this);},A6:function(E){var B;if(E===this.Ks)return;this.Ks=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);if(this.YF){this.CL=A.jV;this.H4=false;
A.pe([this,this.PA],this);}if(this.H4)A.pe([this,this.Ajg],this);},R:function(E){
if(E===this.String)return;this.String=E;this.CL=A.jV;this.H4=false;A.pe([this,this.
PA],this);},S:function(E){if(E===this.B_)return;this.B_=E;this.CL=A.jV;this.H4=false;
A.pe([this,this.PA],this);},L:function(E){var B;if(E===this.AR)return;this.AR=E;
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Af:function(E){if(E)this.
Ct(0x400,0x0);else this.Ct(0x0,0x400);},Ft:function(){var B;return((this.U&0x1)===
0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},Akq:function(
){if(!this.H4)this.X2(this);if(!this.Oz)return false;var result=false;var bidi=this.
Oz;result=A.v2(bidi);return result;},BkX:function(){if(!this.H4)this.X2(this);if(
!this.Oz)return false;var result=false;var bidi=this.Oz;result=A.zZ(bidi);return result;
},AHp:function(aIndex){if(((this.String===A.jV)||!this.B_)||this.YF)return BC;if(
!this.H4)this.X2(this);if(aIndex<0)aIndex=0;var BBv=(this.CL.charCodeAt(0)||0)-1;
var Mu=this.CL.charCodeAt(1)||0;var inx=1;var Ajs=2;var Bd=0;var col=-1;var CC=true;
aIndex=aIndex+2;while((Bd<BBv)&&((inx+Mu)<=aIndex)){inx=inx+Mu;Bd=Bd+1;Ajs=Ajs+1;
aIndex=aIndex+1;Mu=this.CL.charCodeAt(inx)||0;}if(aIndex>(inx+Mu))aIndex=inx+Mu;
if(!!this.Oz)aIndex=(inx+this.BzP(this.Oz,(inx+1)-Ajs,(inx+Mu)-Ajs,(aIndex-inx)-
1))+1;for(;aIndex>inx;inx=inx+1){var IH=this.CL.charCodeAt(inx+1)||0;if(CC)col=col+
1;CC=(IH!==0xFEFF)&&(IH!==0x0A);}return[col,Bd];},Aoh:function(Apm){if(((this.String===
A.jV)||!this.B_)||this.YF)return 0;if(!this.H4)this.X2(this);var Bd=Apm[1];var col=
Apm[0];var inx=1;var Ajs=2;var Kp=this.CL.charCodeAt(0)||0;var Mu=this.CL.charCodeAt(
1)||0;if(Bd>=Kp){Bd=Kp-1;col=this.CL.length;}if(Bd<0){Bd=0;col=0;}if(col<0)col=0;
while((Bd>0)&&(Mu>0)){inx=inx+Mu;Bd=Bd-1;Ajs=Ajs+1;Mu=this.CL.charCodeAt(inx)||0;
}var XS=inx;var ALB=(inx-Ajs)+1;var AqC=(ALB+Mu)-1;var ABm=false;while((col>=0)&&(
Mu>1)){var IH=this.CL.charCodeAt(inx+1)||0;inx=inx+1;Mu=Mu-1;ABm=(IH===0xFEFF)||(
IH===0x0A);if(!ABm){col=col-1;XS=inx;}}if((!ABm&&(col>=0))&&((this.CL.charCodeAt(
inx+1)||0)===0x00))ABm=true;if(ABm)XS=XS+1;XS=XS-Ajs;if(!!this.Oz)XS=ALB+this.BzQ(
this.Oz,ALB,AqC,XS-ALB);return XS;},AUR:function(K$){var B;if((this.String===A.jV
)||!this.B_)return BC;if(!this.H4)this.X2(this);var AE=this.De();if((AE[0]>=AE[2
])||(AE[1]>=AE[3]))return BC;var font=this.B_;var Bu=this.Ks;var Kp=this.CL.charCodeAt(
0)||0;var leading=font.Leading;if(K$[1]<AE[1])K$=[K$[0],AE[1]];if(K$[1]>=AE[3])K$=[
K$[0],AE[3]-1];if(this.On>0)leading=(this.On-font.Ascent)-font.Descent;var Aa_=(
font.Ascent+font.Descent)+leading;var Bd=((K$[1]-AE[1])/Aa_)|0;var NX=this.ADF(Bd
);var Mu=NX.length;var Pz=false;if(((Bu&0x80)===0x80)){if(this.Akq())Bu=(Bu&~0x80
)|0x4;else Bu=(Bu&~0x80)|0x1;}if(((Bu&0x40)===0x40)&&(Bd<(Kp-1)))Pz=true;if((Pz&&(
NX.indexOf(String.fromCharCode(0x20),0)<0))&&(NX.indexOf(String.fromCharCode(0xA0
),0)<0))Pz=false;if(Pz){var inx=1;var AqB=Bd;while(AqB>0){inx=inx+(this.CL.charCodeAt(
inx)||0);AqB=AqB-1;}if(((this.CL.charCodeAt(inx+1)||0)===0x0A)||((this.CL.charCodeAt((
inx+(this.CL.charCodeAt(inx)||0))-1)||0)===0x0A))Pz=false;}var AmF=0;var Es=0;if(
Pz)AmF=AE[2]-AE[0];else if(((Bu&0x4)===0x4))Es=(AE[2]-AE[0])-font.YJ(NX,0,Mu);else
if(((Bu&0x2)===0x2))Es=(((AE[2]-AE[0])/2)|0)-((font.YJ(NX,0,Mu)/2)|0);var col=font.
Bkz(NX,0,Mu,(K$[0]-AE[0])-Es,AmF);if(col<0)col=0;return[col,Bd];},AfB:function(Apm
){var B;if((this.String===A.jV)||!this.B_)return BC;if(!this.H4)this.X2(this);var
Kp=this.CL.charCodeAt(0)||0;var font=this.B_;var Bu=this.Ks;var Bd=Apm[1];var col=
Apm[0];if(Bd>=Kp){Bd=Kp-1;col=this.CL.length;}if(Bd<0){Bd=0;col=0;}var NX=this.ADF(
Bd);var Mu=NX.length;var AE=this.De();var Pz=false;var leading=font.Leading;if(((
Bu&0x80)===0x80)){if(this.Akq())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if(((Bu&
0x40)===0x40)&&(Bd<(Kp-1)))Pz=true;if((Pz&&(NX.indexOf(String.fromCharCode(0x20)
,0)<0))&&(NX.indexOf(String.fromCharCode(0xA0),0)<0))Pz=false;if(Pz){var inx=1;var
AqB=Bd;while(AqB>0){inx=inx+(this.CL.charCodeAt(inx)||0);AqB=AqB-1;}if(((this.CL.
charCodeAt(inx+1)||0)===0x0A)||((this.CL.charCodeAt((inx+(this.CL.charCodeAt(inx
)||0))-1)||0)===0x0A))Pz=false;}if(this.On>0)leading=(this.On-font.Ascent)-font.
Descent;var Dj=(AE[1]+(Bd*((font.Ascent+font.Descent)+leading)))+font.Ascent;var
AmF=0;var Es=AE[0];if(Pz)AmF=AE[2]-AE[0];else if(((Bu&0x4)===0x4))Es=AE[2]-font.
YJ(NX,0,Mu);else if(((Bu&0x2)===0x2))Es=(Es+(((AE[2]-AE[0])/2)|0))-((font.YJ(NX,
0,Mu)/2)|0);var pos=font.Bkv(NX,0,Mu,col,AmF);if(pos<0)pos=0;return[Es+pos,Dj];}
,APx:function(Ad){var B;if((this.String===A.jV)||!this.B_)return E_;if(!this.H4)
this.X2(this);var Kp=this.CL.charCodeAt(0)||0;var font=this.B_;if((Ad<0)||((Ad>=
Kp)&&(Ad>0)))return E_;var Bu=this.Ks;var inx=1;var leading=font.Leading;var Bf=
this.M;var width=Bf[2]-Bf[0];var height=Bf[3]-Bf[1];width=width-(this.Jn*2);if(((
Bu&0x80)===0x80)){if(this.Akq())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if(this.
On>0)leading=(this.On-font.Ascent)-font.Descent;var Dj=Ad*((font.Ascent+font.Descent
)+leading);var Es=0;while(Ad>0){inx=inx+(this.CL.charCodeAt(inx)||0);Ad=Ad-1;}var
ABC=(this.CL.charCodeAt(inx)||0)-1;var Bhe=font.YJ(this.CL,inx+1,ABC);var A46=font.
A71(this.CL,inx+1,ABC);var AqD=Bhe;var Aa_=font.Ascent+font.Descent;var ABQ=(Kp*((
font.Ascent+font.Descent)+leading))-leading;if(!Kp)ABQ=Aa_;if((((this.CL.charCodeAt((
inx+ABC)+1)||0)===0x00)||((this.CL.charCodeAt(inx+ABC)||0)===0x0A))||((this.CL.charCodeAt(
inx+1)||0)===0x0A))Bu=Bu&~0x40;if(((Bu&0x40)===0x40)){var AqC=(inx+1)+ABC;var AzH=
this.CL.indexOf(String.fromCharCode(0x20),inx+1);var AzI=this.CL.indexOf(String.
fromCharCode(0xA0),inx+1);if(((AzH>=0)&&(AzH<AqC))||((AzI>=0)&&(AzI<AqC)))AqD=width;
}if((!!(Bu&0x110)&&!!(Bu&0x28))&&(ABQ>height))Bu&=~0x110;if(!!(Bu&0x110))Bu&=~0x28;
if((((Bu&0x2)===0x2)&&!!(Bu&0x5))&&(AqD>width))Bu&=~0x2;if(((Bu&0x2)===0x2))Bu&=
~0x5;if(((Bu&0x4)===0x4))Es=width-AqD;else if(((Bu&0x2)===0x2))Es=((width/2)|0)-((
AqD/2)|0);if(((Bu&0x20)===0x20))Dj=Dj+(height-ABQ);else if(((Bu&0x100)===0x100))
Dj=((Dj+((height/2)|0))-((ABQ/2)|0))+(((this.B_.Descent-this.B_.Ascent)/2)|0);else
if(((Bu&0x10)===0x10))Dj=(Dj+((height/2)|0))-((ABQ/2)|0);Es=(Es+A46[0])+this.Jn;
AqD=(AqD+(A46[2]-A46[0]))-Bhe;var B7;{var BgG=[Bf[0]+Es,Bf[1]+Dj];B7=[].concat(BgG
,A.abf(BgG,[AqD,Aa_]));}return A.abh(B7,this.Bs);},ADF:function(Ad){if((this.String===
A.jV)||!this.B_)return A.jV;if(!this.H4)this.X2(this);var Kp=this.CL.charCodeAt(
0)||0;var inx=1;if((!this.B_||(Ad<0))||(Ad>=Kp))return A.jV;while(Ad>0){inx=inx+(
this.CL.charCodeAt(inx)||0);Ad=Ad-1;}var X3=inx;var Aum=inx+(this.CL.charCodeAt(
inx)||0);var IH=0x00;do{X3=X3+1;IH=this.CL.charCodeAt(X3)||0;}while(((IH===0xFEFF
)||(IH===0x0A))&&(X3<=Aum));do{Aum=Aum-1;IH=this.CL.charCodeAt(Aum)||0;}while(((
IH===0xFEFF)||(IH===0x0A))&&(X3<=Aum));var NX=A.abW(this.CL,X3,(Aum-X3)+1);var Ap6;
for(Ap6=NX.indexOf(String.fromCharCode(0xFEFF),0);Ap6>=0;Ap6=NX.indexOf(String.fromCharCode(
0xFEFF),Ap6+1)){var XS=Ap6+1;while((NX.charCodeAt(XS)||0)===0xFEFF)XS=XS+1;NX=A.
ab1(NX,Ap6,XS-Ap6);}return NX;},De:function(){var B;if((this.String===A.jV)||!this.
B_)return E_;if(!this.H4)this.X2(this);if(this.CL===A.jV)return E_;var leading=this.
B_.Leading;var ABA=(this.B_.Ascent+this.B_.Descent)+this.B_.Leading;if(this.On>0
){leading=(this.On-this.B_.Ascent)-this.B_.Descent;ABA=this.On;}if(A.aaX(this.AmM
,BC))this.AmM=[this.B_.A7Q(this.CL),this.AmM[1]];this.AmM=[this.AmM[0],((this.CL.
charCodeAt(0)||0)*ABA)-leading];var Bu=this.Ks;var Bf=this.M;var AuH=this.Jn;var
width=Bf[2]-Bf[0];var height=Bf[3]-Bf[1];var Di=[AuH,0,width-AuH,height];var B7=[
].concat(Di.slice(0,2),A.abf(Di.slice(0,2),this.AmM));if(((Bu&0x80)===0x80)){if(
this.Akq())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if(((Bu&0x40)===0x40)){var XU=
this.Ac9;if(XU<=0)XU=width-(this.Jn*2);if(XU<0)XU=0;if(XU>(B7[2]-B7[0]))B7=A.abL(
B7,XU);}if((!!(Bu&0x110)&&!!(Bu&0x28))&&((B7[3]-B7[1])>(Di[3]-Di[1])))Bu&=~0x110;
if(!!(Bu&0x110))Bu&=~0x28;if((((Bu&0x2)===0x2)&&!!(Bu&0x5))&&((B7[2]-B7[0])>(Di[
2]-Di[0])))Bu&=~0x2;if(((Bu&0x2)===0x2))Bu&=~0x5;if((B7[2]-B7[0])!==(Di[2]-Di[0]
)){if(((Bu&0x4)===0x4))B7=A.abM(B7,Di[2]-(B7[2]-B7[0]));else if(((Bu&0x2)===0x2)
)B7=A.abM(B7,(Di[0]+(((Di[2]-Di[0])/2)|0))-(((B7[2]-B7[0])/2)|0));}if((B7[3]-B7[
1])!==(Di[3]-Di[1])){if(((Bu&0x20)===0x20))B7=A.abO(B7,Di[3]-(B7[3]-B7[1]));else
if(((Bu&0x100)===0x100))B7=A.abO(B7,((Di[1]+(((Di[3]-Di[1])/2)|0))-(((B7[3]-B7[1
])/2)|0))+(((this.B_.Descent-this.B_.Ascent)/2)|0));else if(((Bu&0x10)===0x10))B7=
A.abO(B7,(Di[1]+(((Di[3]-Di[1])/2)|0))-(((B7[3]-B7[1])/2)|0));}B7=A.abh(B7,Bf.slice(
0,2));return A.abh(B7,this.Bs);},_Init:function(aArg){A.Core.Ew._Init.call(this,
aArg);this.__proto__=C.Text;},_Done:function(){this.Ln();this.__proto__=A.Core.Ew;
A.Core.Ew._Done.call(this);},_Mark:function(D){var B;A.Core.Ew._Mark.call(this,D
);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Eq)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);},_className:"Views::Text"};C.Avq={attrString:null,AttrSet:
null,String:A.jV,Ks:0x12,Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;if(!this.
attrString||!this.AttrSet)return;var AE=this.De();Cl=Cl+1;if((AE[0]>=AE[2])||(AE[
1]>=AE[3]))return;C2.Bjz(aClip,this.AttrSet,this.attrString,A.abh(this.M,aOffset
),A.abe(this.M.slice(0,2),AE.slice(0,2)),(Cl*255)>>8,(Cl*255)>>8,(Cl*255)>>8,(Cl
*255)>>8,true);},H:function(E){var B;if(A.aaY(E,this.M))return;if(((((B=this.M)[
2]-B[0])!==(E[2]-E[0]))&&!!this.attrString)&&!((this.U&0x2000)===0x2000)){this.attrString=
null;A.pe([this,this.PA],this);}A.Core.Ew.H.call(this,E);A.pe([this,this.Ajg],this
);},Ajg:function(G){},X2:function(G){var B;var AMg;AMg=(B=this.M)[2]-B[0];if(AMg<
0)AMg=1;if((this.String===A.jV)||!this.AttrSet)this.attrString=null;if((!this.attrString&&(
this.String!==A.jV))&&!!this.AttrSet)this.attrString=A._NewObject(A.Graphics.A6l
,0);if(!!this.attrString)this.attrString.Bpm(this.AttrSet,this.String,AMg,false);
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);A.pe([this,this.Ajg],this);
},PA:function(G){A.pe([this,this.X2],this);},Bg_:function(G){var B;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);},A6:function(E){var B;E&=~0x140;if(E===this.
Ks)return;this.Ks=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);A.pe([
this,this.Ajg],this);},R:function(E){if(this.String===E)return;this.String=E;this.
attrString=null;A.pe([this,this.PA],this);},A_I:function(E){if(this.AttrSet===E)
return;if(!!this.AttrSet){A.z9([this,this.Bg_],this.AttrSet,0);A.z9([this,this.PA
],this.AttrSet,1);}this.AttrSet=E;this.attrString=null;if(!!this.AttrSet){A.zV([
this,this.Bg_],this.AttrSet,0);A.zV([this,this.PA],this.AttrSet,1);}A.pe([this,this.
PA],this);},De:function(){var B;if((this.String===A.jV)||!this.AttrSet)return E_;
if(!this.attrString)this.X2(this);if(!this.attrString)return E_;var Bu=this.Ks;var
C8=this.attrString.BkA();var Di=A.aaT(this.M,BC);var B7=[].concat(Di.slice(0,2),
A.abf(Di.slice(0,2),C8));if(!C8[0]||!C8[1])return E_;if(((Bu&0x80)===0x80)){if(this.
attrString.Akq())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if((B7[2]-B7[0])!==(Di[
2]-Di[0])){if(((Bu&0x4)===0x4))B7=A.abM(B7,Di[2]-(B7[2]-B7[0]));else if(((Bu&0x2
)===0x2))B7=A.abM(B7,(Di[0]+(((Di[2]-Di[0])/2)|0))-(((B7[2]-B7[0])/2)|0));}if((B7[
3]-B7[1])!==(Di[3]-Di[1])){if(((Bu&0x20)===0x20))B7=A.abO(B7,Di[3]-(B7[3]-B7[1])
);else if(((Bu&0x10)===0x10))B7=A.abO(B7,(Di[1]+(((Di[3]-Di[1])/2)|0))-(((B7[3]-
B7[1])/2)|0));}return B7;},_Init:function(aArg){A.Core.Ew._Init.call(this,aArg);
this.__proto__=C.Avq;this.U=0x3;},_Mark:function(D){var B;A.Core.Ew._Mark.call(this
,D);if((B=this.attrString)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AttrSet
)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Views::AttrText"};C.AoF={Ai4:
null,FN:null,AiR:0,AiQ:0,Vs:A.wf,Cm:A.abi(4,3,0,null),AHl:A.wf,TG:0,Aqh:0,J8:function(
E){if(A.aaX(E,this.KK))return;A.Core.ZU.J8.call(this,E);this.Cm.Set(3,0,E[0]);this.
Cm.Set(3,1,E[1]);this.Cm.Set(3,2,1);this.TG=0x45;this.FN=null;A.pe([this,this.AjA
],this);},KH:function(E){if(A.aaX(E,this.MV))return;A.Core.ZU.KH.call(this,E);this.
Cm.Set(2,0,E[0]);this.Cm.Set(2,1,E[1]);this.Cm.Set(2,2,1);this.TG=0x45;this.FN=null;
A.pe([this,this.AjA],this);},DE:function(E){if(A.aaX(E,this.EG))return;A.Core.ZU.
DE.call(this,E);this.Cm.Set(1,0,E[0]);this.Cm.Set(1,1,E[1]);this.Cm.Set(1,2,1);this.
TG=0x45;this.FN=null;A.pe([this,this.AjA],this);},DO:function(E){if(A.aaX(E,this.
Ev))return;A.Core.ZU.DO.call(this,E);this.Cm.Set(0,0,E[0]);this.Cm.Set(0,1,E[1]);
this.Cm.Set(0,2,1);this.TG=0x45;this.FN=null;A.pe([this,this.AjA],this);},A2w:function(
){return;},AjA:function(G){var B;this.Ai4=null;if(this.TG===0x00)return;if(this.
TG===0x45){var Ld=A._NewObject(A.Graphics.AyB,0);Ld=Ld.AOu(this.Cm.Get(0,0),this.
Cm.Get(0,1),this.Cm.Get(1,0),this.Cm.Get(1,1),this.Cm.Get(2,0),this.Cm.Get(2,1),
this.Cm.Get(3,0),this.Cm.Get(3,1));if(!!Ld){Ld.ACD(0,0);this.Cm.Set(0,2,Ld.Vb*240
);Ld.ACD(1,0);this.Cm.Set(1,2,Ld.Vb*240);Ld.ACD(1,1);this.Cm.Set(2,2,Ld.Vb*240);
Ld.ACD(0,1);this.Cm.Set(3,2,Ld.Vb*240);}this.A2w();}if((((this.TG===0x4D)&&!!this.
FN)&&!!this.Vs[0])&&!!this.Vs[1]){var Ajv=[].concat(BC,this.Vs);var Aju=this.AHl;
var Agu=Ajv[0]-Aju[0];var Az=Ajv[2]-Aju[0];var D$=Ajv[1]-Aju[1];var RS=Ajv[3]-Aju[
1];this.FN.Afx(Agu,D$);this.Cm.Set(0,0,this.FN.Qo+this.AiQ);this.Cm.Set(0,1,this.
FN.Qp+this.AiR);this.Cm.Set(0,2,this.FN.Vb);this.FN.Afx(Az,D$);this.Cm.Set(1,0,this.
FN.Qo+this.AiQ);this.Cm.Set(1,1,this.FN.Qp+this.AiR);this.Cm.Set(1,2,this.FN.Vb);
this.FN.Afx(Az,RS);this.Cm.Set(2,0,this.FN.Qo+this.AiQ);this.Cm.Set(2,1,this.FN.
Qp+this.AiR);this.Cm.Set(2,2,this.FN.Vb);this.FN.Afx(Agu,RS);this.Cm.Set(3,0,this.
FN.Qo+this.AiQ);this.Cm.Set(3,1,this.FN.Qp+this.AiR);this.Cm.Set(3,2,this.FN.Vb);
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Ev=[(this.
Cm.Get(0,0)+0.5)|0,(this.Cm.Get(0,1)+0.5)|0];this.EG=[(this.Cm.Get(1,0)+0.5)|0,(
this.Cm.Get(1,1)+0.5)|0];this.MV=[(this.Cm.Get(2,0)+0.5)|0,(this.Cm.Get(2,1)+0.5
)|0];this.KK=[(this.Cm.Get(3,0)+0.5)|0,(this.Cm.Get(3,1)+0.5)|0];this.A2w();}this.
Aqh=this.TG;this.TG=0x00;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));},BoT:function(E){if(A.aaX(E,this.AHl))return;this.AHl=E;if((this.Aqh!==0x45)&&(
this.TG===0x00)){this.TG=this.Aqh;A.pe([this,this.AjA],this);}},Ar6:function(Fl){
var B;if(!!!this.Ai4){this.Ai4=A._NewObject(A.Graphics.A8o,0);this.Ai4.AOu(this.
Cm.Get(0,0),this.Cm.Get(0,1),this.Cm.Get(1,0),this.Cm.Get(1,1),this.Cm.Get(2,0),
this.Cm.Get(2,1),this.Cm.Get(3,0),this.Cm.Get(3,1));}if(!this.Ai4.Afx(Fl))return BC;
var AqI=[].concat(BC,this.Vs);var Es=this.Ai4.Qo*(AqI[2]-AqI[0]);var Dj=this.Ai4.
Qp*(AqI[3]-AqI[1]);return A.abf([Es|0,Dj|0],AqI.slice(0,2));},Ba$:function(Bc6,Mk
){var B;this.Ai4=null;if(!Mk)throw new Error(I6);if(!this.FN)this.FN=A._NewObject(
A.Graphics.AyB,0);this.FN.Biv(Mk);this.AiQ=Bc6[0];this.AiR=Bc6[1];this.Aqh=0x4D;
this.TG=0x00;if(!this.Vs[0]||!this.Vs[1])return;var Ajv=[].concat(BC,this.Vs);var
Aju=this.AHl;var Agu=Ajv[0]-Aju[0];var Az=Ajv[2]-Aju[0];var D$=Ajv[1]-Aju[1];var
RS=Ajv[3]-Aju[1];this.FN.Afx(Agu,D$);this.Cm.Set(0,0,this.FN.Qo+this.AiQ);this.Cm.
Set(0,1,this.FN.Qp+this.AiR);this.Cm.Set(0,2,this.FN.Vb);this.FN.Afx(Az,D$);this.
Cm.Set(1,0,this.FN.Qo+this.AiQ);this.Cm.Set(1,1,this.FN.Qp+this.AiR);this.Cm.Set(
1,2,this.FN.Vb);this.FN.Afx(Az,RS);this.Cm.Set(2,0,this.FN.Qo+this.AiQ);this.Cm.
Set(2,1,this.FN.Qp+this.AiR);this.Cm.Set(2,2,this.FN.Vb);this.FN.Afx(Agu,RS);this.
Cm.Set(3,0,this.FN.Qo+this.AiQ);this.Cm.Set(3,1,this.FN.Qp+this.AiR);this.Cm.Set(
3,2,this.FN.Vb);if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping()
);this.Ev=[(this.Cm.Get(0,0)+0.5)|0,(this.Cm.Get(0,1)+0.5)|0];this.EG=[(this.Cm.
Get(1,0)+0.5)|0,(this.Cm.Get(1,1)+0.5)|0];this.MV=[(this.Cm.Get(2,0)+0.5)|0,(this.
Cm.Get(2,1)+0.5)|0];this.KK=[(this.Cm.Get(3,0)+0.5)|0,(this.Cm.Get(3,1)+0.5)|0];
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.A2w();},_Init:
function(aArg){A.Core.ZU._Init.call(this,aArg);(this.Cm=[]).__proto__=C.AoF.Cm;this.
__proto__=C.AoF;this.U=0x3;},_Mark:function(D){var B;A.Core.ZU._Mark.call(this,D
);if((B=this.Ai4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.FN)&&(B._cycle!=
D))B._Mark(B._cycle=D);},_className:"Views::WarpView"};C.AWA={Fy:null,bitmap:null
,P:null,G_:255,Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;if(!this.bitmap)return;
this.bitmap.Update();var NR=aOffset[0];var NS=aOffset[1];var AE=[].concat(BC,this.
Vs);aBlend=aBlend&&((this.U&0x2)===0x2);Cl=Cl+1;var BfD;var BfE;var BfF;var BfG;
var BBG=this.G_;BfD=BfE=BfF=BfG=BBG;var Al0=255|(255<<8)|(255<<16)|((((Cl*BfD)>>
8)&0xFF)<<24);var Al1=255|(255<<8)|(255<<16)|((((Cl*BfE)>>8)&0xFF)<<24);var BzR=
255|(255<<8)|(255<<16)|((((Cl*BfF)>>8)&0xFF)<<24);var BzS=255|(255<<8)|(255<<16)|((((
Cl*BfG)>>8)&0xFF)<<24);aClip=A.aaV(aClip,A.abh(E_,aOffset));C2.Aid(aClip,this.bitmap
,0,this.Cm.Get(0,0)+NR,this.Cm.Get(0,1)+NS,this.Cm.Get(0,2),this.Cm.Get(1,0)+NR,
this.Cm.Get(1,1)+NS,this.Cm.Get(1,2),this.Cm.Get(2,0)+NR,this.Cm.Get(2,1)+NS,this.
Cm.Get(2,2),this.Cm.Get(3,0)+NR,this.Cm.Get(3,1)+NS,this.Cm.Get(3,2),AE,Al0,Al1,
BzR,BzS,aBlend,true);},G6:function(CP){if(!this.P||!this.Fy)return null;var BQ=(
A.Core.Aey.isPrototypeOf(CP)?CP:null);var D7=(A.Core.Arl.isPrototypeOf(CP)?CP:null
);if(!BQ&&!D7)return null;var FA=BC;var B2=this.Fy.Ab;while(!!B2&&(B2!==this.P)){
FA=A.abe(FA,B2.M.slice(0,2));B2=B2.Ab;}var X=this.Fy;if(!!BQ&&!BQ.Down)this.Fy=null;
if(!!BQ){BQ.H7=A.abf(this.Ar6(BQ.H7),FA);BQ.N$=A.abf(this.Ar6(BQ.N$),FA);return X.
G6(BQ);}if(!!D7){var BBK=A.abf(this.Ar6(A.abe(D7.H7,D7.DI)),FA);D7.H7=A.abf(this.
Ar6(D7.H7),FA);D7.N$=A.abf(this.Ar6(D7.N$),FA);D7.DI=A.abe(D7.H7,BBK);return X.G6(
D7);}return C.AoF.G6.call(this,CP);},YA:function(Dd,BJ,Ox,AaG,Adp,Ado){var B;if(
!this.P||!((this.P.U&0x18)===0x18))return null;var pos=A.aaI(Dd);pos=this.Ar6(pos
);var AqI=[].concat(BC,this.Vs);if(!A.wa(AqI,pos))return null;var JQ=this.P.YA(A.
abh(A.abh([0,0,Dd[2]-Dd[0],Dd[3]-Dd[1]],pos),this.P.M.slice(0,2)),BJ,Ox,AaG,null
,Ado);if(!!JQ)this.Fy=JQ.Ck;else this.Fy=null;if(!!this.Fy)return A._NewObject(A.
Core.Avx,0).Initialize(this,BC);return null;},R5:function(G){var B;var BfH=this.
Vs;if(!!this.P)this.bitmap=this.P.FJ;else this.bitmap=null;if(!!this.bitmap)this.
Vs=this.bitmap.FrameSize;else this.Vs=BC;if(((A.aaX(BfH,this.Vs)||((this.Aqh===0x45
)&&(this.TG===0x00)))&&!!this.Ab)&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if(((this.Aqh!==0x45)&&(this.TG===0x00))&&!A.aaX(BfH,this.Vs)){this.TG=this.Aqh;
A.pe([this,this.AjA],this);}},C1:function(E){var B;if(E===this.G_)return;this.G_=
E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());},BnY:function(
E){if(E===this.P)return;if(!!E&&(E===this.Ab))throw new Error(IB);if(!!this.P){A.
z9([this,this.R5],this.P,0);this.bitmap=null;}this.P=E;if(!!E){A.zV([this,this.R5
],E,0);this.bitmap=E.FJ;}this.R5(this);},AwU:function(){return this.G_;},_Init:function(
aArg){C.AoF._Init.call(this,aArg);this.__proto__=C.AWA;},_Mark:function(D){var B;
C.AoF._Mark.call(this,D);if((B=this.Fy)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.bitmap)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.P)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Views::WarpGroup"};C.AeJ={HB:null,AR:0xFFFFFFFF,DI:A.wf
,APe:false,Ln:function(){this.A2P();},Kx:function(C2,aClip,aOffset,Cl,aBlend){if(
!this.HB)return;var DF;var DQ;var DK;var DP;var B6=this.AR;Cl=Cl+1;DF=DQ=DK=DP=B6;
if(Cl<256){DF=(DF&0x00FFFFFF)|((((Cl*((DF>>24)&0xFF))>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF
)|((((Cl*((DQ>>24)&0xFF))>>8)&0xFF)<<24);DK=(DK&0x00FFFFFF)|((((Cl*((DK>>24)&0xFF
))>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF))>>8)&0xFF)<<24);}C2.
AeJ(aClip,this.HB,A.abh(this.M,aOffset),this.APe,this.DI,DF,DQ,DP,DK,true,true,0
);},A2P:function(){return;},AjB:function(G){var B;if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},L:function(E){var B;if(E===this.AR)return;this.AR=E;if((
!!this.Ab&&((this.U&0x1)===0x1))&&!!this.HB)this.Ab.Bj(this.M);},An8:function(E){
var B;if(A.aaX(E,this.DI))return;this.DI=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&
!!this.HB)this.Ab.Bj(this.M);},BnT:function(E){var B;if(E===this.APe)return;this.
APe=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&!!this.HB)this.Ab.Bj(this.M);},ZO:function(
E){var B;if(E===this.HB)return;if(!!this.HB)A.z9([this,this.AjB],this.HB,0);this.
HB=E;if(!!this.HB)A.zV([this,this.AjB],this.HB,0);if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1
);},_Init:function(aArg){A.Core.Ew._Init.call(this,aArg);this.__proto__=C.AeJ;},
_Done:function(){this.Ln();this.__proto__=A.Core.Ew;A.Core.Ew._Done.call(this);}
,_Mark:function(D){var B;A.Core.Ew._Mark.call(this,D);if((B=this.HB)&&(B._cycle!=
D))B._Mark(B._cycle=D);},_className:"Views::FillPath"};C.Hr={HB:null,AR:0xFFFFFFFF
,DI:A.wf,Width:1,Ln:function(){this.A2P();},Kx:function(C2,aClip,aOffset,Cl,aBlend
){if(!this.HB)return;var DF;var DQ;var DK;var DP;var B6=this.AR;Cl=Cl+1;DF=DQ=DK=
DP=B6;if(Cl<256){DF=(DF&0x00FFFFFF)|((((Cl*((DF>>24)&0xFF))>>8)&0xFF)<<24);DQ=(DQ&
0x00FFFFFF)|((((Cl*((DQ>>24)&0xFF))>>8)&0xFF)<<24);DK=(DK&0x00FFFFFF)|((((Cl*((DK>>
24)&0xFF))>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF))>>8)&0xFF)<<
24);}C2.Hr(aClip,this.HB,A.abh(this.M,aOffset),false,this.DI,this.Width,0,0,0,3,
DF,DQ,DP,DK,true,true);},A2P:function(){return;},AjB:function(G){var B;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},L:function(E){var B;if(E===this.AR
)return;this.AR=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&!!this.HB)this.Ab.Bj(this.
M);},An8:function(E){var B;if(A.aaX(E,this.DI))return;this.DI=E;if((!!this.Ab&&((
this.U&0x1)===0x1))&&!!this.HB)this.Ab.Bj(this.M);},NC:function(E){var B;if(E<0)
E=0;if(E===this.Width)return;this.Width=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&
!!this.HB)this.Ab.Bj(this.M);},ZO:function(E){var B;if(E===this.HB)return;if(!!this.
HB)A.z9([this,this.AjB],this.HB,0);this.HB=E;if(!!this.HB)A.zV([this,this.AjB],this.
HB,0);if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Y:function(E){if(E
)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},_Init:function(aArg){A.Core.Ew._Init.call(
this,aArg);this.__proto__=C.Hr;},_Done:function(){this.Ln();this.__proto__=A.Core.
Ew;A.Core.Ew._Done.call(this);},_Mark:function(D){var B;A.Core.Ew._Mark.call(this
,D);if((B=this.HB)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Views::StrokePath"
};C.BFU={A54:0x1,A53:0x2,A55:0x4,A58:0x8,A57:0x10,A56:0x20,BHc:0x40,BHd:0x80,BHn:
0x100};C.BHs={A54:0x1,A53:0x2,A55:0x4,A58:0x8,A57:0x10,A56:0x20,BEp:0x40,BEo:0x80
,BEu:0x100};C.BGy={Normal:0,BG8:1,BG6:2,BG7:3};
C._Init=function(){C.C_.__proto__=A.Core.AkD;C.AL.__proto__=A.Core.Ew;C.BY.__proto__=
A.Core.Ew;C.N_.__proto__=A.Core.Ew;C.Ap.__proto__=A.Core.Ew;C.Text.__proto__=A.Core.
Ew;C.Avq.__proto__=A.Core.Ew;C.AoF.__proto__=A.Core.ZU;C.AWA.__proto__=C.AoF;C.AeJ.
__proto__=A.Core.Ew;C.Hr.__proto__=A.Core.Ew;};C._ReInit=function(){};C.DJ=function(
D){};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
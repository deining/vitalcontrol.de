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
var Cg=[1,1];var BC=[0,0];var E_=[0,0,0,0];var Ht="\uFEFF";var I5="No matrix to perform 3D transformation";
var Iy="Can not display the warp aspect of the superior group. Endless recursive "+
"dependency.";
C.C_={KU:null,All:1,Alk:1,AR:0xFFFFFFFF,Kv:function(C2,aClip,aOffset,Cl,aBlend){var
B;var AgI=this.Alk;var AgJ=this.All;var AdP=A.abf(this.Ev,aOffset);var AdQ=A.abf(
this.EG,aOffset);var AlM;var AlN;var B6=this.AR;if(A.aaX(AdP,AdQ))return;aBlend=
aBlend&&((this.U&0x2)===0x2);Cl=Cl+1;AlM=AlN=B6;if(Cl<256){AlM=(AlM&0x00FFFFFF)|((((
Cl*((AlM>>24)&0xFF))>>8)&0xFF)<<24);AlN=(AlN&0x00FFFFFF)|((((Cl*((AlN>>24)&0xFF)
)>>8)&0xFF)<<24);}if((AgI===1)&&(AgJ===1))C2.Avo(aClip,AdP,AdQ,AlM,AlN,aBlend);else
C2.Bjy(aClip,AdP,AdQ,AgI,AgJ,AlM,AlN,aBlend);},GetExtent:function(){var AgI=this.
Alk;var AgJ=this.All;var AdP=this.Ev;var AdQ=this.EG;if(((AgI===1)&&(AgJ===1))||
A.aaX(AdP,AdQ))return A.Core.Akr.GetExtent.call(this);var AiN=AgI/2;var AiO=AgJ/
2;var ApA=AdP[0];var ApB=AdP[1];var ApC=AdQ[0];var ApD=AdQ[1];var Kg=ApC-ApA;var
Kh=ApD-ApB;var I9=Math.sqrt((Kg*Kg)+(Kh*Kh));Kg=Kg/I9;Kh=Kh/I9;var BdL=ApA+(Kh*AiN
);var BdM=ApB-(Kg*AiN);var AJ9=ApC+(Kh*AiO);var AJ_=ApD-(Kg*AiO);var AJ$=ApC-(Kh
*AiO);var AKa=ApD+(Kg*AiO);var AKb=ApA-(Kh*AiN);var AKc=ApB+(Kg*AiN);var left=BdL;
var right=BdL;var top=BdM;var bottom=BdM;if(AJ9<left)left=AJ9;if(AJ$<left)left=AJ$;
if(AKb<left)left=AKb;if(AJ9>right)right=AJ9;if(AJ$>right)right=AJ$;if(AKb>right)
right=AKb;if(AJ_<top)top=AJ_;if(AKa<top)top=AKa;if(AKc<top)top=AKc;if(AJ_>bottom
)bottom=AJ_;if(AKa>bottom)bottom=AKa;if(AKc>bottom)bottom=AKc;var Az=[left|0,top|
0,right|0,bottom|0];Az=[].concat(Az.slice(0,2),A.abf(Az.slice(2,4),Cg));return Az;
},R1:function(G){var B;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));},A$N:function(E){var B;if(E<1)E=1;if(E===this.All)return;if(!!this.Ab&&((this.
U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.All=E;if(!!this.Ab&&((this.U&0x1
)===0x1))this.Ab.Bj(this.GetClipping());if(((E!==1)||(this.Alk!==1))&&!this.KU){
this.KU=A.aaL(A.aci.Atc);if(this.KU.Oc)A.zV([this,this.R1],this.KU,0);}if(((E===
1)&&(this.Alk===1))&&!!this.KU){if(this.KU.Oc)A.z9([this,this.R1],this.KU,0);this.
KU=null;}},A$M:function(E){var B;if(E<1)E=1;if(E===this.Alk)return;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Alk=E;if(!!this.Ab&&((this.
U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if(((E!==1)||(this.All!==1))&&!this.
KU){this.KU=A.aaL(A.aci.Atc);if(this.KU.Oc)A.zV([this,this.R1],this.KU,0);}if(((
E===1)&&(this.All===1))&&!!this.KU){if(this.KU.Oc)A.z9([this,this.R1],this.KU,0);
this.KU=null;}},NB:function(E){var B;if(E<1)E=1;if((E===this.Alk)&&(E===this.All
))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.
Alk=E;this.All=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if((E!==1)&&!this.KU){this.KU=A.aaL(A.aci.Atc);if(this.KU.Oc)A.zV([this,this.
R1],this.KU,0);}if((E===1)&&!!this.KU){if(this.KU.Oc)A.z9([this,this.R1],this.KU
,0);this.KU=null;}},L:function(E){var B;if(E===this.AR)return;this.AR=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());},Af:function(E){if(E)this.
Ct(0x400,0x0);else this.Ct(0x0,0x400);},Ft:function(){var B;return((this.U&0x1)===
0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},_Init:function(
aArg){A.Core.Akr._Init.call(this,aArg);this.__proto__=C.C_;},_Mark:function(D){var
B;A.Core.Akr._Mark.call(this,D);if((B=this.KU)&&(B._cycle!=D))B._Mark(B._cycle=D
);},_className:"Views::Line"};C.AL={ANW:0xFFFFFFFF,ANX:0xFFFFFFFF,AN1:0xFFFFFFFF
,AN0:0xFFFFFFFF,AR:0xFFFFFFFF,Kv:function(C2,aClip,aOffset,Cl,aBlend){var B;var DF=
this.AN0;var DQ=this.AN1;var DK=this.ANW;var DP=this.ANX;var B6=this.AR;aBlend=aBlend&&((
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
))>>8)&0xFF)<<24);}C2.AvC(aClip,A.abh(this.M,aOffset),DF,DQ,DP,DK,aBlend);},AwP:
function(E){var B;if(E===this.ANW)return;this.ANW=E;if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},AwQ:function(E){var B;if(E===this.ANX)return;this.ANX=
E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},AwS:function(E){var B;
if(E===this.AN1)return;this.AN1=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(
this.M);},AwR:function(E){var B;if(E===this.AN0)return;this.AN0=E;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);},L:function(E){var B;if(E===this.AR)return;
this.AR=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Ft:function(){
var B;return((this.U&0x1)===0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.
Ct(0x0,0x1);},_Init:function(aArg){A.Core.Ew._Init.call(this,aArg);this.__proto__=
C.AL;},_className:"Views::Rectangle"};C.BY={Width:1,AR:0xFFFFFFFF,Kv:function(C2
,aClip,aOffset,Cl,aBlend){var B;var DF;var DQ;var DK;var DP;var B6=this.AR;aBlend=
aBlend&&((this.U&0x2)===0x2);Cl=Cl+1;DF=DQ=DK=DP=B6;if(Cl<256){DF=(DF&0x00FFFFFF
)|((((Cl*((DF>>24)&0xFF))>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((Cl*((DQ>>24)&0xFF
))>>8)&0xFF)<<24);DK=(DK&0x00FFFFFF)|((((Cl*((DK>>24)&0xFF))>>8)&0xFF)<<24);DP=(
DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF))>>8)&0xFF)<<24);}C2.Bjw(aClip,A.abh(this.M
,aOffset),this.Width,DF,DQ,DP,DK,aBlend);},NB:function(E){var B;if(E<0)E=0;if(E===
this.Width)return;this.Width=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.
M);},L:function(E){var B;if(E===this.AR)return;this.AR=E;if(!!this.Ab&&((this.U&
0x1)===0x1))this.Ab.Bj(this.M);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(
0x0,0x1);},_Init:function(aArg){A.Core.Ew._Init.call(this,aArg);this.__proto__=C.
BY;},_className:"Views::Border"};C.N7={timer:null,Al:null,M6:-1,AR:0xFFFFFFFF,Avp:
0x1F,T8:0,Dy:0,Any:A.wf,VT:false,Kv:function(C2,aClip,aOffset,Cl,aBlend){var B;var
NL=this.T8;if(this.M6>=0)NL=this.M6;if(!this.Al||(NL>=this.Al.NoOfFrames))return;
this.Al.Update();var DF;var DQ;var DP;var DK;var B6=this.AR;var Ko=(((Cl+1)*255)>>
8)+1;var Oy=this.Avp;var Az=A.abh(this.M,aOffset);var ALC=A.abe([Az[2]-Az[0],Az[
3]-Az[1]],this.Any);aBlend=aBlend&&((this.U&0x2)===0x2);DF=DQ=DK=DP=B6;if(Ko<256
){DF=(DF&0x00FFFFFF)|((((((DF>>24)&0xFF)*Ko)>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((((
DQ>>24)&0xFF)*Ko)>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((((DP>>24)&0xFF)*Ko)>>8)&
0xFF)<<24);DK=(DK&0x00FFFFFF)|((((((DK>>24)&0xFF)*Ko)>>8)&0xFF)<<24);}if(((this.
Any[0]>0)&&(ALC[0]>0))&&!((Oy&0x5)===0x5)){var d=((this.Al.FrameSize[0]/3)|0)-ALC[
0];if(((Oy&0x1)===0x1)){if(aClip[2]>Az[2])aClip=A.abN(aClip,Az[2]);if(d>0)Az=A.abN(
Az,Az[2]+d);Oy=Oy|0x4;}else if(((Oy&0x4)===0x4)){if(aClip[0]<Az[0])aClip=[].concat(
Az[0],aClip.slice(1,4));if(d>0)Az=[].concat(Az[0]-d,Az.slice(1,4));Oy=Oy|0x1;}else{
if(aClip[0]<Az[0])aClip=[].concat(Az[0],aClip.slice(1,4));if(aClip[2]>Az[2])aClip=
A.abN(aClip,Az[2]);if(d>0){Az=[].concat(Az[0]-((d/2)|0),Az.slice(1,4));Az=A.abN(
Az,(Az[2]+d)-((d/2)|0));}Oy=Oy|0x5;}}if(((this.Any[1]>0)&&(ALC[1]>0))&&!((Oy&0xA
)===0xA)){var d=((this.Al.FrameSize[1]/3)|0)-ALC[1];if(((Oy&0x2)===0x2)){if(aClip[
3]>Az[3])aClip=[].concat(aClip.slice(0,3),Az[3]);if(d>0)Az=[].concat(Az.slice(0,
3),Az[3]+d);Oy=Oy|0x8;}else if(((Oy&0x8)===0x8)){if(aClip[1]<Az[1])aClip=A.abP(aClip
,Az[1]);if(d>0)Az=A.abP(Az,Az[1]-d);Oy=Oy|0x2;}else{if(aClip[1]<Az[1])aClip=A.abP(
aClip,Az[1]);if(aClip[3]>Az[3])aClip=[].concat(aClip.slice(0,3),Az[3]);if(d>0){Az=
A.abP(Az,Az[1]-((d/2)|0));Az=[].concat(Az.slice(0,3),(Az[3]+d)-((d/2)|0));}Oy=Oy|
0xA;}}C2.Bjv(aClip,this.Al,NL,Az,Oy,DF,DQ,DP,DK,aBlend);},R1:function(G){var B;if(
!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Mu:function(G){var B;var NL=
this.M6;var TE=0;if(!!this.Al)TE=this.Al.NoOfFrames*this.Al.FrameDelay;if((!!this.
timer&&(this.M6<0))&&(TE>0))this.Dy=this.timer.Bq-(this.T8*this.Al.FrameDelay);if(
!!this.timer&&(TE>0)){var Aw=(this.timer.Bq-this.Dy)|0;NL=(Aw/this.Al.FrameDelay
)|0;if(Aw>=TE){NL=NL%this.Al.NoOfFrames;this.Dy=this.timer.Bq-(Aw%TE);}}if(((NL!==
this.M6)&&!!this.Ab)&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);this.M6=NL;if(!TE&&
!!this.timer){A.z9([this,this.Mu],this.timer,0);this.timer=null;}},L:function(E){
var B;if(E===this.AR)return;this.AR=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.
Bj(this.M);},ZF:function(E){var B;if(this.VT===E)return;this.VT=E;this.M6=-1;if(
!E&&!!this.timer){A.z9([this,this.Mu],this.timer,0);this.timer=null;}if(E){this.
timer=A._GetAutoObject(A.acl.Aey);A.zV([this,this.Mu],this.timer,0);A.pe([this,this.
Mu],this);}if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},A_0:function(
E){var B;if(E===this.Avp)return;this.Avp=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.M);},Cx:function(E){var B;if(E<0)E=0;if((E===this.T8)&&(this.M6===-1)
)return;this.T8=E;if(!this.timer)this.M6=-1;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.M);},Ax:function(E){var B;if(E===this.Al)return;if(!!this.Al&&this.Al.
Oc)A.z9([this,this.R1],this.Al,0);this.Al=E;this.M6=-1;if(!!E&&E.Oc)A.zV([this,this.
R1],E,0);if(this.VT){this.ZF(false);this.ZF(true);}if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1
);},A$f:function(E){var B;if(E[0]<0)E=[0,E[1]];if(E[1]<0)E=[E[0],0];if(A.aaX(E,this.
Any))return;this.Any=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&!((this.Avp&0xF)===
0xF))this.Ab.Bj(this.M);},_Init:function(aArg){A.Core.Ew._Init.call(this,aArg);this.
__proto__=C.N7;},_Mark:function(D){var B;A.Core.Ew._Mark.call(this,D);if((B=this.
timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Al)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Views::Frame"};C.Ap={timer:null,Al:null,Dy:0,M6:0,AR:0xFFFFFFFF
,Kq:0x12,T8:0,G_:255,VT:false,Abl:false,Kv:function(C2,aClip,aOffset,Cl,aBlend){
var B;var NL=this.T8;if(this.M6>=0)NL=this.M6;if(!this.Al||(NL>=this.Al.NoOfFrames
))return;this.Al.Update();var AE=this.De();var C8=this.Al.FrameSize;if((AE[0]>=AE[
2])||(AE[1]>=AE[3]))return;var DF;var DQ;var DP;var DK;var B6=this.AR;var Ko=(((
Cl+1)*this.G_)>>8)+1;aBlend=aBlend&&((this.U&0x2)===0x2);DF=DQ=DK=DP=B6;if(Ko<256
){DF=(DF&0x00FFFFFF)|((((((DF>>24)&0xFF)*Ko)>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((((
DQ>>24)&0xFF)*Ko)>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((((DP>>24)&0xFF)*Ko)>>8)&
0xFF)<<24);DK=(DK&0x00FFFFFF)|((((((DK>>24)&0xFF)*Ko)>>8)&0xFF)<<24);}if(A.aaX([
AE[2]-AE[0],AE[3]-AE[1]],C8))C2.A6P(aClip,this.Al,NL,A.abh(this.M,aOffset),A.abe(
this.M.slice(0,2),AE.slice(0,2)),DF,DQ,DP,DK,aBlend);else C2.BpT(aClip,this.Al,NL
,A.abh(AE,aOffset),[].concat(BC,C8),DF,DQ,DP,DK,aBlend,true);},R1:function(G){var
B;if(((this.Abl&&!!this.Al)&&(this.Al.FrameSize[0]>0))&&(this.Al.FrameSize[1]>0)
)this.H(this.De());if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Mu:function(
G){var B;var NL=this.M6;var TE=0;if(!!this.Al)TE=this.Al.NoOfFrames*this.Al.FrameDelay;
if((!!this.timer&&(this.M6<0))&&(TE>0))this.Dy=this.timer.Bq-(this.T8*this.Al.FrameDelay
);if(!!this.timer&&(TE>0)){var Aw=(this.timer.Bq-this.Dy)|0;NL=(Aw/this.Al.FrameDelay
)|0;if(Aw>=TE){NL=NL%this.Al.NoOfFrames;this.Dy=this.timer.Bq-(Aw%TE);}}if(((NL!==
this.M6)&&!!this.Ab)&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);this.M6=NL;if(!TE&&
!!this.timer){A.z9([this,this.Mu],this.timer,0);this.timer=null;}},Jj:function(E
){if(E===this.Abl)return;this.Abl=E;if(((E&&!!this.Al)&&(this.Al.FrameSize[0]>0)
)&&(this.Al.FrameSize[1]>0))this.H(this.De());},L:function(E){var B;if(E===this.
AR)return;this.AR=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},ZF:function(
E){var B;if(this.VT===E)return;this.VT=E;this.M6=-1;if(!E&&!!this.timer){A.z9([this
,this.Mu],this.timer,0);this.timer=null;}if(E){this.timer=A._GetAutoObject(A.acl.
Aey);A.zV([this,this.Mu],this.timer,0);A.pe([this,this.Mu],this);}if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);},A6:function(E){var B;if(E===this.Kq)return;
this.Kq=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Cx:function(E){
var B;if(E<0)E=0;if((E===this.T8)&&(this.M6===-1))return;this.T8=E;if(!this.timer
)this.M6=-1;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Ax:function(
E){var B;if(E===this.Al)return;if(!!this.Al&&this.Al.Oc)A.z9([this,this.R1],this.
Al,0);this.Al=E;this.M6=-1;if(!!E&&E.Oc)A.zV([this,this.R1],E,0);if(this.VT){this.
ZF(false);this.ZF(true);}if(((this.Abl&&!!E)&&(E.FrameSize[0]>0))&&(E.FrameSize[
1]>0))this.H(this.De());if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},
C0:function(E){var B;if(E>255)E=255;if(E<0)E=0;if(E===this.G_)return;this.G_=E;if(
!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Af:function(E){if(E)this.Ct(
0x400,0x0);else this.Ct(0x0,0x400);},Ft:function(){var B;return((this.U&0x1)===0x1
);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},De:function(){var
B;if(!this.Al)return E_;var Bu=this.Kq;var C8=this.Al.FrameSize;var Bf=this.M;var
width=Bf[2]-Bf[0];var height=Bf[3]-Bf[1];if(!C8[0]||!C8[1])return E_;var Di=[0,0
,width,height];var B7=Di;if(((Bu&0x40)===0x40)){var A43=((((Di[2]-Di[0])<<16)+((
C8[0]/2)|0))/C8[0])|0;var ABz=((((Di[3]-Di[1])<<16)+((C8[1]/2)|0))/C8[1])|0;var Ajb=
A43;if(ABz>Ajb)Ajb=ABz;B7=A.abL(B7,((C8[0]*Ajb)+32768)>>16);B7=A.abI(B7,((C8[1]*
Ajb)+32768)>>16);}else if(((Bu&0x80)===0x80)){var A43=((((Di[2]-Di[0])<<16)+((C8[
0]/2)|0))/C8[0])|0;var ABz=((((Di[3]-Di[1])<<16)+((C8[1]/2)|0))/C8[1])|0;var Ajb=
A43;if(ABz<Ajb)Ajb=ABz;B7=A.abL(B7,((C8[0]*Ajb)+32768)>>16);B7=A.abI(B7,((C8[1]*
Ajb)+32768)>>16);}else if(!((Bu&0x100)===0x100))B7=A.abK(B7,C8);if((B7[2]-B7[0])
!==(Di[2]-Di[0])){if(((Bu&0x4)===0x4))B7=A.abM(B7,Di[2]-(B7[2]-B7[0]));else if(((
Bu&0x2)===0x2))B7=A.abM(B7,(Di[0]+(((Di[2]-Di[0])/2)|0))-(((B7[2]-B7[0])/2)|0));
}if((B7[3]-B7[1])!==(Di[3]-Di[1])){if(((Bu&0x20)===0x20))B7=A.abO(B7,Di[3]-(B7[3
]-B7[1]));else if(((Bu&0x10)===0x10))B7=A.abO(B7,(Di[1]+(((Di[3]-Di[1])/2)|0))-(((
B7[3]-B7[1])/2)|0));}B7=A.abh(B7,Bf.slice(0,2));return B7;},BlW:function(){return this.
AR;},ATe:function(){return this.T8;},_Init:function(aArg){A.Core.Ew._Init.call(this
,aArg);this.__proto__=C.Ap;},_Mark:function(D){var B;A.Core.Ew._Mark.call(this,D
);if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Al)&&(B._cycle
!=D))B._Mark(B._cycle=D);},_className:"Views::Image"};C.Text={B_:null,Eq:null,CL:
A.jV,String:A.jV,Ow:null,Amy:A.wf,Jm:0,Oj:0,Ac4:0,Bs:A.wf,Kq:0x12,AR:0xFFFFFFFF,
AfR:false,Abl:false,YD:false,AOL:false,H2:false,Lm:function(){if(!!this.Ow){this.
A28(this.Ow);this.Ow=null;}},Kv:function(C2,aClip,aOffset,Cl,aBlend){var B;if((this.
CL===A.jV)||!this.B_)return;var Bu=this.Kq;var font=this.B_;var Di=A.abh(this.M,
aOffset);var DF;var DQ;var DP;var DK;var col=this.AR;var Ko=(((Cl+1)*255)>>8)+1;
var Kn=this.CL.charCodeAt(0)||0;var AE=A.abh(this.De(),aOffset);var Br=[Di[0]-AE[
0],(Di[1]-AE[1])-font.Ascent];if(Kn<1)return;DF=DQ=DK=DP=col;if(Ko<256){DF=(DF&0x00FFFFFF
)|((((((DF>>24)&0xFF)*Ko)>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF)|((((((DQ>>24)&0xFF)*
Ko)>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((((DP>>24)&0xFF)*Ko)>>8)&0xFF)<<24);DK=(
DK&0x00FFFFFF)|((((((DK>>24)&0xFF)*Ko)>>8)&0xFF)<<24);}if(((Bu&0x80)===0x80)){if(
this.Ake())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if((Kn===1)&&!((Bu&0x40)===
0x40)){C2.A7e(aClip,font,this.CL,2,(this.CL.charCodeAt(1)||0)-1,Di,Br,0,0,DF,DQ,
DP,DK,true);return;}var leading=font.Leading;if(this.Oj>0)leading=(this.Oj-font.
Ascent)-font.Descent;var Aa5=(font.Ascent+font.Descent)+leading;var BzN=aClip[1]-
AE[1];var BzO=aClip[3]-AE[1];var A2k=AE[2]-AE[0];var Dj=0;var O=1;var B6=this.CL.
charCodeAt(1)||0;while(((Dj+Aa5)<BzN)&&(B6>0)){O=O+B6;Dj=Dj+Aa5;B6=this.CL.charCodeAt(
O)||0;}while((Dj<BzO)&&(B6>0)){var Mq=A.abe(Br,[0,Dj]);var Amr=0;var Pu=false;if(((((
Bu&0x40)===0x40)&&((this.CL.charCodeAt((O+B6)-1)||0)!==0x0A))&&((this.CL.charCodeAt(
O+1)||0)!==0x0A))&&((this.CL.charCodeAt(O+B6)||0)!==0x00))Pu=true;if(Pu&&!!(Bu&0x6
)){var Aqe=O+B6;var AzD=this.CL.indexOf(String.fromCharCode(0x20),O+1);var AzE=this.
CL.indexOf(String.fromCharCode(0xA0),O+1);if(((AzD<0)||(AzD>=Aqe))&&((AzE<0)||(AzE>=
Aqe)))Pu=false;}if(Pu)Amr=A2k;else if(((Bu&0x4)===0x4))Mq=[(Mq[0]-A2k)+font.YH(this.
CL,O+1,B6-1),Mq[1]];else if(((Bu&0x2)===0x2))Mq=[(Mq[0]-((A2k/2)|0))+((font.YH(this.
CL,O+1,B6-1)/2)|0),Mq[1]];C2.A7e(aClip,font,this.CL,O+1,B6-1,Di,Mq,Amr,0,DF,DQ,DP
,DK,true);O=O+B6;Dj=Dj+Aa5;B6=this.CL.charCodeAt(O)||0;}},H:function(E){var B;if(
A.aaY(E,this.M))return;var Bg9;Bg9=((B=this.M)[2]-B[0])!==(E[2]-E[0]);if((((Bg9&&
!this.Ac4)&&this.AfR)&&this.H2)&&!((this.U&0x2000)===0x2000)){this.CL=A.jV;this.
H2=false;A.pe([this,this.Pv],this);}if(((this.YD&&this.H2)&&!A.aaX([(B=this.M)[2
]-B[0],B[3]-B[1]],[E[2]-E[0],E[3]-E[1]]))&&!((this.U&0x2000)===0x2000)){this.CL=
A.jV;this.H2=false;A.pe([this,this.Pv],this);}A.Core.Ew.H.call(this,E);A.pe([this
,this.Ai6],this);},BzF:function(aBidi,aRowStart,aRowEnd,aIndex){if(!aBidi)return aIndex;
aIndex=A.z1(aBidi,aRowStart,aRowEnd,aIndex);return aIndex;},BzE:function(aBidi,aRowStart
,aRowEnd,aIndex){if(!aBidi)return aIndex;aIndex=A.z0(aBidi,aRowStart,aRowEnd,aIndex
);return aIndex;},A28:function(aBidi){if(!aBidi)return;A.rB(aBidi);},Bz0:function(
aSize){var bidi=null;bidi=A.v3(aSize);return bidi;},Ai6:function(G){A.pe(this.Eq
,this);},Pv:function(G){A.pe([this,this.X0],this);},X0:function(G){var B;if(this.
H2)return;var width=(B=this.M)[2]-B[0];var height=(B=this.M)[3]-B[1];var XS=-1;var
font=this.B_;if((!!font&&!!!font.Ascent)&&!!!font.Descent)font=null;if(this.AfR){
if(this.Ac4>0)XS=this.Ac4;else if(!this.Abl)XS=width-(this.Jm*2);else XS=width;if(
XS<0)XS=1;}if(!!this.Ow){this.A28(this.Ow);this.Ow=null;}this.H2=true;if((this.String
!==A.jV)&&!!font){var length=this.String.length;if(this.AOL)this.Ow=this.Bz0(length
);this.CL=font.Bpe(this.String,0,XS,length,this.Ow);if(!!this.Ow&&!this.BkO()){this.
A28(this.Ow);this.Ow=null;}}else this.CL=A.jV;this.Amy=BC;if(((this.YD&&(this.CL
!==A.jV))&&!this.Abl)&&!!font){var Bu=this.Kq;var leading=font.Leading;var IM=this.
CL;var ALw=this.Ake();if(((Bu&0x80)===0x80)){if(ALw)Bu=(Bu&~0x80)|0x4;else Bu=(Bu&
~0x80)|0x1;}if(this.Oj>0)leading=(this.Oj-font.Ascent)-font.Descent;var ABu=(font.
Ascent+font.Descent)+leading;var Kn=IM.charCodeAt(0)||0;var Al_=((height+leading
)/ABu)|0;var A2y=false;var AKf=false;if(Al_<=0)Al_=1;if(Kn>Al_){var Bd=0;var ABv=
0;var ALu=Kn-1;var La;var NM=IM.length;var tmp=A.jV;if(!!(Bu&0x110)&&!!(Bu&0x28)
)Bu&=~0x110;if(!!(Bu&0x110))Bu&=~0x28;if(((Bu&0x20)===0x20))ABv=Kn-Al_;else if(((
Bu&0x10)===0x10)||((Bu&0x100)===0x100)){ABv=((Kn-Al_)/2)|0;ALu=(ABv+Al_)-1;}else
ALu=Al_-1;A2y=ABv>0;AKf=ALu<(Kn-1);for(La=1;Bd<ABv;Bd=Bd+1)La=La+(IM.charCodeAt(
La)||0);if(AKf)for(NM=La;Bd<ALu;Bd=Bd+1)NM=NM+(IM.charCodeAt(NM)||0);if(A2y){var
I9=IM.charCodeAt(La)||0;tmp=(Ht+A.abW(IM,La,I9))+Ht;tmp=A.abQ(tmp,0,(I9+2)&0xFFFF
);La=La+I9;if((tmp.charCodeAt(I9)||0)===0x0A){tmp=A.abQ(tmp,I9,0xFEFF);tmp=A.abQ(
tmp,I9+1,0x0A);}if((tmp.charCodeAt(2)||0)===0x0A){tmp=A.abQ(tmp,2,0xFEFF);tmp=A.
abQ(tmp,1,0x0A);}else tmp=A.abQ(tmp,1,0xFEFF);}tmp=tmp+A.abW(IM,La,NM-La);if(AKf&&(
NM>=La)){var I9=IM.charCodeAt(NM)||0;var QS=(Ht+A.abW(IM,NM,I9))+Ht;QS=A.abQ(QS,
0,(I9+2)&0xFFFF);QS=A.abQ(QS,1,0xFEFF);if((QS.charCodeAt(I9)||0)===0x0A){QS=A.abQ(
QS,I9,0xFEFF);QS=A.abQ(QS,I9+1,0x0A);}if((QS.charCodeAt(2)||0)===0x0A){QS=A.abQ(
QS,2,0xFEFF);QS=A.abQ(QS,1,0x0A);}else QS=A.abQ(QS,1,0xFEFF);tmp=tmp+QS;}IM=String.
fromCharCode(Al_&0xFFFF)+tmp;}var Bd=0;var inx=1;var AK3=width-(this.Jm*2);if(this.
AfR&&(this.Ac4>0))AK3=this.Ac4;Kn=IM.charCodeAt(0)||0;for(;Bd<Kn;Bd=Bd+1){var Amp=
A2y&&!Bd;var Amq=AKf&&(Bd===(Kn-1));var XH=false;var XI=false;var AuF=ALw;if((ALw&&
Amp)&&!Amq){Amp=false;Amq=true;}else if((ALw&&Amq)&&!Amp){Amq=false;Amp=true;}var
X1=inx+1;var I9=IM.charCodeAt(inx)||0;var La=X1;var NM=(X1+I9)-2;var A3l=-1;var A3m=-
1;if(!this.AfR&&(font.YH(IM,X1,I9-1)>AK3)){var Apa=Bu;if(((Apa&0x2)===0x2)&&!!(Apa&
0x5))Apa&=~0x2;if(((Apa&0x2)===0x2))Apa&=~0x5;if(((Apa&0x4)===0x4))XH=true;else if(((
Apa&0x2)===0x2)){XH=true;XI=true;}else XI=true;}if((IM.charCodeAt(La)||0)===0x0A
)La=La+1;if((IM.charCodeAt(NM)||0)===0x0A)NM=NM-1;while(XH&&((IM.charCodeAt(La)||
0)===0xFEFF))La=La+1;while(XI&&((IM.charCodeAt(NM)||0)===0xFEFF))NM=NM-1;XH=XH&&
!Amq;XI=XI&&!Amp;while((((XH||XI)||Amp)||Amq)&&(La<NM)){if((XH&&(AuF||!XI))||Amp
){if(A3l>0)IM=A.abQ(IM,A3l,0xFEFF);IM=A.abQ(IM,La,0x2026);A3l=La;La=La+1;AuF=!AuF;
Amp=false;if(font.YH(IM,X1,I9-1)<=AK3){XH=false;XI=false;}else XH=XH||!XI;}if((XI&&(
!AuF||!XH))||Amq){if(A3m>0)IM=A.abQ(IM,A3m,0xFEFF);IM=A.abQ(IM,NM,0x2026);A3m=NM;
NM=NM-1;AuF=!AuF;Amq=false;if(font.YH(IM,X1,I9-1)<=AK3){XH=false;XI=false;}else XI=
XI||!XH;}}inx=inx+I9;}this.Amy=[font.A7K(IM),((IM.charCodeAt(0)||0)*ABu)-leading
];this.CL=IM;}if(this.Abl&&(this.CL!==A.jV)){var Aur=[this.Jm,0];this.U=this.U|0x2000;
this.H(A.abg(A.aaT(this.De(),Aur),this.Bs));this.U=this.U&~0x2000;}if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);A.pe([this,this.Ai6],this);},Bnl:function(
E){if(E===this.AOL)return;this.AOL=E;this.CL=A.jV;this.H2=false;A.pe([this,this.
Pv],this);},Hp:function(E){if(E<0)E=0;if(this.Jm===E)return;this.Jm=E;this.CL=A.
jV;this.H2=false;A.pe([this,this.Pv],this);},Axo:function(E){var B;if(E<0)E=0;if(
this.Oj===E)return;this.Oj=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.
M);if(this.YD){this.CL=A.jV;this.H2=false;A.pe([this,this.Pv],this);}if(this.Abl&&
this.H2)this.H(A.abg(this.De(),this.Bs));if(this.H2)A.pe([this,this.Ai6],this);}
,Bnk:function(E){if(E===this.YD)return;this.YD=E;if(((this.AfR&&!!!this.Ac4)||E)||
!!this.Eq)this.U=this.U&~0x100;else this.U=this.U|0x100;this.CL=A.jV;this.H2=false;
A.pe([this,this.Pv],this);},Rk:function(E){if(A.aa0(E,this.Eq))return;this.Eq=E;
if(((!!!this.Ac4&&this.AfR)||!!E)||this.YD)this.U=this.U&~0x100;else this.U=this.
U|0x100;},Jj:function(E){if(E===this.Abl)return;this.Abl=E;if(E&&this.YD){this.CL=
A.jV;this.H2=false;A.pe([this,this.Pv],this);}if(E&&this.H2){var Aur=[this.Jm,0];
this.U=this.U|0x2000;this.H(A.abg(A.aaT(this.De(),Aur),this.Bs));this.U=this.U&~
0x2000;}},BoX:function(E){if(E<0)E=0;if(E===this.Ac4)return;this.Ac4=E;if(this.AfR&&
this.H2){this.CL=A.jV;this.H2=false;A.pe([this,this.Pv],this);}if(((!!!E&&this.AfR
)||this.YD)||!!this.Eq)this.U=this.U&~0x100;else this.U=this.U|0x100;},LB:function(
E){if(E===this.AfR)return;this.AfR=E;if(this.H2){this.CL=A.jV;this.H2=false;A.pe([
this,this.Pv],this);}if(((E&&!!!this.Ac4)||this.YD)||!!this.Eq)this.U=this.U&~0x100;
else this.U=this.U|0x100;},Gi:function(E){var B;if(A.aaX(E,this.Bs))return;this.
Bs=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);if(this.H2)A.pe([this
,this.Ai6],this);},A6:function(E){var B;if(E===this.Kq)return;this.Kq=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);if(this.YD){this.CL=A.jV;this.H2=false;
A.pe([this,this.Pv],this);}if(this.H2)A.pe([this,this.Ai6],this);},R:function(E){
if(E===this.String)return;this.String=E;this.CL=A.jV;this.H2=false;A.pe([this,this.
Pv],this);},S:function(E){if(E===this.B_)return;this.B_=E;this.CL=A.jV;this.H2=false;
A.pe([this,this.Pv],this);},L:function(E){var B;if(E===this.AR)return;this.AR=E;
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Af:function(E){if(E)this.
Ct(0x400,0x0);else this.Ct(0x0,0x400);},Ft:function(){var B;return((this.U&0x1)===
0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},Ake:function(
){if(!this.H2)this.X0(this);if(!this.Ow)return false;var result=false;var bidi=this.
Ow;result=A.v2(bidi);return result;},BkO:function(){if(!this.H2)this.X0(this);if(
!this.Ow)return false;var result=false;var bidi=this.Ow;result=A.zZ(bidi);return result;
},AHi:function(aIndex){if(((this.String===A.jV)||!this.B_)||this.YD)return BC;if(
!this.H2)this.X0(this);if(aIndex<0)aIndex=0;var BBi=(this.CL.charCodeAt(0)||0)-1;
var Mt=this.CL.charCodeAt(1)||0;var inx=1;var Ajg=2;var Bd=0;var col=-1;var CB=true;
aIndex=aIndex+2;while((Bd<BBi)&&((inx+Mt)<=aIndex)){inx=inx+Mt;Bd=Bd+1;Ajg=Ajg+1;
aIndex=aIndex+1;Mt=this.CL.charCodeAt(inx)||0;}if(aIndex>(inx+Mt))aIndex=inx+Mt;
if(!!this.Ow)aIndex=(inx+this.BzE(this.Ow,(inx+1)-Ajg,(inx+Mt)-Ajg,(aIndex-inx)-
1))+1;for(;aIndex>inx;inx=inx+1){var IG=this.CL.charCodeAt(inx+1)||0;if(CB)col=col+
1;CB=(IG!==0xFEFF)&&(IG!==0x0A);}return[col,Bd];},An5:function(Ao1){if(((this.String===
A.jV)||!this.B_)||this.YD)return 0;if(!this.H2)this.X0(this);var Bd=Ao1[1];var col=
Ao1[0];var inx=1;var Ajg=2;var Kn=this.CL.charCodeAt(0)||0;var Mt=this.CL.charCodeAt(
1)||0;if(Bd>=Kn){Bd=Kn-1;col=this.CL.length;}if(Bd<0){Bd=0;col=0;}if(col<0)col=0;
while((Bd>0)&&(Mt>0)){inx=inx+Mt;Bd=Bd-1;Ajg=Ajg+1;Mt=this.CL.charCodeAt(inx)||0;
}var XQ=inx;var ALv=(inx-Ajg)+1;var Aqe=(ALv+Mt)-1;var ABg=false;while((col>=0)&&(
Mt>1)){var IG=this.CL.charCodeAt(inx+1)||0;inx=inx+1;Mt=Mt-1;ABg=(IG===0xFEFF)||(
IG===0x0A);if(!ABg){col=col-1;XQ=inx;}}if((!ABg&&(col>=0))&&((this.CL.charCodeAt(
inx+1)||0)===0x00))ABg=true;if(ABg)XQ=XQ+1;XQ=XQ-Ajg;if(!!this.Ow)XQ=ALv+this.BzF(
this.Ow,ALv,Aqe,XQ-ALv);return XQ;},AUL:function(K8){var B;if((this.String===A.jV
)||!this.B_)return BC;if(!this.H2)this.X0(this);var AE=this.De();if((AE[0]>=AE[2
])||(AE[1]>=AE[3]))return BC;var font=this.B_;var Bu=this.Kq;var Kn=this.CL.charCodeAt(
0)||0;var leading=font.Leading;if(K8[1]<AE[1])K8=[K8[0],AE[1]];if(K8[1]>=AE[3])K8=[
K8[0],AE[3]-1];if(this.Oj>0)leading=(this.Oj-font.Ascent)-font.Descent;var Aa5=(
font.Ascent+font.Descent)+leading;var Bd=((K8[1]-AE[1])/Aa5)|0;var NU=this.ADy(Bd
);var Mt=NU.length;var Pu=false;if(((Bu&0x80)===0x80)){if(this.Ake())Bu=(Bu&~0x80
)|0x4;else Bu=(Bu&~0x80)|0x1;}if(((Bu&0x40)===0x40)&&(Bd<(Kn-1)))Pu=true;if((Pu&&(
NU.indexOf(String.fromCharCode(0x20),0)<0))&&(NU.indexOf(String.fromCharCode(0xA0
),0)<0))Pu=false;if(Pu){var inx=1;var Aqd=Bd;while(Aqd>0){inx=inx+(this.CL.charCodeAt(
inx)||0);Aqd=Aqd-1;}if(((this.CL.charCodeAt(inx+1)||0)===0x0A)||((this.CL.charCodeAt((
inx+(this.CL.charCodeAt(inx)||0))-1)||0)===0x0A))Pu=false;}var Amr=0;var Es=0;if(
Pu)Amr=AE[2]-AE[0];else if(((Bu&0x4)===0x4))Es=(AE[2]-AE[0])-font.YH(NU,0,Mt);else
if(((Bu&0x2)===0x2))Es=(((AE[2]-AE[0])/2)|0)-((font.YH(NU,0,Mt)/2)|0);var col=font.
Bkq(NU,0,Mt,(K8[0]-AE[0])-Es,Amr);if(col<0)col=0;return[col,Bd];},Afx:function(Ao1
){var B;if((this.String===A.jV)||!this.B_)return BC;if(!this.H2)this.X0(this);var
Kn=this.CL.charCodeAt(0)||0;var font=this.B_;var Bu=this.Kq;var Bd=Ao1[1];var col=
Ao1[0];if(Bd>=Kn){Bd=Kn-1;col=this.CL.length;}if(Bd<0){Bd=0;col=0;}var NU=this.ADy(
Bd);var Mt=NU.length;var AE=this.De();var Pu=false;var leading=font.Leading;if(((
Bu&0x80)===0x80)){if(this.Ake())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if(((Bu&
0x40)===0x40)&&(Bd<(Kn-1)))Pu=true;if((Pu&&(NU.indexOf(String.fromCharCode(0x20)
,0)<0))&&(NU.indexOf(String.fromCharCode(0xA0),0)<0))Pu=false;if(Pu){var inx=1;var
Aqd=Bd;while(Aqd>0){inx=inx+(this.CL.charCodeAt(inx)||0);Aqd=Aqd-1;}if(((this.CL.
charCodeAt(inx+1)||0)===0x0A)||((this.CL.charCodeAt((inx+(this.CL.charCodeAt(inx
)||0))-1)||0)===0x0A))Pu=false;}if(this.Oj>0)leading=(this.Oj-font.Ascent)-font.
Descent;var Dj=(AE[1]+(Bd*((font.Ascent+font.Descent)+leading)))+font.Ascent;var
Amr=0;var Es=AE[0];if(Pu)Amr=AE[2]-AE[0];else if(((Bu&0x4)===0x4))Es=AE[2]-font.
YH(NU,0,Mt);else if(((Bu&0x2)===0x2))Es=(Es+(((AE[2]-AE[0])/2)|0))-((font.YH(NU,
0,Mt)/2)|0);var pos=font.Bkm(NU,0,Mt,col,Amr);if(pos<0)pos=0;return[Es+pos,Dj];}
,APr:function(Ad){var B;if((this.String===A.jV)||!this.B_)return E_;if(!this.H2)
this.X0(this);var Kn=this.CL.charCodeAt(0)||0;var font=this.B_;if((Ad<0)||((Ad>=
Kn)&&(Ad>0)))return E_;var Bu=this.Kq;var inx=1;var leading=font.Leading;var Bf=
this.M;var width=Bf[2]-Bf[0];var height=Bf[3]-Bf[1];width=width-(this.Jm*2);if(((
Bu&0x80)===0x80)){if(this.Ake())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if(this.
Oj>0)leading=(this.Oj-font.Ascent)-font.Descent;var Dj=Ad*((font.Ascent+font.Descent
)+leading);var Es=0;while(Ad>0){inx=inx+(this.CL.charCodeAt(inx)||0);Ad=Ad-1;}var
ABw=(this.CL.charCodeAt(inx)||0)-1;var Bg_=font.YH(this.CL,inx+1,ABw);var A4Z=font.
A7V(this.CL,inx+1,ABw);var Aqf=Bg_;var Aa5=font.Ascent+font.Descent;var ABK=(Kn*((
font.Ascent+font.Descent)+leading))-leading;if(!Kn)ABK=Aa5;if((((this.CL.charCodeAt((
inx+ABw)+1)||0)===0x00)||((this.CL.charCodeAt(inx+ABw)||0)===0x0A))||((this.CL.charCodeAt(
inx+1)||0)===0x0A))Bu=Bu&~0x40;if(((Bu&0x40)===0x40)){var Aqe=(inx+1)+ABw;var AzD=
this.CL.indexOf(String.fromCharCode(0x20),inx+1);var AzE=this.CL.indexOf(String.
fromCharCode(0xA0),inx+1);if(((AzD>=0)&&(AzD<Aqe))||((AzE>=0)&&(AzE<Aqe)))Aqf=width;
}if((!!(Bu&0x110)&&!!(Bu&0x28))&&(ABK>height))Bu&=~0x110;if(!!(Bu&0x110))Bu&=~0x28;
if((((Bu&0x2)===0x2)&&!!(Bu&0x5))&&(Aqf>width))Bu&=~0x2;if(((Bu&0x2)===0x2))Bu&=
~0x5;if(((Bu&0x4)===0x4))Es=width-Aqf;else if(((Bu&0x2)===0x2))Es=((width/2)|0)-((
Aqf/2)|0);if(((Bu&0x20)===0x20))Dj=Dj+(height-ABK);else if(((Bu&0x100)===0x100))
Dj=((Dj+((height/2)|0))-((ABK/2)|0))+(((this.B_.Descent-this.B_.Ascent)/2)|0);else
if(((Bu&0x10)===0x10))Dj=(Dj+((height/2)|0))-((ABK/2)|0);Es=(Es+A4Z[0])+this.Jm;
Aqf=(Aqf+(A4Z[2]-A4Z[0]))-Bg_;var B7;{var BgA=[Bf[0]+Es,Bf[1]+Dj];B7=[].concat(BgA
,A.abf(BgA,[Aqf,Aa5]));}return A.abh(B7,this.Bs);},ADy:function(Ad){if((this.String===
A.jV)||!this.B_)return A.jV;if(!this.H2)this.X0(this);var Kn=this.CL.charCodeAt(
0)||0;var inx=1;if((!this.B_||(Ad<0))||(Ad>=Kn))return A.jV;while(Ad>0){inx=inx+(
this.CL.charCodeAt(inx)||0);Ad=Ad-1;}var X1=inx;var At9=inx+(this.CL.charCodeAt(
inx)||0);var IG=0x00;do{X1=X1+1;IG=this.CL.charCodeAt(X1)||0;}while(((IG===0xFEFF
)||(IG===0x0A))&&(X1<=At9));do{At9=At9-1;IG=this.CL.charCodeAt(At9)||0;}while(((
IG===0xFEFF)||(IG===0x0A))&&(X1<=At9));var NU=A.abW(this.CL,X1,(At9-X1)+1);var ApI;
for(ApI=NU.indexOf(String.fromCharCode(0xFEFF),0);ApI>=0;ApI=NU.indexOf(String.fromCharCode(
0xFEFF),ApI+1)){var XQ=ApI+1;while((NU.charCodeAt(XQ)||0)===0xFEFF)XQ=XQ+1;NU=A.
ab1(NU,ApI,XQ-ApI);}return NU;},De:function(){var B;if((this.String===A.jV)||!this.
B_)return E_;if(!this.H2)this.X0(this);if(this.CL===A.jV)return E_;var leading=this.
B_.Leading;var ABu=(this.B_.Ascent+this.B_.Descent)+this.B_.Leading;if(this.Oj>0
){leading=(this.Oj-this.B_.Ascent)-this.B_.Descent;ABu=this.Oj;}if(A.aaX(this.Amy
,BC))this.Amy=[this.B_.A7K(this.CL),this.Amy[1]];this.Amy=[this.Amy[0],((this.CL.
charCodeAt(0)||0)*ABu)-leading];var Bu=this.Kq;var Bf=this.M;var Aur=this.Jm;var
width=Bf[2]-Bf[0];var height=Bf[3]-Bf[1];var Di=[Aur,0,width-Aur,height];var B7=[
].concat(Di.slice(0,2),A.abf(Di.slice(0,2),this.Amy));if(((Bu&0x80)===0x80)){if(
this.Ake())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if(((Bu&0x40)===0x40)){var XS=
this.Ac4;if(XS<=0)XS=width-(this.Jm*2);if(XS<0)XS=0;if(XS>(B7[2]-B7[0]))B7=A.abL(
B7,XS);}if((!!(Bu&0x110)&&!!(Bu&0x28))&&((B7[3]-B7[1])>(Di[3]-Di[1])))Bu&=~0x110;
if(!!(Bu&0x110))Bu&=~0x28;if((((Bu&0x2)===0x2)&&!!(Bu&0x5))&&((B7[2]-B7[0])>(Di[
2]-Di[0])))Bu&=~0x2;if(((Bu&0x2)===0x2))Bu&=~0x5;if((B7[2]-B7[0])!==(Di[2]-Di[0]
)){if(((Bu&0x4)===0x4))B7=A.abM(B7,Di[2]-(B7[2]-B7[0]));else if(((Bu&0x2)===0x2)
)B7=A.abM(B7,(Di[0]+(((Di[2]-Di[0])/2)|0))-(((B7[2]-B7[0])/2)|0));}if((B7[3]-B7[
1])!==(Di[3]-Di[1])){if(((Bu&0x20)===0x20))B7=A.abO(B7,Di[3]-(B7[3]-B7[1]));else
if(((Bu&0x100)===0x100))B7=A.abO(B7,((Di[1]+(((Di[3]-Di[1])/2)|0))-(((B7[3]-B7[1
])/2)|0))+(((this.B_.Descent-this.B_.Ascent)/2)|0));else if(((Bu&0x10)===0x10))B7=
A.abO(B7,(Di[1]+(((Di[3]-Di[1])/2)|0))-(((B7[3]-B7[1])/2)|0));}B7=A.abh(B7,Bf.slice(
0,2));return A.abh(B7,this.Bs);},_Init:function(aArg){A.Core.Ew._Init.call(this,
aArg);this.__proto__=C.Text;},_Done:function(){this.Lm();this.__proto__=A.Core.Ew;
A.Core.Ew._Done.call(this);},_Mark:function(D){var B;A.Core.Ew._Mark.call(this,D
);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Eq)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);},_className:"Views::Text"};C.Ava={attrString:null,AttrSet:
null,String:A.jV,Kq:0x12,Kv:function(C2,aClip,aOffset,Cl,aBlend){var B;if(!this.
attrString||!this.AttrSet)return;var AE=this.De();Cl=Cl+1;if((AE[0]>=AE[2])||(AE[
1]>=AE[3]))return;C2.Bjt(aClip,this.AttrSet,this.attrString,A.abh(this.M,aOffset
),A.abe(this.M.slice(0,2),AE.slice(0,2)),(Cl*255)>>8,(Cl*255)>>8,(Cl*255)>>8,(Cl
*255)>>8,true);},H:function(E){var B;if(A.aaY(E,this.M))return;if(((((B=this.M)[
2]-B[0])!==(E[2]-E[0]))&&!!this.attrString)&&!((this.U&0x2000)===0x2000)){this.attrString=
null;A.pe([this,this.Pv],this);}A.Core.Ew.H.call(this,E);A.pe([this,this.Ai6],this
);},Ai6:function(G){},X0:function(G){var B;var AMa;AMa=(B=this.M)[2]-B[0];if(AMa<
0)AMa=1;if((this.String===A.jV)||!this.AttrSet)this.attrString=null;if((!this.attrString&&(
this.String!==A.jV))&&!!this.AttrSet)this.attrString=A._NewObject(A.Graphics.A6e
,0);if(!!this.attrString)this.attrString.Bpd(this.AttrSet,this.String,AMa,false);
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);A.pe([this,this.Ai6],this);
},Pv:function(G){A.pe([this,this.X0],this);},Bg4:function(G){var B;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.M);},A6:function(E){var B;E&=~0x140;if(E===this.
Kq)return;this.Kq=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);A.pe([
this,this.Ai6],this);},R:function(E){if(this.String===E)return;this.String=E;this.
attrString=null;A.pe([this,this.Pv],this);},A_C:function(E){if(this.AttrSet===E)
return;if(!!this.AttrSet){A.z9([this,this.Bg4],this.AttrSet,0);A.z9([this,this.Pv
],this.AttrSet,1);}this.AttrSet=E;this.attrString=null;if(!!this.AttrSet){A.zV([
this,this.Bg4],this.AttrSet,0);A.zV([this,this.Pv],this.AttrSet,1);}A.pe([this,this.
Pv],this);},De:function(){var B;if((this.String===A.jV)||!this.AttrSet)return E_;
if(!this.attrString)this.X0(this);if(!this.attrString)return E_;var Bu=this.Kq;var
C8=this.attrString.Bkr();var Di=A.aaT(this.M,BC);var B7=[].concat(Di.slice(0,2),
A.abf(Di.slice(0,2),C8));if(!C8[0]||!C8[1])return E_;if(((Bu&0x80)===0x80)){if(this.
attrString.Ake())Bu=(Bu&~0x80)|0x4;else Bu=(Bu&~0x80)|0x1;}if((B7[2]-B7[0])!==(Di[
2]-Di[0])){if(((Bu&0x4)===0x4))B7=A.abM(B7,Di[2]-(B7[2]-B7[0]));else if(((Bu&0x2
)===0x2))B7=A.abM(B7,(Di[0]+(((Di[2]-Di[0])/2)|0))-(((B7[2]-B7[0])/2)|0));}if((B7[
3]-B7[1])!==(Di[3]-Di[1])){if(((Bu&0x20)===0x20))B7=A.abO(B7,Di[3]-(B7[3]-B7[1])
);else if(((Bu&0x10)===0x10))B7=A.abO(B7,(Di[1]+(((Di[3]-Di[1])/2)|0))-(((B7[3]-
B7[1])/2)|0));}return B7;},_Init:function(aArg){A.Core.Ew._Init.call(this,aArg);
this.__proto__=C.Ava;this.U=0x3;},_Mark:function(D){var B;A.Core.Ew._Mark.call(this
,D);if((B=this.attrString)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AttrSet
)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Views::AttrText"};C.Aoq={AiS:
null,FN:null,AiF:0,AiE:0,Vn:A.wf,Cm:A.abi(4,3,0,null),AHe:A.wf,TB:0,ApV:0,J7:function(
E){if(A.aaX(E,this.KI))return;A.Core.ZR.J7.call(this,E);this.Cm.Set(3,0,E[0]);this.
Cm.Set(3,1,E[1]);this.Cm.Set(3,2,1);this.TB=0x45;this.FN=null;A.pe([this,this.Ajo
],this);},KF:function(E){if(A.aaX(E,this.MU))return;A.Core.ZR.KF.call(this,E);this.
Cm.Set(2,0,E[0]);this.Cm.Set(2,1,E[1]);this.Cm.Set(2,2,1);this.TB=0x45;this.FN=null;
A.pe([this,this.Ajo],this);},DE:function(E){if(A.aaX(E,this.EG))return;A.Core.ZR.
DE.call(this,E);this.Cm.Set(1,0,E[0]);this.Cm.Set(1,1,E[1]);this.Cm.Set(1,2,1);this.
TB=0x45;this.FN=null;A.pe([this,this.Ajo],this);},DO:function(E){if(A.aaX(E,this.
Ev))return;A.Core.ZR.DO.call(this,E);this.Cm.Set(0,0,E[0]);this.Cm.Set(0,1,E[1]);
this.Cm.Set(0,2,1);this.TB=0x45;this.FN=null;A.pe([this,this.Ajo],this);},A2q:function(
){return;},Ajo:function(G){var B;this.AiS=null;if(this.TB===0x00)return;if(this.
TB===0x45){var Lb=A._NewObject(A.Graphics.Aym,0);Lb=Lb.AOo(this.Cm.Get(0,0),this.
Cm.Get(0,1),this.Cm.Get(1,0),this.Cm.Get(1,1),this.Cm.Get(2,0),this.Cm.Get(2,1),
this.Cm.Get(3,0),this.Cm.Get(3,1));if(!!Lb){Lb.ACx(0,0);this.Cm.Set(0,2,Lb.U6*240
);Lb.ACx(1,0);this.Cm.Set(1,2,Lb.U6*240);Lb.ACx(1,1);this.Cm.Set(2,2,Lb.U6*240);
Lb.ACx(0,1);this.Cm.Set(3,2,Lb.U6*240);}this.A2q();}if((((this.TB===0x4D)&&!!this.
FN)&&!!this.Vn[0])&&!!this.Vn[1]){var Ajj=[].concat(BC,this.Vn);var Aji=this.AHe;
var Agm=Ajj[0]-Aji[0];var Az=Ajj[2]-Aji[0];var D$=Ajj[1]-Aji[1];var RO=Ajj[3]-Aji[
1];this.FN.Aft(Agm,D$);this.Cm.Set(0,0,this.FN.Qk+this.AiE);this.Cm.Set(0,1,this.
FN.Ql+this.AiF);this.Cm.Set(0,2,this.FN.U6);this.FN.Aft(Az,D$);this.Cm.Set(1,0,this.
FN.Qk+this.AiE);this.Cm.Set(1,1,this.FN.Ql+this.AiF);this.Cm.Set(1,2,this.FN.U6);
this.FN.Aft(Az,RO);this.Cm.Set(2,0,this.FN.Qk+this.AiE);this.Cm.Set(2,1,this.FN.
Ql+this.AiF);this.Cm.Set(2,2,this.FN.U6);this.FN.Aft(Agm,RO);this.Cm.Set(3,0,this.
FN.Qk+this.AiE);this.Cm.Set(3,1,this.FN.Ql+this.AiF);this.Cm.Set(3,2,this.FN.U6);
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Ev=[(this.
Cm.Get(0,0)+0.5)|0,(this.Cm.Get(0,1)+0.5)|0];this.EG=[(this.Cm.Get(1,0)+0.5)|0,(
this.Cm.Get(1,1)+0.5)|0];this.MU=[(this.Cm.Get(2,0)+0.5)|0,(this.Cm.Get(2,1)+0.5
)|0];this.KI=[(this.Cm.Get(3,0)+0.5)|0,(this.Cm.Get(3,1)+0.5)|0];this.A2q();}this.
ApV=this.TB;this.TB=0x00;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));},BoK:function(E){if(A.aaX(E,this.AHe))return;this.AHe=E;if((this.ApV!==0x45)&&(
this.TB===0x00)){this.TB=this.ApV;A.pe([this,this.Ajo],this);}},ArJ:function(Fl){
var B;if(!!!this.AiS){this.AiS=A._NewObject(A.Graphics.A8i,0);this.AiS.AOo(this.
Cm.Get(0,0),this.Cm.Get(0,1),this.Cm.Get(1,0),this.Cm.Get(1,1),this.Cm.Get(2,0),
this.Cm.Get(2,1),this.Cm.Get(3,0),this.Cm.Get(3,1));}if(!this.AiS.Aft(Fl))return BC;
var Aqk=[].concat(BC,this.Vn);var Es=this.AiS.Qk*(Aqk[2]-Aqk[0]);var Dj=this.AiS.
Ql*(Aqk[3]-Aqk[1]);return A.abf([Es|0,Dj|0],Aqk.slice(0,2));},Ba5:function(Bc1,Mj
){var B;this.AiS=null;if(!Mj)throw new Error(I5);if(!this.FN)this.FN=A._NewObject(
A.Graphics.Aym,0);this.FN.Bip(Mj);this.AiE=Bc1[0];this.AiF=Bc1[1];this.ApV=0x4D;
this.TB=0x00;if(!this.Vn[0]||!this.Vn[1])return;var Ajj=[].concat(BC,this.Vn);var
Aji=this.AHe;var Agm=Ajj[0]-Aji[0];var Az=Ajj[2]-Aji[0];var D$=Ajj[1]-Aji[1];var
RO=Ajj[3]-Aji[1];this.FN.Aft(Agm,D$);this.Cm.Set(0,0,this.FN.Qk+this.AiE);this.Cm.
Set(0,1,this.FN.Ql+this.AiF);this.Cm.Set(0,2,this.FN.U6);this.FN.Aft(Az,D$);this.
Cm.Set(1,0,this.FN.Qk+this.AiE);this.Cm.Set(1,1,this.FN.Ql+this.AiF);this.Cm.Set(
1,2,this.FN.U6);this.FN.Aft(Az,RO);this.Cm.Set(2,0,this.FN.Qk+this.AiE);this.Cm.
Set(2,1,this.FN.Ql+this.AiF);this.Cm.Set(2,2,this.FN.U6);this.FN.Aft(Agm,RO);this.
Cm.Set(3,0,this.FN.Qk+this.AiE);this.Cm.Set(3,1,this.FN.Ql+this.AiF);this.Cm.Set(
3,2,this.FN.U6);if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping()
);this.Ev=[(this.Cm.Get(0,0)+0.5)|0,(this.Cm.Get(0,1)+0.5)|0];this.EG=[(this.Cm.
Get(1,0)+0.5)|0,(this.Cm.Get(1,1)+0.5)|0];this.MU=[(this.Cm.Get(2,0)+0.5)|0,(this.
Cm.Get(2,1)+0.5)|0];this.KI=[(this.Cm.Get(3,0)+0.5)|0,(this.Cm.Get(3,1)+0.5)|0];
if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.A2q();},_Init:
function(aArg){A.Core.ZR._Init.call(this,aArg);(this.Cm=[]).__proto__=C.Aoq.Cm;this.
__proto__=C.Aoq;this.U=0x3;},_Mark:function(D){var B;A.Core.ZR._Mark.call(this,D
);if((B=this.AiS)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.FN)&&(B._cycle!=
D))B._Mark(B._cycle=D);},_className:"Views::WarpView"};C.AWv={Fy:null,bitmap:null
,P:null,G_:255,Kv:function(C2,aClip,aOffset,Cl,aBlend){var B;if(!this.bitmap)return;
this.bitmap.Update();var NO=aOffset[0];var NP=aOffset[1];var AE=[].concat(BC,this.
Vn);aBlend=aBlend&&((this.U&0x2)===0x2);Cl=Cl+1;var Bfx;var Bfy;var Bfz;var BfA;
var BBt=this.G_;Bfx=Bfy=Bfz=BfA=BBt;var AlM=255|(255<<8)|(255<<16)|((((Cl*Bfx)>>
8)&0xFF)<<24);var AlN=255|(255<<8)|(255<<16)|((((Cl*Bfy)>>8)&0xFF)<<24);var BzG=
255|(255<<8)|(255<<16)|((((Cl*Bfz)>>8)&0xFF)<<24);var BzH=255|(255<<8)|(255<<16)|((((
Cl*BfA)>>8)&0xFF)<<24);aClip=A.aaV(aClip,A.abh(E_,aOffset));C2.Ah6(aClip,this.bitmap
,0,this.Cm.Get(0,0)+NO,this.Cm.Get(0,1)+NP,this.Cm.Get(0,2),this.Cm.Get(1,0)+NO,
this.Cm.Get(1,1)+NP,this.Cm.Get(1,2),this.Cm.Get(2,0)+NO,this.Cm.Get(2,1)+NP,this.
Cm.Get(2,2),this.Cm.Get(3,0)+NO,this.Cm.Get(3,1)+NP,this.Cm.Get(3,2),AE,AlM,AlN,
BzG,BzH,aBlend,true);},G6:function(CP){if(!this.P||!this.Fy)return null;var BP=(
A.Core.Aeu.isPrototypeOf(CP)?CP:null);var D7=(A.Core.AqZ.isPrototypeOf(CP)?CP:null
);if(!BP&&!D7)return null;var FA=BC;var B2=this.Fy.Ab;while(!!B2&&(B2!==this.P)){
FA=A.abe(FA,B2.M.slice(0,2));B2=B2.Ab;}var X=this.Fy;if(!!BP&&!BP.Down)this.Fy=null;
if(!!BP){BP.H5=A.abf(this.ArJ(BP.H5),FA);BP.N8=A.abf(this.ArJ(BP.N8),FA);return X.
G6(BP);}if(!!D7){var BBx=A.abf(this.ArJ(A.abe(D7.H5,D7.DI)),FA);D7.H5=A.abf(this.
ArJ(D7.H5),FA);D7.N8=A.abf(this.ArJ(D7.N8),FA);D7.DI=A.abe(D7.H5,BBx);return X.G6(
D7);}return C.Aoq.G6.call(this,CP);},Yy:function(Dd,BI,Ou,AaB,Adk,Adj){var B;if(
!this.P||!((this.P.U&0x18)===0x18))return null;var pos=A.aaI(Dd);pos=this.ArJ(pos
);var Aqk=[].concat(BC,this.Vn);if(!A.wa(Aqk,pos))return null;var JP=this.P.Yy(A.
abh(A.abh([0,0,Dd[2]-Dd[0],Dd[3]-Dd[1]],pos),this.P.M.slice(0,2)),BI,Ou,AaB,null
,Adj);if(!!JP)this.Fy=JP.Ck;else this.Fy=null;if(!!this.Fy)return A._NewObject(A.
Core.Avh,0).Initialize(this,BC);return null;},R1:function(G){var B;var BfB=this.
Vn;if(!!this.P)this.bitmap=this.P.FJ;else this.bitmap=null;if(!!this.bitmap)this.
Vn=this.bitmap.FrameSize;else this.Vn=BC;if(((A.aaX(BfB,this.Vn)||((this.ApV===0x45
)&&(this.TB===0x00)))&&!!this.Ab)&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if(((this.ApV!==0x45)&&(this.TB===0x00))&&!A.aaX(BfB,this.Vn)){this.TB=this.ApV;
A.pe([this,this.Ajo],this);}},C0:function(E){var B;if(E===this.G_)return;this.G_=
E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());},BnP:function(
E){if(E===this.P)return;if(!!E&&(E===this.Ab))throw new Error(Iy);if(!!this.P){A.
z9([this,this.R1],this.P,0);this.bitmap=null;}this.P=E;if(!!E){A.zV([this,this.R1
],E,0);this.bitmap=E.FJ;}this.R1(this);},AwE:function(){return this.G_;},_Init:function(
aArg){C.Aoq._Init.call(this,aArg);this.__proto__=C.AWv;},_Mark:function(D){var B;
C.Aoq._Mark.call(this,D);if((B=this.Fy)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.bitmap)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.P)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Views::WarpGroup"};C.AeF={HB:null,AR:0xFFFFFFFF,DI:A.wf
,AO_:false,Lm:function(){this.A2J();},Kv:function(C2,aClip,aOffset,Cl,aBlend){if(
!this.HB)return;var DF;var DQ;var DK;var DP;var B6=this.AR;Cl=Cl+1;DF=DQ=DK=DP=B6;
if(Cl<256){DF=(DF&0x00FFFFFF)|((((Cl*((DF>>24)&0xFF))>>8)&0xFF)<<24);DQ=(DQ&0x00FFFFFF
)|((((Cl*((DQ>>24)&0xFF))>>8)&0xFF)<<24);DK=(DK&0x00FFFFFF)|((((Cl*((DK>>24)&0xFF
))>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF))>>8)&0xFF)<<24);}C2.
AeF(aClip,this.HB,A.abh(this.M,aOffset),this.AO_,this.DI,DF,DQ,DP,DK,true,true,0
);},A2J:function(){return;},Ajp:function(G){var B;if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},L:function(E){var B;if(E===this.AR)return;this.AR=E;if((
!!this.Ab&&((this.U&0x1)===0x1))&&!!this.HB)this.Ab.Bj(this.M);},AnU:function(E){
var B;if(A.aaX(E,this.DI))return;this.DI=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&
!!this.HB)this.Ab.Bj(this.M);},BnK:function(E){var B;if(E===this.AO_)return;this.
AO_=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&!!this.HB)this.Ab.Bj(this.M);},ZL:function(
E){var B;if(E===this.HB)return;if(!!this.HB)A.z9([this,this.Ajp],this.HB,0);this.
HB=E;if(!!this.HB)A.zV([this,this.Ajp],this.HB,0);if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.M);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.Ct(0x0,0x1
);},_Init:function(aArg){A.Core.Ew._Init.call(this,aArg);this.__proto__=C.AeF;},
_Done:function(){this.Lm();this.__proto__=A.Core.Ew;A.Core.Ew._Done.call(this);}
,_Mark:function(D){var B;A.Core.Ew._Mark.call(this,D);if((B=this.HB)&&(B._cycle!=
D))B._Mark(B._cycle=D);},_className:"Views::FillPath"};C.Hr={HB:null,AR:0xFFFFFFFF
,DI:A.wf,Width:1,Lm:function(){this.A2J();},Kv:function(C2,aClip,aOffset,Cl,aBlend
){if(!this.HB)return;var DF;var DQ;var DK;var DP;var B6=this.AR;Cl=Cl+1;DF=DQ=DK=
DP=B6;if(Cl<256){DF=(DF&0x00FFFFFF)|((((Cl*((DF>>24)&0xFF))>>8)&0xFF)<<24);DQ=(DQ&
0x00FFFFFF)|((((Cl*((DQ>>24)&0xFF))>>8)&0xFF)<<24);DK=(DK&0x00FFFFFF)|((((Cl*((DK>>
24)&0xFF))>>8)&0xFF)<<24);DP=(DP&0x00FFFFFF)|((((Cl*((DP>>24)&0xFF))>>8)&0xFF)<<
24);}C2.Hr(aClip,this.HB,A.abh(this.M,aOffset),false,this.DI,this.Width,0,0,0,3,
DF,DQ,DP,DK,true,true);},A2J:function(){return;},Ajp:function(G){var B;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},L:function(E){var B;if(E===this.AR
)return;this.AR=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&!!this.HB)this.Ab.Bj(this.
M);},AnU:function(E){var B;if(A.aaX(E,this.DI))return;this.DI=E;if((!!this.Ab&&((
this.U&0x1)===0x1))&&!!this.HB)this.Ab.Bj(this.M);},NB:function(E){var B;if(E<0)
E=0;if(E===this.Width)return;this.Width=E;if((!!this.Ab&&((this.U&0x1)===0x1))&&
!!this.HB)this.Ab.Bj(this.M);},ZL:function(E){var B;if(E===this.HB)return;if(!!this.
HB)A.z9([this,this.Ajp],this.HB,0);this.HB=E;if(!!this.HB)A.zV([this,this.Ajp],this.
HB,0);if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.M);},Y:function(E){if(E
)this.Ct(0x1,0x0);else this.Ct(0x0,0x1);},_Init:function(aArg){A.Core.Ew._Init.call(
this,aArg);this.__proto__=C.Hr;},_Done:function(){this.Lm();this.__proto__=A.Core.
Ew;A.Core.Ew._Done.call(this);},_Mark:function(D){var B;A.Core.Ew._Mark.call(this
,D);if((B=this.HB)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Views::StrokePath"
};C.BFG={A5X:0x1,A5W:0x2,A5Y:0x4,A51:0x8,A50:0x10,A5Z:0x20,BG0:0x40,BG1:0x80,BG$:
0x100};C.BHe={A5X:0x1,A5W:0x2,A5Y:0x4,A51:0x8,A50:0x10,A5Z:0x20,BEb:0x40,BEa:0x80
,BEg:0x100};C.BGk={Normal:0,BGU:1,BGS:2,BGT:3};
C._Init=function(){C.C_.__proto__=A.Core.Akr;C.AL.__proto__=A.Core.Ew;C.BY.__proto__=
A.Core.Ew;C.N7.__proto__=A.Core.Ew;C.Ap.__proto__=A.Core.Ew;C.Text.__proto__=A.Core.
Ew;C.Ava.__proto__=A.Core.Ew;C.Aoq.__proto__=A.Core.ZR;C.AWv.__proto__=C.Aoq;C.AeF.
__proto__=A.Core.Ew;C.Hr.__proto__=A.Core.Ew;};C._ReInit=function(){};C.DJ=function(
D){};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
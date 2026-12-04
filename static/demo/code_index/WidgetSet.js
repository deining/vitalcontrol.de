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
);if(index.acs)throw new Error("The unit file 'WidgetSet.js' included twice!");index.
acs=(function(){var A=index;var C={};
var Cg=[0,0,200,50];var BC=[0,0,150,50];var E_=[0,50];var Ht=[150,50];var I5=[150
,0];var Iy=[0,0];
C.Aep={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/WidgetSetCheckBoxSmall.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:8,FrameSize:[26,26],FrameDelay:0,_this:
null}};C.ADY={Aya:null,Ax$:null,AVL:500,AHv:-1,AWc:0xFFFFFFFF,AHu:-1,Xm:A.wf,BoP:
function(E){if(this.AVL===E)return;this.AVL=E;A.pe([this,this.EJ],this);},A$I:function(
E){if(this.AHv===E)return;this.AHv=E;A.pe([this,this.EJ],this);},A$H:function(E){
if(this.Aya===E)return;this.Aya=E;A.pe([this,this.EJ],this);},A$G:function(E){if(
this.AWc===E)return;this.AWc=E;A.pe([this,this.EJ],this);},A$F:function(E){if(this.
AHu===E)return;this.AHu=E;A.pe([this,this.EJ],this);},A$E:function(E){if(this.Ax$===
E)return;this.Ax$=E;A.pe([this,this.EJ],this);},AGv:function(E){if(E[0]<0)E=[0,E[
1]];if(E[1]<0)E=[E[0],0];if(A.aaX(this.Xm,E))return;this.Xm=E;A.pe([this,this.EJ
],this);},_Init:function(aArg){C.Aor._Init.call(this,aArg);this.__proto__=C.ADY;
},_Mark:function(D){var B;C.Aor._Mark.call(this,D);if((B=this.Aya)&&(B._cycle!=D
))B._Mark(B._cycle=D);if((B=this.Ax$)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:
"WidgetSet::HorizontalValueBarConfig"};C.AV7={Awb:null,Awa:null,Avw:null,Avz:null
,Avy:null,Avx:null,Avs:null,Avv:null,Avu:null,Avt:null,AR6:0xFF000000,AR9:0xFF000000
,AR8:0xFF000000,AR7:0xFF000000,AR2:0xFF000000,AR5:0xFF000000,AR4:0xFF000000,AR3:
0xFF000000,AR1:0,A8a:0xFFFFFFFF,A8d:0xFFFFFFFF,A8c:0xFFFFFFFF,A8b:0xFFFFFFFF,A78:
0xFFFFFFFF,A7$:0xFFFFFFFF,A7_:0xFFFFFFFF,A79:0xFFFFFFFF,A77:0,AR0:0x12,A76:0x12,
AOX:0x3F,AO2:-1,AO5:-1,AO4:-1,AO3:-1,AOY:-1,AO1:-1,AO0:-1,AOZ:-1,Xm:A.wf,Bod:function(
E){if(this.AR6===E)return;this.AR6=E;A.pe([this,this.EJ],this);},Bog:function(E){
if(this.AR9===E)return;this.AR9=E;A.pe([this,this.EJ],this);},Bof:function(E){if(
this.AR8===E)return;this.AR8=E;A.pe([this,this.EJ],this);},Boe:function(E){if(this.
AR7===E)return;this.AR7=E;A.pe([this,this.EJ],this);},Bn$:function(E){if(this.AR2===
E)return;this.AR2=E;A.pe([this,this.EJ],this);},Boc:function(E){if(this.AR5===E)
return;this.AR5=E;A.pe([this,this.EJ],this);},Bob:function(E){if(this.AR4===E)return;
this.AR4=E;A.pe([this,this.EJ],this);},Boa:function(E){if(this.AR3===E)return;this.
AR3=E;A.pe([this,this.EJ],this);},Bn_:function(E){if(this.AR1===E)return;this.AR1=
E;A.pe([this,this.EJ],this);},BnZ:function(E){if(this.A8a===E)return;this.A8a=E;
A.pe([this,this.EJ],this);},Bn2:function(E){if(this.A8d===E)return;this.A8d=E;A.
pe([this,this.EJ],this);},Bn1:function(E){if(this.A8c===E)return;this.A8c=E;A.pe([
this,this.EJ],this);},Bn0:function(E){if(this.A8b===E)return;this.A8b=E;A.pe([this
,this.EJ],this);},BnV:function(E){if(this.A78===E)return;this.A78=E;A.pe([this,this.
EJ],this);},BnY:function(E){if(this.A7$===E)return;this.A7$=E;A.pe([this,this.EJ
],this);},BnX:function(E){if(this.A7_===E)return;this.A7_=E;A.pe([this,this.EJ],
this);},BnW:function(E){if(this.A79===E)return;this.A79=E;A.pe([this,this.EJ],this
);},BnU:function(E){if(this.A77===E)return;this.A77=E;A.pe([this,this.EJ],this);
},Bn8:function(E){if(this.AR0===E)return;this.AR0=E;A.pe([this,this.EJ],this);},
A$c:function(E){if(this.Awb===E)return;this.Awb=E;A.pe([this,this.EJ],this);},A$b:
function(E){if(this.Awa===E)return;this.Awa=E;A.pe([this,this.EJ],this);},BnS:function(
E){if(this.A76===E)return;this.A76=E;A.pe([this,this.EJ],this);},Bns:function(E){
if(this.AOX===E)return;this.AOX=E;A.pe([this,this.EJ],this);},BnF:function(E){if(
this.AO2===E)return;this.AO2=E;A.pe([this,this.EJ],this);},BnI:function(E){if(this.
AO5===E)return;this.AO5=E;A.pe([this,this.EJ],this);},BnH:function(E){if(this.AO4===
E)return;this.AO4=E;A.pe([this,this.EJ],this);},BnG:function(E){if(this.AO3===E)
return;this.AO3=E;A.pe([this,this.EJ],this);},BnB:function(E){if(this.Avw===E)return;
this.Avw=E;A.pe([this,this.EJ],this);},BnE:function(E){if(this.Avz===E)return;this.
Avz=E;A.pe([this,this.EJ],this);},BnD:function(E){if(this.Avy===E)return;this.Avy=
E;A.pe([this,this.EJ],this);},BnC:function(E){if(this.Avx===E)return;this.Avx=E;
A.pe([this,this.EJ],this);},Bnx:function(E){if(this.AOY===E)return;this.AOY=E;A.
pe([this,this.EJ],this);},BnA:function(E){if(this.AO1===E)return;this.AO1=E;A.pe([
this,this.EJ],this);},Bnz:function(E){if(this.AO0===E)return;this.AO0=E;A.pe([this
,this.EJ],this);},Bny:function(E){if(this.AOZ===E)return;this.AOZ=E;A.pe([this,this.
EJ],this);},Bnt:function(E){if(this.Avs===E)return;this.Avs=E;A.pe([this,this.EJ
],this);},Bnw:function(E){if(this.Avv===E)return;this.Avv=E;A.pe([this,this.EJ],
this);},Bnv:function(E){if(this.Avu===E)return;this.Avu=E;A.pe([this,this.EJ],this
);},Bnu:function(E){if(this.Avt===E)return;this.Avt=E;A.pe([this,this.EJ],this);
},AGv:function(E){if(E[0]<0)E=[0,E[1]];if(E[1]<0)E=[E[0],0];if(A.aaX(this.Xm,E))
return;this.Xm=E;A.pe([this,this.EJ],this);},_Init:function(aArg){C.Aor._Init.call(
this,aArg);this.__proto__=C.AV7;},_Mark:function(D){var B;C.Aor._Mark.call(this,
D);if((B=this.Awb)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Awa)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Avw)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Avz)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Avy)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.Avx)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Avs)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Avv)&&(B._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.Avu)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Avt)&&(B.
_cycle!=D))B._Mark(B._cycle=D);},_className:"WidgetSet::ToggleButtonConfig"};C.Aor={
EJ:function(G){A.we(this,0);},_Init:function(aArg){this.__proto__=C.Aor;A.h7++;}
,_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"WidgetSet::WidgetConfig"};C.ADX={L1:null,L0:null,Appearance:null
,Nm:null,Aiy:0,Gg:100,Gt:0,AM:50,Bhl:true,H:function(E){var B;if(!!this.Appearance
){var AzS=[E[2]-E[0],E[3]-E[1]];var OC=AzS;if(OC[0]<this.Appearance.Xm[0])OC=[this.
Appearance.Xm[0],OC[1]];if(OC[1]<this.Appearance.Xm[1])OC=[OC[0],this.Appearance.
Xm[1]];var Hd=A.abe(OC,AzS);if(!!Hd[0]){var HW=((this.P5&0x4)===0x4);var HX=((this.
P5&0x8)===0x8);if(HW&&!HX)E=A.abN(E,E[2]+Hd[0]);else if(!HW&&HX)E=[].concat(E[0]-
Hd[0],E.slice(1,4));else{E=[].concat(E[0]-((Hd[0]/2)|0),E.slice(1,4));E=A.abN(E,
E[0]+OC[0]);}}if(!!Hd[1]){var HY=((this.P5&0x10)===0x10);var HV=((this.P5&0x20)===
0x20);if(HY&&!HV)E=[].concat(E.slice(0,3),E[3]+Hd[1]);else if(!HY&&HV)E=A.abP(E,
E[1]-Hd[1]);else{E=A.abP(E,E[1]-((Hd[1]/2)|0));E=[].concat(E.slice(0,3),E[1]+OC[
1]);}}}A.Core.P.H.call(this,E);},Aj:function(Ae){var B;A.Core.P.Aj.call(this,Ae);
var Bfr=!!this.Appearance&&!!this.Appearance.Ax$;var Bfs=!!this.Appearance&&!!this.
Appearance.Aya;var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(Bfr&&!!!this.L0){this.
L0=A._NewObject(A.acg.N7,0);this.J(this.L0,0);}else if(!Bfr&&!!this.L0){this.HS(
this.L0);this.L0=null;}if(Bfs&&!!!this.L1){this.L1=A._NewObject(A.acg.N7,0);this.
J(this.L1,0);}else if(!Bfs&&!!this.L1){this.HS(this.L1);this.L1=null;}if(!!this.
L0){this.L0.Ax(this.Appearance.Ax$);this.L0.L(this.Appearance.AWc);this.L0.A_0(0x1B
);this.L0.Asm(54);if(this.Appearance.AHu<0){this.L0.ZF(true);this.L0.Cx(0);}else{
this.L0.ZF(false);this.L0.Cx(this.Appearance.AHu);}}if(!!this.L1){this.L1.Ax(this.
Appearance.Aya);this.L1.L(0xFFFFFFFF);this.L1.A_0(0x1E);this.L1.Asm(35);if(this.
Appearance.AHv<0){this.L1.ZF(true);this.L1.Cx(0);}else{this.L1.ZF(false);this.L1.
Cx(this.Appearance.AHv);}}var pos=((AE[2]-AE[0])*this.Aiy)|0;if(pos<0)pos=0;if(pos>(
AE[2]-AE[0]))pos=AE[2]-AE[0];if(!!this.L0&&!!this.L0.Al){var s=this.L0.Al.FrameSize;
var x2=AE[2]-AE[0];var Es=pos;if(Es>x2)Es=x2;this.L0.H([0,(((AE[3]-AE[1])/2)|0)-((
s[1]/2)|0),Es,((((AE[3]-AE[1])/2)|0)-((s[1]/2)|0))+s[1]]);this.L0.A$f([x2-((s[0]
/3)|0),this.L0.Any[1]]);this.L0.Y(true);}if(!!this.L1&&!!this.L1.Al){var s=this.
L1.Al.FrameSize;var x2=AE[2]-AE[0];var Es=pos;if(Es<0)Es=0;this.L1.H([Es,(((AE[3
]-AE[1])/2)|0)-((s[1]/2)|0),x2,((((AE[3]-AE[1])/2)|0)-((s[1]/2)|0))+s[1]]);this.
L1.A$f([x2-((s[0]/3)|0),this.L1.Any[1]]);this.L1.Y(true);}},ALf:function(G){var Aum=
this.Aiy;var ALM=0;if(!!this.Appearance)ALM=this.Appearance.AVL;if(this.Bhl&&(this.
Gg!==this.Gt)){this.Aiy=-this.Gt/(this.Gg-this.Gt);Aum=this.Aiy;this.Bhl=false;}
if(this.Gg!==this.Gt)Aum=(this.Uy()-this.Gt)/(this.Gg-this.Gt);if(Aum===this.Aiy
)return;this.Nm.Aq(false);if(ALM<=0){this.Aiy=Aum;this.An();return;}var ALm=Aum-
this.Aiy;if(ALm<0)ALm=-ALm;this.Nm.WZ(14);this.Nm.Cy=this.Aiy;this.Nm.B5=Aum;this.
Nm.Fu((10+((ALM/2)|0))+((((ALM*ALm)|0)/2)|0));this.Nm.Aq(true);},BBS:function(G){
},BBV:function(G){this.Aiy=this.Nm.A4;this.An();},ApY:function(G){A.pe([this,this.
ALf],this);if(!!this.Appearance)this.H(this.M);this.An();},EY:function(E){if(this.
Gg===E)return;this.Gg=E;A.pe([this,this.ALf],this);},Gh:function(E){if(this.Gt===
E)return;this.Gt=E;A.pe([this,this.ALf],this);},Uy:function(){var E=this.AM;if(this.
Gt>this.Gg){if(E<this.Gg)E=this.Gg;if(E>this.Gt)E=this.Gt;}else{if(E<this.Gt)E=this.
Gt;if(E>this.Gg)E=this.Gg;}return E;},By:function(E){if(this.AM===E)return;this.
AM=E;A.pe([this,this.ALf],this);},OnSetAppearance:function(E){if(this.Appearance===
E)return;if(!!this.Appearance)A.z9([this,this.ApY],this.Appearance,0);this.Appearance=
E;if(!!E)A.zV([this,this.ApY],E,0);A.pe([this,this.ApY],this);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acl.Nm._Init.call(this.Nm={I:this},0);this.__proto__=
C.ADX;this.H(Cg);this.Nm.WZ(14);this.Nm.HR(1);this.Nm.SU=[this,this.BBS];this.Nm.
AhC=[this,this.BBV];},_Done:function(){this.__proto__=A.Core.P;this.Nm._Done();A.
Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Nm.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.L1)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.L0)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Appearance)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Nm)._cycle
!=D)B._Mark(B._cycle=D);},_className:"WidgetSet::HorizontalValueBar"};C.UY={QR:null
,Vu:null,Appearance:null,Q:null,Bo:null,Dp:null,CU:null,AEz:A.jV,AEy:A.jV,A4r:0,
BCK:0,V5:false,H:function(E){var B;if(!!this.Appearance){var AzS=[E[2]-E[0],E[3]-
E[1]];var OC=AzS;if(OC[0]<this.Appearance.Xm[0])OC=[this.Appearance.Xm[0],OC[1]];
if(OC[1]<this.Appearance.Xm[1])OC=[OC[0],this.Appearance.Xm[1]];var Hd=A.abe(OC,
AzS);if(!!Hd[0]){var HW=((this.P5&0x4)===0x4);var HX=((this.P5&0x8)===0x8);if(HW&&
!HX)E=A.abN(E,E[2]+Hd[0]);else if(!HW&&HX)E=[].concat(E[0]-Hd[0],E.slice(1,4));else{
E=[].concat(E[0]-((Hd[0]/2)|0),E.slice(1,4));E=A.abN(E,E[0]+OC[0]);}}if(!!Hd[1]){
var HY=((this.P5&0x10)===0x10);var HV=((this.P5&0x20)===0x20);if(HY&&!HV)E=[].concat(
E.slice(0,3),E[3]+Hd[1]);else if(!HY&&HV)E=A.abP(E,E[1]-Hd[1]);else{E=A.abP(E,E[
1]-((Hd[1]/2)|0));E=[].concat(E.slice(0,3),E[1]+OC[1]);}}}A.Core.P.H.call(this,E
);},Aj:function(Ae){var B;A.Core.P.Aj.call(this,Ae);var Bfq=!!this.Appearance&&(((((((
!!this.Appearance.Avt||!!this.Appearance.Avu)||!!this.Appearance.Avv)||!!this.Appearance.
Avs)||!!this.Appearance.Avx)||!!this.Appearance.Avy)||!!this.Appearance.Avz)||!!
this.Appearance.Avw);var Bft=!!this.Appearance&&((!!this.AEy&&!!this.Appearance.
Awa)||(!!this.AEz&&!!this.Appearance.Awb));var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[
1]];var Agl;if(Bfq&&!!!this.Vu){this.Vu=A._NewObject(A.acg.N7,0);this.J(this.Vu,
0);}else if(!Bfq&&!!this.Vu){this.HS(this.Vu);this.Vu=null;}if(Bft&&!!!this.QR){
this.QR=A._NewObject(A.acg.Text,0);this.J(this.QR,0);this.QR.Bnl(true);}else if(
!Bft&&!!this.QR){this.HS(this.QR);this.QR=null;}if(!((Ae&0x10)===0x10))Agl=0x44;
else if(((this.CU.Down&&this.CU.YW)||this.Dp.Down)||this.Bo.Bw)Agl=0x41;else if(((
Ae&0x40)===0x40))Agl=0x46;else Agl=0x45;if(!this.V5)Agl=String.fromCharCode(Agl).
toLowerCase().charCodeAt(0)||0;this.BCK=Agl;if(!!this.Vu){var bitmap;var AaM;var
E0=this.Appearance.AOX;var Az=[AE[0],AE[1],AE[2],AE[3]];switch(Agl){case 0x44:{bitmap=
this.Appearance.Avy;AaM=this.Appearance.AO4;}break;case 0x41:{bitmap=this.Appearance.
Avw;AaM=this.Appearance.AO2;}break;case 0x46:{bitmap=this.Appearance.Avz;AaM=this.
Appearance.AO5;}break;case 0x45:{bitmap=this.Appearance.Avx;AaM=this.Appearance.
AO3;}break;case 0x64:{bitmap=this.Appearance.Avu;AaM=this.Appearance.AO0;}break;
case 0x61:{bitmap=this.Appearance.Avs;AaM=this.Appearance.AOY;}break;case 0x66:{
bitmap=this.Appearance.Avv;AaM=this.Appearance.AO1;}break;default:{bitmap=this.Appearance.
Avt;AaM=this.Appearance.AOZ;}}this.Vu.ZF(AaM<0);this.Vu.L(0xFFFFFFFF);if(AaM<0)AaM=
0;if(!!bitmap&&!((E0&0x1)===0x1)){var HW=((E0&0x4)===0x4);var HX=((E0&0x8)===0x8
);var B0=bitmap.FrameSize[0];if(HW&&!HX)Az=A.abN(Az,Az[0]+B0);else if(!HW&&HX)Az=[
].concat(Az[2]-B0,Az.slice(1,4));else{Az=[].concat(Az[0]+((((Az[2]-Az[0])/2)|0)-((
B0/2)|0)),Az.slice(1,4));Az=A.abN(Az,Az[0]+B0);}}if(!!bitmap&&!((E0&0x2)===0x2)){
var HY=((E0&0x10)===0x10);var HV=((E0&0x20)===0x20);var BN=bitmap.FrameSize[1];if(
HY&&!HV)Az=[].concat(Az.slice(0,3),Az[1]+BN);else if(!HY&&HV)Az=A.abP(Az,Az[3]-BN
);else{Az=A.abP(Az,Az[1]+((((Az[3]-Az[1])/2)|0)-((BN/2)|0)));Az=[].concat(Az.slice(
0,3),Az[1]+BN);}}this.Vu.Cx(AaM);this.Vu.Ax(bitmap);this.Vu.H(Az);this.Vu.Asm(16
);}if(!!this.QR){var Aix;var font;var A3v;switch(Agl){case 0x44:case 0x41:case 0x46:
case 0x45:{font=this.Appearance.Awb;A3v=this.AEz;}break;default:{font=this.Appearance.
Awa;A3v=this.AEy;}}switch(Agl){case 0x44:Aix=this.Appearance.AR8;break;case 0x41:
Aix=this.Appearance.AR6;break;case 0x46:Aix=this.Appearance.AR9;break;case 0x45:
Aix=this.Appearance.AR7;break;case 0x64:Aix=this.Appearance.AR4;break;case 0x61:
Aix=this.Appearance.AR2;break;case 0x66:Aix=this.Appearance.AR5;break;default:Aix=
this.Appearance.AR3;}this.QR.H([AE[0]+this.Appearance.AR1,AE[1],AE[2],AE[3]]);this.
QR.A6(this.Appearance.AR0);this.QR.S(font);this.QR.R(A3v);this.QR.L(Aix);this.QR.
LB(true);this.QR.Bnk(true);this.QR.Asm(92);}this.ExtendClipping(0,0,0,0);{var AuR=
AE;this.CU.DO(AuR.slice(0,2));this.CU.KF(AuR.slice(2,4));this.CU.DE([AuR[2],AuR[
1]]);this.CU.J7([AuR[0],AuR[3]]);}},ApY:function(G){var BfC=this.Dp.Filter;this.
Dp.Filter=149;if(!BfC&&!!this.Dp.Filter)this.Ct(0x4,0x0);if(!!BfC&&!this.Dp.Filter
)this.Ct(0x0,0x4);if(!!this.Appearance)this.H(this.M);this.An();},Hh:function(G){
var F;if(!!this.Q)this.Ar5((F=this.Q,F[1].call(F[0])));},QK:function(G){var F;this.
An();this.Ar5(!this.V5);if(!!this.Q){(F=this.Q,F[2].call(F[0],this.V5));A.abo(this.
Q,0);}},BCg:function(G){var F;var Ap9=0;if(!!this.Appearance)Ap9=50;this.CU.Aq(true
);this.An();if(((this.Dp.Bq-this.A4r)|0)>=Ap9){this.Ar5(!this.V5);if(!!this.Q){(
F=this.Q,F[2].call(F[0],this.V5));A.abo(this.Q,0);}}else{this.Bo.WX(Ap9-((this.Dp.
Bq-this.A4r)|0));this.Bo.Aq(true);}},Ai2:function(G){var F;this.CU.Aq(false);this.
An();if(this.Bo.Bw){this.Bo.Aq(false);this.Ar5(!this.V5);if(!!this.Q){(F=this.Q,
F[2].call(F[0],this.V5));A.abo(this.Q,0);}}this.A4r=this.Dp.Bq;},BBY:function(G){
this.An();},BBU:function(G){this.An();},AA7:function(G){var F;var Ap9=0;if(!!this.
Appearance)Ap9=50;this.Dp.Bw=true;if(!this.CU.YW)return;if(this.CU.NZ)return;if(
this.CU.JB>=Ap9){this.Ar5(!this.V5);if(!!this.Q){(F=this.Q,F[2].call(F[0],this.V5
));A.abo(this.Q,0);}}else{this.Bo.WX(Ap9-this.CU.JB);this.Bo.Aq(true);}},AA6:function(
G){var F;this.Dp.Bw=false;if(this.Bo.Bw){this.Bo.Aq(false);this.Ar5(!this.V5);if(
!!this.Q){(F=this.Q,F[2].call(F[0],this.V5));A.abo(this.Q,0);}}},Au:function(E){
if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.Hh],this.Q,0);this.Q=E;if(
!!E)A.zX([this,this.Hh],E,0);if(!!E)this.Hh(this);},Ar5:function(E){if(this.V5===
E)return;this.V5=E;this.An();},A$a:function(E){if((E===this.AEy)&&(E===this.AEz)
)return;this.AEy=E;this.AEz=E;this.An();},OnSetAppearance:function(E){if(this.Appearance===
E)return;if(!!this.Appearance)A.z9([this,this.ApY],this.Appearance,0);this.Appearance=
E;if(!!E)A.zV([this,this.ApY],E,0);A.pe([this,this.ApY],this);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.Core.Timer._Init.call(this.Bo={I:this},0);A.Core.
BG._Init.call(this.Dp={I:this},0);A.Core.Bn._Init.call(this.CU={I:this},0);this.
__proto__=C.UY;this.H(BC);this.Bo.P$(0);this.Bo.WX(50);this.Dp.Filter=149;this.CU.
J7(E_);this.CU.KF(Ht);this.CU.DE(I5);this.CU.DO(Iy);this.CU.BoD(16);this.CU.AFX(
100);this.J(this.CU,0);this.Bo.MS=[this,this.QK];this.Dp.Lx=[this,this.BCg];this.
Dp.BH=[this,this.Ai2];this.CU.AFe=[this,this.BBY];this.CU.Awo=[this,this.BBU];this.
CU.Lx=[this,this.AA7];this.CU.BH=[this,this.AA6];},_Done:function(){this.__proto__=
A.Core.P;this.Bo._Done();this.Dp._Done();this.CU._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Bo._ReInit();this.Dp._ReInit(
);this.CU._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.QR)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Vu)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Appearance)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bo)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CU)._cycle!=D)
B._Mark(B._cycle=D);},_className:"WidgetSet::ToggleButton"};
C._Init=function(){C.ADY.__proto__=C.Aor;C.AV7.__proto__=C.Aor;C.ADX.__proto__=A.
Core.P;C.UY.__proto__=A.Core.P;};C._ReInit=function(){};C.DJ=function(D){var B;if((
B=C.Aep[0]._this)&&(B._cycle!=D))B._Done(C.Aep[0]._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
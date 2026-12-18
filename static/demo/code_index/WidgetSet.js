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
var Cg=[0,0,200,50];var BC=[0,0,150,50];var E_=[0,50];var Ht=[150,50];var I6=[150
,0];var IB=[0,0];
C.Aet={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/WidgetSetCheckBoxSmall.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:8,FrameSize:[26,26],FrameDelay:0,_this:
null}};C.AD5={Ayp:null,Ayo:null,AVR:500,AHC:-1,AWi:0xFFFFFFFF,AHB:-1,Xp:A.wf,BoY:
function(E){if(this.AVR===E)return;this.AVR=E;A.pe([this,this.EK],this);},A$O:function(
E){if(this.AHC===E)return;this.AHC=E;A.pe([this,this.EK],this);},A$N:function(E){
if(this.Ayp===E)return;this.Ayp=E;A.pe([this,this.EK],this);},A$M:function(E){if(
this.AWi===E)return;this.AWi=E;A.pe([this,this.EK],this);},A$L:function(E){if(this.
AHB===E)return;this.AHB=E;A.pe([this,this.EK],this);},A$K:function(E){if(this.Ayo===
E)return;this.Ayo=E;A.pe([this,this.EK],this);},AGC:function(E){if(E[0]<0)E=[0,E[
1]];if(E[1]<0)E=[E[0],0];if(A.aaX(this.Xp,E))return;this.Xp=E;A.pe([this,this.EK
],this);},_Init:function(aArg){C.AoG._Init.call(this,aArg);this.__proto__=C.AD5;
},_Mark:function(D){var B;C.AoG._Mark.call(this,D);if((B=this.Ayp)&&(B._cycle!=D
))B._Mark(B._cycle=D);if((B=this.Ayo)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:
"WidgetSet::HorizontalValueBarConfig"};C.AWb={Awr:null,Awq:null,AvM:null,AvP:null
,AvO:null,AvN:null,AvI:null,AvL:null,AvK:null,AvJ:null,ASa:0xFF000000,ASd:0xFF000000
,ASc:0xFF000000,ASb:0xFF000000,AR8:0xFF000000,AR$:0xFF000000,AR_:0xFF000000,AR9:
0xFF000000,AR7:0,A8g:0xFFFFFFFF,A8j:0xFFFFFFFF,A8i:0xFFFFFFFF,A8h:0xFFFFFFFF,A8c:
0xFFFFFFFF,A8f:0xFFFFFFFF,A8e:0xFFFFFFFF,A8d:0xFFFFFFFF,A8b:0,AR6:0x12,A8a:0x12,
AO3:0x3F,AO8:-1,AO$:-1,AO_:-1,AO9:-1,AO4:-1,AO7:-1,AO6:-1,AO5:-1,Xp:A.wf,Bom:function(
E){if(this.ASa===E)return;this.ASa=E;A.pe([this,this.EK],this);},Bop:function(E){
if(this.ASd===E)return;this.ASd=E;A.pe([this,this.EK],this);},Boo:function(E){if(
this.ASc===E)return;this.ASc=E;A.pe([this,this.EK],this);},Bon:function(E){if(this.
ASb===E)return;this.ASb=E;A.pe([this,this.EK],this);},Boi:function(E){if(this.AR8===
E)return;this.AR8=E;A.pe([this,this.EK],this);},Bol:function(E){if(this.AR$===E)
return;this.AR$=E;A.pe([this,this.EK],this);},Bok:function(E){if(this.AR_===E)return;
this.AR_=E;A.pe([this,this.EK],this);},Boj:function(E){if(this.AR9===E)return;this.
AR9=E;A.pe([this,this.EK],this);},Boh:function(E){if(this.AR7===E)return;this.AR7=
E;A.pe([this,this.EK],this);},Bn8:function(E){if(this.A8g===E)return;this.A8g=E;
A.pe([this,this.EK],this);},Bn$:function(E){if(this.A8j===E)return;this.A8j=E;A.
pe([this,this.EK],this);},Bn_:function(E){if(this.A8i===E)return;this.A8i=E;A.pe([
this,this.EK],this);},Bn9:function(E){if(this.A8h===E)return;this.A8h=E;A.pe([this
,this.EK],this);},Bn4:function(E){if(this.A8c===E)return;this.A8c=E;A.pe([this,this.
EK],this);},Bn7:function(E){if(this.A8f===E)return;this.A8f=E;A.pe([this,this.EK
],this);},Bn6:function(E){if(this.A8e===E)return;this.A8e=E;A.pe([this,this.EK],
this);},Bn5:function(E){if(this.A8d===E)return;this.A8d=E;A.pe([this,this.EK],this
);},Bn3:function(E){if(this.A8b===E)return;this.A8b=E;A.pe([this,this.EK],this);
},Bof:function(E){if(this.AR6===E)return;this.AR6=E;A.pe([this,this.EK],this);},
A$i:function(E){if(this.Awr===E)return;this.Awr=E;A.pe([this,this.EK],this);},A$h:
function(E){if(this.Awq===E)return;this.Awq=E;A.pe([this,this.EK],this);},Bn1:function(
E){if(this.A8a===E)return;this.A8a=E;A.pe([this,this.EK],this);},BnB:function(E){
if(this.AO3===E)return;this.AO3=E;A.pe([this,this.EK],this);},BnO:function(E){if(
this.AO8===E)return;this.AO8=E;A.pe([this,this.EK],this);},BnR:function(E){if(this.
AO$===E)return;this.AO$=E;A.pe([this,this.EK],this);},BnQ:function(E){if(this.AO_===
E)return;this.AO_=E;A.pe([this,this.EK],this);},BnP:function(E){if(this.AO9===E)
return;this.AO9=E;A.pe([this,this.EK],this);},BnK:function(E){if(this.AvM===E)return;
this.AvM=E;A.pe([this,this.EK],this);},BnN:function(E){if(this.AvP===E)return;this.
AvP=E;A.pe([this,this.EK],this);},BnM:function(E){if(this.AvO===E)return;this.AvO=
E;A.pe([this,this.EK],this);},BnL:function(E){if(this.AvN===E)return;this.AvN=E;
A.pe([this,this.EK],this);},BnG:function(E){if(this.AO4===E)return;this.AO4=E;A.
pe([this,this.EK],this);},BnJ:function(E){if(this.AO7===E)return;this.AO7=E;A.pe([
this,this.EK],this);},BnI:function(E){if(this.AO6===E)return;this.AO6=E;A.pe([this
,this.EK],this);},BnH:function(E){if(this.AO5===E)return;this.AO5=E;A.pe([this,this.
EK],this);},BnC:function(E){if(this.AvI===E)return;this.AvI=E;A.pe([this,this.EK
],this);},BnF:function(E){if(this.AvL===E)return;this.AvL=E;A.pe([this,this.EK],
this);},BnE:function(E){if(this.AvK===E)return;this.AvK=E;A.pe([this,this.EK],this
);},BnD:function(E){if(this.AvJ===E)return;this.AvJ=E;A.pe([this,this.EK],this);
},AGC:function(E){if(E[0]<0)E=[0,E[1]];if(E[1]<0)E=[E[0],0];if(A.aaX(this.Xp,E))
return;this.Xp=E;A.pe([this,this.EK],this);},_Init:function(aArg){C.AoG._Init.call(
this,aArg);this.__proto__=C.AWb;},_Mark:function(D){var B;C.AoG._Mark.call(this,
D);if((B=this.Awr)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Awq)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AvM)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.AvP)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvO)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.AvN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AvI)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvL)&&(B._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AvK)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvJ)&&(B.
_cycle!=D))B._Mark(B._cycle=D);},_className:"WidgetSet::ToggleButtonConfig"};C.AoG={
EK:function(G){A.we(this,0);},_Init:function(aArg){this.__proto__=C.AoG;A.h7++;}
,_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"WidgetSet::WidgetConfig"};C.AD4={L2:null,L1:null,Appearance:null
,Nn:null,AiK:0,Gg:100,Gt:0,AM:50,Bhr:true,H:function(E){var B;if(!!this.Appearance
){var AzW=[E[2]-E[0],E[3]-E[1]];var OF=AzW;if(OF[0]<this.Appearance.Xp[0])OF=[this.
Appearance.Xp[0],OF[1]];if(OF[1]<this.Appearance.Xp[1])OF=[OF[0],this.Appearance.
Xp[1]];var Hd=A.abe(OF,AzW);if(!!Hd[0]){var HY=((this.P_&0x4)===0x4);var HZ=((this.
P_&0x8)===0x8);if(HY&&!HZ)E=A.abN(E,E[2]+Hd[0]);else if(!HY&&HZ)E=[].concat(E[0]-
Hd[0],E.slice(1,4));else{E=[].concat(E[0]-((Hd[0]/2)|0),E.slice(1,4));E=A.abN(E,
E[0]+OF[0]);}}if(!!Hd[1]){var H0=((this.P_&0x10)===0x10);var HX=((this.P_&0x20)===
0x20);if(H0&&!HX)E=[].concat(E.slice(0,3),E[3]+Hd[1]);else if(!H0&&HX)E=A.abP(E,
E[1]-Hd[1]);else{E=A.abP(E,E[1]-((Hd[1]/2)|0));E=[].concat(E.slice(0,3),E[1]+OF[
1]);}}}A.Core.P.H.call(this,E);},Aj:function(Ae){var B;A.Core.P.Aj.call(this,Ae);
var Bfx=!!this.Appearance&&!!this.Appearance.Ayo;var Bfy=!!this.Appearance&&!!this.
Appearance.Ayp;var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(Bfx&&!!!this.L1){this.
L1=A._NewObject(A.acg.N_,0);this.J(this.L1,0);}else if(!Bfx&&!!this.L1){this.HT(
this.L1);this.L1=null;}if(Bfy&&!!!this.L2){this.L2=A._NewObject(A.acg.N_,0);this.
J(this.L2,0);}else if(!Bfy&&!!this.L2){this.HT(this.L2);this.L2=null;}if(!!this.
L1){this.L1.Ax(this.Appearance.Ayo);this.L1.L(this.Appearance.AWi);this.L1.A_6(0x1B
);this.L1.AsJ(54);if(this.Appearance.AHB<0){this.L1.ZI(true);this.L1.Cx(0);}else{
this.L1.ZI(false);this.L1.Cx(this.Appearance.AHB);}}if(!!this.L2){this.L2.Ax(this.
Appearance.Ayp);this.L2.L(0xFFFFFFFF);this.L2.A_6(0x1E);this.L2.AsJ(35);if(this.
Appearance.AHC<0){this.L2.ZI(true);this.L2.Cx(0);}else{this.L2.ZI(false);this.L2.
Cx(this.Appearance.AHC);}}var pos=((AE[2]-AE[0])*this.AiK)|0;if(pos<0)pos=0;if(pos>(
AE[2]-AE[0]))pos=AE[2]-AE[0];if(!!this.L1&&!!this.L1.Al){var s=this.L1.Al.FrameSize;
var x2=AE[2]-AE[0];var Es=pos;if(Es>x2)Es=x2;this.L1.H([0,(((AE[3]-AE[1])/2)|0)-((
s[1]/2)|0),Es,((((AE[3]-AE[1])/2)|0)-((s[1]/2)|0))+s[1]]);this.L1.A$l([x2-((s[0]
/3)|0),this.L1.AnM[1]]);this.L1.Y(true);}if(!!this.L2&&!!this.L2.Al){var s=this.
L2.Al.FrameSize;var x2=AE[2]-AE[0];var Es=pos;if(Es<0)Es=0;this.L2.H([Es,(((AE[3
]-AE[1])/2)|0)-((s[1]/2)|0),x2,((((AE[3]-AE[1])/2)|0)-((s[1]/2)|0))+s[1]]);this.
L2.A$l([x2-((s[0]/3)|0),this.L2.AnM[1]]);this.L2.Y(true);}},ALl:function(G){var AuC=
this.AiK;var ALS=0;if(!!this.Appearance)ALS=this.Appearance.AVR;if(this.Bhr&&(this.
Gg!==this.Gt)){this.AiK=-this.Gt/(this.Gg-this.Gt);AuC=this.AiK;this.Bhr=false;}
if(this.Gg!==this.Gt)AuC=(this.UF()-this.Gt)/(this.Gg-this.Gt);if(AuC===this.AiK
)return;this.Nn.Aq(false);if(ALS<=0){this.AiK=AuC;this.An();return;}var ALs=AuC-
this.AiK;if(ALs<0)ALs=-ALs;this.Nn.W2(14);this.Nn.Cy=this.AiK;this.Nn.B5=AuC;this.
Nn.Fu((10+((ALS/2)|0))+((((ALS*ALs)|0)/2)|0));this.Nn.Aq(true);},BB5:function(G){
},BB8:function(G){this.AiK=this.Nn.A4;this.An();},Aqk:function(G){A.pe([this,this.
ALl],this);if(!!this.Appearance)this.H(this.M);this.An();},EZ:function(E){if(this.
Gg===E)return;this.Gg=E;A.pe([this,this.ALl],this);},Gh:function(E){if(this.Gt===
E)return;this.Gt=E;A.pe([this,this.ALl],this);},UF:function(){var E=this.AM;if(this.
Gt>this.Gg){if(E<this.Gg)E=this.Gg;if(E>this.Gt)E=this.Gt;}else{if(E<this.Gt)E=this.
Gt;if(E>this.Gg)E=this.Gg;}return E;},By:function(E){if(this.AM===E)return;this.
AM=E;A.pe([this,this.ALl],this);},OnSetAppearance:function(E){if(this.Appearance===
E)return;if(!!this.Appearance)A.z9([this,this.Aqk],this.Appearance,0);this.Appearance=
E;if(!!E)A.zV([this,this.Aqk],E,0);A.pe([this,this.Aqk],this);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acl.Nn._Init.call(this.Nn={I:this},0);this.__proto__=
C.AD4;this.H(Cg);this.Nn.W2(14);this.Nn.HS(1);this.Nn.SZ=[this,this.BB5];this.Nn.
AhL=[this,this.BB8];},_Done:function(){this.__proto__=A.Core.P;this.Nn._Done();A.
Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Nn.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.L2)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.L1)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Appearance)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Nn)._cycle
!=D)B._Mark(B._cycle=D);},_className:"WidgetSet::HorizontalValueBar"};C.U5={QU:null
,Vz:null,Appearance:null,Q:null,Bo:null,Dp:null,CU:null,AEG:A.jV,AEF:A.jV,A4y:0,
BCX:0,V8:false,H:function(E){var B;if(!!this.Appearance){var AzW=[E[2]-E[0],E[3]-
E[1]];var OF=AzW;if(OF[0]<this.Appearance.Xp[0])OF=[this.Appearance.Xp[0],OF[1]];
if(OF[1]<this.Appearance.Xp[1])OF=[OF[0],this.Appearance.Xp[1]];var Hd=A.abe(OF,
AzW);if(!!Hd[0]){var HY=((this.P_&0x4)===0x4);var HZ=((this.P_&0x8)===0x8);if(HY&&
!HZ)E=A.abN(E,E[2]+Hd[0]);else if(!HY&&HZ)E=[].concat(E[0]-Hd[0],E.slice(1,4));else{
E=[].concat(E[0]-((Hd[0]/2)|0),E.slice(1,4));E=A.abN(E,E[0]+OF[0]);}}if(!!Hd[1]){
var H0=((this.P_&0x10)===0x10);var HX=((this.P_&0x20)===0x20);if(H0&&!HX)E=[].concat(
E.slice(0,3),E[3]+Hd[1]);else if(!H0&&HX)E=A.abP(E,E[1]-Hd[1]);else{E=A.abP(E,E[
1]-((Hd[1]/2)|0));E=[].concat(E.slice(0,3),E[1]+OF[1]);}}}A.Core.P.H.call(this,E
);},Aj:function(Ae){var B;A.Core.P.Aj.call(this,Ae);var Bfw=!!this.Appearance&&(((((((
!!this.Appearance.AvJ||!!this.Appearance.AvK)||!!this.Appearance.AvL)||!!this.Appearance.
AvI)||!!this.Appearance.AvN)||!!this.Appearance.AvO)||!!this.Appearance.AvP)||!!
this.Appearance.AvM);var Bfz=!!this.Appearance&&((!!this.AEF&&!!this.Appearance.
Awq)||(!!this.AEG&&!!this.Appearance.Awr));var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[
1]];var Agt;if(Bfw&&!!!this.Vz){this.Vz=A._NewObject(A.acg.N_,0);this.J(this.Vz,
0);}else if(!Bfw&&!!this.Vz){this.HT(this.Vz);this.Vz=null;}if(Bfz&&!!!this.QU){
this.QU=A._NewObject(A.acg.Text,0);this.J(this.QU,0);this.QU.Bnu(true);}else if(
!Bfz&&!!this.QU){this.HT(this.QU);this.QU=null;}if(!((Ae&0x10)===0x10))Agt=0x44;
else if(((this.CU.Down&&this.CU.YY)||this.Dp.Down)||this.Bo.Bw)Agt=0x41;else if(((
Ae&0x40)===0x40))Agt=0x46;else Agt=0x45;if(!this.V8)Agt=String.fromCharCode(Agt).
toLowerCase().charCodeAt(0)||0;this.BCX=Agt;if(!!this.Vz){var bitmap;var AaR;var
E0=this.Appearance.AO3;var Az=[AE[0],AE[1],AE[2],AE[3]];switch(Agt){case 0x44:{bitmap=
this.Appearance.AvO;AaR=this.Appearance.AO_;}break;case 0x41:{bitmap=this.Appearance.
AvM;AaR=this.Appearance.AO8;}break;case 0x46:{bitmap=this.Appearance.AvP;AaR=this.
Appearance.AO$;}break;case 0x45:{bitmap=this.Appearance.AvN;AaR=this.Appearance.
AO9;}break;case 0x64:{bitmap=this.Appearance.AvK;AaR=this.Appearance.AO6;}break;
case 0x61:{bitmap=this.Appearance.AvI;AaR=this.Appearance.AO4;}break;case 0x66:{
bitmap=this.Appearance.AvL;AaR=this.Appearance.AO7;}break;default:{bitmap=this.Appearance.
AvJ;AaR=this.Appearance.AO5;}}this.Vz.ZI(AaR<0);this.Vz.L(0xFFFFFFFF);if(AaR<0)AaR=
0;if(!!bitmap&&!((E0&0x1)===0x1)){var HY=((E0&0x4)===0x4);var HZ=((E0&0x8)===0x8
);var B0=bitmap.FrameSize[0];if(HY&&!HZ)Az=A.abN(Az,Az[0]+B0);else if(!HY&&HZ)Az=[
].concat(Az[2]-B0,Az.slice(1,4));else{Az=[].concat(Az[0]+((((Az[2]-Az[0])/2)|0)-((
B0/2)|0)),Az.slice(1,4));Az=A.abN(Az,Az[0]+B0);}}if(!!bitmap&&!((E0&0x2)===0x2)){
var H0=((E0&0x10)===0x10);var HX=((E0&0x20)===0x20);var BO=bitmap.FrameSize[1];if(
H0&&!HX)Az=[].concat(Az.slice(0,3),Az[1]+BO);else if(!H0&&HX)Az=A.abP(Az,Az[3]-BO
);else{Az=A.abP(Az,Az[1]+((((Az[3]-Az[1])/2)|0)-((BO/2)|0)));Az=[].concat(Az.slice(
0,3),Az[1]+BO);}}this.Vz.Cx(AaR);this.Vz.Ax(bitmap);this.Vz.H(Az);this.Vz.AsJ(16
);}if(!!this.QU){var AiJ;var font;var A3C;switch(Agt){case 0x44:case 0x41:case 0x46:
case 0x45:{font=this.Appearance.Awr;A3C=this.AEG;}break;default:{font=this.Appearance.
Awq;A3C=this.AEF;}}switch(Agt){case 0x44:AiJ=this.Appearance.ASc;break;case 0x41:
AiJ=this.Appearance.ASa;break;case 0x46:AiJ=this.Appearance.ASd;break;case 0x45:
AiJ=this.Appearance.ASb;break;case 0x64:AiJ=this.Appearance.AR_;break;case 0x61:
AiJ=this.Appearance.AR8;break;case 0x66:AiJ=this.Appearance.AR$;break;default:AiJ=
this.Appearance.AR9;}this.QU.H([AE[0]+this.Appearance.AR7,AE[1],AE[2],AE[3]]);this.
QU.A6(this.Appearance.AR6);this.QU.S(font);this.QU.R(A3C);this.QU.L(AiJ);this.QU.
LC(true);this.QU.Bnt(true);this.QU.AsJ(92);}this.ExtendClipping(0,0,0,0);{var Au7=
AE;this.CU.DO(Au7.slice(0,2));this.CU.KH(Au7.slice(2,4));this.CU.DE([Au7[2],Au7[
1]]);this.CU.J8([Au7[0],Au7[3]]);}},Aqk:function(G){var BfI=this.Dp.Filter;this.
Dp.Filter=149;if(!BfI&&!!this.Dp.Filter)this.Ct(0x4,0x0);if(!!BfI&&!this.Dp.Filter
)this.Ct(0x0,0x4);if(!!this.Appearance)this.H(this.M);this.An();},Hh:function(G){
var F;if(!!this.Q)this.Asq((F=this.Q,F[1].call(F[0])));},QN:function(G){var F;this.
An();this.Asq(!this.V8);if(!!this.Q){(F=this.Q,F[2].call(F[0],this.V8));A.abo(this.
Q,0);}},BCt:function(G){var F;var Aqv=0;if(!!this.Appearance)Aqv=50;this.CU.Aq(true
);this.An();if(((this.Dp.Bp-this.A4y)|0)>=Aqv){this.Asq(!this.V8);if(!!this.Q){(
F=this.Q,F[2].call(F[0],this.V8));A.abo(this.Q,0);}}else{this.Bo.W0(Aqv-((this.Dp.
Bp-this.A4y)|0));this.Bo.Aq(true);}},Ajc:function(G){var F;this.CU.Aq(false);this.
An();if(this.Bo.Bw){this.Bo.Aq(false);this.Asq(!this.V8);if(!!this.Q){(F=this.Q,
F[2].call(F[0],this.V8));A.abo(this.Q,0);}}this.A4y=this.Dp.Bp;},BB$:function(G){
this.An();},BB7:function(G){this.An();},ABb:function(G){var F;var Aqv=0;if(!!this.
Appearance)Aqv=50;this.Dp.Bw=true;if(!this.CU.YY)return;if(this.CU.N2)return;if(
this.CU.JC>=Aqv){this.Asq(!this.V8);if(!!this.Q){(F=this.Q,F[2].call(F[0],this.V8
));A.abo(this.Q,0);}}else{this.Bo.W0(Aqv-this.CU.JC);this.Bo.Aq(true);}},ABa:function(
G){var F;this.Dp.Bw=false;if(this.Bo.Bw){this.Bo.Aq(false);this.Asq(!this.V8);if(
!!this.Q){(F=this.Q,F[2].call(F[0],this.V8));A.abo(this.Q,0);}}},Au:function(E){
if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.Hh],this.Q,0);this.Q=E;if(
!!E)A.zX([this,this.Hh],E,0);if(!!E)this.Hh(this);},Asq:function(E){if(this.V8===
E)return;this.V8=E;this.An();},A$g:function(E){if((E===this.AEF)&&(E===this.AEG)
)return;this.AEF=E;this.AEG=E;this.An();},OnSetAppearance:function(E){if(this.Appearance===
E)return;if(!!this.Appearance)A.z9([this,this.Aqk],this.Appearance,0);this.Appearance=
E;if(!!E)A.zV([this,this.Aqk],E,0);A.pe([this,this.Aqk],this);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.Core.Timer._Init.call(this.Bo={I:this},0);A.Core.
BH._Init.call(this.Dp={I:this},0);A.Core.Bn._Init.call(this.CU={I:this},0);this.
__proto__=C.U5;this.H(BC);this.Bo.Qe(0);this.Bo.W0(50);this.Dp.Filter=149;this.CU.
J8(E_);this.CU.KH(Ht);this.CU.DE(I6);this.CU.DO(IB);this.CU.BoM(16);this.CU.AF4(
100);this.J(this.CU,0);this.Bo.MT=[this,this.QN];this.Dp.Ly=[this,this.BCt];this.
Dp.BI=[this,this.Ajc];this.CU.AFl=[this,this.BB$];this.CU.AwE=[this,this.BB7];this.
CU.Ly=[this,this.ABb];this.CU.BI=[this,this.ABa];},_Done:function(){this.__proto__=
A.Core.P;this.Bo._Done();this.Dp._Done();this.CU._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Bo._ReInit();this.Dp._ReInit(
);this.CU._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.QU)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Vz)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Appearance)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bo)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CU)._cycle!=D)
B._Mark(B._cycle=D);},_className:"WidgetSet::ToggleButton"};
C._Init=function(){C.AD5.__proto__=C.AoG;C.AWb.__proto__=C.AoG;C.AD4.__proto__=A.
Core.P;C.U5.__proto__=A.Core.P;};C._ReInit=function(){};C.DJ=function(D){var B;if((
B=C.Aet[0]._this)&&(B._cycle!=D))B._Done(C.Aet[0]._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
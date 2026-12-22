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
var Cg=[0,0,200,50];var BC=[0,0,150,50];var E_=[0,50];var Hu=[150,50];var I6=[150
,0];var IC=[0,0];
C.Aev={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/WidgetSetCheckBoxSmall.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:8,FrameSize:[26,26],FrameDelay:0,_this:
null}};C.AD6={Ayr:null,Ayq:null,AVU:500,AHD:-1,AWl:0xFFFFFFFF,AHC:-1,Xs:A.wf,Bo1:
function(E){if(this.AVU===E)return;this.AVU=E;A.pe([this,this.EK],this);},A$Q:function(
E){if(this.AHD===E)return;this.AHD=E;A.pe([this,this.EK],this);},A$P:function(E){
if(this.Ayr===E)return;this.Ayr=E;A.pe([this,this.EK],this);},A$O:function(E){if(
this.AWl===E)return;this.AWl=E;A.pe([this,this.EK],this);},A$N:function(E){if(this.
AHC===E)return;this.AHC=E;A.pe([this,this.EK],this);},A$M:function(E){if(this.Ayq===
E)return;this.Ayq=E;A.pe([this,this.EK],this);},AGD:function(E){if(E[0]<0)E=[0,E[
1]];if(E[1]<0)E=[E[0],0];if(A.aaX(this.Xs,E))return;this.Xs=E;A.pe([this,this.EK
],this);},_Init:function(aArg){C.AoI._Init.call(this,aArg);this.__proto__=C.AD6;
},_Mark:function(D){var B;C.AoI._Mark.call(this,D);if((B=this.Ayr)&&(B._cycle!=D
))B._Mark(B._cycle=D);if((B=this.Ayq)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:
"WidgetSet::HorizontalValueBarConfig"};C.AWe={Awt:null,Aws:null,AvO:null,AvR:null
,AvQ:null,AvP:null,AvK:null,AvN:null,AvM:null,AvL:null,ASc:0xFF000000,ASf:0xFF000000
,ASe:0xFF000000,ASd:0xFF000000,AR_:0xFF000000,ASb:0xFF000000,ASa:0xFF000000,AR$:
0xFF000000,AR9:0,A8j:0xFFFFFFFF,A8m:0xFFFFFFFF,A8l:0xFFFFFFFF,A8k:0xFFFFFFFF,A8f:
0xFFFFFFFF,A8i:0xFFFFFFFF,A8h:0xFFFFFFFF,A8g:0xFFFFFFFF,A8e:0,AR8:0x12,A8d:0x12,
AO4:0x3F,AO9:-1,APa:-1,AO$:-1,AO_:-1,AO5:-1,AO8:-1,AO7:-1,AO6:-1,Xs:A.wf,Bop:function(
E){if(this.ASc===E)return;this.ASc=E;A.pe([this,this.EK],this);},Bos:function(E){
if(this.ASf===E)return;this.ASf=E;A.pe([this,this.EK],this);},Bor:function(E){if(
this.ASe===E)return;this.ASe=E;A.pe([this,this.EK],this);},Boq:function(E){if(this.
ASd===E)return;this.ASd=E;A.pe([this,this.EK],this);},Bol:function(E){if(this.AR_===
E)return;this.AR_=E;A.pe([this,this.EK],this);},Boo:function(E){if(this.ASb===E)
return;this.ASb=E;A.pe([this,this.EK],this);},Bon:function(E){if(this.ASa===E)return;
this.ASa=E;A.pe([this,this.EK],this);},Bom:function(E){if(this.AR$===E)return;this.
AR$=E;A.pe([this,this.EK],this);},Bok:function(E){if(this.AR9===E)return;this.AR9=
E;A.pe([this,this.EK],this);},Bn$:function(E){if(this.A8j===E)return;this.A8j=E;
A.pe([this,this.EK],this);},Boc:function(E){if(this.A8m===E)return;this.A8m=E;A.
pe([this,this.EK],this);},Bob:function(E){if(this.A8l===E)return;this.A8l=E;A.pe([
this,this.EK],this);},Boa:function(E){if(this.A8k===E)return;this.A8k=E;A.pe([this
,this.EK],this);},Bn7:function(E){if(this.A8f===E)return;this.A8f=E;A.pe([this,this.
EK],this);},Bn_:function(E){if(this.A8i===E)return;this.A8i=E;A.pe([this,this.EK
],this);},Bn9:function(E){if(this.A8h===E)return;this.A8h=E;A.pe([this,this.EK],
this);},Bn8:function(E){if(this.A8g===E)return;this.A8g=E;A.pe([this,this.EK],this
);},Bn6:function(E){if(this.A8e===E)return;this.A8e=E;A.pe([this,this.EK],this);
},Boi:function(E){if(this.AR8===E)return;this.AR8=E;A.pe([this,this.EK],this);},
A$k:function(E){if(this.Awt===E)return;this.Awt=E;A.pe([this,this.EK],this);},A$j:
function(E){if(this.Aws===E)return;this.Aws=E;A.pe([this,this.EK],this);},Bn4:function(
E){if(this.A8d===E)return;this.A8d=E;A.pe([this,this.EK],this);},BnE:function(E){
if(this.AO4===E)return;this.AO4=E;A.pe([this,this.EK],this);},BnR:function(E){if(
this.AO9===E)return;this.AO9=E;A.pe([this,this.EK],this);},BnU:function(E){if(this.
APa===E)return;this.APa=E;A.pe([this,this.EK],this);},BnT:function(E){if(this.AO$===
E)return;this.AO$=E;A.pe([this,this.EK],this);},BnS:function(E){if(this.AO_===E)
return;this.AO_=E;A.pe([this,this.EK],this);},BnN:function(E){if(this.AvO===E)return;
this.AvO=E;A.pe([this,this.EK],this);},BnQ:function(E){if(this.AvR===E)return;this.
AvR=E;A.pe([this,this.EK],this);},BnP:function(E){if(this.AvQ===E)return;this.AvQ=
E;A.pe([this,this.EK],this);},BnO:function(E){if(this.AvP===E)return;this.AvP=E;
A.pe([this,this.EK],this);},BnJ:function(E){if(this.AO5===E)return;this.AO5=E;A.
pe([this,this.EK],this);},BnM:function(E){if(this.AO8===E)return;this.AO8=E;A.pe([
this,this.EK],this);},BnL:function(E){if(this.AO7===E)return;this.AO7=E;A.pe([this
,this.EK],this);},BnK:function(E){if(this.AO6===E)return;this.AO6=E;A.pe([this,this.
EK],this);},BnF:function(E){if(this.AvK===E)return;this.AvK=E;A.pe([this,this.EK
],this);},BnI:function(E){if(this.AvN===E)return;this.AvN=E;A.pe([this,this.EK],
this);},BnH:function(E){if(this.AvM===E)return;this.AvM=E;A.pe([this,this.EK],this
);},BnG:function(E){if(this.AvL===E)return;this.AvL=E;A.pe([this,this.EK],this);
},AGD:function(E){if(E[0]<0)E=[0,E[1]];if(E[1]<0)E=[E[0],0];if(A.aaX(this.Xs,E))
return;this.Xs=E;A.pe([this,this.EK],this);},_Init:function(aArg){C.AoI._Init.call(
this,aArg);this.__proto__=C.AWe;},_Mark:function(D){var B;C.AoI._Mark.call(this,
D);if((B=this.Awt)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Aws)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AvO)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.AvR)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvQ)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.AvP)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AvK)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvN)&&(B._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AvM)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvL)&&(B.
_cycle!=D))B._Mark(B._cycle=D);},_className:"WidgetSet::ToggleButtonConfig"};C.AoI={
EK:function(G){A.we(this,0);},_Init:function(aArg){this.__proto__=C.AoI;A.h7++;}
,_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"WidgetSet::WidgetConfig"};C.AD5={L2:null,L1:null,Appearance:null
,Nr:null,AiL:0,Gg:100,Gt:0,AM:50,Bhu:true,H:function(E){var B;if(!!this.Appearance
){var AzZ=[E[2]-E[0],E[3]-E[1]];var OF=AzZ;if(OF[0]<this.Appearance.Xs[0])OF=[this.
Appearance.Xs[0],OF[1]];if(OF[1]<this.Appearance.Xs[1])OF=[OF[0],this.Appearance.
Xs[1]];var He=A.abe(OF,AzZ);if(!!He[0]){var HZ=((this.P_&0x4)===0x4);var H0=((this.
P_&0x8)===0x8);if(HZ&&!H0)E=A.abN(E,E[2]+He[0]);else if(!HZ&&H0)E=[].concat(E[0]-
He[0],E.slice(1,4));else{E=[].concat(E[0]-((He[0]/2)|0),E.slice(1,4));E=A.abN(E,
E[0]+OF[0]);}}if(!!He[1]){var H1=((this.P_&0x10)===0x10);var HY=((this.P_&0x20)===
0x20);if(H1&&!HY)E=[].concat(E.slice(0,3),E[3]+He[1]);else if(!H1&&HY)E=A.abP(E,
E[1]-He[1]);else{E=A.abP(E,E[1]-((He[1]/2)|0));E=[].concat(E.slice(0,3),E[1]+OF[
1]);}}}A.Core.P.H.call(this,E);},Aj:function(Ae){var B;A.Core.P.Aj.call(this,Ae);
var BfA=!!this.Appearance&&!!this.Appearance.Ayq;var BfB=!!this.Appearance&&!!this.
Appearance.Ayr;var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(BfA&&!!!this.L1){this.
L1=A._NewObject(A.acg.N$,0);this.J(this.L1,0);}else if(!BfA&&!!this.L1){this.HU(
this.L1);this.L1=null;}if(BfB&&!!!this.L2){this.L2=A._NewObject(A.acg.N$,0);this.
J(this.L2,0);}else if(!BfB&&!!this.L2){this.HU(this.L2);this.L2=null;}if(!!this.
L1){this.L1.Ax(this.Appearance.Ayq);this.L1.L(this.Appearance.AWl);this.L1.A_8(0x1B
);this.L1.AsL(54);if(this.Appearance.AHC<0){this.L1.ZK(true);this.L1.Cx(0);}else{
this.L1.ZK(false);this.L1.Cx(this.Appearance.AHC);}}if(!!this.L2){this.L2.Ax(this.
Appearance.Ayr);this.L2.L(0xFFFFFFFF);this.L2.A_8(0x1E);this.L2.AsL(35);if(this.
Appearance.AHD<0){this.L2.ZK(true);this.L2.Cx(0);}else{this.L2.ZK(false);this.L2.
Cx(this.Appearance.AHD);}}var pos=((AE[2]-AE[0])*this.AiL)|0;if(pos<0)pos=0;if(pos>(
AE[2]-AE[0]))pos=AE[2]-AE[0];if(!!this.L1&&!!this.L1.Al){var s=this.L1.Al.FrameSize;
var x2=AE[2]-AE[0];var Et=pos;if(Et>x2)Et=x2;this.L1.H([0,(((AE[3]-AE[1])/2)|0)-((
s[1]/2)|0),Et,((((AE[3]-AE[1])/2)|0)-((s[1]/2)|0))+s[1]]);this.L1.A$n([x2-((s[0]
/3)|0),this.L1.AnO[1]]);this.L1.Y(true);}if(!!this.L2&&!!this.L2.Al){var s=this.
L2.Al.FrameSize;var x2=AE[2]-AE[0];var Et=pos;if(Et<0)Et=0;this.L2.H([Et,(((AE[3
]-AE[1])/2)|0)-((s[1]/2)|0),x2,((((AE[3]-AE[1])/2)|0)-((s[1]/2)|0))+s[1]]);this.
L2.A$n([x2-((s[0]/3)|0),this.L2.AnO[1]]);this.L2.Y(true);}},ALm:function(G){var AuE=
this.AiL;var ALT=0;if(!!this.Appearance)ALT=this.Appearance.AVU;if(this.Bhu&&(this.
Gg!==this.Gt)){this.AiL=-this.Gt/(this.Gg-this.Gt);AuE=this.AiL;this.Bhu=false;}
if(this.Gg!==this.Gt)AuE=(this.UF()-this.Gt)/(this.Gg-this.Gt);if(AuE===this.AiL
)return;this.Nr.Aq(false);if(ALT<=0){this.AiL=AuE;this.An();return;}var ALt=AuE-
this.AiL;if(ALt<0)ALt=-ALt;this.Nr.W5(14);this.Nr.Cy=this.AiL;this.Nr.B5=AuE;this.
Nr.Fu((10+((ALT/2)|0))+((((ALT*ALt)|0)/2)|0));this.Nr.Aq(true);},BB8:function(G){
},BB$:function(G){this.AiL=this.Nr.A4;this.An();},Aqm:function(G){A.pe([this,this.
ALm],this);if(!!this.Appearance)this.H(this.M);this.An();},EZ:function(E){if(this.
Gg===E)return;this.Gg=E;A.pe([this,this.ALm],this);},Gh:function(E){if(this.Gt===
E)return;this.Gt=E;A.pe([this,this.ALm],this);},UF:function(){var E=this.AM;if(this.
Gt>this.Gg){if(E<this.Gg)E=this.Gg;if(E>this.Gt)E=this.Gt;}else{if(E<this.Gt)E=this.
Gt;if(E>this.Gg)E=this.Gg;}return E;},By:function(E){if(this.AM===E)return;this.
AM=E;A.pe([this,this.ALm],this);},OnSetAppearance:function(E){if(this.Appearance===
E)return;if(!!this.Appearance)A.z9([this,this.Aqm],this.Appearance,0);this.Appearance=
E;if(!!E)A.zV([this,this.Aqm],E,0);A.pe([this,this.Aqm],this);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acl.Nr._Init.call(this.Nr={I:this},0);this.__proto__=
C.AD5;this.H(Cg);this.Nr.W5(14);this.Nr.HT(1);this.Nr.SY=[this,this.BB8];this.Nr.
AhL=[this,this.BB$];},_Done:function(){this.__proto__=A.Core.P;this.Nr._Done();A.
Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Nr.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.L2)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.L1)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Appearance)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Nr)._cycle
!=D)B._Mark(B._cycle=D);},_className:"WidgetSet::HorizontalValueBar"};C.U5={QT:null
,VA:null,Appearance:null,Q:null,Bo:null,Dp:null,CV:null,AEH:A.jV,AEG:A.jV,A4D:0,
BC0:0,V9:false,H:function(E){var B;if(!!this.Appearance){var AzZ=[E[2]-E[0],E[3]-
E[1]];var OF=AzZ;if(OF[0]<this.Appearance.Xs[0])OF=[this.Appearance.Xs[0],OF[1]];
if(OF[1]<this.Appearance.Xs[1])OF=[OF[0],this.Appearance.Xs[1]];var He=A.abe(OF,
AzZ);if(!!He[0]){var HZ=((this.P_&0x4)===0x4);var H0=((this.P_&0x8)===0x8);if(HZ&&
!H0)E=A.abN(E,E[2]+He[0]);else if(!HZ&&H0)E=[].concat(E[0]-He[0],E.slice(1,4));else{
E=[].concat(E[0]-((He[0]/2)|0),E.slice(1,4));E=A.abN(E,E[0]+OF[0]);}}if(!!He[1]){
var H1=((this.P_&0x10)===0x10);var HY=((this.P_&0x20)===0x20);if(H1&&!HY)E=[].concat(
E.slice(0,3),E[3]+He[1]);else if(!H1&&HY)E=A.abP(E,E[1]-He[1]);else{E=A.abP(E,E[
1]-((He[1]/2)|0));E=[].concat(E.slice(0,3),E[1]+OF[1]);}}}A.Core.P.H.call(this,E
);},Aj:function(Ae){var B;A.Core.P.Aj.call(this,Ae);var Bfz=!!this.Appearance&&(((((((
!!this.Appearance.AvL||!!this.Appearance.AvM)||!!this.Appearance.AvN)||!!this.Appearance.
AvK)||!!this.Appearance.AvP)||!!this.Appearance.AvQ)||!!this.Appearance.AvR)||!!
this.Appearance.AvO);var BfC=!!this.Appearance&&((!!this.AEG&&!!this.Appearance.
Aws)||(!!this.AEH&&!!this.Appearance.Awt));var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[
1]];var Agt;if(Bfz&&!!!this.VA){this.VA=A._NewObject(A.acg.N$,0);this.J(this.VA,
0);}else if(!Bfz&&!!this.VA){this.HU(this.VA);this.VA=null;}if(BfC&&!!!this.QT){
this.QT=A._NewObject(A.acg.Text,0);this.J(this.QT,0);this.QT.Bnx(true);}else if(
!BfC&&!!this.QT){this.HU(this.QT);this.QT=null;}if(!((Ae&0x10)===0x10))Agt=0x44;
else if(((this.CV.Down&&this.CV.Y2)||this.Dp.Down)||this.Bo.Bw)Agt=0x41;else if(((
Ae&0x40)===0x40))Agt=0x46;else Agt=0x45;if(!this.V9)Agt=String.fromCharCode(Agt).
toLowerCase().charCodeAt(0)||0;this.BC0=Agt;if(!!this.VA){var bitmap;var AaU;var
E0=this.Appearance.AO4;var Az=[AE[0],AE[1],AE[2],AE[3]];switch(Agt){case 0x44:{bitmap=
this.Appearance.AvQ;AaU=this.Appearance.AO$;}break;case 0x41:{bitmap=this.Appearance.
AvO;AaU=this.Appearance.AO9;}break;case 0x46:{bitmap=this.Appearance.AvR;AaU=this.
Appearance.APa;}break;case 0x45:{bitmap=this.Appearance.AvP;AaU=this.Appearance.
AO_;}break;case 0x64:{bitmap=this.Appearance.AvM;AaU=this.Appearance.AO7;}break;
case 0x61:{bitmap=this.Appearance.AvK;AaU=this.Appearance.AO5;}break;case 0x66:{
bitmap=this.Appearance.AvN;AaU=this.Appearance.AO8;}break;default:{bitmap=this.Appearance.
AvL;AaU=this.Appearance.AO6;}}this.VA.ZK(AaU<0);this.VA.L(0xFFFFFFFF);if(AaU<0)AaU=
0;if(!!bitmap&&!((E0&0x1)===0x1)){var HZ=((E0&0x4)===0x4);var H0=((E0&0x8)===0x8
);var B0=bitmap.FrameSize[0];if(HZ&&!H0)Az=A.abN(Az,Az[0]+B0);else if(!HZ&&H0)Az=[
].concat(Az[2]-B0,Az.slice(1,4));else{Az=[].concat(Az[0]+((((Az[2]-Az[0])/2)|0)-((
B0/2)|0)),Az.slice(1,4));Az=A.abN(Az,Az[0]+B0);}}if(!!bitmap&&!((E0&0x2)===0x2)){
var H1=((E0&0x10)===0x10);var HY=((E0&0x20)===0x20);var BO=bitmap.FrameSize[1];if(
H1&&!HY)Az=[].concat(Az.slice(0,3),Az[1]+BO);else if(!H1&&HY)Az=A.abP(Az,Az[3]-BO
);else{Az=A.abP(Az,Az[1]+((((Az[3]-Az[1])/2)|0)-((BO/2)|0)));Az=[].concat(Az.slice(
0,3),Az[1]+BO);}}this.VA.Cx(AaU);this.VA.Ax(bitmap);this.VA.H(Az);this.VA.AsL(16
);}if(!!this.QT){var AiK;var font;var A3G;switch(Agt){case 0x44:case 0x41:case 0x46:
case 0x45:{font=this.Appearance.Awt;A3G=this.AEH;}break;default:{font=this.Appearance.
Aws;A3G=this.AEG;}}switch(Agt){case 0x44:AiK=this.Appearance.ASe;break;case 0x41:
AiK=this.Appearance.ASc;break;case 0x46:AiK=this.Appearance.ASf;break;case 0x45:
AiK=this.Appearance.ASd;break;case 0x64:AiK=this.Appearance.ASa;break;case 0x61:
AiK=this.Appearance.AR_;break;case 0x66:AiK=this.Appearance.ASb;break;default:AiK=
this.Appearance.AR$;}this.QT.H([AE[0]+this.Appearance.AR9,AE[1],AE[2],AE[3]]);this.
QT.A6(this.Appearance.AR8);this.QT.S(font);this.QT.R(A3G);this.QT.L(AiK);this.QT.
LC(true);this.QT.Bnw(true);this.QT.AsL(92);}this.ExtendClipping(0,0,0,0);{var Au9=
AE;this.CV.DO(Au9.slice(0,2));this.CV.KH(Au9.slice(2,4));this.CV.DE([Au9[2],Au9[
1]]);this.CV.J8([Au9[0],Au9[3]]);}},Aqm:function(G){var BfL=this.Dp.Filter;this.
Dp.Filter=149;if(!BfL&&!!this.Dp.Filter)this.Ct(0x4,0x0);if(!!BfL&&!this.Dp.Filter
)this.Ct(0x0,0x4);if(!!this.Appearance)this.H(this.M);this.An();},Hi:function(G){
var F;if(!!this.Q)this.Ass((F=this.Q,F[1].call(F[0])));},QM:function(G){var F;this.
An();this.Ass(!this.V9);if(!!this.Q){(F=this.Q,F[2].call(F[0],this.V9));A.abo(this.
Q,0);}},BCw:function(G){var F;var Aqx=0;if(!!this.Appearance)Aqx=50;this.CV.Aq(true
);this.An();if(((this.Dp.Bp-this.A4D)|0)>=Aqx){this.Ass(!this.V9);if(!!this.Q){(
F=this.Q,F[2].call(F[0],this.V9));A.abo(this.Q,0);}}else{this.Bo.W3(Aqx-((this.Dp.
Bp-this.A4D)|0));this.Bo.Aq(true);}},Ajd:function(G){var F;this.CV.Aq(false);this.
An();if(this.Bo.Bw){this.Bo.Aq(false);this.Ass(!this.V9);if(!!this.Q){(F=this.Q,
F[2].call(F[0],this.V9));A.abo(this.Q,0);}}this.A4D=this.Dp.Bp;},BCc:function(G){
this.An();},BB_:function(G){this.An();},ABb:function(G){var F;var Aqx=0;if(!!this.
Appearance)Aqx=50;this.Dp.Bw=true;if(!this.CV.Y2)return;if(this.CV.N3)return;if(
this.CV.JC>=Aqx){this.Ass(!this.V9);if(!!this.Q){(F=this.Q,F[2].call(F[0],this.V9
));A.abo(this.Q,0);}}else{this.Bo.W3(Aqx-this.CV.JC);this.Bo.Aq(true);}},ABa:function(
G){var F;this.Dp.Bw=false;if(this.Bo.Bw){this.Bo.Aq(false);this.Ass(!this.V9);if(
!!this.Q){(F=this.Q,F[2].call(F[0],this.V9));A.abo(this.Q,0);}}},Au:function(E){
if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.Hi],this.Q,0);this.Q=E;if(
!!E)A.zX([this,this.Hi],E,0);if(!!E)this.Hi(this);},Ass:function(E){if(this.V9===
E)return;this.V9=E;this.An();},A$i:function(E){if((E===this.AEG)&&(E===this.AEH)
)return;this.AEG=E;this.AEH=E;this.An();},OnSetAppearance:function(E){if(this.Appearance===
E)return;if(!!this.Appearance)A.z9([this,this.Aqm],this.Appearance,0);this.Appearance=
E;if(!!E)A.zV([this,this.Aqm],E,0);A.pe([this,this.Aqm],this);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.Core.Timer._Init.call(this.Bo={I:this},0);A.Core.
BI._Init.call(this.Dp={I:this},0);A.Core.Bn._Init.call(this.CV={I:this},0);this.
__proto__=C.U5;this.H(BC);this.Bo.Qe(0);this.Bo.W3(50);this.Dp.Filter=149;this.CV.
J8(E_);this.CV.KH(Hu);this.CV.DE(I6);this.CV.DO(IC);this.CV.BoP(16);this.CV.AF5(
100);this.J(this.CV,0);this.Bo.MV=[this,this.QM];this.Dp.Ly=[this,this.BCw];this.
Dp.BJ=[this,this.Ajd];this.CV.AFm=[this,this.BCc];this.CV.AwG=[this,this.BB_];this.
CV.Ly=[this,this.ABb];this.CV.BJ=[this,this.ABa];},_Done:function(){this.__proto__=
A.Core.P;this.Bo._Done();this.Dp._Done();this.CV._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Bo._ReInit();this.Dp._ReInit(
);this.CV._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.QT)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.VA)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Appearance)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Bo)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CV)._cycle!=D)
B._Mark(B._cycle=D);},_className:"WidgetSet::ToggleButton"};
C._Init=function(){C.AD6.__proto__=C.AoI;C.AWe.__proto__=C.AoI;C.AD5.__proto__=A.
Core.P;C.U5.__proto__=A.Core.P;};C._ReInit=function(){};C.DK=function(D){var B;if((
B=C.Aev[0]._this)&&(B._cycle!=D))B._Done(C.Aev[0]._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
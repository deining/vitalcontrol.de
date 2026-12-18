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
);if(index.Core)throw new Error("The unit file 'Core.js' included twice!");index.
Core=(function(){var A=index;var C={};
var Cg=[0,0];var BC=[0,0,0,0];var E_="The view does not belong to this group";var
Ht=[1000,740];var I6="The dialog component is already presented";var IB="The dialog component is actually not presented";
var Po="No fader to perform the fade-in/out operation";var Qr="Trying to use the same fader twice";
var Qs="Trying to fade-in/out a group which belongs to another owner";var CK="No view to restack";
var Fi="View is not in this group";var LL="Sibling view does not belong to the group";
var Qt="No view to remove";var Kc="No view to add";var Ot="View already in a group";
var Qu="Recursive invalidate during active update cycle.";var M1=[-8,-8,9,9];var
RE="No group to end the modal state.";var Vc="The group is not modal.";var Aan="No group to obtain the modal state.";
var Xq="The group serves already as the \'virtual keyboard\'.";var IC="The group is already modal.";
var Vd="View is not in the same group or it is not embedded within the Outline "+
"Box";var Aao="The method SwitchToDialog() is not available in Core::VerticalList.";
var Ve="The method DismissDialog() is not available in Core::VerticalList.";var Aap=
"The method PresentDialog() is not available in Core::VerticalList.";var Xr="The method FadeGroup() is not available in Core::VerticalList.";
var Aaq="The method RestackBehind() is not available in Core::VerticalList.";var
Aar="The method RestackTop() is not available in Core::VerticalList.";var Vf="The method Restack() is not available in Core::VerticalList.";
var Xs="The method Remove() is not available in Core::VerticalList.";var Pp="The method AddBehind() is not available in Core::VerticalList.";
var Aas="The method Add() is not available in Core::VerticalList.";var Ou="The Slide Touch Handler:";
var RF="is already connected with a view.";var Xt="The Slide Touch Handler is already connected with a view to scroll "+
"its content.";var Xu=[0,0,170,120];var Vg="The method SwitchToDialog() is not available in Core::HorizontalList.";
var Xv="The method DismissDialog() is not available in Core::HorizontalList.";var
Aat="The method PresentDialog() is not available in Core::HorizontalList.";var Xw=
"The method FadeGroup() is not available in Core::HorizontalList.";var Xx="The method RestackBehind() is not available in Core::HorizontalList.";
var Ts="The method RestackTop() is not available in Core::HorizontalList.";var RG=
"The method Restack() is not available in Core::HorizontalList.";var Tt="The method Remove() is not available in Core::HorizontalList.";
var Aau="The method AddBehind() is not available in Core::HorizontalList.";var Tu=
"The method Add() is not available in Core::HorizontalList.";var Aav=[0,0,1,1];var
AfW="The KeyPressHandler is embedded within an object not being derived "+"from Core::Group.";
var Aaw="Trying to cancel a task not belonging to this queue!";var Xy="Trying to enqueue a task twice!";
var Aax="12";var Qv="%";
C.Ck={Ai:null,AJ:null,Ab:null,Ex:null,U:0x103,Ka:0,P_:0x14,Auu:function(BM,Ait){}
,AsJ:function(E){if(this.Ka===E)return;this.Ka=E;if(!!this.Ab){var Ajr=this.Ai;var
Hd=0;while(!!Ajr&&(E>Ajr.Ka)){Ajr=Ajr.Ai;Hd=Hd+1;}Ajr=this.AJ;while(!!Ajr&&(E<Ajr.
Ka)){Ajr=Ajr.AJ;Hd=Hd-1;}if(!!Hd)this.Ab.Iz(this,Hd);}},A1:function(E){var B;var
Hd=E^this.P_;if(!Hd)return;this.P_=E;if(!!this.Ex&&!((this.U&0x400)===0x400)){this.
Ab.U=this.Ab.U|0x5000;A.pe([B=this.Ab,B.JV],this);this.Ab.Bj([0,0,(B=this.Ab.M)[
2]-B[0],B[3]-B[1]]);}if(!!this.Ex&&((this.U&0x400)===0x400)){this.Ex.NV.U=this.Ex.
NV.U|0x1000;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}},Iu:function(
){var B2=this.Ab;while(!!B2){var IO=(C.Root.isPrototypeOf(B2)?B2:null);if(!!IO)return IO;
B2=B2.Ab;}return null;},Kx:function(C2,aClip,aOffset,Cl,aBlend){},GetClipping:function(
){return this.GetExtent();},G6:function(CP){return null;},YA:function(Dd,BJ,Ox,AaG
,Adp,Ado){return null;},Avf:function(Dd){return Dd;},Avp:function(BM,M5){return Cg;
},AnK:function(aOffset,At0){},GetExtent:function(){return BC;},Ct:function(RM,Vp
){var B;if(((this.U&0x200)===0x200))RM=RM&~0x400;var A3Y=(this.U&~Vp)|RM;var XO=
A3Y^this.U;this.U=A3Y;if(!!this.Ab&&!!(XO&0x14)){var Bek=((this.U&0x14)===0x14);
if(Bek&&!this.Ab.AW)this.Ab.Bb(this);if(!Bek&&(this.Ab.AW===this))this.Ab.Bb(this.
Ab.ADo(this,0x14));}if(!!this.Ab&&!!(XO&0x403))this.Ab.Bj(this.GetClipping());if(((
!!this.Ex&&!!this.Ab)&&((A3Y&0x400)===0x400))&&((XO&0x1)===0x1)){this.U=this.U|0x800;
this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}if(!!this.Ab&&((XO&0x400
)===0x400)){this.Ex=null;this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=
this.Ab,B.JV],this);}if(((((XO&0x100000)===0x100000)&&((Vp&0x100000)===0x100000)
)&&((this.U&0x10)===0x10))&&!((this.U&0x200080)===0x200080))this.Ct(0x0,0x10);if(((((
XO&0x100000)===0x100000)&&((RM&0x100000)===0x100000))&&!((this.U&0x10)===0x10))&&(
!((this.U&0x200000)===0x200000)||((!((this.U&0x80)===0x80)&&!!this.Ab)&&((this.Ab.
U&0x10)===0x10))))this.Ct(0x10,0x0);if(((((XO&0x200000)===0x200000)&&((Vp&0x200000
)===0x200000))&&!((this.U&0x10)===0x10))&&((this.U&0x100000)===0x100000))this.Ct(
0x10,0x0);if((((((XO&0x200000)===0x200000)&&((RM&0x200000)===0x200000))&&((this.
U&0x100010)===0x100010))&&!((this.U&0x80)===0x80))&&((!!this.Ab&&!((this.Ab.U&0x10
)===0x10))||((((this.U&0x10000)===0x10000)&&!!this.Ab)&&(this.Ab.He.C4!==this)))
)this.Ct(0x0,0x10);},_Init:function(aArg){this.__proto__=C.Ck;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ab)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ex)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);
},I:null,_cycle:0,_observers:null,_className:"Core::View"};C.AkD={EG:A.wf,Ev:A.wf
,Auu:function(BM,Ait){var At=A._NewObject(C.AEI,0);this.Ex=null;At.extent=this.getExtent(
);At.Bf=BM;At.NV=Ait;At.Aje=this.Ev;At.Ajf=this.EG;this.Ex=At;},Avp:function(BM,
M5){var B;var E0=this.P_;var At=(C.AEI.isPrototypeOf(B=this.Ex)?B:null);var x1=At.
extent[0];var y1=At.extent[1];var x2=At.extent[2];var y2=At.extent[3];var Kk=[BM[
2]-BM[0],BM[3]-BM[1]];var B0=x2-x1;var BO=y2-y1;var tmp;if(!M5){var NY=[(B=At.Bf
)[2]-B[0],B[3]-B[1]];x1=x1-At.Bf[0];y1=y1-At.Bf[1];if(NY[0]!==Kk[0]){var HY=((E0&
0x4)===0x4);var HZ=((E0&0x8)===0x8);var QQ=((E0&0x1)===0x1);if(!HY&&(QQ||!HZ))x1=((
x1*Kk[0])/NY[0])|0;if(!HZ&&(QQ||!HY)){x2=x2-At.Bf[0];x2=((x2*Kk[0])/NY[0])|0;x2=
x2-Kk[0];}else x2=x2-At.Bf[2];x1=x1+BM[0];x2=x2+BM[2];if(!QQ){if(HY&&!HZ)x2=x1+B0;
else if(!HY&&HZ)x1=x2-B0;else{x1=x1+((((x2-x1)-B0)/2)|0);x2=x1+B0;}}}else{x2=x2-
At.Bf[2];x1=x1+BM[0];x2=x2+BM[2];}if(NY[1]!==Kk[1]){var H0=((E0&0x10)===0x10);var
HX=((E0&0x20)===0x20);var QR=((E0&0x2)===0x2);if(!H0&&(QR||!HX))y1=((y1*Kk[1])/NY[
1])|0;if(!HX&&(QR||!H0)){y2=y2-At.Bf[1];y2=((y2*Kk[1])/NY[1])|0;y2=y2-Kk[1];}else
y2=y2-At.Bf[3];y1=y1+BM[1];y2=y2+BM[3];if(!QR){if(H0&&!HX)y2=y1+BO;else if(!H0&&
HX)y1=y2-BO;else{y1=y1+((((y2-y1)-BO)/2)|0);y2=y1+BO;}}}else{y2=y2-At.Bf[3];y1=y1+
BM[1];y2=y2+BM[3];}}else{switch(M5){case 3:{x1=BM[0];x2=x1+B0;}break;case 4:{x2=
BM[2];x1=x2-B0;}break;case 1:{y1=BM[1];y2=y1+BO;}break;case 2:{y2=BM[3];y1=y2-BO;
}break;default:;}if((M5===3)||(M5===4)){var H0=((E0&0x10)===0x10);var HX=((E0&0x20
)===0x20);var QR=((E0&0x2)===0x2);if(QR){y1=BM[1];y2=BM[3];}else if(H0&&!HX){y1=
BM[1];y2=y1+BO;}else if(HX&&!H0){y2=BM[3];y1=y2-BO;}else{y1=BM[1]+((((BM[3]-BM[1
])-BO)/2)|0);y2=y1+BO;}}if((M5===1)||(M5===2)){var HY=((E0&0x4)===0x4);var HZ=((
E0&0x8)===0x8);var QQ=((E0&0x1)===0x1);if(QQ){x1=BM[0];x2=BM[2];}else if(HY&&!HZ
){x1=BM[0];x2=x1+B0;}else if(HZ&&!HY){x2=BM[2];x1=x2-B0;}else{x1=BM[0]+((((BM[2]-
BM[0])-B0)/2)|0);x2=x1+B0;}}}At.isEmpty=(x1>=x2)||(y1>=y2);B0=x2-x1;BO=y2-y1;if(
At.Ajf[0]<At.Aje[0]){tmp=x1;x1=x2-1;x2=tmp-1;}if(At.Ajf[1]<At.Aje[1]){tmp=y1;y1=
y2-1;y2=tmp-1;}if((x2-x1)===1)x2=x1;if((y2-y1)===1)y2=y1;if(((this.U&0x100)===0x100
)){this.Ev=[x1,y1];this.EG=[x2,y2];}else{this.DO([x1,y1]);this.DE([x2,y2]);this.
Ex=At;}return[B0,BO];},AnK:function(aOffset,At0){if(At0){this.Ev=A.abf(this.Ev,aOffset
);this.EG=A.abf(this.EG,aOffset);}else{this.DO(A.abf(this.Ev,aOffset));this.DE(A.
abf(this.EG,aOffset));}},GetExtent:function(){if(!!this.Ex&&this.Ex.isEmpty)return BC;
return this.getExtent();},getExtent:function(){var x1=this.Ev[0];var y1=this.Ev[
1];var x2=this.EG[0];var y2=this.EG[1];var B0=x2-x1;var BO=y2-y1;var tmp;if(B0<0
)B0=-B0;if(BO<0)BO=-BO;if(B0>=BO){if(x2>x1)x2=x2-1;if(x2<x1)x2=x2+1;}if(BO>=B0){
if(y2>y1)y2=y2-1;if(y2<y1)y2=y2+1;}if(x2<x1){tmp=x1;x1=x2;x2=tmp;}if(y2<y1){tmp=
y1;y1=y2;y2=tmp;}return[x1,y1,x2+1,y2+1];},DE:function(E){var B;if(A.aaX(E,this.
EG))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.
Ex=null;this.EG=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.
U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}},DO:function(
E){var B;if(A.aaX(E,this.Ev))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(
this.GetClipping());this.Ex=null;this.Ev=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&
0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab
,B.JV],this);}},_Init:function(aArg){C.Ck._Init.call(this,aArg);this.__proto__=C.
AkD;},_className:"Core::LineView"};C.ZU={KK:A.wf,MV:A.wf,EG:A.wf,Ev:A.wf,Auu:function(
BM,Ait){var At=A._NewObject(C.AEJ,0);this.Ex=null;At.extent=this.GetExtent();At.
Bf=BM;At.NV=Ait;At.Aje=this.Ev;At.Ajf=this.EG;At.ABn=this.MV;At.ABo=this.KK;this.
Ex=At;},Avp:function(BM,M5){var B;var E0=this.P_;var At=(C.AEJ.isPrototypeOf(B=this.
Ex)?B:null);var x1=At.extent[0];var y1=At.extent[1];var x2=At.extent[2];var y2=At.
extent[3];var Kk=[BM[2]-BM[0],BM[3]-BM[1]];var B0=x2-x1;var BO=y2-y1;if(!M5){var
NY=[(B=At.Bf)[2]-B[0],B[3]-B[1]];x1=x1-At.Bf[0];y1=y1-At.Bf[1];if(NY[0]!==Kk[0]){
var HY=((E0&0x4)===0x4);var HZ=((E0&0x8)===0x8);var QQ=((E0&0x1)===0x1);if(!HY&&(
QQ||!HZ))x1=((x1*Kk[0])/NY[0])|0;if(!HZ&&(QQ||!HY)){x2=x2-At.Bf[0];x2=((x2*Kk[0]
)/NY[0])|0;x2=x2-Kk[0];}else x2=x2-At.Bf[2];x1=x1+BM[0];x2=x2+BM[2];if(!QQ){if(HY&&
!HZ)x2=x1+B0;else if(!HY&&HZ)x1=x2-B0;else{x1=x1+((((x2-x1)-B0)/2)|0);x2=x1+B0;}
}}else{x2=x2-At.Bf[2];x1=x1+BM[0];x2=x2+BM[2];}if(NY[1]!==Kk[1]){var H0=((E0&0x10
)===0x10);var HX=((E0&0x20)===0x20);var QR=((E0&0x2)===0x2);if(!H0&&(QR||!HX))y1=((
y1*Kk[1])/NY[1])|0;if(!HX&&(QR||!H0)){y2=y2-At.Bf[1];y2=((y2*Kk[1])/NY[1])|0;y2=
y2-Kk[1];}else y2=y2-At.Bf[3];y1=y1+BM[1];y2=y2+BM[3];if(!QR){if(H0&&!HX)y2=y1+BO;
else if(!H0&&HX)y1=y2-BO;else{y1=y1+((((y2-y1)-BO)/2)|0);y2=y1+BO;}}}else{y2=y2-
At.Bf[3];y1=y1+BM[1];y2=y2+BM[3];}}else{switch(M5){case 3:{x1=BM[0];x2=x1+B0;}break;
case 4:{x2=BM[2];x1=x2-B0;}break;case 1:{y1=BM[1];y2=y1+BO;}break;case 2:{y2=BM[
3];y1=y2-BO;}break;default:;}if((M5===3)||(M5===4)){var H0=((E0&0x10)===0x10);var
HX=((E0&0x20)===0x20);var QR=((E0&0x2)===0x2);if(QR){y1=BM[1];y2=BM[3];}else if(
H0&&!HX){y1=BM[1];y2=y1+BO;}else if(HX&&!H0){y2=BM[3];y1=y2-BO;}else{y1=BM[1]+((((
BM[3]-BM[1])-BO)/2)|0);y2=y1+BO;}}if((M5===1)||(M5===2)){var HY=((E0&0x4)===0x4);
var HZ=((E0&0x8)===0x8);var QQ=((E0&0x1)===0x1);if(QQ){x1=BM[0];x2=BM[2];}else if(
HY&&!HZ){x1=BM[0];x2=x1+B0;}else if(HZ&&!HY){x2=BM[2];x1=x2-B0;}else{x1=BM[0]+((((
BM[2]-BM[0])-B0)/2)|0);x2=x1+B0;}}}At.isEmpty=(x1>=x2)||(y1>=y2);B0=(x2-x1)-1;BO=(
y2-y1)-1;var AiV=At.extent[0];var AiX=At.extent[1];var Agp=(At.extent[2]-AiV)-1;
var Ago=(At.extent[3]-AiX)-1;if(!Agp)Agp=1;if(!Ago)Ago=1;if(((this.U&0x100)===0x100
)){this.Ev=[x1+((((At.Aje[0]-AiV)*B0)/Agp)|0),y1+((((At.Aje[1]-AiX)*BO)/Ago)|0)];
this.EG=[x1+((((At.Ajf[0]-AiV)*B0)/Agp)|0),y1+((((At.Ajf[1]-AiX)*BO)/Ago)|0)];this.
MV=[x1+((((At.ABn[0]-AiV)*B0)/Agp)|0),y1+((((At.ABn[1]-AiX)*BO)/Ago)|0)];this.KK=[
x1+((((At.ABo[0]-AiV)*B0)/Agp)|0),y1+((((At.ABo[1]-AiX)*BO)/Ago)|0)];}else{this.
DO([x1+((((At.Aje[0]-AiV)*B0)/Agp)|0),y1+((((At.Aje[1]-AiX)*BO)/Ago)|0)]);this.DE([
x1+((((At.Ajf[0]-AiV)*B0)/Agp)|0),y1+((((At.Ajf[1]-AiX)*BO)/Ago)|0)]);this.KH([x1+((((
At.ABn[0]-AiV)*B0)/Agp)|0),y1+((((At.ABn[1]-AiX)*BO)/Ago)|0)]);this.J8([x1+((((At.
ABo[0]-AiV)*B0)/Agp)|0),y1+((((At.ABo[1]-AiX)*BO)/Ago)|0)]);this.Ex=At;}return[B0+
1,BO+1];},AnK:function(aOffset,At0){if(At0){this.Ev=A.abf(this.Ev,aOffset);this.
EG=A.abf(this.EG,aOffset);this.MV=A.abf(this.MV,aOffset);this.KK=A.abf(this.KK,aOffset
);}else{this.DO(A.abf(this.Ev,aOffset));this.DE(A.abf(this.EG,aOffset));this.KH(
A.abf(this.MV,aOffset));this.J8(A.abf(this.KK,aOffset));}},GetExtent:function(){
if(!!this.Ex&&this.Ex.isEmpty)return BC;var x1=this.Ev[0];var y1=this.Ev[1];var x2=
this.MV[0];var y2=this.MV[1];if((((this.KK[0]!==x1)||(this.EG[1]!==y1))||(this.EG[
0]!==x2))||(this.KK[1]!==y2)){if(this.EG[0]<x1)x1=this.EG[0];if(this.MV[0]<x1)x1=
this.MV[0];if(this.KK[0]<x1)x1=this.KK[0];if(this.EG[1]<y1)y1=this.EG[1];if(this.
MV[1]<y1)y1=this.MV[1];if(this.KK[1]<y1)y1=this.KK[1];if(this.Ev[0]>x2)x2=this.Ev[
0];if(this.EG[0]>x2)x2=this.EG[0];if(this.KK[0]>x2)x2=this.KK[0];if(this.Ev[1]>y2
)y2=this.Ev[1];if(this.EG[1]>y2)y2=this.EG[1];if(this.KK[1]>y2)y2=this.KK[1];}else{
var tmp;if(x2<x1){tmp=x1;x1=x2;x2=tmp;}if(y2<y1){tmp=y1;y1=y2;y2=tmp;}}return[x1
,y1,x2+1,y2+1];},J8:function(E){var B;if(A.aaX(E,this.KK))return;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Ex=null;this.KK=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&
0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=
this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}},KH:function(E){var B;if(A.aaX(E,
this.MV))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping()
);this.Ex=null;this.MV=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.
U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}},DE:function(
E){var B;if(A.aaX(E,this.EG))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(
this.GetClipping());this.Ex=null;this.EG=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&
0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab
,B.JV],this);}},DO:function(E){var B;if(A.aaX(E,this.Ev))return;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Ex=null;this.Ev=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&
0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=
this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}},AR2:function(K$){var HG=A.abi(4,
A.wf,null);var O=0;var In=3;var A3q=false;var A3r=false;HG.Set(0,this.Ev);HG.Set(
1,this.EG);HG.Set(2,this.MV);HG.Set(3,this.KK);while(O<4){var Bh_=HG.Get(O)[0];var
AL$=HG.Get(O)[1];var BEb=HG.Get(In)[0];var A5I=HG.Get(In)[1];if(((AL$>K$[1])!==(
A5I>K$[1]))||((AL$<K$[1])!==(A5I<K$[1]))){var Es=((((BEb-Bh_)*(K$[1]-AL$))/(A5I-
AL$))|0)+Bh_;if(K$[0]>Es)A3q=!A3q;if(K$[0]<Es)A3r=!A3r;}In=O;O=O+1;}return A3q||
A3r;},BkG:function(){return((((this.Ev[0]===this.KK[0])&&(this.EG[0]===this.MV[0
]))&&(this.Ev[1]===this.EG[1]))&&(this.MV[1]===this.KK[1]))||((((this.Ev[0]===this.
EG[0])&&(this.MV[0]===this.KK[0]))&&(this.Ev[1]===this.KK[1]))&&(this.EG[1]===this.
MV[1]));},_Init:function(aArg){C.Ck._Init.call(this,aArg);this.__proto__=C.ZU;},
_className:"Core::QuadView"};C.Ew={M:A.wg,Auu:function(BM,Ait){var At=A._NewObject(
C.Ar1,0);At.extent=this.M;At.Bf=BM;At.NV=Ait;this.Ex=At;},Avp:function(BM,M5){var
B;var E0=this.P_;var At=this.Ex;var x1=At.extent[0];var y1=At.extent[1];var x2=At.
extent[2];var y2=At.extent[3];var Kk=[BM[2]-BM[0],BM[3]-BM[1]];var B0=x2-x1;var BO=
y2-y1;if(!M5){var NY=[(B=At.Bf)[2]-B[0],B[3]-B[1]];x1=x1-At.Bf[0];y1=y1-At.Bf[1];
if(NY[0]!==Kk[0]){var HY=((E0&0x4)===0x4);var HZ=((E0&0x8)===0x8);var QQ=((E0&0x1
)===0x1);if(!HY&&(QQ||!HZ))x1=((x1*Kk[0])/NY[0])|0;if(!HZ&&(QQ||!HY)){x2=x2-At.Bf[
0];x2=((x2*Kk[0])/NY[0])|0;x2=x2-Kk[0];}else x2=x2-At.Bf[2];x1=x1+BM[0];x2=x2+BM[
2];if(!QQ){if(HY&&!HZ)x2=x1+B0;else if(!HY&&HZ)x1=x2-B0;else{x1=x1+((((x2-x1)-B0
)/2)|0);x2=x1+B0;}}}else{x2=x2-At.Bf[2];x1=x1+BM[0];x2=x2+BM[2];}if(NY[1]!==Kk[1
]){var H0=((E0&0x10)===0x10);var HX=((E0&0x20)===0x20);var QR=((E0&0x2)===0x2);if(
!H0&&(QR||!HX))y1=((y1*Kk[1])/NY[1])|0;if(!HX&&(QR||!H0)){y2=y2-At.Bf[1];y2=((y2
*Kk[1])/NY[1])|0;y2=y2-Kk[1];}else y2=y2-At.Bf[3];y1=y1+BM[1];y2=y2+BM[3];if(!QR
){if(H0&&!HX)y2=y1+BO;else if(!H0&&HX)y1=y2-BO;else{y1=y1+((((y2-y1)-BO)/2)|0);y2=
y1+BO;}}}else{y2=y2-At.Bf[3];y1=y1+BM[1];y2=y2+BM[3];}}else{switch(M5){case 3:{x1=
BM[0];x2=x1+B0;}break;case 4:{x2=BM[2];x1=x2-B0;}break;case 1:{y1=BM[1];y2=y1+BO;
}break;case 2:{y2=BM[3];y1=y2-BO;}break;default:;}if((M5===3)||(M5===4)){var H0=((
E0&0x10)===0x10);var HX=((E0&0x20)===0x20);var QR=((E0&0x2)===0x2);if(QR){y1=BM[
1];y2=BM[3];}else if(H0&&!HX){y1=BM[1];y2=y1+BO;}else if(HX&&!H0){y2=BM[3];y1=y2-
BO;}else{y1=BM[1]+((((BM[3]-BM[1])-BO)/2)|0);y2=y1+BO;}}if((M5===1)||(M5===2)){var
HY=((E0&0x4)===0x4);var HZ=((E0&0x8)===0x8);var QQ=((E0&0x1)===0x1);if(QQ){x1=BM[
0];x2=BM[2];}else if(HY&&!HZ){x1=BM[0];x2=x1+B0;}else if(HZ&&!HY){x2=BM[2];x1=x2-
B0;}else{x1=BM[0]+((((BM[2]-BM[0])-B0)/2)|0);x2=x1+B0;}}}At.isEmpty=(x1>=x2)||(y1>=
y2);if(((this.U&0x100)===0x100))this.M=[x1,y1,x2,y2];else{this.H([x1,y1,x2,y2]);
this.Ex=At;}return[x2-x1,y2-y1];},AnK:function(aOffset,At0){if(At0)this.M=A.abh(
this.M,aOffset);else this.H(A.abh(this.M,aOffset));},GetExtent:function(){return this.
M;},H:function(E){var B;if(A.aaY(E,this.M))return;if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.GetClipping());this.Ex=null;this.M=E;if(!!this.Ab&&((this.U&
0x1)===0x1))this.Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&0x400)===0x400
))&&!((this.Ab.U&0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;
A.pe([B=this.Ab,B.JV],this);}},_Init:function(aArg){C.Ck._Init.call(this,aArg);this.
__proto__=C.Ew;},_className:"Core::RectView"};C.P={B$:null,Ca:null,AK6:null,FJ:null
,He:null,XP:null,Aqr:null,AW:null,G_:255,AAa:0,AAd:0,AAc:0,AAb:0,Init:function(aArg
){this.An();},Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;Cl=((Cl+1)*this.G_)>>
8;aBlend=aBlend&&((this.U&0x2)===0x2);if(!this.FJ||(C2.C4===this))this.Bd$(C2,aClip
,A.abf(aOffset,this.M.slice(0,2)),Cl,aBlend);else{var B6=255|(255<<8)|(255<<16)|((
Cl&0xFF)<<24);this.FJ.Update();C2.A6V(aClip,this.FJ,0,A.abh(this.M,aOffset),Cg,B6
,B6,B6,B6,aBlend);}},GetClipping:function(){var B;var Az=this.M;if(!!this.FJ)return Az;
Az=[].concat(Az[0]-this.AAb,Az.slice(1,4));Az=A.abP(Az,Az[1]-this.AAd);Az=A.abN(
Az,Az[2]+this.AAc);Az=[].concat(Az.slice(0,3),Az[3]+this.AAa);if(((this.U&0x80000
)===0x80000)){var AqE=BC;var X;for(X=this.B$;!!X;X=X.Ai)if(((X.U&0x1)===0x1))AqE=
A.wC(AqE,X.GetClipping());Az=A.wC(Az,A.abh(AqE,this.M.slice(0,2)));}return Az;},
YA:function(Dd,BJ,Ox,AaG,Adp,Ado){var B;var X=this.Ca;var ApX=null;var AE=BC;var
Kl=null;var A3M=!!this.XP&&(!!this.XP.FW||!!this.XP.B$);if(((B=A.lb(Dd,this.M))[
0]>=B[2])||(B[1]>=B[3]))return null;Dd=A.abg(Dd,this.M.slice(0,2));if(!!Adp){X=Adp;
while(!!X&&(X.Ab!==this))X=X.Ab;}while(!!X){if(((X.U&0x400)===0x400)&&!Kl){Kl=X.
AJ;while(!!Kl&&!((Kl.U&0x200)===0x200))Kl=Kl.AJ;if(!!Kl)AE=A.lb(Dd,Kl.GetExtent(
));else AE=BC;}if(Kl===X){Kl=null;AE=BC;}if((!!AaG&&!!(C.P.isPrototypeOf(X)?X:null
))||((((((X.U&0x8)===0x8)&&((X.U&0x10)===0x10))&&!((X.U&0x40000)===0x40000))&&!((
X.U&0x20000)===0x20000))&&(!((X.U&0x10000)===0x10000)||((this.He.C4===X)&&!A3M))
)){var extent=X.GetExtent();var AKz=AaG;var ApH=null;if(AKz===X)AKz=null;if(((X.
U&0x400)===0x400)){if(!(((B=A.lb(extent,AE))[0]>=B[2])||(B[1]>=B[3])))ApH=X.YA(AE
,BJ,Ox,AKz,Adp,Ado);}else if(!(((B=A.lb(extent,Dd))[0]>=B[2])||(B[1]>=B[3]))||(AaG===
X))ApH=X.YA(Dd,BJ,Ox,AKz,Adp,Ado);X=X.AJ;if(!!ApH){if(!ApX||((ApH.Avz<ApX.Avz)&&(
ApH.Avz>=0)))ApX=ApH;if(!ApH.Avz)X=null;}}else X=X.AJ;Adp=null;}return ApX;},Avf:
function(Dd){var B;var F;var X=this.B$;var LS=BC;var ABh=true;var result=(Dd=F=A.
abg(Dd,this.M.slice(0,2)),F);while(!!X){if(((X.U&0x200)===0x200)){var AuG=(C.Z.isPrototypeOf(
X)?X:null);LS=A.lb(Dd,AuG.M);ABh=((AuG.U&0x1)===0x1);}if(((X.U&0x1)===0x1)){if(((
X.U&0x400)===0x400)){if(ABh){var AE=A.lb(X.GetClipping(),LS);if(!((AE[0]>=AE[2])||(
AE[1]>=AE[3])))result=A.wC(result,X.Avf(AE));}}else{var AE=A.lb(X.GetClipping(),
Dd);if(!((AE[0]>=AE[2])||(AE[1]>=AE[3])))result=A.wC(result,X.Avf(AE));}}X=X.Ai;
}return A.lb(A.abh(result,this.M.slice(0,2)),this.M);},Ct:function(RM,Vp){var B;
var TI=this.U;if(((!!this.Ab&&!!!this.FJ)&&((this.U&0x80001)===0x80001))&&((Vp&0x80000
)===0x80000))this.Ab.Bj(this.GetClipping());C.Ew.Ct.call(this,RM,Vp);if((((!!this.
Ab&&!!!this.FJ)&&((this.U&0x1)===0x1))&&((RM&0x80000)===0x80000))&&!((TI&0x80000
)===0x80000))this.Ab.Bj(this.GetClipping());var XO=this.U^TI;if(!!this.AW&&((XO&
0x40)===0x40)){if(((this.U&0x40)===0x40))this.AW.Ct(0x40,0x0);else this.AW.Ct(0x0
,0x40);}if(!!this.He&&((XO&0x40)===0x40)){if(((this.U&0x40)===0x40)&&((this.He.C4.
U&0x14)===0x14))this.He.C4.Ct(0x40,0x0);else this.He.C4.Ct(0x0,0x40);}if(((XO&0x10
)===0x10)){var X;for(X=this.B$;!!X;X=X.Ai)if((((X.U&0x300000)===0x300000)&&!((X.
U&0x80)===0x80))&&(!((X.U&0x10000)===0x10000)||(this.He.C4===X)))X.Ct(RM&0x10,Vp&
0x10);}if(!!XO){this.U=this.U|0x8000;A.pe([this,this.ABY],this);}},H:function(E){
var B;if(A.aaY(E,this.M))return;var Amq=[(B=this.M)[2]-B[0],B[3]-B[1]];var ALb=[
E[2]-E[0],E[3]-E[1]];var AqA=!A.aaX(Amq,ALb);if(AqA&&!!this.FJ){this.FJ.Ast(ALb);
A.we(this,0);A.we(this.FJ,0);}C.Ew.H.call(this,E);if((AqA&&(Amq[0]>0))&&(Amq[1]>
0)){var Bf=[].concat(Cg,Amq);var X=this.B$;while(!!X){if((!X.Ex&&(X.P_!==0x14))&&
!((X.U&0x400)===0x400))X.Auu(Bf,null);X=X.Ai;}}if(AqA){this.U=this.U|0x5000;A.pe([
this,this.ABY],this);}},A4T:function(CP){var Be$=(C.KeyEvent.isPrototypeOf(CP)?CP:
null);var D8=this.AK6;if(!Be$)return null;while(!!D8&&(!D8.Bw||!D8.G6(Be$)))D8=D8.
Ai;return D8;},BDX:function(G){if(!!this.FJ){this.FJ.C4=this;var AE=A.abg(this.Avf(
A.abh(this.FJ.Q6,this.M.slice(0,2))),this.M.slice(0,2));this.FJ.AvS(AE,AE,0x00000000
,0x00000000,0x00000000,0x00000000,false);this.Bd$(this.FJ,AE,Cg,255,true);this.FJ.
C4=null;}},Bd$:function(C2,aClip,aOffset,Cl,aBlend){var B;var X=this.B$;var LS=BC;
var ABh=true;this.BjA(C2,aClip,aOffset,Cl,aBlend);while(!!X){if(((X.U&0x200)===0x200
)){var AuG=(C.Z.isPrototypeOf(X)?X:null);ABh=((AuG.U&0x1)===0x1);LS=aClip;if(!((
AuG.U&0x80000)===0x80000))LS=A.lb(LS,A.abh(AuG.M,aOffset));}if(((X.U&0x1)===0x1)
){if(((X.U&0x400)===0x400)){if(ABh){var AE=A.lb(A.abh(X.GetClipping(),aOffset),LS
);if(!((AE[0]>=AE[2])||(AE[1]>=AE[3])))X.Kx(C2,AE,aOffset,Cl,aBlend);}}else{var AE=
A.lb(A.abh(X.GetClipping(),aOffset),aClip);if(!((AE[0]>=AE[2])||(AE[1]>=AE[3])))
X.Kx(C2,AE,aOffset,Cl,aBlend);}}X=X.Ai;}this.BjD(C2,aClip,aOffset,Cl,aBlend);},Bg8:
function(){var B;var A3j=((this.U&0x1000)===0x1000);var Ai2=[0,0,(B=this.M)[2]-B[
0],B[3]-B[1]];var AaP=false;var AdH=BC;var Lb=BC;var AaQ=Cg;var Auq=0;var Aur=0;
var Aup=0;var QJ=0;var X=this.Ca;var Kl=null;var Ami=null;while(!!X){if(((X.U&0x800
)===0x800)){AaP=true;X.U=X.U&~0x800;}if(AaP&&((X.U&0x200)===0x200)){AaP=false;if(
!!(C.Z.isPrototypeOf(X)?X:null).Ahl)X.U=X.U|0x1000;}X=X.AJ;}AaP=false;X=this.B$;
if(A3j){this.U=this.U&~0x1000;A3j=!((Ai2[0]>=Ai2[2])||(Ai2[1]>=Ai2[3]));}this.U=
this.U|0x2000;while(!!X){if(!Ami&&(Aup!==QJ)){var Ad4=X;var ALz=0;var ABD=AdH[2]-
AdH[0];var AzL=AdH[3]-AdH[1];var AKo=0;var AqM=Cg;do if(((Ad4.U&0x200)===0x200))
Ad4=null;else if(((Ad4.U&0x401)===0x401)){AqM=[(B=Ad4.GetExtent())[2]-B[0],B[3]-
B[1]];if((QJ===3)||(QJ===4))ABD=ABD-AqM[0];if((QJ===1)||(QJ===2))AzL=AzL-AqM[1];
if(!Ami||((ABD>=0)&&(AzL>=0))){Ami=Ad4;Ad4=Ad4.Ai;if((QJ===3)||(QJ===4)){ABD=ABD-
Auq;if(AqM[1]>ALz)ALz=AqM[1];}if((QJ===1)||(QJ===2)){AzL=AzL-Aur;if(AqM[0]>AKo)AKo=
AqM[0];}}else Ad4=null;}else Ad4=Ad4.Ai;while(!!Ad4);if(!Ami)Ami=Kl;Lb=AdH;switch(
Aup){case 9:case 11:Lb=[].concat(Lb.slice(0,3),Lb[1]+ALz);break;case 10:case 12:
Lb=A.abP(Lb,Lb[3]-ALz);break;case 5:case 7:Lb=A.abN(Lb,Lb[0]+AKo);break;case 6:case
8:Lb=[].concat(Lb[2]-AKo,Lb.slice(1,4));break;default:;}}if(((X.U&0x400)===0x400
)){if(!!X.Ex&&(X.Ex.NV!==Kl))X.Ex=null;if((!X.Ex&&AaP)&&((X.P_!==0x14)||!!QJ))X.
Auu(Lb,Kl);}if(!!X.Ex){if(A3j&&!((X.U&0x400)===0x400))X.Avp(Ai2,0);if(AaP&&((X.U&
0x400)===0x400)){var C8=X.Avp(A.abh(Lb,AaQ),QJ);if(((X.U&0x1)===0x1)){var Br=Cg;
switch(QJ){case 3:Br=[C8[0]+Auq,Br[1]];break;case 4:Br=[-C8[0]-Auq,Br[1]];break;
case 1:Br=[Br[0],C8[1]+Aur];break;case 2:Br=[Br[0],-C8[1]-Aur];break;default:;}AaQ=
A.abf(AaQ,Br);}}}if(((X.U&0x200)===0x200)){if(AaP)A.pe(Kl.Eq,Kl);AaP=((X.U&0x1000
)===0x1000);Kl=(C.Z.isPrototypeOf(X)?X:null);if(AaP){X.U=X.U&~0x1000;Aup=Kl.Ahl;
QJ=Aup;AdH=A.abh(Kl.M,Kl.Bs);Lb=AdH;AaQ=Cg;Auq=Kl.Space+Kl.AVP;Aur=Kl.Space;AaP=
!((AdH[0]>=AdH[2])||(AdH[1]>=AdH[3]));Ami=null;switch(Aup){case 9:case 10:QJ=3;break;
case 11:case 12:QJ=4;break;case 5:case 6:QJ=1;break;case 7:case 8:QJ=2;break;default:;
}}if(AaP)this.Bj(Kl.M);}if(X===Ami){switch(Aup){case 9:case 11:AaQ=[0,(AaQ[1]+(Lb[
3]-Lb[1]))+Aur];break;case 10:case 12:AaQ=[0,(AaQ[1]-(Lb[3]-Lb[1]))-Aur];break;case
5:case 7:AaQ=[(AaQ[0]+(Lb[2]-Lb[0]))+Auq,0];break;case 6:case 8:AaQ=[(AaQ[0]-(Lb[
2]-Lb[0]))-Auq,0];break;default:;}Ami=null;}X=X.Ai;}if(AaP)A.pe(Kl.Eq,Kl);this.U=
this.U&~0x2000;this.Bl([Ai2[2]-Ai2[0],Ai2[3]-Ai2[1]]);},JV:function(G){A.pe([this
,this.ABY],this);},ABY:function(G){var B;var BD5=((this.U&0x1000)===0x1000);if(((
this.U&0x4000)===0x4000)){this.U=this.U&~0x4000;this.Bg8();}if(((this.U&0x8000)===
0x8000)||BD5){this.U=this.U&~0x8000;this.Aj(this.U);}},Bb:function(E){var B;if(!
!E&&(E.Ab!==this))throw new Error(E_);if(!!E&&!((E.U&0x14)===0x14))E=null;if(!!E&&((
E.U&0x10000)===0x10000))E=null;if(E===this.AW)return;if(!!this.AW)this.AW.Ct(0x0
,0x60);this.AW=E;if(!!E){if(((this.U&0x40)===0x40))E.Ct(0x60,0x0);else E.Ct(0x20
,0x0);}},Bci:function(Ar){this.Bb(Ar);},ATf:function(){return!!this.FJ;},Asp:function(
E){var B;if(!!this.FJ===E)return;if(!E){this.FJ.AE7=null;this.FJ.Ast(Cg);this.FJ=
null;}if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if(E){this.
FJ=A._NewObject(A.Graphics.Canvas,0);this.FJ.Ast([(B=this.M)[2]-B[0],B[3]-B[1]]);
this.FJ.AE7=[this,this.BDX];}A.we(this,0);},A9I:function(){var B;return((this.U&
0x100000)===0x100000);},Aq:function(E){if(E)this.Ct(0x100000,0x0);else this.Ct(0x0
,0x100000);},C1:function(E){var B;if(E>255)E=255;if(E<0)E=0;if(E===this.G_)return;
this.G_=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());},A1i:
function(Ar){this.C1(Ar);},Af:function(E){if(E)this.Ct(0x400,0x0);else this.Ct(0x0
,0x400);},Bm_:function(E){if(E)this.Ct(0x2,0x0);else this.Ct(0x0,0x2);},Ft:function(
){var B;return((this.U&0x1)===0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.
Ct(0x0,0x1);},ExtendClipping:function(Aph,Api,Apj,Apg){var B;var AzC=this.M;var RT=
AzC;if(Aph<0)Aph=0;if(Aph>255)Aph=255;if(Api<0)Api=0;if(Api>255)Api=255;if(Apj<0
)Apj=0;if(Apj>255)Apj=255;if(Apg<0)Apg=0;if(Apg>255)Apg=255;RT=[].concat(RT[0]-(
Math.max(Aph,this.AAb)&0xFF),RT.slice(1,4));RT=A.abN(RT,RT[2]+(Math.max(Api,this.
AAc)&0xFF));RT=A.abP(RT,RT[1]-(Math.max(Apj,this.AAd)&0xFF));RT=[].concat(RT.slice(
0,3),RT[3]+(Math.max(Apg,this.AAa)&0xFF));if(Aph!==this.AAb){if(((!!this.Ab&&((this.
U&0x1)===0x1))&&!!!this.FJ)&&!((this.U&0x80000)===0x80000)){var Az=RT;Az=A.abN(Az
,AzC[0]);this.Ab.Bj(Az);}this.AAb=Aph&0xFF;}if(Api!==this.AAc){if(((!!this.Ab&&((
this.U&0x1)===0x1))&&!!!this.FJ)&&!((this.U&0x80000)===0x80000)){var Az=RT;Az=[].
concat(AzC[2],Az.slice(1,4));this.Ab.Bj(Az);}this.AAc=Api&0xFF;}if(Apj!==this.AAd
){if(((!!this.Ab&&((this.U&0x1)===0x1))&&!!!this.FJ)&&!((this.U&0x80000)===0x80000
)){var Az=RT;Az=[].concat(Az.slice(0,3),AzC[1]);this.Ab.Bj(Az);}this.AAd=Apj&0xFF;
}if(Apg!==this.AAa){if(((!!this.Ab&&((this.U&0x1)===0x1))&&!!!this.FJ)&&!((this.
U&0x80000)===0x80000)){var Az=RT;Az=A.abP(Az,AzC[3]);this.Ab.Bj(Az);}this.AAa=Apg&
0xFF;}},BjD:function(C2,aClip,aOffset,Cl,aBlend){},BjA:function(C2,aClip,aOffset
,Cl,aBlend){},GetMaximalSize:function(){return Ht;},GetMinimalSize:function(){return Cg;
},AVW:function(ID,Ow,XB,Ty,Tz,Aiu,Pv,RL,LP,LN,LO){var B;if(!this.He){this.Ak9(ID
,Ow,XB,Ty,Tz,null,null,LP,LN,LO);return;}var Amp=this.He;var JS=Amp.Ai;if(((ID.U&
0x10000)===0x10000)&&(this.He.C4!==ID))throw new Error(I6);var AdN=A._NewObject(
C.AOD,0);var RX=Amp.RX;var R6=null;var Mt=null;if(!!JS){R6=JS.R6;Mt=JS.Mt;}if(!!
JS&&!!Amp.Aqq)R6=Amp.Aqq;if(!!JS&&!!Pv)Mt=Pv;if(!!Aiu)RX=Aiu;if(!Ow)Ow=A._GetAutoObject(
A.acl.Ath);if(!XB)XB=Ow;if(!Tz)Tz=Ty;if(!Ty)Ty=Tz;AdN.RX=XB;AdN.Mt=Ty;AdN.R6=Tz;
AdN.Aqq=RL;AdN.C4=ID;AdN.Ai=this.He.Ai;this.He.Ai=null;this.He=AdN;if(this.AW===
ID)this.Bb(null);Amp.C4.Ct(0x0,0x10040);if(((this.U&0x40)===0x40)&&((ID.U&0x4)===
0x4))ID.Ct(0x10040,0x0);else ID.Ct(0x10000,0x0);if(!!Mt){this.N9(JS.C4,Mt.Aev(),
null,null,LO);this.N9(Amp.C4,RX.Sv(),null,null,true);this.N9(AdN.C4,Ow.Sw(),LP,LN
,true);}else if(!!R6){this.N9(JS.C4,R6.Aew(),null,null,LO);this.N9(Amp.C4,RX.Sv(
),null,null,true);this.N9(AdN.C4,Ow.Sw(),LP,LN,true);}else if(!!RX){this.N9(Amp.
C4,RX.Sv(),null,null,LO);this.N9(AdN.C4,Ow.Sw(),LP,LN,true);}else this.N9(AdN.C4
,Ow.Sw(),LP,LN,LO);},Arj:function(ID,Aiu,Pv,RL,LP,LN,LO){var B;if(!this.He)return;
if(!ID)return;var KQ=this.He;var JS=this.He.Ai;var Aqw=null;while((!!KQ&&(KQ.C4!==
ID))&&!!KQ.Ai){Aqw=KQ;KQ=JS;JS=KQ.Ai;}if(!KQ||(KQ.C4!==ID))throw new Error(IB);if(
!Aqw){this.He=JS;KQ.Ai=null;}else{Aqw.Ai=JS;KQ.Ai=null;}KQ.C4.Ct(0x0,0x10040);if(((((
this.U&0x10)===0x10)&&!!JS)&&!Aqw)&&((JS.C4.U&0x200000)===0x200000))JS.C4.Ct(0x10
,0x0);if(((((this.U&0x40)===0x40)&&!!JS)&&!Aqw)&&((JS.C4.U&0x4)===0x4))JS.C4.Ct(
0x40,0x0);var RX=KQ.RX;var R6=null;var Mt=null;if(!!JS)R6=JS.R6;if(!!JS&&!!KQ.Aqq
)R6=KQ.Aqq;if(!!JS&&!!RL)R6=RL;if(!!Aqw&&!!JS)Mt=JS.Mt;if((!!Aqw&&!!JS)&&!!Pv)Mt=
Pv;if(!!Aiu)RX=Aiu;if(!!Mt){this.N9(JS.C4,Mt.Aev(),null,null,LO);this.N9(KQ.C4,RX.
Sv(),LP,LN,true);}else if(!!R6){this.N9(JS.C4,R6.Aew(),null,null,LO);this.N9(KQ.
C4,RX.Sv(),LP,LN,true);}else this.N9(KQ.C4,RX.Sv(),LP,LN,LO);},Ak9:function(ID,Ow
,XB,Ty,Tz,Pv,RL,LP,LN,LO){var B;if(!ID)return;if(!!this.He&&(this.He.C4===ID)){this.
AVW(ID,Ow,XB,Ty,Tz,null,Pv,RL,LP,LN,LO);return;}if(((ID.U&0x10000)===0x10000))throw new
Error(I6);var KQ=A._NewObject(C.AOD,0);if(!!this.He&&!this.He.Mt){if(!RL)RL=Pv;if(
!Pv)Pv=RL;}var Mt=null;if(!!this.He)Mt=this.He.Mt;if(!!this.He&&!!Pv)Mt=Pv;if(!Ow
)Ow=A._GetAutoObject(A.acl.Ath);if(!XB)XB=Ow;if(!Tz)Tz=Ty;if(!Ty)Ty=Tz;KQ.RX=XB;
KQ.Mt=Ty;KQ.R6=Tz;KQ.Aqq=RL;if(this.AW===ID)this.Bb(null);if(!!this.He&&((this.He.
C4.U&0x200000)===0x200000))this.He.C4.Ct(0x0,0x10);if(!!this.He)this.He.C4.Ct(0x0
,0x40);if(((this.U&0x40)===0x40)&&((ID.U&0x4)===0x4))ID.Ct(0x10040,0x0);else ID.
Ct(0x10000,0x0);KQ.C4=ID;KQ.Ai=this.He;this.He=KQ;if(!!Mt){this.N9(this.He.Ai.C4
,Mt.Aev(),null,null,LO);this.N9(ID,Ow.Sw(),LP,LN,true);}else this.N9(ID,Ow.Sw(),
LP,LN,LO);},A75:function(Ae){var B;return(B=Ae)&&((this.U&B)===B);},A8H:function(
K$){var tmp=this;while(!!tmp){K$=A.abe(K$,tmp.M.slice(0,2));tmp=tmp.Ab;}return K$;
},BkD:function(K$){var tmp=this;while(!!tmp){K$=A.abf(K$,tmp.M.slice(0,2));tmp=tmp.
Ab;}return K$;},DispatchEvent:function(CP){var B;var X=this.AW;var B2=(C.P.isPrototypeOf(
X)?X:null);var GG=null;var A3M=!!this.XP&&(!!this.XP.FW||!!this.XP.B$);if(!!X&&((((
X.U&0x10000)===0x10000)||((X.U&0x40000)===0x40000))||((X.U&0x20000)===0x20000))){
X=null;B2=null;}if(!!this.He&&!A3M)GG=this.He.C4.DispatchEvent(CP);if(!GG&&!!B2)
GG=B2.DispatchEvent(CP);else if(!GG&&!!X)GG=X.G6(CP);if(!GG)GG=this.G6(CP);if(!GG
)GG=this.A4T(CP);return GG;},BroadcastEventAtPosition:function(CP,HD,aFilter){var
B;var X=this.Ca;var GG=null;while(!!X&&!GG){if((!aFilter||((B=aFilter)&&((X.U&B)===
B)))&&A.wa(X.GetExtent(),HD)){var B2=(C.P.isPrototypeOf(X)?X:null);if(!!B2)GG=B2.
BroadcastEventAtPosition(CP,A.abe(HD,B2.M.slice(0,2)),aFilter);else GG=X.G6(CP);
}X=X.AJ;}if(!GG)GG=this.G6(CP);return GG;},BroadcastEvent:function(CP,aFilter){var
B;var X=this.Ca;var GG=null;while(!!X&&!GG){if(!aFilter||((B=aFilter)&&((X.U&B)===
B))){var B2=(C.P.isPrototypeOf(X)?X:null);if(!!B2)GG=B2.BroadcastEvent(CP,aFilter
);else GG=X.G6(CP);}X=X.AJ;}if(!GG)GG=this.G6(CP);if(!GG)GG=this.A4T(CP);return GG;
},Bl:function(aSize){},Aj:function(Ae){},BkT:function(){this.U=this.U|0x4000;A.pe([
this,this.ABY],this);},An:function(){this.U=this.U|0x8000;A.pe([this,this.ABY],this
);},Bj:function(Dd){var B;var B2=this;while(!!B2&&!((Dd[0]>=Dd[2])||(Dd[1]>=Dd[3
]))){var AaM=B2.FJ;if(!B2.Ab&&(B2!==this)){B2.Bj(Dd);return;}if(!!AaM){var BBJ=AaM.
Q6;AaM.Q6=A.wC(AaM.Q6,Dd);if(!A.aaY(BBJ,AaM.Q6)){A.we(B2,0);A.we(AaM,0);}}if(!((
B2.U&0x1)===0x1))return;var Az=B2.M;Dd=A.abh(Dd,Az.slice(0,2));if(!!B2.FJ||!((B2.
U&0x80000)===0x80000)){if(!!!B2.FJ){Az=[].concat(Az[0]-B2.AAb,Az.slice(1,4));Az=
A.abP(Az,Az[1]-B2.AAd);Az=A.abN(Az,Az[2]+B2.AAc);Az=[].concat(Az.slice(0,3),Az[3
]+B2.AAa);}Dd=A.lb(Dd,Az);}B2=B2.Ab;}},Q1:function(Ah,GD,aFilter){var B;if(!Ah||(
Ah.Ab!==this))return null;var AgH=A.aaI(Ah.GetExtent());var X=Ah;var A2t=null;var
BdO=0;var I$=0x10000;var ALv;if(((aFilter&0x10000)===0x10000))I$=0x0;var top=((GD===
4)||(GD===1))||(GD===6);var bottom=((GD===5)||(GD===3))||(GD===8);var left=((GD===
2)||(GD===1))||(GD===3);var right=((GD===7)||(GD===6))||(GD===8);if(((!top&&!bottom
)&&!left)&&!right)return null;while(!!X){X=X.AJ;if(!X)X=this.Ca;if(X===Ah)X=null;
if((!!X&&(!aFilter||((B=aFilter)&&((X.U&B)===B))))&&(!I$||!((B=I$)&&((X.U&B)===B
))))for(ALv=0;ALv<2;ALv++){var Az=X.GetExtent();var s=[Az[2]-Az[0],Az[3]-Az[1]];
if(!!!ALv){if((left&&(s[0]>s[1]))&&(Az[2]<AgH[0]))Az=[].concat(Az[2]-s[1],Az.slice(
1,4));if((right&&(s[0]>s[1]))&&(Az[0]>AgH[0]))Az=A.abN(Az,Az[0]+s[1]);if((top&&(
s[1]>s[0]))&&(Az[3]<AgH[1]))Az=A.abP(Az,Az[3]-s[0]);if((bottom&&(s[1]>s[0]))&&(Az[
1]>AgH[1]))Az=[].concat(Az.slice(0,3),Az[1]+s[0]);}var Br=A.abe(A.aaI(Az),AgH);var
RO=Br;if(RO[0]<0)RO=[-RO[0],RO[1]];if(RO[1]<0)RO=[RO[0],-RO[1]];if(((((!left||(Br[
0]<=-RO[1]))&&(!right||(Br[0]>=RO[1])))&&(!top||(Br[1]<=-RO[0])))&&(!bottom||(Br[
1]>=RO[0])))&&((RO[0]>0)||(RO[1]>0))){var RZ=Br[0];var R0=Br[1];var Jw=Math.sqrt((
RZ*RZ)+(R0*R0));var AK5=0;if(!left&&!right)AK5=Jw/RO[1];if(!top&&!bottom)AK5=Jw/
RO[0];Jw=(Jw*AK5)*AK5;if((Jw<BdO)||!A2t){BdO=Jw;A2t=X;}}}}return A2t;},Arq:function(
Ah,aFilter){var B;if(!!Ah&&(Ah.Ab!==this))return null;var X=this.Ca;var I$=0x10000;
if(((aFilter&0x10000)===0x10000))I$=0x0;if(!!Ah)X=Ah.AJ;while(!!X){if((!aFilter||((
B=aFilter)&&((X.U&B)===B)))&&(!I$||!((B=I$)&&((X.U&B)===B))))return X;X=X.AJ;}return null;
},Ua:function(Ah,aFilter){var B;if(!!Ah&&(Ah.Ab!==this))return null;var X=this.B$;
var I$=0x10000;if(((aFilter&0x10000)===0x10000))I$=0x0;if(!!Ah)X=Ah.Ai;while(!!X
){if((!aFilter||((B=aFilter)&&((X.U&B)===B)))&&(!I$||!((B=I$)&&((X.U&B)===B))))return X;
X=X.Ai;}return null;},ADo:function(Ah,aFilter){var B;if(!Ah||(Ah.Ab!==this))return null;
var Amn=Ah.Ai;var AmA=Ah.AJ;var I$=0x10000;if(((aFilter&0x10000)===0x10000))I$=0x0;
while(!!Amn||!!AmA){if((!!Amn&&(!aFilter||((B=aFilter)&&((Amn.U&B)===B))))&&(!I$||
!((B=I$)&&((Amn.U&B)===B))))return Amn;if((!!AmA&&(!aFilter||((B=aFilter)&&((AmA.
U&B)===B))))&&(!I$||!((B=I$)&&((AmA.U&B)===B))))return AmA;if(!!Amn)Amn=Amn.Ai;if(
!!AmA)AmA=AmA.AJ;}return null;},De:function(aFilter){var B;var X=this.B$;var AE=
BC;var I$=0x10000;if(((aFilter&0x10000)===0x10000))I$=0x0;while(!!X){if((!((X.U&
0x400)===0x400)&&(!aFilter||((B=aFilter)&&((X.U&B)===B))))&&(!I$||!((B=I$)&&((X.
U&B)===B))))AE=A.wC(AE,X.GetExtent());X=X.Ai;}return AE;},N9:function(KP,FV,LP,LN
,LO){var B;if(!KP)return;if(!FV)throw new Error(Po);if((!!FV.P||!!FV.Ab)||!!FV.PG
)throw new Error(Qr);if(!!KP.Ab&&(KP.Ab!==this))throw new Error(Qs);if(!this.XP)
this.XP=A._NewObject(C.AV1,0);FV.Ab=this;FV.P=KP;FV.ALf=LN;FV.A4c=LP;if(!!KP.Aqr
)KP.Aqr.PG.BpO(KP.Aqr);KP.Aqr=FV;KP.U=KP.U|0x20000;if((LO&&!!this.XP.Ca)&&!this.
XP.Ca.ARY())(A.acl.ADj.isPrototypeOf(B=this.XP.Ca)?B:null).A5X(FV);else{var PG=A.
_NewObject(A.acl.ADj,0);PG.A5X(FV);this.XP.Bao(PG,false);}},AhZ:function(Ah,Kg){
var B;if(!Ah)throw new Error(CK);if(Ah.Ab!==this)throw new Error(Fi);if(!!Kg&&(Kg.
Ab!==this))throw new Error(LL);if(Ah.Ai===Kg)return;if(((Ah.U&0x401)===0x401)){if(
!!Ah.AJ&&!!Ah.Ex)Ah.AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.pe([
this,this.JV],this);}if(((Ah.U&0x200)===0x200)){if(!!Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;
Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JV],this);}if(!!Ah.Ai)Ah.Ai.
AJ=Ah.AJ;else this.Ca=Ah.AJ;if(!!Ah.AJ)Ah.AJ.Ai=Ah.Ai;else this.B$=Ah.Ai;var GF=
null;var IG=this.Ca;var L5=Ah.Ka;if(!!Kg){GF=Kg;IG=Kg.AJ;}if(!!GF&&(L5>GF.Ka))L5=
GF.Ka;if(!!IG&&(L5<IG.Ka))L5=IG.Ka;if(L5!==Ah.Ka){Ah.Ab=null;Ah.AsJ(L5);Ah.Ab=this;
}if(!Kg){if(!!this.Ca)this.Ca.Ai=Ah;Ah.AJ=this.Ca;Ah.Ai=null;this.Ca=Ah;}else{Ah.
Ai=Kg;Ah.AJ=Kg.AJ;Kg.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;}if(this.B$===Kg)this.B$=Ah;if(((
Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());},ZW:function(Ah){var B;if(!Ah)throw new
Error(CK);if(Ah.Ab!==this)throw new Error(Fi);if(!Ah.Ai)return;var IG=this.Ca;var
L5=Ah.Ka;while(!!IG&&(IG.Ka>L5))IG=IG.AJ;if(((IG===Ah)||!IG)||(IG.Ai===Ah))return;
if(((Ah.U&0x401)===0x401)){if(!!Ah.AJ&&!!Ah.Ex)Ah.AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;
this.U=this.U|0x4000;A.pe([this,this.JV],this);}if(((Ah.U&0x200)===0x200)){if(!!
Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JV],this);}if(!
!Ah.AJ)Ah.AJ.Ai=Ah.Ai;else this.B$=Ah.Ai;Ah.Ai.AJ=Ah.AJ;Ah.AJ=IG;Ah.Ai=IG.Ai;IG.
Ai=Ah;if(!!Ah.Ai)Ah.Ai.AJ=Ah;else this.Ca=Ah;if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping(
));},Iz:function(Ah,QA){var B;if(!Ah)throw new Error(CK);if(Ah.Ab!==this)throw new
Error(Fi);var IG=Ah;var GF=Ah;var L5=Ah.Ka;while(((QA>0)&&!!IG.Ai)&&(IG.Ai.Ka<=L5
)){IG=IG.Ai;QA=QA-1;}while(((QA<0)&&!!GF.AJ)&&(GF.AJ.Ka>=L5)){GF=GF.AJ;QA=QA+1;}
if((IG===Ah)&&(GF===Ah))return;if(((Ah.U&0x401)===0x401)){if(!!Ah.AJ&&!!Ah.Ex)Ah.
AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JV],this
);}if(((Ah.U&0x200)===0x200)){if(!!Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;this.
U=this.U|0x4000;A.pe([this,this.JV],this);}if(!!Ah.AJ)Ah.AJ.Ai=Ah.Ai;if(!!Ah.Ai)
Ah.Ai.AJ=Ah.AJ;if(this.B$===Ah)this.B$=Ah.Ai;if(this.Ca===Ah)this.Ca=Ah.AJ;if(IG
!==Ah){Ah.Ai=IG.Ai;Ah.AJ=IG;IG.Ai=Ah;if(!!Ah.Ai)Ah.Ai.AJ=Ah;}if(GF!==Ah){Ah.Ai=GF;
Ah.AJ=GF.AJ;GF.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;}if(!Ah.Ai)this.Ca=Ah;if(!Ah.AJ)this.
B$=Ah;if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());},HT:function(Ah){var B;if(
!Ah)throw new Error(Qt);if(Ah.Ab!==this)throw new Error(Fi);if((((Ah.U&0x401)===
0x401)&&!!Ah.AJ)&&!!Ah.Ex){Ah.AJ.U=Ah.AJ.U|0x800;this.U=this.U|0x4000;A.pe([this
,this.JV],this);}if(((Ah.U&0x200)===0x200)){if(!!Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;this.
U=this.U|0x4000;A.pe([this,this.JV],this);}Ah.Ex=null;if(this.AW===Ah)this.Bb(this.
ADo(Ah,0x14));if(!!Ah.AJ)Ah.AJ.Ai=Ah.Ai;if(!!Ah.Ai)Ah.Ai.AJ=Ah.AJ;if(this.B$===Ah
)this.B$=Ah.Ai;if(this.Ca===Ah)this.Ca=Ah.AJ;Ah.Ab=null;Ah.Ai=null;Ah.AJ=null;if((
!((Ah.U&0x10)===0x10)&&((Ah.U&0x100000)===0x100000))&&!((this.U&0x80)===0x80))Ah.
Ct(0x10,0x0);if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());},AMP:function(Ah,Kg
){var B;if(!Ah)throw new Error(Kc);if(!!Ah.Ab)throw new Error(Ot);if(!!Kg&&(Kg.Ab
!==this))throw new Error(LL);var GF=null;var IG=this.Ca;var L5=Ah.Ka;if(!!Kg){GF=
Kg;IG=Kg.AJ;}if(!!GF&&(L5>GF.Ka))L5=GF.Ka;if(!!IG&&(L5<IG.Ka))L5=IG.Ka;if(L5!==Ah.
Ka){Ah.Ab=null;Ah.AsJ(L5);Ah.Ab=this;}if(!Kg){if(!!this.Ca)this.Ca.Ai=Ah;Ah.AJ=this.
Ca;this.Ca=Ah;}else{Ah.Ai=Kg;Ah.AJ=Kg.AJ;Kg.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;}Ah.Ab=
this;if(this.B$===Kg)this.B$=Ah;if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());
if(((Ah.U&0x80)===0x80)&&(A.aam().APu()===Ah))Ah.Ct(0x10,0x0);else if(!((this.U&
0x10)===0x10)&&((Ah.U&0x200010)===0x200010))Ah.Ct(0x0,0x10);else if((((this.U&0x10
)===0x10)&&!((Ah.U&0x10)===0x10))&&((Ah.U&0x100000)===0x100000))Ah.Ct(0x10,0x0);
if(((!this.AW&&((Ah.U&0x4)===0x4))&&((Ah.U&0x10)===0x10))&&!((Ah.U&0x10000)===0x10000
))this.Bb(Ah);if(((Ah.U&0x401)===0x401)){Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.
pe([this,this.JV],this);}if(((Ah.U&0x200)===0x200)){Ah.U=Ah.U|0x800;this.U=this.
U|0x4000;A.pe([this,this.JV],this);}},J:function(Ah,QA){var B;if(!Ah)throw new Error(
Kc);if(!!Ah.Ab)throw new Error(Ot);var GF=null;var L5=Ah.Ka;if(((QA<0)&&!!this.Ca
)&&(this.Ca.Ka>=L5)){GF=this.Ca;QA=QA+1;}while((((QA<0)&&!!GF)&&!!GF.AJ)&&(GF.AJ.
Ka>=L5)){GF=GF.AJ;QA=QA+1;}if((!GF&&!!this.Ca)&&(this.Ca.Ka>L5))GF=this.Ca;while((
!!GF&&!!GF.AJ)&&(GF.AJ.Ka>L5))GF=GF.AJ;if(!GF){Ah.Ab=this;Ah.AJ=this.Ca;if(!!this.
Ca)this.Ca.Ai=Ah;if(!this.B$)this.B$=Ah;this.Ca=Ah;}else{Ah.Ab=this;Ah.AJ=GF.AJ;
Ah.Ai=GF;GF.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;else this.B$=Ah;}if(((Ah.U&0x1)===0x1))
this.Bj(Ah.GetClipping());if(((Ah.U&0x80)===0x80)&&(A.aam().APu()===Ah))Ah.Ct(0x10
,0x0);else if(!((this.U&0x10)===0x10)&&((Ah.U&0x200010)===0x200010))Ah.Ct(0x0,0x10
);else if((((this.U&0x10)===0x10)&&!((Ah.U&0x10)===0x10))&&((Ah.U&0x100000)===0x100000
))Ah.Ct(0x10,0x0);if(((!this.AW&&((Ah.U&0x4)===0x4))&&((Ah.U&0x10)===0x10))&&!((
Ah.U&0x10000)===0x10000))this.Bb(Ah);if(((Ah.U&0x401)===0x401)){Ah.U=Ah.U|0x800;
this.U=this.U|0x4000;A.pe([this,this.JV],this);}if(((Ah.U&0x200)===0x200)){Ah.U=
Ah.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JV],this);}},A9K:function(){return this.
AW;},AwU:function(){return this.G_;},_Init:function(aArg){C.Ew._Init.call(this,aArg
);this.__proto__=C.P;this.U=0x10001F;this.Init(aArg);},_Mark:function(D){var B;C.
Ew._Mark.call(this,D);if((B=this.B$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Ca)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AK6)&&(B._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.FJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.He)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.XP)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Aqr)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AW)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Core::Group"};C.Root={R3:null,JR:null,Fy:A.abi(10,null
,null),Aua:null,AiN:null,AB0:0,Il:0,Mp:A.abi(10,0,null),AKv:A.abi(10,A.wg,null),
XN:A.abi(10,0,null),Agn:A.abi(10,A.wf,null),Auf:A.abi(10,0,null),AiM:A.abi(10,A.
wf,null),XM:A.abi(10,A.wf,null),RW:A.abi(10,A.wf,null),Ady:A.abi(10,A.wf,null),ET:
0,AKS:0,AKR:0,OK:A.abi(4,0,null),Kr:A.abi(4,A.wg,null),Ko:0,AAD:0,Auw:0,AAn:true
,Init:function(aArg){if(!!!this.I){var obj=this;A.abD(obj);}},Iu:function(){return this;
},Kx:function(C2,aClip,aOffset,Cl,aBlend){var fullScreenUpdate=false;fullScreenUpdate=
A.m7;if(!fullScreenUpdate)C2.AvS(aClip,A.abh(A.abh(aClip,aOffset),this.M.slice(0
,2)),0x00000000,0x00000000,0x00000000,0x00000000,false);C.P.Kx.call(this,C2,aClip
,aOffset,Cl,aBlend);},Ct:function(RM,Vp){var B;C.P.Ct.call(this,RM,Vp);if(!this.
Ab&&(((RM&0x1)===0x1)||((Vp&0x1)===0x1)))this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[
1]]);if(!this.Ab&&(((RM&0x2)===0x2)||((Vp&0x2)===0x2)))this.Bj([0,0,(B=this.M)[2
]-B[0],B[3]-B[1]]);},Bb:function(E){if((E!==null)||!E)C.P.Bb.call(this,E);},Asp:
function(E){var B;var BBH=this.FJ;C.P.Asp.call(this,E);if(((BBH!==this.FJ)&&!this.
Ab)&&((this.U&0x1)===0x1))this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},C1:function(
E){var B;var BR=this.G_;C.P.C1.call(this,E);if(((BR!==this.G_)&&!this.Ab)&&((this.
U&0x1)===0x1))this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},DispatchEvent:function(
CP){if(!!CP){CP.Awp=!!this.Il;if(!!this.Il)CP.Bp=this.Il;}var GG=null;if(!!this.
JR){GG=this.JR.C4.DispatchEvent(CP);if(!GG)GG=this.G6(CP);if(!GG)GG=this.A4T(CP);
this.Il=0;return GG;}GG=C.P.DispatchEvent.call(this,CP);this.Il=0;return GG;},BroadcastEvent:
function(CP,aFilter){if(!!CP){CP.Awp=!!this.Il;if(!!this.Il)CP.Bp=this.Il;}var GG=
C.P.BroadcastEvent.call(this,CP,aFilter);this.Il=0;return GG;},Bj:function(Dd){var
B;if(this.AB0>0)throw new Error(Qu);if(!!this.FJ&&!this.Ab){if(((B=this.FJ.Q6)[0
]>=B[2])||(B[1]>=B[3])){A.we(this,0);A.we(this.FJ,0);}this.FJ.Q6=A.wC(this.FJ.Q6
,Dd);}var fullScreenUpdate=false;fullScreenUpdate=A.m7;if(fullScreenUpdate)Dd=[0
,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(!!this.Ab){C.P.Bj.call(this,Dd);return;}Dd=A.
lb(A.abh(Dd,this.M.slice(0,2)),this.M);if((Dd[0]>=Dd[2])||(Dd[1]>=Dd[3]))return;
var O;for(O=0;O<this.Ko;O=O+1)if(!(((B=A.lb(this.Kr.Get(O),Dd))[0]>=B[2])||(B[1]>=
B[3]))){this.Kr.Set(O,A.wC(this.Kr.Get(O),Dd));this.OK.Set(O,A.aaH(this.Kr.Get(O
)));return;}if(this.Ko<3){this.Kr.Set(this.Ko,Dd);this.OK.Set(this.Ko,A.aaH(Dd));
this.Ko=this.Ko+1;return;}var In;var R2;var AAC=0;var AAF=0;var BdN=2147483647;this.
Kr.Set(this.Ko,Dd);this.OK.Set(this.Ko,A.aaH(Dd));for(In=0;In<=this.Ko;In=In+1)for(
R2=In+1;R2<=this.Ko;R2=R2+1){var ALZ=A.aaH(A.wC(this.Kr.Get(In),this.Kr.Get(R2))
);var BgH=((ALZ<<8)/(this.OK.Get(In)+this.OK.Get(R2)))|0;if(BgH<BdN){BdN=BgH;AAC=
In;AAF=R2;}}this.Kr.Set(AAC,A.wC(this.Kr.Get(AAC),this.Kr.Get(AAF)));this.OK.Set(
AAC,A.aaH(this.Kr.Get(AAC)));if(AAF!==this.Ko){this.Kr.Set(AAF,this.Kr.Get(this.
Ko));this.OK.Set(AAF,this.OK.Get(this.Ko));}},BAb:function(){var LY=A._NewObject(
C.Arl,0);LY.Awp=!!this.Il;if(!!this.Il)LY.Bp=this.Il;return LY;},ApF:function(){
var LY=A._NewObject(C.Aey,0);LY.Awp=!!this.Il;if(!!this.Il)LY.Bp=this.Il;return LY;
},Aue:function(){var LY=A._NewObject(C.Avw,0);LY.Awp=!!this.Il;if(!!this.Il)LY.Bp=
this.Il;return LY;},BAg:function(G){var O;var ApX=false;for(O=0;O<10;O=O+1)if(!!
this.Fy.Get(O)){var pos=this.RW.Get(O);var B2=this.Fy.Get(O).Ab;while(!!B2&&(B2!==
this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2&&(this.Fy.Get(O)!==this)){
var tmp=this.Fy.Get(O);this.ET=O;this.Fy.Set(O,null);tmp.G6(this.ApF().InitializeUp(
O,this.AiM.Get(O),this.Agn.Get(O),this.XN.Get(O),this.Mp.Get(O)+1,this.XM.Get(O)
,false,this.RW.Get(O),this.Ady.Get(O)));this.BroadcastEvent(this.Aue().InitializeUp(
O,this.Mp.Get(O)+1,false,tmp,this.RW.Get(O)),0x18);}else{this.XN.Set(O,(this.AiN.
Bp-this.Auf.Get(O))|0);if(this.XN.Get(O)<10)this.XN.Set(O,10);this.ET=O;this.Fy.
Get(O).G6(this.ApF().InitializeHold(O,pos,this.Agn.Get(O),this.XN.Get(O),this.Mp.
Get(O)+1,this.XM.Get(O),this.RW.Get(O),this.Ady.Get(O)));ApX=true;}}if(!ApX)this.
AiN.Aq(false);},GetFPS:function(){var ticksCount=0;var Ber=0;ticksCount=((new Date
).getTime()-A.v$)|0;if(!!this.AKS&&(ticksCount>this.AKS))Ber=((this.AKR*1000)/((
ticksCount-this.AKS)|0))|0;this.AKR=0;this.AKS=ticksCount;return Ber;},Update:function(
){var B;if(!this.Aua)this.Aua=A._NewObject(A.Graphics.Canvas,0);this.Aua.Ast([(B=
this.M)[2]-B[0],B[3]-B[1]]);this.Aua.Update();return this.UpdateGE20(this.Aua);}
,UpdateGE20:function(C2){if(!this.BeginUpdate())return BC;var AgS=this.UpdateCanvas(
C2,Cg);this.EndUpdate();return AgS;},EndUpdate:function(){if(this.Ko>0){this.AKR=
this.AKR+1;this.Ko=0;}},UpdateCanvas:function(C2,aOffset){var B;var AgS=BC;var BzU=[
].concat(aOffset,A.abf(C2.FrameSize,aOffset));var O;var In=this.Ko;this.AB0=this.
AB0+1;C2.C4=this;for(O=0;(O<In)&&(O<4);O=O+1)if(this.OK.Get(O)>0){this.Kx(C2,A.abg(
this.Kr.Get(O),aOffset),[-aOffset[0],-aOffset[1]],255,true);AgS=A.wC(AgS,A.lb(BzU
,this.Kr.Get(O)));}else In=In+1;C2.C4=null;this.AB0=this.AB0-1;if(!((AgS[0]>=AgS[
2])||(AgS[1]>=AgS[3])))return A.abg(AgS,aOffset);else return AgS;},GetUpdateRegion:
function(AJQ){var O;var In=this.Ko;if(AJQ<0)return BC;for(O=0;(O<In)&&(O<4);O=O+
1)if(!this.OK.Get(O)){In=In+1;AJQ=AJQ+1;}else if(O===AJQ)return this.Kr.Get(O);return BC;
},BeginUpdate:function(){var B;var O;if(!!this.Ko&&!A.aaY(this.Kr.Get(0),[0,0,(B=
this.M)[2]-B[0],B[3]-B[1]])){var BhM=A.abi(3,A.wg,null);var BhL=this.Ko;for(O=0;
O<BhL;O++)BhM.Set(O,this.Kr.Get(O));for(O=0;O<BhL;O++){var Bg3=A.abh(BhM.Get(O),
this.M.slice(0,2));var Bg4=this.Avf(Bg3);if(!A.aaY(Bg3,Bg4))this.Bj(A.abg(Bg4,this.
M.slice(0,2)));}}var In;var R2;for(In=0;In<(this.Ko-1);In++)if(this.OK.Get(In)>0
)for(R2=In+1;R2<this.Ko;R2++)if(this.OK.Get(R2)>0){var ALZ=A.aaH(A.wC(this.Kr.Get(
In),this.Kr.Get(R2)));if(((ALZ-this.OK.Get(In))-this.OK.Get(R2))<0){this.Kr.Set(
In,A.wC(this.Kr.Get(In),this.Kr.Get(R2)));this.OK.Set(In,ALZ);this.OK.Set(R2,0);
}}for(O=this.Ko-1;O>=0;O--)if(!this.OK.Get(O))this.Ko=this.Ko-1;return this.Ko;}
,DoesNeedUpdate:function(){if(this.Ko>0)return true;return false;},Initialize:function(
aSize){this.H([].concat(Cg,aSize));if(this.AAn)this.U=this.U|0x60;else this.U=this.
U|0x20;this.Bj(this.M);return this;},SetRootFocus:function(A1V){if(A1V===this.AAn
)return false;this.AAn=A1V;if(!A1V){if(!!this.JR)this.JR.C4.Ct(0x0,0x40);else this.
Ct(0x0,0x40);}else if(!!this.JR)this.JR.C4.Ct(0x40,0x0);else this.Ct(0x40,0x0);return true;
},SetUserInputTimestamp:function(QB){this.Il=QB;},DriveKeyboardHitting:function(
KO,Azn,Tx){var B;var A4U=!!this.R3;if(!!this.R3&&((!Tx||(this.AAD!==KO))||(this.
Auw!==Azn))){var LY=null;var X=(C.Ck.isPrototypeOf(B=this.R3)?B:null);var D8=(C.
BH.isPrototypeOf(B=this.R3)?B:null);if(!!this.AAD)LY=A._NewObject(C.KeyEvent,0).
Initialize(this.AAD,false);if(this.Auw!==0x00)LY=A._NewObject(C.KeyEvent,0).Initialize2(
this.Auw,false);if(!!D8)D8.G6(LY);else if(!!X)X.G6(LY);this.AAD=0;this.Auw=0x00;
this.R3=null;}if(!!this.R3){var LY=null;var X=(C.Ck.isPrototypeOf(B=this.R3)?B:null
);var D8=(C.BH.isPrototypeOf(B=this.R3)?B:null);if(!!KO)LY=A._NewObject(C.KeyEvent
,0).Initialize(KO,true);if(this.Auw!==0x00)LY=A._NewObject(C.KeyEvent,0).Initialize2(
Azn,true);if(!!D8)D8.G6(LY);else if(!!X)X.G6(LY);}if(!this.R3&&Tx){if(!!KO)this.
R3=this.DispatchEvent(A._NewObject(C.KeyEvent,0).Initialize(KO,true));if(Azn!==0x00
)this.R3=this.DispatchEvent(A._NewObject(C.KeyEvent,0).Initialize2(Azn,true));if(
!(C.BH.isPrototypeOf(B=this.R3)?B:null)&&!(C.Ck.isPrototypeOf(B=this.R3)?B:null)
)this.R3=null;this.AAD=KO;this.Auw=Azn;A4U=A4U||!!this.R3;}this.Il=0;return A4U;
},DriveCursorMovement:function(Fl){return this.DriveMultiTouchMovement(this.ET,Fl
);},DriveMultiTouchMovement:function(BJ,Fl){if((BJ<0)||(BJ>9)){this.Il=0;return false;
}var FA=A.abe(Fl,this.RW.Get(BJ));this.RW.Set(BJ,Fl);if(!this.Fy.Get(BJ)||A.aaX(
FA,Cg)){this.Il=0;return false;}var pos=Fl;var B2=this.Fy.Get(BJ).Ab;while(!!B2&&(
B2!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2&&(this.Fy.Get(BJ)!==
this)){var tmp=this.Fy.Get(BJ);this.ET=BJ;this.Fy.Set(BJ,null);tmp.G6(this.ApF().
InitializeUp(BJ,this.AiM.Get(BJ),this.Agn.Get(BJ),this.XN.Get(BJ),this.Mp.Get(BJ
)+1,this.XM.Get(BJ),false,this.RW.Get(BJ),this.Ady.Get(BJ)));this.BroadcastEvent(
this.Aue().InitializeUp(BJ,this.Mp.Get(BJ)+1,false,tmp,Fl),0x18);}else{this.AiM.
Set(BJ,pos);this.ET=BJ;this.Fy.Get(BJ).G6(this.BAb().Initialize(BJ,pos,this.Agn.
Get(BJ),FA,this.XN.Get(BJ),this.Mp.Get(BJ)+1,this.XM.Get(BJ),Fl,this.Ady.Get(BJ)
));}this.Il=0;return true;},DriveCursorHitting:function(Tx,BJ,Fl){return this.DriveMultiTouchHitting(
Tx,BJ,Fl);},DriveMultiTouchHitting:function(Tx,BJ,Fl){if((BJ<0)||(BJ>9)){this.Il=
0;return false;}var ticksCount=this.Il;if(!ticksCount)ticksCount=((new Date).getTime(
)-A.v$)|0;var BDd=this.Il;this.DriveMultiTouchMovement(BJ,Fl);Fl=this.RW.Get(BJ);
this.Il=BDd;if(Tx)this.Ady.Set(BJ,Fl);if(Tx&&!this.Fy.Get(BJ)){var JQ;var pos=Fl;
if(A.wa(this.AKv.Get(BJ),Fl)&&((ticksCount-this.Auf.Get(BJ))<=250))this.Mp.Set(BJ
,this.Mp.Get(BJ)+1);else this.Mp.Set(BJ,0);this.AKv.Set(BJ,A.abh(M1,Fl));this.Auf.
Set(BJ,ticksCount);if(!!this.JR)JQ=this.YA(A.abh(M1,Fl),BJ,this.Mp.Get(BJ)+1,this.
JR.C4,null,0x0);else JQ=this.YA(A.abh(M1,Fl),BJ,this.Mp.Get(BJ)+1,null,null,0x0);
if(!!JQ){this.BroadcastEvent(this.Aue().InitializeDown(BJ,this.Mp.Get(BJ)+1,false
,JQ.Ck,Fl),0x18);this.Fy.Set(BJ,JQ.Ck);this.XM.Set(BJ,JQ.DI);}else{this.Fy.Set(BJ
,null);this.XM.Set(BJ,Cg);this.Il=0;return false;}var B2=JQ.Ck.Ab;while(!!B2&&(B2
!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}this.Agn.Set(BJ,pos);this.AiM.
Set(BJ,pos);this.XN.Set(BJ,0);this.AiN.Aq(true);this.ET=BJ;this.Fy.Get(BJ).G6(this.
ApF().InitializeDown(BJ,pos,this.Mp.Get(BJ)+1,this.XM.Get(BJ),false,Fl));this.Il=
0;return true;}if(!Tx&&!!this.Fy.Get(BJ)){var pos=Fl;var B2=this.Fy.Get(BJ).Ab;while(
!!B2&&(B2!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2)pos=this.AiM.
Get(BJ);this.ET=BJ;var tmp=this.Fy.Get(BJ);this.Fy.Set(BJ,null);tmp.G6(this.ApF(
).InitializeUp(BJ,pos,this.Agn.Get(BJ),this.XN.Get(BJ),this.Mp.Get(BJ)+1,this.XM.
Get(BJ),false,Fl,this.Ady.Get(BJ)));this.BroadcastEvent(this.Aue().InitializeUp(
BJ,this.Mp.Get(BJ)+1,false,tmp,Fl),0x18);this.Il=0;return true;}this.Il=0;return false;
},AVi:function(AaI,Bc9,Adp,Ado){if(AaI===this)AaI=null;if(!!!AaI&&!!this.JR)AaI=
this.JR.C4;if(!this.Fy.Get(this.ET))return;var JQ;JQ=this.YA(A.abh(M1,this.RW.Get(
this.ET)),this.ET,1,AaI,Adp,Ado);if(!!JQ&&(this.Fy.Get(this.ET)!==JQ.Ck))this.AOs(
JQ.Ck,JQ.DI);if(!JQ&&(this.Fy.Get(this.ET)!==Bc9))this.AOs(Bc9,Cg);},AOs:function(
AaI,XC){if(!this.Fy.Get(this.ET)||(this.Fy.Get(this.ET)===AaI))return;var tmp=this.
Fy.Get(this.ET);this.Fy.Set(this.ET,null);tmp.G6(this.ApF().InitializeUp(this.ET
,this.AiM.Get(this.ET),this.Agn.Get(this.ET),this.XN.Get(this.ET),this.Mp.Get(this.
ET)+1,this.XM.Get(this.ET),true,this.RW.Get(this.ET),this.Ady.Get(this.ET)));this.
BroadcastEvent(this.Aue().InitializeUp(this.ET,this.Mp.Get(this.ET)+1,true,tmp,this.
RW.Get(this.ET)),0x18);var pos=this.RW.Get(this.ET);var B2=null;if(!!AaI)B2=AaI.
Ab;while(!!B2&&(B2!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2&&(AaI
!==this)){this.Fy.Set(this.ET,null);return;}this.BroadcastEvent(this.Aue().InitializeDown(
this.ET,this.Mp.Get(this.ET)+1,true,AaI,this.RW.Get(this.ET)),0x18);var ticksCount=
0;ticksCount=((new Date).getTime()-A.v$)|0;this.Fy.Set(this.ET,AaI);this.XM.Set(
this.ET,XC);this.Agn.Set(this.ET,pos);this.AiM.Set(this.ET,pos);this.Mp.Set(this.
ET,0);this.XN.Set(this.ET,0);this.Auf.Set(this.ET,ticksCount);this.Ady.Set(this.
ET,this.RW.Get(this.ET));this.Fy.Get(this.ET).G6(this.ApF().InitializeDown(this.
ET,pos,this.Mp.Get(this.ET)+1,this.XM.Get(this.ET),true,this.Ady.Get(this.ET)));
},APu:function(){if(!!this.JR)return this.JR.C4;return null;},ADg:function(KP){var
B;if(!KP)throw new Error(RE);if(!((KP.U&0x80)===0x80))throw new Error(Vc);if(this.
JR.C4===KP)this.JR=this.JR.Ai;else{var AAm=this.JR;while(AAm.Ai.C4!==KP)AAm=AAm.
Ai;AAm.Ai=AAm.Ai.Ai;}KP.Ct(0x0,0xD0);if(this.AAn){if(!!this.JR)this.JR.C4.Ct(0x50
,0x0);else this.Ct(0x50,0x0);}},ANy:function(KP){var B;var At=A._NewObject(C.A8T
,0);if(!KP)throw new Error(Aan);if(KP===null)throw new Error(Xq);if(((KP.U&0x80)===
0x80))throw new Error(IC);if(!!this.JR)this.JR.C4.Ct(0x0,0x50);else this.Ct(0x0,
0x50);At.Ai=this.JR;At.C4=KP;this.JR=At;if(this.AAn)KP.Ct(0xD0,0x0);else KP.Ct(0x90
,0x0);},_Init:function(aArg){C.P._Init.call(this,aArg);C.Timer._Init.call(this.AiN={
I:this},0);(this.Fy=[]).__proto__=C.Root.Fy;(this.Mp=[]).__proto__=C.Root.Mp;(this.
AKv=[]).__proto__=C.Root.AKv;(this.XN=[]).__proto__=C.Root.XN;(this.Agn=[]).__proto__=
C.Root.Agn;(this.Auf=[]).__proto__=C.Root.Auf;(this.AiM=[]).__proto__=C.Root.AiM;(
this.XM=[]).__proto__=C.Root.XM;(this.RW=[]).__proto__=C.Root.RW;(this.Ady=[]).__proto__=
C.Root.Ady;(this.OK=[]).__proto__=C.Root.OK;(this.Kr=[]).__proto__=C.Root.Kr;this.
__proto__=C.Root;this.U=0x10007F;this.AiN.Qe(10);this.AiN.MT=[this,this.BAg];this.
Init(aArg);},_Done:function(){this.__proto__=C.P;this.AiN._Done();C.P._Done.call(
this);},_ReInit:function(){C.P._ReInit.call(this);this.AiN._ReInit();},_Mark:function(
D){var B;C.P._Mark.call(this,D);if((B=this.R3)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.JR)&&(B._cycle!=D))B._Mark(B._cycle=D);A.aa6(this.Fy,D);if((B=this.
Aua)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AiN)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Core::Root"};C.Event={Bp:0,Awp:false,Init:function(aArg){this.Bp=
this.Av0();},Av0:function(){var ticksCount=0;ticksCount=((new Date).getTime()-A.
v$)|0;return ticksCount;},_Init:function(aArg){this.__proto__=C.Event;this.Init(
aArg);A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Core::Event"};C.KeyEvent={CR:0,Dz:0,Down:false
,Initialize2:function(KO,Tx){this.CR=0;this.Dz=KO;this.Down=Tx;if((KO>=0x30)&&(KO<=
0x39))this.CR=(10+KO)-48;if((KO>=0x41)&&(KO<=0x5A))this.CR=(105+KO)-65;if((KO>=0x61
)&&(KO<=0x7A))this.CR=(105+KO)-97;if(KO===0x20)this.CR=131;if(!this.CR)switch(KO
){case 0x2B:this.CR=132;break;case 0x2D:this.CR=133;break;case 0x2A:this.CR=134;
break;case 0x2F:this.CR=135;break;case 0x3D:this.CR=136;break;case 0x2E:this.CR=
137;break;case 0x2C:this.CR=138;break;case 0x3A:this.CR=139;break;case 0x3B:this.
CR=140;break;default:;}return this;},Initialize:function(KO,Tx){this.CR=KO;this.
Down=Tx;this.Dz=0x00;var A2z=KO-10;var At$=KO-105;if((A2z>=0)&&(A2z<=9))this.Dz=(
48+A2z)&0xFFFF;if((At$>=0)&&(At$<=25))this.Dz=(65+At$)&0xFFFF;if(KO===131)this.Dz=
0x20;if(this.Dz===0x00)switch(KO){case 132:this.Dz=0x2B;break;case 133:this.Dz=0x2D;
break;case 134:this.Dz=0x2A;break;case 135:this.Dz=0x2F;break;case 136:this.Dz=0x3D;
break;case 137:this.Dz=0x2E;break;case 138:this.Dz=0x2C;break;case 139:this.Dz=0x3A;
break;case 140:this.Dz=0x3B;break;default:;}return this;},BkY:function(BcY){switch(
BcY){case 141:return((this.Dz>=0x41)&&(this.Dz<=0x5A))||((this.Dz>=0x61)&&(this.
Dz<=0x7A));case 142:return(((this.Dz>=0x41)&&(this.Dz<=0x5A))||((this.Dz>=0x61)&&(
this.Dz<=0x7A)))||((this.Dz>=0x30)&&(this.Dz<=0x39));case 143:return(this.Dz>=0x30
)&&(this.Dz<=0x39);case 144:return(((this.Dz>=0x41)&&(this.Dz<=0x46))||((this.Dz>=
0x61)&&(this.Dz<=0x66)))||((this.Dz>=0x30)&&(this.Dz<=0x39));case 145:return this.
Dz!==0x00;case 146:return(this.Dz===0x00)&&!!this.CR;case 147:return(((this.CR===
6)||(this.CR===7))||(this.CR===4))||(this.CR===5);case 148:return(this.Dz!==0x00
)||!!this.CR;default:;}return BcY===this.CR;},_Init:function(aArg){C.Event._Init.
call(this,aArg);this.__proto__=C.KeyEvent;},_className:"Core::KeyEvent"};C.ASf={
_Init:function(aArg){C.Event._Init.call(this,aArg);this.__proto__=C.ASf;},_className:
"Core::LanguageEvent"};C.Avw={Aym:null,L_:A.wf,Op:0,IU:0,Down:false,N2:false,InitializeUp:
function(BJ,Ox,Apd,A2b,AaH){this.Down=false;this.IU=BJ;this.Op=Ox;this.L_=AaH;this.
Aym=A2b;this.N2=Apd;return this;},InitializeDown:function(BJ,Ox,Apd,A2b,AaH){this.
Down=true;this.IU=BJ;this.Op=Ox;this.L_=AaH;this.Aym=A2b;this.N2=Apd;return this;
},_Init:function(aArg){C.Event._Init.call(this,aArg);this.__proto__=C.Avw;},_Mark:
function(D){var B;C.Event._Mark.call(this,D);if((B=this.Aym)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Core::CursorGrabEvent"};C.Aey={Ahn:A.wf,L_:A.wf,Op:0,JC:
0,N$:A.wf,H7:A.wf,IU:0,Down:false,N2:false,InitializeHold:function(BJ,AlN,Azp,Azq
,Ox,XC,AaH,Azo){this.Down=true;this.IU=BJ;this.H7=A.abf(AlN,XC);this.N$=A.abf(Azp
,XC);this.JC=Azq;this.Op=Ox;this.L_=AaH;this.Ahn=Azo;return this;},InitializeUp:
function(BJ,AlN,Azp,Azq,Ox,XC,Apd,AaH,Azo){this.Down=false;this.IU=BJ;this.H7=A.
abf(AlN,XC);this.N$=A.abf(Azp,XC);this.JC=Azq;this.Op=Ox;this.N2=Apd;this.L_=AaH;
this.Ahn=Azo;return this;},InitializeDown:function(BJ,AlN,Ox,XC,Apd,AaH){this.Down=
true;this.IU=BJ;this.H7=A.abf(AlN,XC);this.N$=A.abf(AlN,XC);this.JC=0;this.Op=Ox;
this.N2=Apd;this.L_=AaH;this.Ahn=AaH;return this;},_Init:function(aArg){C.Event.
_Init.call(this,aArg);this.__proto__=C.Aey;},_className:"Core::CursorEvent"};C.Arl={
Ahn:A.wf,L_:A.wf,Op:0,JC:0,DI:A.wf,N$:A.wf,H7:A.wf,IU:0,Initialize:function(BJ,AlN
,Azp,aOffset,Azq,Bze,XC,AaH,Azo){this.IU=BJ;this.H7=A.abf(AlN,XC);this.N$=A.abf(
Azp,XC);this.DI=aOffset;this.JC=Azq;this.Op=Bze;this.L_=AaH;this.Ahn=Azo;return this;
},_Init:function(aArg){C.Event._Init.call(this,aArg);this.__proto__=C.Arl;},_className:
"Core::DragEvent"};C.Z={BZ:null,NT:null,Eq:null,Bs:A.wf,AVP:0,Space:0,Ahl:0,Kx:function(
C2,aClip,aOffset,Cl,aBlend){},GetClipping:function(){var B;var Az=C.Ew.GetClipping.
call(this);if(((this.U&0x80000)===0x80000)){var AqE=BC;var X;for(X=this.Ai;!!X&&
!((X.U&0x200)===0x200);X=X.Ai)if(((X.U&0x1)===0x1))AqE=A.wC(AqE,X.GetClipping());
Az=A.wC(Az,AqE);}return Az;},Ct:function(RM,Vp){var B;var TI=this.U;if((!!this.Ab&&((
this.U&0x80001)===0x80001))&&((Vp&0x80000)===0x80000))this.Ab.Bj(this.GetClipping(
));C.Ew.Ct.call(this,RM,Vp);if(((!!this.Ab&&((this.U&0x1)===0x1))&&((RM&0x80000)===
0x80000))&&!((TI&0x80000)===0x80000))this.Ab.Bj(this.GetClipping());},H:function(
E){var B;if(A.aaY(E,this.M))return;var Amq=[(B=this.M)[2]-B[0],B[3]-B[1]];var ALb=[
E[2]-E[0],E[3]-E[1]];var AqA=!A.aaX(Amq,ALb);var FA=A.abe(E.slice(0,2),this.M.slice(
0,2));if(!A.aaX(FA,Cg)&&!AqA){var X=this.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((
X.U&0x400)===0x400)){var tmp=((X.U&0x100)===0x100);X.AnK(FA,tmp);}X=X.Ai;}A.pe(this.
Eq,this);}if((AqA&&(Amq[0]>0))&&(Amq[1]>0)){var Bf=A.abh(this.M,this.Bs);var X=this.
Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){if(!!X.Ex&&(X.Ex.
NV!==this))X.Ex=null;if(!X.Ex&&((X.P_!==0x14)||!!this.Ahl))X.Auu(Bf,this);}X=X.Ai;
}A.pe(this.Eq,this);}C.Ew.H.call(this,E);if(!!this.Ab&&AqA){this.U=this.U|0x1000;
if(!((this.Ab.U&0x2000)===0x2000)){this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.
JV],this);}}},BgX:function(){var B;if((!this.Ahl||!!!this.Ab)||!((this.Ab.U&0x4000
)===0x4000))return;var X=this.Ai;var A2T=((this.U&0x1000)===0x1000);for(;!!X&&!A2T;
X=X.Ai){if(((X.U&0x400)===0x400)&&((X.U&0x800)===0x800))A2T=true;if(((X.U&0x200)===
0x200))break;}if(A2T){this.U=this.U&~0x4000;this.Ab.Bg8();}},Aql:function(G){var
B;this.BZ.Q=null;this.BZ.QP=null;this.BZ=null;(B=this.NT)?B[1].call(B[0],this):null;
},Gi:function(E){var B;var FA=A.abe(E,this.Bs);if(A.aaX(FA,Cg))return;this.Bs=E;
var X=this.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var tmp=((
X.U&0x100)===0x100);X.AnK(FA,tmp);}X=X.Ai;}if(!!this.Ab)this.Ab.Bj(this.M);A.pe(
this.Eq,this);},A$G:function(E){var B;if(E<0)E=0;if(E===this.AVP)return;this.AVP=
E;if(!!this.Ab&&!!this.Ahl){this.U=this.U|0x1000;this.Ab.U=this.Ab.U|0x4000;A.pe([
B=this.Ab,B.JV],this);}},BoU:function(E){var B;if(E<0)E=0;if(E===this.Space)return;
this.Space=E;if(!!this.Ab&&!!this.Ahl){this.U=this.U|0x1000;this.Ab.U=this.Ab.U|
0x4000;A.pe([B=this.Ab,B.JV],this);}},J6:function(E){var B;if(E===this.Ahl)return;
this.Ahl=E;if(!!this.Ab){this.U=this.U|0x1000;this.Ab.U=this.Ab.U|0x4000;A.pe([B=
this.Ab,B.JV],this);}},VU:function(Adi,E$){var At$=this.De(0x1);var RS=this.M;var
VD=A.abe(At$.slice(0,2),RS.slice(0,2));var Mr=A.abe(At$.slice(2,4),RS.slice(2,4)
);var Br=Cg;if((VD[0]>0)&&(Mr[0]>VD[0]))Br=[VD[0],Br[1]];else if((VD[0]>0)&&(Mr[
0]>0))Br=[Mr[0],Br[1]];if((Mr[0]<0)&&(VD[0]<Mr[0]))Br=[Mr[0],Br[1]];else if((Mr[
0]<0)&&(VD[0]<0))Br=[VD[0],Br[1]];if((VD[1]>0)&&(Mr[1]>VD[1]))Br=[Br[0],VD[1]];else
if((VD[1]>0)&&(Mr[1]>0))Br=[Br[0],Mr[1]];if((Mr[1]<0)&&(VD[1]<Mr[1]))Br=[Br[0],Mr[
1]];else if((Mr[1]<0)&&(VD[1]<0))Br=[Br[0],VD[1]];if(A.aaX(Br,Cg)){(E$)?E$[1].call(
E$[0],this):null;return;}if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.BZ.
QP=null;this.NT=null;}this.BZ=Adi;if(!this.BZ){this.Gi(A.abe(this.Bs,Br));(E$)?E$[
1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HS(1);this.BZ.Q=[this,this.
AnV,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=A.abe(this.Bs,Br);this.BZ.QP=[this,this.
Aql];this.BZ.Aft(false);this.BZ.Aq(true);this.NT=E$;}},HM:function(Ah,Adm,Adi,E$
){var B;if(!Ah)return;if((Ah.Ab!==this.Ab)||!((Ah.U&0x400)===0x400))throw new Error(
Vd);this.BgX();var Az=Ah.GetExtent();var Bf=this.M;var L3=A.lb(Az,Bf);if((!Adm&&
!((L3[0]>=L3[2])||(L3[1]>=L3[3])))||(Adm&&A.aaY(L3,Az))){(E$)?E$[1].call(E$[0],this
):null;return;}var Br=Cg;if(Az[2]>Bf[2])Br=[Az[2]-Bf[2],Br[1]];if(Az[3]>Bf[3])Br=[
Br[0],Az[3]-Bf[3]];if(Br[0]>(Az[0]-Bf[0]))Br=[Az[0]-Bf[0],Br[1]];if(Br[1]>(Az[1]-
Bf[1]))Br=[Br[0],Az[1]-Bf[1]];if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.
BZ.QP=null;this.NT=null;}this.BZ=Adi;if(!this.BZ){this.Gi(A.abe(this.Bs,Br));(E$
)?E$[1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HS(1);this.BZ.Q=[this
,this.AnV,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=A.abe(this.Bs,Br);this.BZ.QP=[this
,this.Aql];this.BZ.Aft(false);this.BZ.Aq(true);this.NT=E$;}},Bkp:function(Ah){var
B;if(!!Ah&&((Ah.Ab!==this.Ab)||!((Ah.U&0x400)===0x400)))return-1;var CC=-1;while(
!!Ah&&!((Ah.U&0x200)===0x200)){if(((Ah.U&0x400)===0x400))CC=CC+1;Ah=Ah.AJ;}return CC;
},Ua:function(Ah,aFilter){var B;if(!!Ah&&((Ah.Ab!==this.Ab)||!((Ah.U&0x400)===0x400
)))return null;var X=this.Ai;var I$=0x10000;if(((aFilter&0x10000)===0x10000))I$=
0x0;if(!!Ah)X=Ah.Ai;aFilter=aFilter|0x400;while(!!X&&!((X.U&0x200)===0x200)){if(((
B=aFilter)&&((X.U&B)===B))&&(!I$||!((B=I$)&&((X.U&B)===B))))return X;X=X.Ai;}return null;
},De:function(aFilter){var B;var X=this.Ai;var AE=BC;var I$=0x10000;this.BgX();if(((
aFilter&0x10000)===0x10000))I$=0x0;aFilter=aFilter|0x400;while(!!X&&!((X.U&0x200
)===0x200)){if(((B=aFilter)&&((X.U&B)===B))&&(!I$||!((B=I$)&&((X.U&B)===B))))AE=
A.wC(AE,X.GetExtent());X=X.Ai;}return AE;},AnV:function(){return this.Bs;},_Init:
function(aArg){C.Ew._Init.call(this,aArg);this.__proto__=C.Z;this.U=0x203;},_Mark:
function(D){var B;C.Ew._Mark.call(this,D);if((B=this.BZ)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.NT)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Eq)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::Outline"};C.CO={
HF:null,BZ:null,Ck:null,Xb:null,NT:null,Eq:null,Ho:null,TF:-1,TE:0,Jz:-1,Hv:0,Ai5:
8,OE:0,UU:0,Ac7:A.wf,G8:-1,Bs:0,Gw:-1,O_:0,GT:24,A0:0,Lt:null,N8:false,Aux:false
,AVW:function(ID,Ow,XB,Ty,Tz,Aiu,Pv,RL,LP,LN,LO){throw new Error(Aao);},Arj:function(
ID,Aiu,Pv,RL,LP,LN,LO){throw new Error(Ve);},Ak9:function(ID,Ow,XB,Ty,Tz,Pv,RL,LP
,LN,LO){throw new Error(Aap);},DispatchEvent:function(CP){var B;var result=null;
if(((this.Gw>=0)&&(this.Gw<this.A0))&&!this.AW){this.G8=this.Gw;this.Ck=(C.Ck.isPrototypeOf(
B=A._NewObject(this.Lt,0))?B:null);if(!!this.Ca)this.Ca.Ai=this.Ck;else this.B$=
this.Ck;this.Ck.AJ=this.Ca;this.Ca=this.Ck;this.Ck.Ab=this;this.Ac7=[(B=this.M)[
2]-B[0],this.GT];(B=this.Ho)?B[1].call(B[0],this):null;var B2=(C.P.isPrototypeOf(
B=this.Ck)?B:null);if(!!B2)result=B2.DispatchEvent(CP);else result=this.Ck.G6(CP
);if(!!this.Ck.AJ)this.Ck.AJ.Ai=null;else this.B$=null;this.Ca=this.Ck.AJ;this.Ck.
AJ=null;this.Ck.Ab=null;this.Ck=null;}if(!result)result=C.P.DispatchEvent.call(this
,CP);return result;},Aj:function(Ae){var B;if(!this.Lt){A.pe(this.Eq,this);return;
}this.Aux=true;var ABk=0;if(!this.N8)ABk=this.O_;var FY=this.Amz(-ABk-this.Bs,1);
var G3=this.Amz(((((B=this.M)[3]-B[1])-ABk)-this.Bs)-1,2);var CC=G3-FY;if(CC<1)CC=
1;var AiH=(CC/2)|0;var AiI=(CC/3)|0;if(!AiH)AiH=1;if(!AiI)AiI=1;if(FY<this.Hv){FY=
FY-AiH;G3=G3+AiI;}else if(G3>this.Jz){FY=FY-AiI;G3=G3+AiH;}else{FY=this.Hv;G3=this.
Jz;}if(!this.N8){if(FY>=this.A0){FY=0;G3=-1;}else if(G3<0){FY=0;G3=-1;}if(G3>=this.
A0)G3=this.A0-1;if(FY<0)FY=0;}else if(this.A0<=0){FY=0;G3=-1;}var Ajk=this.Hv;var
Ajl=this.Jz;var Ap_=0;var Ap$=-1;if(FY>Ajk)Ajk=FY;if(G3<Ajl)Ajl=G3;if(Ajk<=Ajl){
while((this.Jz<G3)&&(this.Hv<Ajk)){this.AdZ();this.AzQ();}while((this.Hv>FY)&&(this.
Jz>Ajl)){this.ABx();this.AzP();}}else{this.Jz=(this.Jz-this.Hv)+FY;this.Hv=FY;Ap_=
this.Hv;Ap$=this.Jz;}while(this.Hv<FY)this.AdZ();while(this.Jz>G3)this.ABx();while(
this.Hv>FY)this.AzP();while(this.Jz<G3)this.AzQ();var Aa=this.B$;var inx=this.Hv;
var pos=[0,(ABk+this.Bs)+this.Jx(inx,0)];var BO=(B=this.M)[3]-B[1];var Al_=null;
var BhW=(B=this.M)[2]-B[0];while(!!Aa){var IL=inx;if(this.N8){if(IL<0)IL=this.A0-(-
IL%this.A0);if(IL>0)IL=IL%this.A0;}var Ad0=((IL>=this.TE)&&(IL<=this.TF))||((inx>=
Ap_)&&(inx<=Ap$));var ApQ=Aa.GetExtent();var Br=A.abe(pos,ApQ.slice(0,2));if(Ad0
)this.UU=this.GT;else this.UU=ApQ[3]-ApQ[1];var A3A=pos[1];var A3B=pos[1]+this.UU;
if(!A.aaX(Br,Cg))Aa.AnK(Br,true);if((Ad0&&(A3A<BO))&&(A3B>0)){this.Ck=Aa;this.G8=
IL;this.Ac7=[BhW,this.UU];(B=this.Ho)?B[1].call(B[0],this):null;}Aa=Aa.Ai;inx+=1;
pos=[pos[0],pos[1]+this.UU];}inx=this.Hv;Aa=this.B$;pos=[0,(ABk+this.Bs)+this.Jx(
inx,0)];while(!!Aa){var IL=inx;if(this.N8){if(IL<0)IL=this.A0-(-IL%this.A0);if(IL>
0)IL=IL%this.A0;}var Ad0=((IL>=this.TE)&&(IL<=this.TF))||((inx>=Ap_)&&(inx<=Ap$)
);if(Ad0)this.UU=this.GT;else this.UU=(B=Aa.GetExtent())[3]-B[1];var A3A=pos[1];
var A3B=pos[1]+this.UU;if(Ad0&&!((A3A<BO)&&(A3B>0))){this.Ck=Aa;this.G8=IL;this.
Ac7=[BhW,this.UU];(B=this.Ho)?B[1].call(B[0],this):null;}if(((IL===this.Gw)&&this.
N8)&&!!Al_){var RS=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(A.aaH(A.lb(Aa.GetExtent(
),RS))>A.aaH(A.lb(Al_.GetExtent(),RS)))Al_=Aa;}else if(IL===this.Gw)Al_=Aa;Aa=Aa.
Ai;inx+=1;pos=[pos[0],pos[1]+this.UU];}this.TE=0;this.TF=-1;this.Ck=null;this.G8=-
1;this.Bb(Al_);this.Aux=false;A.pe(this.Eq,this);},Q1:function(Ah,GD,aFilter){return null;
},Arq:function(Ah,aFilter){return null;},Ua:function(Ah,aFilter){return null;},ADo:
function(Ah,aFilter){return null;},De:function(aFilter){return BC;},N9:function(
KP,FV,LP,LN,LO){throw new Error(Xr);},AhZ:function(Ah,Kg){throw new Error(Aaq);}
,ZW:function(Ah){throw new Error(Aar);},Iz:function(Ah,QA){throw new Error(Vf);}
,HT:function(Ah){throw new Error(Xs);},AMP:function(Ah,Kg){throw new Error(Pp);}
,J:function(Ah,QA){throw new Error(Aas);},Jx:function(Hb,A1M){return Hb*this.GT;
},Amz:function(Fl,A1M){return(Fl/this.GT)|0;},ABx:function(){var Aa=this.Ca;if(!
Aa)return null;if(Aa===this.AW)this.Bb(null);this.Jz=this.Jz-1;if(!!Aa.AJ)Aa.AJ.
Ai=null;else this.B$=null;this.Ca=Aa.AJ;Aa.AJ=null;Aa.Ab=null;Aa.Ex=null;if(this.
OE<this.Ai5){if(!!this.HF)this.HF.AJ=Aa;Aa.Ai=this.HF;this.HF=Aa;this.OE++;}return Aa;
},AzQ:function(){var B;var Aa=this.HF;var AdK=this.Lt;var Ad3=++this.Jz;if(this.
N8){if(Ad3<0)Ad3=this.A0-(-Ad3%this.A0);if(Ad3>0)Ad3=Ad3%this.A0;}while(!!Aa&&(((
B=Aa)?B.__proto__:null)!==AdK))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!
Aa.AJ)Aa.AJ.Ai=Aa.Ai;if(this.HF===Aa)this.HF=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OE--;
}else{Aa=(C.Ck.isPrototypeOf(B=A._NewObject(AdK,0))?B:null);Aa.A1(0x1D);if(!!this.
OE)this.Ai5++;}this.UU=this.GT;this.G8=Ad3;this.Ac7=[(B=this.M)[2]-B[0],this.UU];
this.Ck=Aa;(B=this.Ho)?B[1].call(B[0],this):null;this.Ck=null;this.G8=-1;if(!!this.
Ca)this.Ca.Ai=Aa;Aa.Ab=this;Aa.AJ=this.Ca;this.Ca=Aa;if(!this.B$)this.B$=Aa;if(Ad3===
this.Gw)this.Bb(Aa);return Aa;},AdZ:function(){var Aa=this.B$;if(!Aa)return null;
if(Aa===this.AW)this.Bb(null);this.Hv=this.Hv+1;if(!!Aa.Ai)Aa.Ai.AJ=null;else this.
Ca=null;this.B$=Aa.Ai;Aa.Ai=null;Aa.Ab=null;Aa.Ex=null;if(this.OE<this.Ai5){if(!
!this.HF)this.HF.AJ=Aa;Aa.Ai=this.HF;this.HF=Aa;this.OE++;}return Aa;},AzP:function(
){var B;var Aa=this.HF;var AdK=this.Lt;var Ng=--this.Hv;if(this.N8){if(Ng<0)Ng=this.
A0-(-Ng%this.A0);if(Ng>0)Ng=Ng%this.A0;}while(!!Aa&&(((B=Aa)?B.__proto__:null)!==
AdK))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!Aa.AJ)Aa.AJ.Ai=Aa.Ai;if(this.
HF===Aa)this.HF=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OE--;}else{Aa=(C.Ck.isPrototypeOf(
B=A._NewObject(AdK,0))?B:null);Aa.A1(0x1D);if(!!this.OE)this.Ai5++;}this.UU=this.
GT;this.G8=Ng;this.Ac7=[(B=this.M)[2]-B[0],this.UU];this.Ck=Aa;(B=this.Ho)?B[1].
call(B[0],this):null;this.Ck=null;this.G8=-1;if(!!this.B$)this.B$.AJ=Aa;Aa.Ab=this;
Aa.Ai=this.B$;this.B$=Aa;if(!this.Ca)this.Ca=Aa;if(Ng===this.Gw)this.Bb(Aa);return Aa;
},Aql:function(G){var B;this.BZ.Q=null;this.BZ.QP=null;this.BZ=null;(B=this.NT)?
B[1].call(B[0],this):null;},BCA:function(G){this.Gi(this.Xb.DI[1]);},BCB:function(
G){var B;if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.BZ.QP=null;this.BZ=
null;}if(!this.N8){var AE=this.Arx(0,this.A0-1);var AgH=this.M.slice(0,2);AE=A.abP(
AE,AE[1]-this.O_);if(AE[0]>AgH[0])AE=[].concat(AgH[0],AE.slice(1,4));if(AE[1]>AgH[
1])AE=A.abP(AE,AgH[1]);var FA=AE[1]-this.M[1];var A3R=((B=this.M)[3]-B[1])-(AE[3
]-AE[1]);if(A3R>0)A3R=0;this.Xb.DI=[0,this.Bs];this.Xb.Gs=[0,(this.Bs+A3R)-FA];this.
Xb.Gf=[0,this.Bs-FA];}else{var FA=32000-(32000%this.GT);this.Xb.DI=[0,this.Bs];this.
Xb.Gs=[0,this.Bs-FA];this.Xb.Gf=[0,this.Bs+FA];}},ATW:function(E){var B;if(this.
N8===E)return;this.N8=E;while(!!this.AdZ());this.An();this.Bj([0,0,(B=this.M)[2]-
B[0],B[3]-B[1]]);},AxF:function(E){if(E===this.Xb)return;if(!!E&&!!E.AuK){A.ab5(
"%s%*%s",Ou,E,RF);throw new Error(Xt);}if(!!this.Xb){this.Xb.ALp=null;this.Xb.AuK=
null;}this.Xb=E;if(!!E){E.ALp=[this,this.BCB];E.AuK=[this,this.BCA];}},Gi:function(
E){var B;if(this.N8&&(this.A0>0)){var HH=this.Jx(this.A0,3);if(E<0)E=HH-(-E%HH);
if(E>0)E=E%HH;if(E>0)E=E-HH;}if(E===this.Bs)return;this.Bs=E;this.An();this.Bj([
0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},GX:function(E){if(E<0)E=-1;if(E===this.Gw)return;
this.Gw=E;this.An();},A$t:function(E){var B;if(E<0)E=0;if(E===this.O_)return;this.
O_=E;if(!this.N8){this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);}},Afp:function(
E){var B;if(E<1)E=1;if(E===this.GT)return;this.GT=E;while(!!this.AdZ());this.An(
);this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},JH:function(E){var B;if(E<0)E=0;
if(E===this.A0)return;var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(!this.N8){if(
E>this.A0){AE=[].concat(AE.slice(0,3),(this.O_+this.Bs)+this.Jx(E,3));AE=A.abP(AE
,(this.O_+this.Bs)+this.Jx(this.A0,3));}else{AE=A.abP(AE,(this.O_+this.Bs)+this.
Jx(E,3));AE=[].concat(AE.slice(0,3),(this.O_+this.Bs)+this.Jx(this.A0,3));}}else
while(!!this.AdZ());this.A0=E;this.An();this.Bj(AE);},Oh:function(E){var B;if(E===
this.Lt)return;this.Lt=E;while(!!this.AdZ());this.HF=null;this.OE=0;this.An();this.
Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},BkC:function(Hb){if(this.Aux)return null;
if((Hb<0)||(Hb>=this.A0))return null;if(!this.N8){if((Hb<this.Hv)||(Hb>this.Jz))
return null;var X=this.B$;while(Hb>this.Hv){X=X.Ai;Hb=Hb-1;}return X;}else{var Ng=
this.Hv;if(Ng<0)Ng=this.A0-(-Ng%this.A0);if(Ng>0)Ng=Ng%this.A0;var X=this.B$;while(
!!X){if((Ng%this.A0)===Hb)return X;X=X.Ai;Ng=Ng+1;}return null;}},ACf:function(Adi
,E$){var B;if(this.N8){(E$)?E$[1].call(E$[0],this):null;return;}var AKT=this.Bs;
var Bes=((((B=this.M)[3]-B[1])-this.Bs)-this.O_)-this.Jx(this.A0,3);var Br=0;if(
AKT>0)Br=-AKT;else if(Bes>0)Br=Bes;if((Br>0)&&(Br>-AKT))Br=-AKT;if(!Br){(E$)?E$[
1].call(E$[0],this):null;return;}if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;
this.BZ.QP=null;this.NT=null;}this.BZ=Adi;if(!this.BZ){this.Gi(this.Bs+Br);(E$)?
E$[1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HS(1);this.BZ.Q=[this
,this.AnV,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=this.Bs+Br;this.BZ.QP=[this,this.
Aql];this.BZ.Aft(false);this.BZ.Aq(true);this.NT=E$;}},HM:function(Hb,Adm,Adi,E$
){var B;if((Hb<0)||(Hb>=this.A0))return;var Az=this.Arx(Hb,Hb);var Bf=this.M;var
L3=A.lb(Az,Bf);if((!Adm&&!((L3[0]>=L3[2])||(L3[1]>=L3[3])))||(Adm&&A.aaY(L3,Az))
){(E$)?E$[1].call(E$[0],this):null;return;}var Br=0;if(Az[3]>Bf[3])Br=Az[3]-Bf[3
];if(Br>(Az[1]-Bf[1]))Br=Az[1]-Bf[1];if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;
this.BZ.QP=null;this.NT=null;}this.BZ=Adi;if(!this.BZ){this.Gi(this.Bs-Br);(E$)?
E$[1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HS(1);this.BZ.Q=[this
,this.AnV,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=this.Bs-Br;this.BZ.QP=[this,this.
Aql];this.BZ.Aft(false);this.BZ.Aq(true);this.NT=E$;}},Bku:function(){return BC;
},APw:function(){if((this.O_<=0)||this.N8)return BC;var AE=this.M;AE=A.abP(AE,AE[
1]+this.Bs);AE=[].concat(AE.slice(0,3),AE[1]+this.O_);return AE;},A7T:function(Fl
){if(((this.A0<=0)||(Fl[0]<this.M[0]))||(Fl[0]>=this.M[2]))return-1;Fl=A.abe(Fl,
this.M.slice(0,2));if(!this.N8){var Aa=(Fl[1]-this.Bs)-this.O_;if(Aa>0)Aa=this.Amz(
Aa,0);if((Aa<0)||(Aa>=this.A0))return-1;return Aa;}var Aa=Fl[1]-this.Bs;if(Aa>0)
Aa=this.Amz(Aa,0);if(Aa<0)Aa=this.Amz(Aa,0)-1;if(Aa<0)Aa=this.A0-(-Aa%this.A0);if(
Aa>0)Aa=Aa%this.A0;return Aa;},Arx:function(Kf,Mj){if(Kf<0)Kf=0;if(Mj>=this.A0)Mj=
this.A0-1;if(Kf>Mj)return BC;var AE=this.M;var Br=this.Bs;if(this.N8){var HH=this.
Jx(this.A0,3);if(Br<0)Br=HH-(-Br%HH);if(Br>0)Br=Br%HH;if(Br>0)Br=Br-HH;}else Br=
Br+this.O_;AE=[].concat(AE.slice(0,3),(AE[1]+Br)+this.Jx(Mj+1,0));AE=A.abP(AE,(AE[
1]+Br)+this.Jx(Kf,0));return AE;},Ab3:function(Kf,Mj){var B;if(Kf<0)Kf=0;if(Kf>Mj
)return;if(this.TE>this.TF){this.TE=Kf;this.TF=Mj;}else{if(Kf<this.TE)this.TE=Kf;
if(Mj>this.TF)this.TF=Mj;}var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(!this.N8){
AE=A.abP(AE,(this.O_+this.Bs)+this.Jx(Kf,0));AE=[].concat(AE.slice(0,3),(this.O_+
this.Bs)+this.Jx(Mj+1,0));}else if((this.Jx(this.A0-1,3)>=(AE[3]-AE[1]))&&((AE[3
]-AE[1])>0)){var Br=this.Bs;var HH=this.Jx(this.A0,3);if(Br<0)Br=HH-(-Br%HH);if(
Br>0)Br=Br%HH;if(Br>0)Br=Br-HH;AE=A.abP(AE,Br+this.Jx(Kf,0));AE=[].concat(AE.slice(
0,3),Br+this.Jx(Mj+1,0));}this.An();this.Bj(AE);},AnV:function(){return this.Bs;
},_Init:function(aArg){C.P._Init.call(this,aArg);this.__proto__=C.CO;this.H(Xu);
this.Lt=A.acg.Text;},_Mark:function(D){var B;C.P._Mark.call(this,D);if((B=this.HF
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.BZ)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ck)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Xb)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.NT)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Eq)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ho)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::VerticalList"};C.DC={HF:null
,BZ:null,Ck:null,NT:null,Ho:null,TF:-1,TE:0,Jz:-1,Hv:0,Ai5:8,OE:0,S_:0,Ac7:A.wf,
G8:-1,Bs:0,Gw:-1,Ww:24,A0:0,Lt:null,Aux:false,AVW:function(ID,Ow,XB,Ty,Tz,Aiu,Pv
,RL,LP,LN,LO){throw new Error(Vg);},Arj:function(ID,Aiu,Pv,RL,LP,LN,LO){throw new
Error(Xv);},Ak9:function(ID,Ow,XB,Ty,Tz,Pv,RL,LP,LN,LO){throw new Error(Aat);},DispatchEvent:
function(CP){var B;var result=null;if(((this.Gw>=0)&&(this.Gw<this.A0))&&!this.AW
){this.G8=this.Gw;this.Ck=(C.Ck.isPrototypeOf(B=A._NewObject(this.Lt,0))?B:null);
if(!!this.Ca)this.Ca.Ai=this.Ck;else this.B$=this.Ck;this.Ck.AJ=this.Ca;this.Ca=
this.Ck;this.Ck.Ab=this;this.Ac7=[this.S_,(B=this.M)[3]-B[1]];(B=this.Ho)?B[1].call(
B[0],this):null;var B2=(C.P.isPrototypeOf(B=this.Ck)?B:null);if(!!B2)result=B2.DispatchEvent(
CP);else result=this.Ck.G6(CP);if(!!this.Ck.AJ)this.Ck.AJ.Ai=null;else this.B$=null;
this.Ca=this.Ck.AJ;this.Ck.AJ=null;this.Ck.Ab=null;this.Ck=null;}if(!result)result=
C.P.DispatchEvent.call(this,CP);return result;},Aj:function(Ae){var B;if(!this.Lt
)return;this.Aux=true;var FY=this.Amz(0-this.Bs,1);var G3=this.Amz((((B=this.M)[
2]-B[0])-this.Bs)-1,2);var CC=G3-FY;if(CC<1)CC=1;var AiH=(CC/2)|0;var AiI=(CC/3)|
0;if(!AiH)AiH=1;if(!AiI)AiI=1;if(FY<this.Hv){FY=FY-AiH;G3=G3+AiI;}else if(G3>this.
Jz){FY=FY-AiI;G3=G3+AiH;}else{FY=this.Hv;G3=this.Jz;}if(FY>=this.A0){FY=0;G3=-1;
}else if(G3<0){FY=0;G3=-1;}if(G3>=this.A0)G3=this.A0-1;if(FY<0)FY=0;var Ajk=this.
Hv;var Ajl=this.Jz;var Ap_=0;var Ap$=-1;if(FY>Ajk)Ajk=FY;if(G3<Ajl)Ajl=G3;if(Ajk<=
Ajl){while((this.Jz<G3)&&(this.Hv<Ajk)){this.AdZ();this.AzQ();}while((this.Hv>FY
)&&(this.Jz>Ajl)){this.ABx();this.AzP();}}else{this.Jz=(this.Jz-this.Hv)+FY;this.
Hv=FY;Ap_=this.Hv;Ap$=this.Jz;}while(this.Hv<FY)this.AdZ();while(this.Jz>G3)this.
ABx();while(this.Hv>FY)this.AzP();while(this.Jz<G3)this.AzQ();var Aa=this.B$;var
inx=this.Hv;var pos=[this.Bs+this.Jx(inx,0),0];var B0=(B=this.M)[2]-B[0];var Al_=
null;var BhJ=(B=this.M)[3]-B[1];while(!!Aa){var IL=inx;var Ad0=((IL>=this.TE)&&(
IL<=this.TF))||((inx>=Ap_)&&(inx<=Ap$));var ApQ=Aa.GetExtent();var Br=A.abe(pos,
ApQ.slice(0,2));if(Ad0)this.S_=this.Ww;else this.S_=ApQ[2]-ApQ[0];var A3y=pos[0];
var A3z=pos[0]+this.S_;if(!A.aaX(Br,Cg))Aa.AnK(Br,true);if((Ad0&&(A3y<B0))&&(A3z>
0)){this.Ck=Aa;this.G8=IL;this.Ac7=[this.S_,BhJ];(B=this.Ho)?B[1].call(B[0],this
):null;}Aa=Aa.Ai;inx+=1;pos=[pos[0]+this.S_,pos[1]];}inx=this.Hv;Aa=this.B$;pos=[
this.Bs+this.Jx(inx,0),0];while(!!Aa){var IL=inx;var Ad0=((IL>=this.TE)&&(IL<=this.
TF))||((inx>=Ap_)&&(inx<=Ap$));if(Ad0)this.S_=this.Ww;else this.S_=(B=Aa.GetExtent(
))[2]-B[0];var A3y=pos[0];var A3z=pos[0]+this.S_;if(Ad0&&!((A3y<B0)&&(A3z>0))){this.
Ck=Aa;this.G8=IL;this.Ac7=[this.S_,BhJ];(B=this.Ho)?B[1].call(B[0],this):null;}if(
IL===this.Gw)Al_=Aa;Aa=Aa.Ai;inx+=1;pos=[pos[0]+this.S_,pos[1]];}this.TE=0;this.
TF=-1;this.Ck=null;this.G8=-1;this.Bb(Al_);this.Aux=false;},Q1:function(Ah,GD,aFilter
){return null;},Arq:function(Ah,aFilter){return null;},Ua:function(Ah,aFilter){return null;
},ADo:function(Ah,aFilter){return null;},De:function(aFilter){return BC;},N9:function(
KP,FV,LP,LN,LO){throw new Error(Xw);},AhZ:function(Ah,Kg){throw new Error(Xx);},
ZW:function(Ah){throw new Error(Ts);},Iz:function(Ah,QA){throw new Error(RG);},HT:
function(Ah){throw new Error(Tt);},AMP:function(Ah,Kg){throw new Error(Aau);},J:
function(Ah,QA){throw new Error(Tu);},Jx:function(Hb,A1M){return Hb*this.Ww;},Amz:
function(Fl,A1M){return(Fl/this.Ww)|0;},ABx:function(){var Aa=this.Ca;if(!Aa)return null;
if(Aa===this.AW)this.Bb(null);this.Jz=this.Jz-1;if(!!Aa.AJ)Aa.AJ.Ai=null;else this.
B$=null;this.Ca=Aa.AJ;Aa.AJ=null;Aa.Ab=null;Aa.Ex=null;if(this.OE<this.Ai5){if(!
!this.HF)this.HF.AJ=Aa;Aa.Ai=this.HF;this.HF=Aa;this.OE++;}return Aa;},AzQ:function(
){var B;var Aa=this.HF;var AdK=this.Lt;var Ad3=++this.Jz;while(!!Aa&&(((B=Aa)?B.
__proto__:null)!==AdK))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!Aa.AJ)Aa.
AJ.Ai=Aa.Ai;if(this.HF===Aa)this.HF=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OE--;}else{
Aa=(C.Ck.isPrototypeOf(B=A._NewObject(AdK,0))?B:null);Aa.A1(0x1D);if(!!this.OE)this.
Ai5++;}this.S_=this.Ww;this.G8=Ad3;this.Ac7=[this.S_,(B=this.M)[3]-B[1]];this.Ck=
Aa;(B=this.Ho)?B[1].call(B[0],this):null;this.Ck=null;this.G8=-1;if(!!this.Ca)this.
Ca.Ai=Aa;Aa.Ab=this;Aa.AJ=this.Ca;this.Ca=Aa;if(!this.B$)this.B$=Aa;if(Ad3===this.
Gw)this.Bb(Aa);return Aa;},AdZ:function(){var Aa=this.B$;if(!Aa)return null;if(Aa===
this.AW)this.Bb(null);this.Hv=this.Hv+1;if(!!Aa.Ai)Aa.Ai.AJ=null;else this.Ca=null;
this.B$=Aa.Ai;Aa.Ai=null;Aa.Ab=null;Aa.Ex=null;if(this.OE<this.Ai5){if(!!this.HF
)this.HF.AJ=Aa;Aa.Ai=this.HF;this.HF=Aa;this.OE++;}return Aa;},AzP:function(){var
B;var Aa=this.HF;var AdK=this.Lt;var Ng=--this.Hv;while(!!Aa&&(((B=Aa)?B.__proto__:
null)!==AdK))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!Aa.AJ)Aa.AJ.Ai=Aa.
Ai;if(this.HF===Aa)this.HF=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OE--;}else{Aa=(C.Ck.
isPrototypeOf(B=A._NewObject(AdK,0))?B:null);Aa.A1(0x1D);if(!!this.OE)this.Ai5++;
}this.S_=this.Ww;this.G8=Ng;this.Ac7=[this.S_,(B=this.M)[3]-B[1]];this.Ck=Aa;(B=
this.Ho)?B[1].call(B[0],this):null;this.Ck=null;this.G8=-1;if(!!this.B$)this.B$.
AJ=Aa;Aa.Ab=this;Aa.Ai=this.B$;this.B$=Aa;if(!this.Ca)this.Ca=Aa;if(Ng===this.Gw
)this.Bb(Aa);return Aa;},Aql:function(G){var B;this.BZ.Q=null;this.BZ.QP=null;this.
BZ=null;(B=this.NT)?B[1].call(B[0],this):null;},Gi:function(E){var B;if(E===this.
Bs)return;this.Bs=E;this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},GX:function(
E){if(E<0)E=-1;if(E===this.Gw)return;this.Gw=E;this.An();},AFV:function(E){var B;
if(E<1)E=1;if(E===this.Ww)return;this.Ww=E;while(!!this.AdZ());this.An();this.Bj([
0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},JH:function(E){var B;if(E<0)E=0;if(E===this.
A0)return;var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(E>this.A0){AE=[].concat(this.
Bs+this.Jx(this.A0,3),AE.slice(1,4));AE=A.abN(AE,this.Bs+this.Jx(E,3));}else{AE=
A.abN(AE,this.Bs+this.Jx(this.A0,3));AE=[].concat(this.Bs+this.Jx(E,3),AE.slice(
1,4));}this.A0=E;this.An();this.Bj(AE);},Oh:function(E){var B;if(E===this.Lt)return;
this.Lt=E;while(!!this.AdZ());this.HF=null;this.OE=0;this.An();this.Bj([0,0,(B=this.
M)[2]-B[0],B[3]-B[1]]);},Bqx:function(Bzf,Bzg){if(!this.BZ)return;if(Bzf)this.Gi(
this.BZ.B5);var A5v=this.NT;this.BZ.Aq(false);this.BZ.Q=null;this.BZ.QP=null;this.
NT=null;this.BZ=null;if(Bzg)(A5v)?A5v[1].call(A5v[0],this):null;},Bk3:function(){
return!!this.BZ;},HM:function(Hb,Adm,Adi,E$){var B;if((Hb<0)||(Hb>=this.A0))return;
var Az=this.Arx(Hb,Hb);var Bf=this.M;var L3=A.lb(Az,Bf);if((!Adm&&!((L3[0]>=L3[2
])||(L3[1]>=L3[3])))||(Adm&&A.aaY(L3,Az))){(E$)?E$[1].call(E$[0],this):null;return;
}var Br=0;if(Az[2]>Bf[2])Br=Az[2]-Bf[2];if(Br>(Az[0]-Bf[0]))Br=Az[0]-Bf[0];if(!!
this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.BZ.QP=null;this.NT=null;}this.BZ=
Adi;if(!this.BZ){this.Gi(this.Bs-Br);(E$)?E$[1].call(E$[0],this):null;}else{this.
BZ.Aq(false);this.BZ.HS(1);this.BZ.Q=[this,this.AnV,this.Gi];this.BZ.Cy=this.Bs;
this.BZ.B5=this.Bs-Br;this.BZ.QP=[this,this.Aql];this.BZ.Aft(false);this.BZ.Aq(true
);this.NT=E$;}},Arx:function(Kf,Mj){if(Kf<0)Kf=0;if(Mj>=this.A0)Mj=this.A0-1;if(
Kf>Mj)return BC;var AE=this.M;var Br=this.Bs;AE=A.abN(AE,(AE[0]+Br)+this.Jx(Mj+1
,0));AE=[].concat((AE[0]+Br)+this.Jx(Kf,0),AE.slice(1,4));return AE;},Ab3:function(
Kf,Mj){var B;if(Kf<0)Kf=0;if(Kf>Mj)return;if(this.TE>this.TF){this.TE=Kf;this.TF=
Mj;}else{if(Kf<this.TE)this.TE=Kf;if(Mj>this.TF)this.TF=Mj;}var AE=[0,0,(B=this.
M)[2]-B[0],B[3]-B[1]];AE=[].concat(this.Bs+this.Jx(Kf,0),AE.slice(1,4));AE=A.abN(
AE,this.Bs+this.Jx(Mj+1,0));this.An();this.Bj(AE);},AnV:function(){return this.Bs;
},_Init:function(aArg){C.P._Init.call(this,aArg);this.__proto__=C.DC;this.H(Xu);
this.Lt=A.acg.Text;},_Mark:function(D){var B;C.P._Mark.call(this,D);if((B=this.HF
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.BZ)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ck)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.NT)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ho)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);},_className:"Core::HorizontalList"};C.Bn={AS9:null,AFl:null,AwE:null,D3:null,
Ly:null,BI:null,ALO:0,Bq:0,IU:0,Bp:0,Op:0,JC:0,DI:A.wf,N$:A.wf,H7:A.wf,Ax6:8,AfA:
0,A8M:1,Down:false,YY:false,N2:false,A20:false,AAO:0,Kx:function(C2,aClip,aOffset
,Cl,aBlend){},G6:function(CP){var B;var BQ=(C.Aey.isPrototypeOf(CP)?CP:null);var
D7=(C.Arl.isPrototypeOf(CP)?CP:null);var AK3=this.YY;var Aa6;var VA;var ABS;var Nd;
var Az_;if(!BQ&&!D7)return null;Aa6=(!!BQ&&BQ.Down)&&!BQ.JC;VA=(!!BQ&&BQ.Down)&&(
BQ.JC>0);ABS=(!!BQ&&BQ.Down)&&(BQ.JC>this.AAO);Nd=!!BQ&&!BQ.Down;Az_=!!D7;if(Aa6
)this.AAO=((B=(BQ.N2?0:50))&0x80)?B|0xFFFFFF00:B&0xFF;if((((this.AfA&0x20)===0x20
)&&(this.Bq>0))&&(this.Bq<33554432)){var IJ=(C.Avw.isPrototypeOf(CP)?CP:null);if(((
!!IJ&&IJ.Down)&&(IJ.Aym!==this))&&A.wa(this.GetExtent(),this.Ab.A8H(IJ.L_))){this.
ALO=0x20;this.Bq=this.Bq|67108864;return null;}}if(Aa6){var Aqf=0;var AdF;this.Bq=
this.Bq|(1<<BQ.IU);for(AdF=this.Bq&4095;AdF>0;AdF=AdF>>1)if(!!(AdF&1))Aqf=Aqf+1;
if(Aqf===1)this.Bq=(this.Bq|16777216)|(4096<<BQ.IU);}if(Nd&&(this.Bq<16777216)){
var IO=this.Iu();var JQ=null;if(!!IO){var A5m=(!!this.AJ?this.AJ:this.Ab);var A2O=(
!!IO.JR?IO.JR.C4:null);JQ=IO.YA(A.abh(Aav,BQ.L_),BQ.IU,BQ.Op,A2O,A5m,0x0);}if(!!
JQ){var O;for(O=0;O<10;O++)if(!!(this.Bq&(1<<O)))JQ.Ck.G6(A._NewObject(C.Aey,0).
InitializeDown(O,BQ.H7,BQ.Op,Cg,true,BQ.L_));for(O=0;O<10;O++)if(!!(this.Bq&(1<<
O)))JQ.Ck.G6(A._NewObject(C.Aey,0).InitializeUp(O,BQ.H7,BQ.H7,0,BQ.Op,Cg,false,BQ.
L_,BQ.L_));}}if(Nd)this.Bq=(this.Bq&~(1<<BQ.IU))|33554432;if(ABS&&(this.Bq<16777216
))this.Bq=this.Bq|67108864;if(Nd&&BQ.N2)this.Bq=this.Bq|67108864;if(Nd&&!(this.Bq&
4095))this.ALO=0x0;if(Nd&&!(this.Bq&16777215))this.Bq=0;if(VA&&(this.Bq>=67108864
)){var IO=this.Iu();if(!!IO)IO.AVi(null,null,this,this.ALO);}if((VA&&!!(this.Bq&
16777216))&&!!(this.Bq&33554432)){VA=false;Nd=true;}if(!!BQ&&!(this.Bq&(4096<<BQ.
IU)))return this;if(!!D7&&!(this.Bq&(4096<<D7.IU)))return this;if(Nd&&!(this.Bq&
16777216))return this;if(((Aa6||Az_)||VA)&&((this.Bq<16777216)||(this.Bq>=33554432
)))return this;if(Nd)this.Bq=this.Bq&3758100479;if(Nd&&!(this.Bq&16777215))this.
Bq=0;if(!!BQ){this.Down=Aa6||VA;this.YY=this.AR2(BQ.H7);this.N$=BQ.N$;this.H7=BQ.
H7;this.DI=Cg;this.JC=BQ.JC;this.Op=BQ.Op;this.N2=BQ.N2;this.IU=BQ.IU;this.Bp=BQ.
Bp;if(BQ.Down&&!BQ.JC)AK3=false;}if(!!D7){this.Down=true;this.YY=this.AR2(D7.H7);
this.N$=D7.N$;this.H7=D7.H7;this.DI=D7.DI;this.JC=D7.JC;this.Op=D7.Op;this.IU=D7.
IU;this.N2=false;this.Bp=D7.Bp;}var A2U=this.Down;if(!!D7)(B=this.AS9)?B[1].call(
B[0],this):null;if((!!BQ&&this.Down)&&!this.JC)(B=this.BI)?B[1].call(B[0],this):
null;if((!!BQ&&this.Down)&&(this.JC>0))(B=this.D3)?B[1].call(B[0],this):null;if((
this.Down&&this.YY)&&!AK3){this.A20=true;(B=this.AwE)?B[1].call(B[0],this):null;
}if(this.A20&&(((A2U&&!this.YY)&&AK3)||((!A2U&&this.YY)&&AK3))){this.A20=false;(
B=this.AFl)?B[1].call(B[0],this):null;}if(!!BQ&&!A2U)(B=this.Ly)?B[1].call(B[0],
this):null;if(!!this.AfA){var AdY=0x0;if(((((this.AfA&0x10)===0x10)&&!!BQ)&&BQ.Down
)&&(BQ.JC>=1000))AdY=0x10;if((((this.AfA&0x1)===0x1)&&!!D7)&&((D7.L_[1]-D7.Ahn[1
])<=-this.Ax6))AdY=0x1;if((((this.AfA&0x2)===0x2)&&!!D7)&&((D7.L_[1]-D7.Ahn[1])>=
this.Ax6))AdY=0x2;if((((this.AfA&0x4)===0x4)&&!!D7)&&((D7.L_[0]-D7.Ahn[0])<=-this.
Ax6))AdY=0x4;if((((this.AfA&0x8)===0x8)&&!!D7)&&((D7.L_[0]-D7.Ahn[0])>=this.Ax6)
)AdY=0x8;if(!!AdY){var IO=this.Iu();if(!!IO){this.ALO=AdY;IO.AVi(null,this,this,
AdY);}}}return this;},YA:function(Dd,BJ,Ox,AaG,Adp,Ado){var B;if(!!AaG&&(AaG!==this
))return null;if((Ox<1)||(Ox>this.A8M))return null;if(this.Bq>=33554432)return null;
if((this.Bq>=16777216)&&!(this.Bq&(4096<<BJ)))return null;if(!!(Ado&this.AfA))return null;
if(this.BkG()){var Az=A.lb(Dd,this.GetExtent());if(!((Az[0]>=Az[2])||(Az[1]>=Az[
3]))){var QD=A.aaI(Dd);var FA=Cg;if(QD[0]<Az[0])FA=[Az[0]-QD[0],FA[1]];if(QD[0]>=
Az[2])FA=[(Az[2]-QD[0])-1,FA[1]];if(QD[1]<Az[1])FA=[FA[0],Az[1]-QD[1]];if(QD[1]>=
Az[3])FA=[FA[0],(Az[3]-QD[1])-1];return A._NewObject(C.Avx,0).Initialize(this,FA
);}}else{var HG=A.abi(9,A.wf,null);var O;HG.Set(0,A.aaI(Dd));HG.Set(1,HG.Get(0));
HG.Set(2,HG.Get(0));HG.Set(3,HG.Get(0));HG.Set(4,HG.Get(0));HG.Set(1,[Dd[0],HG.Get(
1)[1]]);HG.Set(2,[HG.Get(2)[0],Dd[1]]);HG.Set(3,[Dd[2],HG.Get(3)[1]]);HG.Set(4,[
HG.Get(4)[0],Dd[3]]);HG.Set(5,Dd.slice(0,2));HG.Set(6,[Dd[2],Dd[1]]);HG.Set(7,[Dd[
0],Dd[3]]);HG.Set(8,Dd.slice(2,4));for(O=0;O<9;O=O+1)if(this.AR2(HG.Get(O)))return A.
_NewObject(C.Avx,0).Initialize(this,A.abe(HG.Get(O),HG.Get(0)));}return null;},BoM:
function(E){if(E<1)E=1;this.Ax6=E;},AF4:function(E){if(E<1)E=1;this.A8M=E;},Aq:function(
E){if(E)this.Ct(0x100000,0x0);else this.Ct(0x0,0x100000);},_Init:function(aArg){
C.ZU._Init.call(this,aArg);this.__proto__=C.Bn;this.U=0x10011B;},_Mark:function(
D){var B;C.ZU._Mark.call(this,D);if((B=this.AS9)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AFl)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AwE
)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.D3)&&((B=B[0])._cycle!=D)
)B._Mark(B._cycle=D);if((B=this.Ly)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.BI)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::SimpleTouchHandler"
};C.If={timer:null,ALp:null,AuK:null,AGE:null,ZE:null,S7:null,Bq:0,AJ2:0,AdI:5000
,Aqz:0,AK2:A.wf,ApN:0,Agc:0,E2:0,AmK:0,AuY:0,ApM:0,Agb:0,E1:0,AmJ:0,AmH:0,N$:A.wf
,A65:A.wf,Gf:A.wf,Gs:A.wf,DI:A.wf,Xd:A.wf,A7G:0.5,Bal:true,AHj:true,Z6:false,XZ:
false,X0:false,Apv:false,AAO:0,Kx:function(C2,aClip,aOffset,Cl,aBlend){},G6:function(
CP){var B;var BQ=(C.Aey.isPrototypeOf(CP)?CP:null);var D7=(C.Arl.isPrototypeOf(CP
)?CP:null);var IJ=(C.Avw.isPrototypeOf(CP)?CP:null);var Aa6;var VA;var ABS;var Nd;
var Az_;Aa6=(!!BQ&&BQ.Down)&&!BQ.JC;VA=(!!BQ&&BQ.Down)&&(BQ.JC>0);ABS=(!!BQ&&BQ.
Down)&&(BQ.JC>this.AAO);Nd=!!BQ&&!BQ.Down;Az_=!!D7;if(Aa6)this.AAO=((B=(BQ.N2?0:
50))&0x80)?B|0xFFFFFF00:B&0xFF;if(Aa6){var Aqf=0;var AdF;this.Bq=this.Bq|(1<<BQ.
IU);for(AdF=this.Bq&4095;AdF>0;AdF=AdF>>1)if(!!(AdF&1))Aqf=Aqf+1;if(Aqf===1)this.
Bq=(this.Bq|16777216)|(4096<<BQ.IU);}if(Nd&&(this.Bq<16777216)){var IO=this.Iu();
var JQ=null;if(!!IO){var A5m=(!!this.AJ?this.AJ:this.Ab);var A2O=(!!IO.JR?IO.JR.
C4:null);JQ=IO.YA(A.abh(Aav,BQ.L_),BQ.IU,BQ.Op,A2O,A5m,0x0);}if(!!JQ){var O;for(
O=0;O<10;O++)if(!!(this.Bq&(1<<O)))JQ.Ck.G6(A._NewObject(C.Aey,0).InitializeDown(
O,BQ.H7,BQ.Op,Cg,true,BQ.L_));for(O=0;O<10;O++)if(!!(this.Bq&(1<<O)))JQ.Ck.G6(A.
_NewObject(C.Aey,0).InitializeUp(O,BQ.H7,BQ.H7,0,BQ.Op,Cg,false,BQ.L_,BQ.L_));}}
if(Nd)this.Bq=(this.Bq&~(1<<BQ.IU))|33554432;if(ABS&&(this.Bq<16777216))this.Bq=
this.Bq|67108864;if(Nd&&BQ.N2)this.Bq=this.Bq|67108864;if(Nd&&!(this.Bq&16777215
))this.Bq=0;if(VA&&(this.Bq>=67108864)){var IO=this.Iu();if(!!IO)IO.AVi(null,null
,this,0x0);}if((VA&&!!(this.Bq&16777216))&&!!(this.Bq&33554432)){VA=false;Nd=true;
}if(!!BQ&&!(this.Bq&(4096<<BQ.IU)))return this;if(!!D7&&!(this.Bq&(4096<<D7.IU))
)return this;if(Nd&&!(this.Bq&16777216))return this;if(((Aa6||Az_)||VA)&&((this.
Bq<16777216)||(this.Bq>=33554432)))return this;if(Nd)this.Bq=this.Bq&3758100479;
if(Nd&&!(this.Bq&16777215))this.Bq=0;if(!!IJ&&(IJ.Aym===this))return null;if((!!
IJ&&IJ.Down)&&(this.Apv||!this.Z6))return null;if((!!IJ&&IJ.Down)&&!A.wa(this.M,
this.Ab.A8H(IJ.L_)))return null;if((!!IJ&&!IJ.Down)&&(!this.Apv||(this.AJ2!==IJ.
IU)))return null;if((!BQ&&!D7)&&!IJ)return null;if(!!BQ){this.Apv=Aa6||VA;this.AJ2=
BQ.IU;this.N$=BQ.N$;}if(!!D7)this.AJ2=D7.IU;if(!!IJ){this.Apv=IJ.Down;this.AJ2=IJ.
IU;}if(!!IJ&&IJ.Down){this.A5n();this.E1=(((IJ.Bp-this.AmH)*0.001)*this.Agb)+this.
E1;this.E2=(((IJ.Bp-this.AuY)*0.001)*this.Agc)+this.E2;if(this.XZ)this.E1=0;if(this.
X0)this.E2=0;this.Agb=0;this.Agc=0;this.XZ=false;this.X0=false;this.AK2=this.DI;
this.Aqz=IJ.Bp;return this;}if(Aa6){this.A5n();this.E1=(((BQ.Bp-this.AmH)*0.001)
*this.Agb)+this.E1;this.E2=(((BQ.Bp-this.AuY)*0.001)*this.Agc)+this.E2;if(this.XZ||
!this.Z6)this.E1=0;if(this.X0||!this.Z6)this.E2=0;this.Agb=0;this.Agc=0;this.XZ=
false;this.X0=false;if(!this.Z6){this.Z6=true;(B=this.S7)?B[1].call(B[0],this):null;(
B=this.ALp)?B[1].call(B[0],this):null;}this.AK2=this.DI;this.Aqz=BQ.Bp;}if(!!D7){
var Hd=A.abe(D7.H7,D7.N$);var CE=this.DI;if(this.AHj)CE=[this.AK2[0]+Hd[0],CE[1]
];CE=[CE[0],this.AK2[1]+Hd[1]];if(this.Bal){if(CE[0]<this.Gs[0])CE=[this.Gs[0]+(((
CE[0]-this.Gs[0])/2)|0),CE[1]];else if(CE[0]>this.Gf[0])CE=[this.Gf[0]+(((CE[0]-
this.Gf[0])/2)|0),CE[1]];if(CE[1]<this.Gs[1])CE=[CE[0],this.Gs[1]+(((CE[1]-this.
Gs[1])/2)|0)];else if(CE[1]>this.Gf[1])CE=[CE[0],this.Gf[1]+(((CE[1]-this.Gf[1])
/2)|0)];}else{if(CE[0]<this.Gs[0])CE=[this.Gs[0],CE[1]];else if(CE[0]>this.Gf[0]
)CE=[this.Gf[0],CE[1]];if(CE[1]<this.Gs[1])CE=[CE[0],this.Gs[1]];else if(CE[1]>this.
Gf[1])CE=[CE[0],this.Gf[1]];}if(!A.aaX(CE,this.DI)){this.A65=A.abe(CE,this.DI);this.
DI=CE;(B=this.AuK)?B[1].call(B[0],this):null;(B=this.AGE)?B[1].call(B[0],this):null;
}}if((!!IJ&&!IJ.Down)&&((IJ.Bp-this.Aqz)>=200)){this.E1=0;this.E2=0;}if(VA&&((BQ.
Bp-this.Aqz)>=200)){this.E1=0;this.E2=0;}if(!!D7&&(D7.Bp>this.Aqz)){var Hd=D7.DI;
var BeX=1000/(D7.Bp-this.Aqz);var Ai8=0;var Ai9;if(this.AHj)Ai8=Hd[0]*BeX;Ai9=Hd[
1]*BeX;if((Ai8*this.E1)<0)this.E1=0;if((Ai9*this.E2)<0)this.E2=0;this.E1=(this.E1+
Ai8)*0.5;this.E2=(this.E2+Ai9)*0.5;this.Aqz=D7.Bp;}if(!Nd&&!IJ)return this;if(!!
BQ&&BQ.N2){this.E1=0;this.E2=0;}if((this.DI[0]<=this.Gs[0])||(this.DI[0]>=this.Gf[
0]))this.E1=0;else if(!this.E1){var EV=this.DI[0];var Fn=this.Gs[0];var EM=this.
Gf[0];if(EV<Fn)EM=this.Gs[0];else if(EV>EM)Fn=this.Gf[0];else if(this.Xd[0]<=1){
Fn=EV;EM=EV;}else{var AdM=(EM-EV)%this.Xd[0];EM=(EV-this.Xd[0])+AdM;Fn=EV+AdM;if(
EM<this.Gs[0])EM=this.Gs[0];if(Fn>this.Gf[0])Fn=this.Gf[0];}if((Fn-EV)<=(EV-EM))
EV=Fn;else EV=EM;if(EV!==this.DI[0]){var Jw=EV-this.DI[0];if(Jw>0)this.E1=Math.sqrt((
Jw*2)*this.AdI)+20;if(Jw<0)this.E1=-Math.sqrt((-Jw*2)*this.AdI)-20;this.Agb=(400-(
this.E1*this.E1))/(2*Jw);this.ApM=EV;}}else{var BDy=this.E1*this.E1;var Jw=BDy/(
2*this.AdI);var EV=this.DI[0];if(this.E1>0)EV=EV+(Jw|0);if(this.E1<0)EV=EV-(Jw|0
);if(EV>this.Gf[0])EV=this.Gf[0];else if(EV<this.Gs[0])EV=this.Gs[0];var BhE=EV;
var Fn=this.Gs[0];var EM=this.Gf[0];if(EV<Fn)EM=this.Gs[0];else if(EV>EM)Fn=this.
Gf[0];else if(this.Xd[0]<=1){Fn=EV;EM=EV;}else{var AdM=(EM-EV)%this.Xd[0];EM=(EV-
this.Xd[0])+AdM;Fn=EV+AdM;if(EM<this.Gs[0])EM=this.Gs[0];if(Fn>this.Gf[0])Fn=this.
Gf[0];}if(this.E1>0){if(EM<=this.DI[0])EV=Fn;else if((EV-EM)<(Fn-EV))EV=EM;else EV=
Fn;}else if(Fn>=this.DI[0])EV=EM;else if((EV-EM)>(Fn-EV))EV=Fn;else EV=EM;if(EV!==
this.DI[0]){Jw=EV-this.DI[0];if(EV!==BhE){var Ajt=EV-BhE;if(Ajt>0)this.E1=this.E1+
Math.sqrt((Ajt*2)*this.AdI);if(Ajt<0)this.E1=this.E1-Math.sqrt((-Ajt*2)*this.AdI
);}if(this.E1>0)this.E1=this.E1+20;if(this.E1<0)this.E1=this.E1-20;this.Agb=(400-(
this.E1*this.E1))/(2*Jw);this.ApM=EV;}else this.E1=0;}if((this.DI[1]<=this.Gs[1]
)||(this.DI[1]>=this.Gf[1]))this.E2=0;else if(!this.E2){var EW=this.DI[1];var Fn=
this.Gs[1];var EM=this.Gf[1];if(EW<Fn)EM=this.Gs[1];else if(EW>EM)Fn=this.Gf[1];
else if(this.Xd[1]<=1){Fn=EW;EM=EW;}else{var AdM=(EM-EW)%this.Xd[1];EM=(EW-this.
Xd[1])+AdM;Fn=EW+AdM;if(EM<this.Gs[1])EM=this.Gs[1];if(Fn>this.Gf[1])Fn=this.Gf[
1];}if((Fn-EW)<=(EW-EM))EW=Fn;else EW=EM;if(EW!==this.DI[1]){var Jw=EW-this.DI[1
];if(Jw>0)this.E2=Math.sqrt((Jw*2)*this.AdI)+20;if(Jw<0)this.E2=-Math.sqrt((-Jw*
2)*this.AdI)-20;this.Agc=(400-(this.E2*this.E2))/(2*Jw);this.ApN=EW;}}else{var BDz=
this.E2*this.E2;var Jw=BDz/(2*this.AdI);var EW=this.DI[1];if(this.E2>0)EW=EW+(Jw|
0);if(this.E2<0)EW=EW-(Jw|0);if(EW>this.Gf[1])EW=this.Gf[1];else if(EW<this.Gs[1
])EW=this.Gs[1];var BhF=EW;var Fn=this.Gs[1];var EM=this.Gf[1];if(EW<Fn)EM=this.
Gs[1];else if(EW>EM)Fn=this.Gf[1];else if(this.Xd[1]<=1){Fn=EW;EM=EW;}else{var AdM=(
EM-EW)%this.Xd[1];EM=(EW-this.Xd[1])+AdM;Fn=EW+AdM;if(EM<this.Gs[1])EM=this.Gs[1
];if(Fn>this.Gf[1])Fn=this.Gf[1];}if(this.E2>0){if(EM<=this.DI[1])EW=Fn;else if((
EW-EM)<(Fn-EW))EW=EM;else EW=Fn;}else if(Fn>=this.DI[1])EW=EM;else if((EW-EM)>(Fn-
EW))EW=Fn;else EW=EM;if(EW!==this.DI[1]){Jw=EW-this.DI[1];if(EW!==BhF){var Ajt=EW-
BhF;if(Ajt>0)this.E2=this.E2+Math.sqrt((Ajt*2)*this.AdI);if(Ajt<0)this.E2=this.E2-
Math.sqrt((-Ajt*2)*this.AdI);}if(this.E2>0)this.E2=this.E2+20;if(this.E2<0)this.
E2=this.E2-20;this.Agc=(400-(this.E2*this.E2))/(2*Jw);this.ApN=EW;}else this.E2=
0;}if(!!BQ)this.AmH=BQ.Bp;if(!!IJ)this.AmH=IJ.Bp;this.AuY=this.AmH;this.AmJ=this.
DI[0];this.AmK=this.DI[1];this.BDA();return this;},YA:function(Dd,BJ,Ox,AaG,Adp,
Ado){var B;if(!!AaG&&(AaG!==this))return null;if(this.Bq>=33554432)return null;if((
this.Bq>=16777216)&&!(this.Bq&(4096<<BJ)))return null;if(!this.AHj&&!!(Ado&0xC))
return null;var Az=A.lb(Dd,this.M);if(!((Az[0]>=Az[2])||(Az[1]>=Az[3]))){var QD=
A.aaI(Dd);var FA=Cg;if(QD[0]<Az[0])FA=[Az[0]-QD[0],FA[1]];if(QD[0]>=Az[2])FA=[(Az[
2]-QD[0])-1,FA[1]];if(QD[1]<Az[1])FA=[FA[0],Az[1]-QD[1]];if(QD[1]>=Az[3])FA=[FA[
0],(Az[3]-QD[1])-1];return A._NewObject(C.Avx,0).Initialize(this,FA);}return null;
},A5n:function(){if(!!this.timer){A.z9([this,this.Mv],this.timer,0);this.timer=null;
}},BDA:function(){this.timer=A._GetAutoObject(A.acl.AeC);A.zV([this,this.Mv],this.
timer,0);},Mv:function(G){var B;if(!this.timer)return;var Au3=(this.timer.Bp-this.
AmH)*0.001;var Au4=(this.timer.Bp-this.AuY)*0.001;var BDL=Au3*Au3;var BDM=Au4*Au4;
var Ai8=(this.Agb*Au3)+this.E1;var Ai9=(this.Agc*Au4)+this.E2;var CE=[((((this.Agb
*0.5)*BDL)+(this.E1*Au3))+this.AmJ)|0,((((this.Agc*0.5)*BDM)+(this.E2*Au4))+this.
AmK)|0];if(this.XZ&&(Au3>=0.5)){CE=[this.ApM,CE[1]];this.E1=0;this.Agb=0;this.AmJ=
CE[0];this.XZ=false;}else if(this.XZ){var LZ=1-Math.pow(1-(Au3/0.5),5);CE=[(this.
AmJ+((this.ApM-this.AmJ)*LZ))|0,CE[1]];}if(this.X0&&(Au4>=0.5)){CE=[CE[0],this.ApN
];this.E2=0;this.Agc=0;this.AmK=CE[1];this.X0=false;}else if(this.X0){var LZ=1-Math.
pow(1-(Au4/0.5),5);CE=[CE[0],(this.AmK+((this.ApN-this.AmK)*LZ))|0];}if(((this.E1>
0)&&(Ai8<0))||((this.E1<0)&&(Ai8>0))){Ai8=0;CE=[this.DI[0],CE[1]];}if(((this.E2>
0)&&(Ai9<0))||((this.E2<0)&&(Ai9>0))){Ai9=0;CE=[CE[0],this.DI[1]];}if(!this.XZ&&(
CE[0]<this.Gs[0])){this.AmJ=CE[0];this.ApM=this.Gs[0];this.AmH=this.timer.Bp;this.
XZ=true;}else if(!this.XZ&&(CE[0]>this.Gf[0])){this.AmJ=CE[0];this.ApM=this.Gf[0
];this.AmH=this.timer.Bp;this.XZ=true;}if(!this.X0&&(CE[1]<this.Gs[1])){this.AmK=
CE[1];this.ApN=this.Gs[1];this.AuY=this.timer.Bp;this.X0=true;}else if(!this.X0&&(
CE[1]>this.Gf[1])){this.AmK=CE[1];this.ApN=this.Gf[1];this.AuY=this.timer.Bp;this.
X0=true;}if(((!this.XZ&&!!this.E1)&&(Ai8>-20))&&(Ai8<20)){CE=[this.ApM,CE[1]];this.
E1=0;this.Agb=0;this.AmJ=CE[0];}if(((!this.X0&&!!this.E2)&&(Ai9>-20))&&(Ai9<20)){
CE=[CE[0],this.ApN];this.E2=0;this.Agc=0;this.AmK=CE[1];}if(!A.aaX(CE,this.DI)){
this.A65=A.abe(CE,this.DI);this.DI=CE;(B=this.AuK)?B[1].call(B[0],this):null;(B=
this.AGE)?B[1].call(B[0],this):null;}if(((!this.E1&&!this.E2)&&!this.XZ)&&!this.
X0){this.A5n();this.Z6=false;(B=this.ZE)?B[1].call(B[0],this):null;}},AUr:function(
E){if(E[0]<0)E=[0,E[1]];if(E[1]<0)E=[E[0],0];this.Xd=E;},ATY:function(E){if(E<0)
E=0;if(E>1)E=1;if(E===this.A7G)return;this.A7G=E;if(E<(1e-007))E=1e-007;this.AdI=
E*10000;},_Init:function(aArg){C.Ew._Init.call(this,aArg);this.__proto__=C.If;this.
U=0x10011B;},_Mark:function(D){var B;C.Ew._Mark.call(this,D);if((B=this.timer)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ALp)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AuK)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AGE
)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ZE)&&((B=B[0])._cycle!=D)
)B._Mark(B._cycle=D);if((B=this.S7)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},
_className:"Core::SlideTouchHandler"};C.BH={Ai:null,Ly:null,BI:null,D3:null,Aqu:
0,Bp:0,Bag:0,Filter:148,CR:0,Dz:0,Bw:true,Down:false,AcH:false,MG:false,Init:function(
aArg){var B;var C4=(C.P.isPrototypeOf(B=this.I)?B:null);if(!C4)throw new Error(AfW
);this.Ai=C4.AK6;C4.AK6=this;},G6:function(CP){var B;if(!!CP&&CP.BkY(this.Filter
)){this.Down=CP.Down;this.CR=CP.CR;this.Dz=CP.Dz;this.Bp=CP.Bp;this.MG=false;if(
CP.Down){this.Bag=this.Aqu;this.AcH=this.Aqu>0;if(this.AcH)(B=this.D3)?B[1].call(
B[0],this):null;else(B=this.BI)?B[1].call(B[0],this):null;if(!this.MG)this.Aqu=this.
Aqu+1;return!this.MG;}if(!CP.Down){this.AcH=this.Aqu>1;this.Bag=this.Aqu-1;this.
Aqu=0;(B=this.Ly)?B[1].call(B[0],this):null;return!this.MG;}}return false;},_Init:
function(aArg){this.__proto__=C.BH;this.Init(aArg);A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ly)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.BI)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
D3)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Core::KeyPressHandler"
};C.Avx={Ck:null,Avz:0,DI:A.wf,Initialize:function(Ah,aOffset){this.Ck=Ah;this.DI=
aOffset;this.Avz=(aOffset[0]*aOffset[0])+(aOffset[1]*aOffset[1]);return this;},_Init:
function(aArg){this.__proto__=C.Avx;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ck)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Core::CursorHit"};C.A8T={Ai:null,C4:null,_Init:
function(aArg){this.__proto__=C.A8T;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.C4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Core::ModalContext"};C.Ar1={NV:null,extent:A.wg,Bf:A.wg,isEmpty:false,_Init:function(
aArg){this.__proto__=C.Ar1;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.NV)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Core::LayoutContext"};C.AEI={Ajf:A.wf,Aje:A.wf,_Init:function(aArg
){C.Ar1._Init.call(this,aArg);this.__proto__=C.AEI;},_className:"Core::LayoutLineContext"
};C.AEJ={ABo:A.wf,ABn:A.wf,Ajf:A.wf,Aje:A.wf,_Init:function(aArg){C.Ar1._Init.call(
this,aArg);this.__proto__=C.AEJ;},_className:"Core::LayoutQuadContext"};C.AOD={C4:
null,Ai:null,RX:null,R6:null,Mt:null,Aqq:null,_Init:function(aArg){this.__proto__=
C.AOD;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.C4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.RX)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.R6)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Mt)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.Aqq)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Core::DialogContext"};C.AV1={FW:null,Ca:null,B$:null,Be5:false,
Bz6:function(){if(!this.FW)return;var PG=this.FW;this.FW.PB=null;this.FW=null;A.
pe([this,this.A4v],this);PG.A9i(this);},BB2:function(G){if(!!this.FW)return;if(!
this.B$)return;this.FW=this.B$;this.B$=this.B$.Ai;if(!!this.B$)this.B$.AJ=null;else
this.Ca=null;this.FW.Ai=null;this.Be5=true;this.FW.S7(this);this.Be5=false;},BCm:
function(G){A.pe([this,this.BB2],this);},BCl:function(G){A.pe([this,this.BCm],this
);},A4v:function(G){A.pe([this,this.BCl],this);},BiQ:function(Jt){if(!Jt||!Jt.PB
)return;if(Jt.PB!==this)throw new Error(Aaw);var Bh$=false;if(this.FW===Jt){this.
FW=null;Bh$=true;A.pe([this,this.A4v],this);}else{if(!!Jt.Ai)Jt.Ai.AJ=Jt.AJ;else
this.Ca=Jt.AJ;if(!!Jt.AJ)Jt.AJ.Ai=Jt.Ai;else this.B$=Jt.Ai;Jt.AJ=null;Jt.Ai=null;
}Jt.PB=null;if(Bh$)Jt.A9h(this);},Bao:function(Jt,A2h){if(!Jt)return;if(!!Jt.PB)
throw new Error(Xy);Jt.PB=this;if(A2h){Jt.Ai=this.B$;if(!!this.B$)this.B$.AJ=Jt;
else this.Ca=Jt;this.B$=Jt;}else{Jt.AJ=this.Ca;if(!!this.Ca)this.Ca.Ai=Jt;else this.
B$=Jt;this.Ca=Jt;}if(!this.FW)A.pe([this,this.A4v],this);},_Init:function(aArg){
this.__proto__=C.AV1;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){var B;if((B=this.FW)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ca)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.B$)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Core::TaskQueue"};C.All={PB:null,AJ:null,Ai:
null,A9i:function(At4){},A9h:function(At4){},S7:function(At4){this.Am3();},MF:function(
){if(!!this.PB&&(this.PB.FW===this))this.PB.Bz6();},Am3:function(){if(!!this.PB)
this.PB.BiQ(this);},ARY:function(){return!!this.PB&&(this.PB.FW===this);},_Init:
function(aArg){this.__proto__=C.All;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.PB)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
D);},I:null,_cycle:0,_observers:null,_className:"Core::Task"};C.AVZ={At:null,Au0:
null,S7:function(At4){this.Au0.At=this.At;A.we(this.Au0,0);A.pe([this,this.BBZ],
this);},BBZ:function(G){this.Au0.At=null;this.Au0=null;this.At=null;this.MF();},
_Init:function(aArg){C.All._Init.call(this,aArg);this.__proto__=C.AVZ;},_Mark:function(
D){var B;C.All._Mark.call(this,D);if((B=this.At)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Au0)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::SystemEventTask"
};C.Ayl={_Init:function(){C.AV1._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AhY={resource:null,Ln:function(){this.resource=
null;},Init:function(aArg){this.resource=aArg;},_Init:function(aArg){this.__proto__=
C.AhY;this.Init(aArg);A.h7++;},_Done:function(){this.Ln();this.__proto__=null;A.
h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D)
)B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Core::Resource"
};C.Timer={MT:null,timer:null,Bp:0,Period:1000,V2:0,Bw:false,Ln:function(){var tmp=
this.timer;if(!!tmp)tmp.DestroyTimer();this.timer=null;},ALx:function(aBegin,aPeriod
){if(aBegin<0)aBegin=0;if(aPeriod<0)aPeriod=0;var tmp=this.timer;if(!tmp&&((aBegin>
0)||(aPeriod>0)))tmp=A.z8(this,this.Trigger);if(!!tmp){tmp.ResetTimer();tmp.StartTimer(
aBegin,aPeriod);}this.timer=tmp;},Qe:function(E){if(E<0)E=0;if(E===this.Period)return;
this.Period=E;if(this.Bw)this.ALx(this.V2,E);},W0:function(E){if(E<0)E=0;if(E===
this.V2)return;this.V2=E;if(this.Bw)this.ALx(E,this.Period);},Aq:function(E){if(
E===this.Bw)return;this.Bw=E;if(E)this.ALx(this.V2,this.Period);else this.ALx(0,
0);this.Bp=this.Av0();},Av0:function(){var ticksCount=0;ticksCount=((new Date).getTime(
)-A.v$)|0;return ticksCount;},Trigger:function(){var B;this.Bp=this.Av0();if(!this.
Period)this.Aq(false);(B=this.MT)?B[1].call(B[0],this):null;},Ayj:function(G){this.
Aq(false);},StartTimer:function(G){if(this.Bw)this.Aq(false);this.Aq(true);},_Init:
function(aArg){this.__proto__=C.Timer;A.h7++;},_Done:function(){this.Ln();this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.MT)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
D);},I:null,_cycle:0,_observers:null,_className:"Core::Timer"};C.Bp={AVs:0,Awx:0
,Ake:0,GO:0,Hm:0,Year:0,BeA:function(Af_,A1K){if(A1K)switch(Af_){case 1:return A.
aci.Bk7;case 2:return A.aci.BjY;case 3:return A.aci.Blo;case 4:return A.aci.Biu;
case 5:return A.aci.Bls;case 6:return A.aci.Bk_;case 7:return A.aci.Bk9;case 8:return A.
aci.Biw;case 9:return A.aci.Bp9;case 10:return A.aci.BlM;case 11:return A.aci.BlL;
case 12:return A.aci.Bjd;default:return A.jV;}else switch(Af_){case 1:return A.aci.
AEC;case 2:return A.aci.ADl;case 3:return A.aci.AEO;case 4:return A.aci.ACl;case
5:return A.aci.AEQ;case 6:return A.aci.AEE;case 7:return A.aci.AED;case 8:return A.
aci.ACs;case 9:return A.aci.AG9;case 10:return A.aci.AE3;case 11:return A.aci.AE1;
case 12:return A.aci.AC8;default:return A.jV;}},Bex:function(Bc3,A1K){if(A1K)switch(
Bc3){case 1:return A.aci.Blx;case 2:return A.aci.Brt;case 3:return A.aci.Bsa;case
4:return A.aci.Brf;case 5:return A.aci.Bkb;case 6:return A.aci.Bp1;case 0:return A.
aci.Bq4;default:return A.jV;}else switch(Bc3){case 1:return A.aci.Blw;case 2:return A.
aci.Brs;case 3:return A.aci.Br$;case 4:return A.aci.Bre;case 5:return A.aci.Bka;
case 6:return A.aci.Bp0;case 0:return A.aci.Bq3;default:return A.jV;}},Bew:function(
){var result=0;{var d=new Date;result=Math.trunc(d.getTime()/1000-(d.getTimezoneOffset(
)*60));}return result;},J5:function(){var d=this.GO;var Ld=this.Hm;var Dj=this.Year-((
Ld<=2)?1:0);var Az$=(((Dj>=0)?Dj:Dj-399)/400)|0;var AmR=Dj-(Az$*400);var Vy=(((((
153*(Ld+((Ld>2)?-3:9)))+2)/5)|0)+d)-1;var ApJ=(((AmR*365)+((AmR/4)|0))-((AmR/100
)|0))+Vy;var QF=((Az$*146097)+ApJ)-719468;return(((QF*86400)+(this.Ake*3600))+(this.
Awx*60))+this.AVs;},AGn:function(E){var B;E+=62162035200;if(E<0)E=0;var VM=Math.
trunc(E/86400)|0;var Az$=(((VM>=0)?VM:VM-146096)/146097)|0;var ApJ=VM-(Az$*146097
);var AmR=((((ApJ-((ApJ/1460)|0))+((ApJ/36524)|0))-((ApJ/146096)|0))/365)|0;var Dj=
AmR+(Az$*400);var Vy=ApJ-(((365*AmR)+((AmR/4)|0))-((AmR/100)|0));var A3U=(((5*Vy
)+2)/153)|0;var d=(Vy-((((153*A3U)+2)/5)|0))+1;var Ld=A3U+((A3U<10)?3:-9);var BO=
Math.trunc(E/3600)%24|0;var O=Math.trunc(E/60)%60|0;var s=E%60|0;this.Year=Dj+((
Ld<=2)?1:0);this.UO(Ld);this.LB(d);this.An3(BO+((BO<0)?24:0));this.An6(O+((O<0)?
60:0));this.An9(s+((s<0)?60:0));},ZF:function(){if(this.Hm===2){if(!(this.Year%4
)&&(!!(this.Year%100)||!(this.Year%400)))return 29;else return 28;}else if((((this.
Hm===4)||(this.Hm===6))||(this.Hm===9))||(this.Hm===11))return 30;else return 31;
},BmY:function(){var B;var Vy=this.Acm()-1;var Auk=(6+this.AwK())%7;var ApL=((371+
Auk)-Vy)%7;if(this.Hm===12){var d=this.GO;if((d===31)&&(Auk<3))return 0;if((d===
30)&&(Auk<2))return 0;if((d===29)&&(Auk<1))return 0;}if(ApL<=3)Vy+=ApL;else Vy-=(
7-ApL);if(Vy<0){var d=this.GO;var Ld=this.Hm;this.Year--;this.LB(31);this.UO(12);
Vy=this.Acm()-1;Auk=(6+this.AwK())%7;ApL=((371+Auk)-Vy)%7;if(ApL<=3)Vy+=ApL;else
Vy-=ApL;this.Year++;this.LB(d);this.UO(Ld);}return(Vy/7)|0;},Acm:function(){var B;
var d=this.GO;var Ld=this.Hm;var Dj=this.Year;var Agv=((!!!(Dj%4)&&(!!(Dj%100)||
!!!(Dj%400)))?1:0);switch(Ld){case 2:d+=31;break;case 3:d+=(59+Agv);break;case 4:
d+=(90+Agv);break;case 5:d+=(120+Agv);break;case 6:d+=(151+Agv);break;case 7:d+=(
181+Agv);break;case 8:d+=(212+Agv);break;case 9:d+=(243+Agv);break;case 10:d+=(273+
Agv);break;case 11:d+=(304+Agv);break;case 12:d+=(334+Agv);break;default:;}return d;
},AwK:function(){var B;var d=this.GO;var Ld=this.Hm+((this.Hm>2)?-2:10);var Dj=this.
Year-((this.Hm<=2)?1:0);var B6=(Dj/100)|0;Dj%=100;d+=((((((((26*Ld)-2)/10)|0)+Dj
)+((Dj/4)|0))+((B6/4)|0))-(2*B6));if(d>=0)return d%7;else return(7-(-d%7))%7;},An9:
function(E){if(E<0)E=0;if(E>59)E=59;this.AVs=E;},An6:function(E){if(E<0)E=0;if(E>
59)E=59;this.Awx=E;},An3:function(E){if(E<0)E=0;if(E>23)E=23;this.Ake=E;},LB:function(
E){if(E<1)E=1;if(E>31)E=31;this.GO=E;},UO:function(E){if(E<1)E=1;if(E>12)E=12;this.
Hm=E;},Format:function(IE){var result=A.jV;var inx=0;while(!!(IE.charCodeAt(inx)||
0))if((IE.charCodeAt(inx)||0)===0x25){var AaZ=1;inx=inx+1;if((IE.charCodeAt(inx)||
0)===0x23){inx=inx+1;AaZ=0;}switch(IE.charCodeAt(inx)||0){case 0x64:result=result+
A.abl(this.GO,2*AaZ,10);break;case 0x48:result=result+A.abl(this.Ake,2*AaZ,10);break;
case 0x49:if(!(this.Ake%12))result=result+Aax;else result=result+A.abl(this.Ake%
12,2*AaZ,10);break;case 0x6D:result=result+A.abl(this.Hm,2*AaZ,10);break;case 0x4D:
result=result+A.abl(this.Awx,2*AaZ,10);break;case 0x70:if(this.Ake<12)result=result+
A.aci.Bif;else result=result+A.aci.Bpl;break;case 0x53:result=result+A.abl(this.
AVs,2*AaZ,10);break;case 0x77:result=result+A.abl(this.AwK(),AaZ,10);break;case 0x79:
result=result+A.abl(this.Year%100,2*AaZ,10);break;case 0x59:result=result+A.abl(
this.Year,4*AaZ,10);break;case 0x25:result=result+Qv;break;case 0x6A:result=result+
A.abl(this.Acm(),3*AaZ,10);break;case 0x57:result=result+A.abl(this.BmY(),2*AaZ,
10);break;case 0x61:result=result+this.Bex(this.AwK(),true);break;case 0x41:result=
result+this.Bex(this.AwK(),false);break;case 0x62:result=result+this.BeA(this.Hm
,true);break;case 0x42:result=result+this.BeA(this.Hm,false);break;default:;}inx=
inx+1;}else{result=result+String.fromCharCode(IE.charCodeAt(inx)||0);inx=inx+1;}
return result;},Initialize2:function(Adq,Af_,Bym,ByE,ByU,Bza){this.Year=Adq;this.
UO(Af_);this.LB(Bym);this.An3(ByE);this.An6(ByU);this.An9(Bza);return this;},Initialize:
function(Aiv){this.AGn(Aiv);return this;},Bji:function(Aiv){if(!Aiv)return A._NewObject(
C.Aou,0).Initialize(this.J5());return A._NewObject(C.Aou,0).Initialize(this.J5()-
Aiv.J5());},BqB:function(Azs){if(!Azs)return this;return A._NewObject(C.Bp,0).Initialize(
this.J5()-Azs.J5());},J:function(Azs){if(!Azs)return this;return A._NewObject(C.
Bp,0).Initialize(this.J5()+Azs.J5());},_Init:function(aArg){this.__proto__=C.Bp;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:
0,_observers:null,_className:"Core::Time"};C.Aou={AG6:0,AET:0,AD7:0,Kv:0,J5:function(
){return(((this.Kv*86400)+(this.AD7*3600))+(this.AET*60))+this.AG6;},AGn:function(
E){var ALL=1;this.Kv=Math.trunc(E/86400)|0;if(E<0){E=-E;ALL=-1;}this.AD7=ALL*(Math.
trunc(E/3600)%24|0);this.AET=ALL*(Math.trunc(E/60)%60|0);this.AG6=ALL*(E%60|0);}
,Initialize2:function(Byn,ByF,ByV,Bzd){this.Kv=Byn;this.AD7=ByF;this.AET=ByV;this.
AG6=Bzd;return this;},Initialize:function(Aiv){this.AGn(Aiv);return this;},_Init:
function(aArg){this.__proto__=C.Aou;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Core::TimeSpan"
};C.BaO={At:null,PB:null,Trigger:function(Ape,A2h){var PG=A._NewObject(C.AVZ,0);
PG.Au0=this;PG.At=Ape;this.PB.Bao(PG,A2h);},_Init:function(aArg){this.__proto__=
C.BaO;this.PB=A._GetAutoObject(C.Ayl);A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.At)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.PB)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Core::SystemEvent"};C.BaP={JY:null,Event:null,AS_:null,AuD:function(G){var B;if(
!this.Event)return;this.JY=this.Event.At;(B=this.AS_)?B[1].call(B[0],this):null;
this.JY=null;},Bnz:function(E){if(this.Event===E)return;if(!!this.Event)A.z9([this
,this.AuD],this.Event,0);this.Event=E;if(!!this.Event)A.zV([this,this.AuD],this.
Event,0);},_Init:function(aArg){this.__proto__=C.BaP;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
JY)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Event)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AS_)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Core::SystemEventHandler"};C.BHO={Dw:0x1,BEv:0x2,BFF:0x4,BHD:0x8,Bw:0x10,Ie:0x20
,BFG:0x40,BGi:0x80,BFB:0x100,BFX:0x200,BFp:0x400,BGY:0x800,Bl:0x1000,BHL:0x2000,
BGG:0x4000,BGH:0x8000,AbH:0x10000,BGF:0x20000,BG_:0x40000,BFg:0x80000,BGP:0x100000
,BFa:0x200000};C.P_={BGZ:0x1,BG0:0x2,BEr:0x4,BEs:0x8,BEt:0x10,BEq:0x20};C.Ahl={None:
0,BHz:1,BEO:2,BF3:3,BG3:4,BHA:5,BHB:6,BEP:7,BEQ:8,BF5:9,BF4:10,BG5:11,BG4:12};C.
AvB={None:0,BHx:1,Left:2,BEM:3,Z$:4,A6z:5,BHy:6,Right:7,BEN:8};C.KeyCode={NoKey:
0,Ok:1,Exit:2,Menu:3,Up:4,Down:5,Left:6,Right:7,PageUp:8,PageDown:9,Key0:10,Key1:
11,Key2:12,Key3:13,Key4:14,Key5:15,Key6:16,Key7:17,Key8:18,Key9:19,Red:20,Green:
21,Blue:22,Yellow:23,White:24,Magenta:25,F1:26,F2:27,F3:28,F4:29,F5:30,F6:31,F7:
32,F8:33,F9:34,F10:35,ChannelUp:36,ChannelDown:37,Display:38,SkipPrev:39,SkipNext:
40,Home:41,End:42,Insert:43,Delete:44,Clear:45,VolumeUp:46,VolumeDown:47,Show:48
,Hide:49,Play:50,Pause:51,Record:52,Stop:53,Rev:54,Fwd:55,SlowRev:56,SlowFwd:57,
SkipBwd:58,SkipFwd:59,Repeat:60,Eject:61,Help:62,TV:63,DVD:64,VCR:65,EPG:66,OSD:
67,Text:68,PIP:69,Audio:70,Clock:71,Timer:72,Navigation:73,Karaoke:74,Game:75,Subtitle:
76,Zoom:77,Index:78,Info:79,Power:80,Setup:81,Angle:82,Mode:83,Mute:84,User0:85,
User1:86,User2:87,User3:88,User4:89,User5:90,User6:91,User7:92,User8:93,User9:94
,User10:95,User11:96,User12:97,User13:98,User14:99,User15:100,User16:101,User17:
102,User18:103,User19:104,KeyA:105,KeyB:106,KeyC:107,KeyD:108,KeyE:109,KeyF:110,
KeyG:111,KeyH:112,KeyI:113,KeyJ:114,KeyK:115,KeyL:116,KeyM:117,KeyN:118,KeyO:119
,KeyP:120,KeyQ:121,KeyR:122,KeyS:123,KeyT:124,KeyU:125,KeyV:126,KeyW:127,KeyX:128
,KeyY:129,KeyZ:130,Space:131,Plus:132,Minus:133,Multiply:134,Divide:135,Equals:136
,Period:137,Comma:138,Colon:139,Semicolon:140,AlphaKeys:141,AlphaOrDigitKeys:142
,DigitKeys:143,HexDigitKeys:144,CharacterKeys:145,ControlKeys:146,CursorKeys:147
,AnyKey:148,Enter:149,Escape:150,Backspace:151,Tab:152,CtrlKeyA:153,CtrlKeyB:154
,CtrlKeyC:155,CtrlKeyD:156,CtrlKeyE:157,CtrlKeyF:158,CtrlKeyG:159,CtrlKeyH:160,CtrlKeyI:
161,CtrlKeyJ:162,CtrlKeyK:163,CtrlKeyL:164,CtrlKeyM:165,CtrlKeyN:166,CtrlKeyO:167
,CtrlKeyP:168,CtrlKeyQ:169,CtrlKeyR:170,CtrlKeyS:171,CtrlKeyT:172,CtrlKeyU:173,CtrlKeyV:
174,CtrlKeyW:175,CtrlKeyX:176,CtrlKeyY:177,CtrlKeyZ:178,CtrlSpace:179,CtrlKey0:180
,CtrlKey1:181,CtrlKey2:182,CtrlKey3:183,CtrlKey4:184,CtrlKey5:185,CtrlKey6:186,CtrlKey7:
187,CtrlKey8:188,CtrlKey9:189,CtrlF1:190,CtrlF2:191,CtrlF3:192,CtrlF4:193,CtrlF5:
194,CtrlF6:195,CtrlF7:196,CtrlF8:197,CtrlF9:198,CtrlF10:199,CtrlEnter:200,CtrlEscape:
201,CtrlUp:202,CtrlDown:203,CtrlLeft:204,CtrlRight:205,CtrlPageUp:206,CtrlPageDown:
207,CtrlBackspace:208,CtrlInsert:209,CtrlDelete:210,CtrlHome:211,CtrlEnd:212,CtrlTab:
213,CtrlShiftKeyA:214,CtrlShiftKeyB:215,CtrlShiftKeyC:216,CtrlShiftKeyD:217,CtrlShiftKeyE:
218,CtrlShiftKeyF:219,CtrlShiftKeyG:220,CtrlShiftKeyH:221,CtrlShiftKeyI:222,CtrlShiftKeyJ:
223,CtrlShiftKeyK:224,CtrlShiftKeyL:225,CtrlShiftKeyM:226,CtrlShiftKeyN:227,CtrlShiftKeyO:
228,CtrlShiftKeyP:229,CtrlShiftKeyQ:230,CtrlShiftKeyR:231,CtrlShiftKeyS:232,CtrlShiftKeyT:
233,CtrlShiftKeyU:234,CtrlShiftKeyV:235,CtrlShiftKeyW:236,CtrlShiftKeyX:237,CtrlShiftKeyY:
238,CtrlShiftKeyZ:239,CtrlShiftSpace:240,CtrlShiftKey0:241,CtrlShiftKey1:242,CtrlShiftKey2:
243,CtrlShiftKey3:244,CtrlShiftKey4:245,CtrlShiftKey5:246,CtrlShiftKey6:247,CtrlShiftKey7:
248,CtrlShiftKey8:249,CtrlShiftKey9:250,CtrlShiftF1:251,CtrlShiftF2:252,CtrlShiftF3:
253,CtrlShiftF4:254,CtrlShiftF5:255,CtrlShiftF6:256,CtrlShiftF7:257,CtrlShiftF8:
258,CtrlShiftF9:259,CtrlShiftF10:260,CtrlShiftEnter:261,CtrlShiftEscape:262,CtrlShiftUp:
263,CtrlShiftDown:264,CtrlShiftLeft:265,CtrlShiftRight:266,CtrlShiftPageUp:267,CtrlShiftPageDown:
268,CtrlShiftBackspace:269,CtrlShiftInsert:270,CtrlShiftDelete:271,CtrlShiftHome:
272,CtrlShiftEnd:273,CtrlShiftTab:274,AltF1:275,AltF2:276,AltF3:277,AltF4:278,AltF5:
279,AltF6:280,AltF7:281,AltF8:282,AltF9:283,AltF10:284,AltEnter:285,AltEscape:286
,AltUp:287,AltDown:288,AltLeft:289,AltRight:290,AltPageUp:291,AltPageDown:292,AltBackspace:
293,AltInsert:294,AltDelete:295,AltHome:296,AltEnd:297,AltTab:298,AltShiftF1:299
,AltShiftF2:300,AltShiftF3:301,AltShiftF4:302,AltShiftF5:303,AltShiftF6:304,AltShiftF7:
305,AltShiftF8:306,AltShiftF9:307,AltShiftF10:308,AltShiftEnter:309,AltShiftEscape:
310,AltShiftUp:311,AltShiftDown:312,AltShiftLeft:313,AltShiftRight:314,AltShiftPageUp:
315,AltShiftPageDown:316,AltShiftBackspace:317,AltShiftInsert:318,AltShiftDelete:
319,AltShiftHome:320,AltShiftEnd:321,AltShiftTab:322,ShiftF1:323,ShiftF2:324,ShiftF3:
325,ShiftF4:326,ShiftF5:327,ShiftF6:328,ShiftF7:329,ShiftF8:330,ShiftF9:331,ShiftF10:
332,ShiftEnter:333,ShiftEscape:334,ShiftUp:335,ShiftDown:336,ShiftLeft:337,ShiftRight:
338,ShiftPageUp:339,ShiftPageDown:340,ShiftBackspace:341,ShiftInsert:342,ShiftDelete:
343,ShiftHome:344,ShiftEnd:345,ShiftTab:346};C.BG1={BHU:0x1,BHR:0x2,BHS:0x4,BHT:
0x8,BF7:0x10,BFI:0x20};
C._Init=function(){C.AkD.__proto__=C.Ck;C.ZU.__proto__=C.Ck;C.Ew.__proto__=C.Ck;C.
P.__proto__=C.Ew;C.Root.__proto__=C.P;C.KeyEvent.__proto__=C.Event;C.ASf.__proto__=
C.Event;C.Avw.__proto__=C.Event;C.Aey.__proto__=C.Event;C.Arl.__proto__=C.Event;
C.Z.__proto__=C.Ew;C.CO.__proto__=C.P;C.DC.__proto__=C.P;C.Bn.__proto__=C.ZU;C.If.
__proto__=C.Ew;C.AEI.__proto__=C.Ar1;C.AEJ.__proto__=C.Ar1;C.AVZ.__proto__=C.All;
};C._ReInit=function(){var B;if((B=C.Ayl._this))B._ReInit(),C.Ayl._ReInit.call(B
);};C.DJ=function(D){var B;if((B=C.Ayl._this)&&(B._cycle!=D))B._Done(C.Ayl._this=
null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
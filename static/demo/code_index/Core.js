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
Ht=[1000,740];var I5="The dialog component is already presented";var Iy="The dialog component is actually not presented";
var Pk="No fader to perform the fade-in/out operation";var Qn="Trying to use the same fader twice";
var Qo="Trying to fade-in/out a group which belongs to another owner";var CK="No view to restack";
var Fi="View is not in this group";var LK="Sibling view does not belong to the group";
var Qp="No view to remove";var Kb="No view to add";var Oq="View already in a group";
var Qq="Recursive invalidate during active update cycle.";var M0=[-8,-8,9,9];var
Tn="No group to end the modal state.";var U7="The group is not modal.";var Aak="No group to obtain the modal state.";
var Xn="The group serves already as the \'virtual keyboard\'.";var Iz="The group is already modal.";
var U8="View is not in the same group or it is not embedded within the Outline "+
"Box";var Aal="The method SwitchToDialog() is not available in Core::VerticalList.";
var U9="The method DismissDialog() is not available in Core::VerticalList.";var Aam=
"The method PresentDialog() is not available in Core::VerticalList.";var Xo="The method FadeGroup() is not available in Core::VerticalList.";
var Aan="The method RestackBehind() is not available in Core::VerticalList.";var
Aao="The method RestackTop() is not available in Core::VerticalList.";var U_="The method Restack() is not available in Core::VerticalList.";
var Xp="The method Remove() is not available in Core::VerticalList.";var Pl="The method AddBehind() is not available in Core::VerticalList.";
var Aap="The method Add() is not available in Core::VerticalList.";var Or="The Slide Touch Handler:";
var RB="is already connected with a view.";var Xq="The Slide Touch Handler is already connected with a view to scroll "+
"its content.";var Xr=[0,0,170,120];var U$="The method SwitchToDialog() is not available in Core::HorizontalList.";
var Xs="The method DismissDialog() is not available in Core::HorizontalList.";var
Aaq="The method PresentDialog() is not available in Core::HorizontalList.";var Xt=
"The method FadeGroup() is not available in Core::HorizontalList.";var Xu="The method RestackBehind() is not available in Core::HorizontalList.";
var RC="The method RestackTop() is not available in Core::HorizontalList.";var To=
"The method Restack() is not available in Core::HorizontalList.";var Tp="The method Remove() is not available in Core::HorizontalList.";
var Aar="The method AddBehind() is not available in Core::HorizontalList.";var Tq=
"The method Add() is not available in Core::HorizontalList.";var Aas=[0,0,1,1];var
AfS="The KeyPressHandler is embedded within an object not being derived "+"from Core::Group.";
var Aat="Trying to cancel a task not belonging to this queue!";var Xv="Trying to enqueue a task twice!";
var Qr="12";var Aau="%";
C.Ck={Ai:null,AJ:null,Ab:null,Ex:null,U:0x103,J$:0,P5:0x14,Aue:function(BL,Aih){}
,Asm:function(E){if(this.J$===E)return;this.J$=E;if(!!this.Ab){var Ajf=this.Ai;var
Hd=0;while(!!Ajf&&(E>Ajf.J$)){Ajf=Ajf.Ai;Hd=Hd+1;}Ajf=this.AJ;while(!!Ajf&&(E<Ajf.
J$)){Ajf=Ajf.AJ;Hd=Hd-1;}if(!!Hd)this.Ab.Iw(this,Hd);}},A1:function(E){var B;var
Hd=E^this.P5;if(!Hd)return;this.P5=E;if(!!this.Ex&&!((this.U&0x400)===0x400)){this.
Ab.U=this.Ab.U|0x5000;A.pe([B=this.Ab,B.JU],this);this.Ab.Bj([0,0,(B=this.Ab.M)[
2]-B[0],B[3]-B[1]]);}if(!!this.Ex&&((this.U&0x400)===0x400)){this.Ex.NS.U=this.Ex.
NS.U|0x1000;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JU],this);}},Ir:function(
){var B2=this.Ab;while(!!B2){var IN=(C.Root.isPrototypeOf(B2)?B2:null);if(!!IN)return IN;
B2=B2.Ab;}return null;},Kv:function(C2,aClip,aOffset,Cl,aBlend){},GetClipping:function(
){return this.GetExtent();},G6:function(CP){return null;},Yy:function(Dd,BI,Ou,AaB
,Adk,Adj){return null;},Au1:function(Dd){return Dd;},Au$:function(BL,M4){return Cg;
},Anw:function(aOffset,AtL){},GetExtent:function(){return BC;},Ct:function(RI,Vk
){var B;if(((this.U&0x200)===0x200))RI=RI&~0x400;var A3R=(this.U&~Vk)|RI;var XM=
A3R^this.U;this.U=A3R;if(!!this.Ab&&!!(XM&0x14)){var Bee=((this.U&0x14)===0x14);
if(Bee&&!this.Ab.AV)this.Ab.Bb(this);if(!Bee&&(this.Ab.AV===this))this.Ab.Bb(this.
Ab.ADh(this,0x14));}if(!!this.Ab&&!!(XM&0x403))this.Ab.Bj(this.GetClipping());if(((
!!this.Ex&&!!this.Ab)&&((A3R&0x400)===0x400))&&((XM&0x1)===0x1)){this.U=this.U|0x800;
this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JU],this);}if(!!this.Ab&&((XM&0x400
)===0x400)){this.Ex=null;this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=
this.Ab,B.JU],this);}if(((((XM&0x100000)===0x100000)&&((Vk&0x100000)===0x100000)
)&&((this.U&0x10)===0x10))&&!((this.U&0x200080)===0x200080))this.Ct(0x0,0x10);if(((((
XM&0x100000)===0x100000)&&((RI&0x100000)===0x100000))&&!((this.U&0x10)===0x10))&&(
!((this.U&0x200000)===0x200000)||((!((this.U&0x80)===0x80)&&!!this.Ab)&&((this.Ab.
U&0x10)===0x10))))this.Ct(0x10,0x0);if(((((XM&0x200000)===0x200000)&&((Vk&0x200000
)===0x200000))&&!((this.U&0x10)===0x10))&&((this.U&0x100000)===0x100000))this.Ct(
0x10,0x0);if((((((XM&0x200000)===0x200000)&&((RI&0x200000)===0x200000))&&((this.
U&0x100010)===0x100010))&&!((this.U&0x80)===0x80))&&((!!this.Ab&&!((this.Ab.U&0x10
)===0x10))||((((this.U&0x10000)===0x10000)&&!!this.Ab)&&(this.Ab.He.C4!==this)))
)this.Ct(0x0,0x10);},_Init:function(aArg){this.__proto__=C.Ck;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ab)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ex)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);
},I:null,_cycle:0,_observers:null,_className:"Core::View"};C.Akr={EG:A.wf,Ev:A.wf
,Aue:function(BL,Aih){var As=A._NewObject(C.AEB,0);this.Ex=null;As.extent=this.getExtent(
);As.Bf=BL;As.NS=Aih;As.Ai4=this.Ev;As.Ai5=this.EG;this.Ex=As;},Au$:function(BL,
M4){var B;var E0=this.P5;var As=(C.AEB.isPrototypeOf(B=this.Ex)?B:null);var x1=As.
extent[0];var y1=As.extent[1];var x2=As.extent[2];var y2=As.extent[3];var Ki=[BL[
2]-BL[0],BL[3]-BL[1]];var B0=x2-x1;var BN=y2-y1;var tmp;if(!M4){var NV=[(B=As.Bf
)[2]-B[0],B[3]-B[1]];x1=x1-As.Bf[0];y1=y1-As.Bf[1];if(NV[0]!==Ki[0]){var HW=((E0&
0x4)===0x4);var HX=((E0&0x8)===0x8);var QN=((E0&0x1)===0x1);if(!HW&&(QN||!HX))x1=((
x1*Ki[0])/NV[0])|0;if(!HX&&(QN||!HW)){x2=x2-As.Bf[0];x2=((x2*Ki[0])/NV[0])|0;x2=
x2-Ki[0];}else x2=x2-As.Bf[2];x1=x1+BL[0];x2=x2+BL[2];if(!QN){if(HW&&!HX)x2=x1+B0;
else if(!HW&&HX)x1=x2-B0;else{x1=x1+((((x2-x1)-B0)/2)|0);x2=x1+B0;}}}else{x2=x2-
As.Bf[2];x1=x1+BL[0];x2=x2+BL[2];}if(NV[1]!==Ki[1]){var HY=((E0&0x10)===0x10);var
HV=((E0&0x20)===0x20);var QO=((E0&0x2)===0x2);if(!HY&&(QO||!HV))y1=((y1*Ki[1])/NV[
1])|0;if(!HV&&(QO||!HY)){y2=y2-As.Bf[1];y2=((y2*Ki[1])/NV[1])|0;y2=y2-Ki[1];}else
y2=y2-As.Bf[3];y1=y1+BL[1];y2=y2+BL[3];if(!QO){if(HY&&!HV)y2=y1+BN;else if(!HY&&
HV)y1=y2-BN;else{y1=y1+((((y2-y1)-BN)/2)|0);y2=y1+BN;}}}else{y2=y2-As.Bf[3];y1=y1+
BL[1];y2=y2+BL[3];}}else{switch(M4){case 3:{x1=BL[0];x2=x1+B0;}break;case 4:{x2=
BL[2];x1=x2-B0;}break;case 1:{y1=BL[1];y2=y1+BN;}break;case 2:{y2=BL[3];y1=y2-BN;
}break;default:;}if((M4===3)||(M4===4)){var HY=((E0&0x10)===0x10);var HV=((E0&0x20
)===0x20);var QO=((E0&0x2)===0x2);if(QO){y1=BL[1];y2=BL[3];}else if(HY&&!HV){y1=
BL[1];y2=y1+BN;}else if(HV&&!HY){y2=BL[3];y1=y2-BN;}else{y1=BL[1]+((((BL[3]-BL[1
])-BN)/2)|0);y2=y1+BN;}}if((M4===1)||(M4===2)){var HW=((E0&0x4)===0x4);var HX=((
E0&0x8)===0x8);var QN=((E0&0x1)===0x1);if(QN){x1=BL[0];x2=BL[2];}else if(HW&&!HX
){x1=BL[0];x2=x1+B0;}else if(HX&&!HW){x2=BL[2];x1=x2-B0;}else{x1=BL[0]+((((BL[2]-
BL[0])-B0)/2)|0);x2=x1+B0;}}}As.isEmpty=(x1>=x2)||(y1>=y2);B0=x2-x1;BN=y2-y1;if(
As.Ai5[0]<As.Ai4[0]){tmp=x1;x1=x2-1;x2=tmp-1;}if(As.Ai5[1]<As.Ai4[1]){tmp=y1;y1=
y2-1;y2=tmp-1;}if((x2-x1)===1)x2=x1;if((y2-y1)===1)y2=y1;if(((this.U&0x100)===0x100
)){this.Ev=[x1,y1];this.EG=[x2,y2];}else{this.DO([x1,y1]);this.DE([x2,y2]);this.
Ex=As;}return[B0,BN];},Anw:function(aOffset,AtL){if(AtL){this.Ev=A.abf(this.Ev,aOffset
);this.EG=A.abf(this.EG,aOffset);}else{this.DO(A.abf(this.Ev,aOffset));this.DE(A.
abf(this.EG,aOffset));}},GetExtent:function(){if(!!this.Ex&&this.Ex.isEmpty)return BC;
return this.getExtent();},getExtent:function(){var x1=this.Ev[0];var y1=this.Ev[
1];var x2=this.EG[0];var y2=this.EG[1];var B0=x2-x1;var BN=y2-y1;var tmp;if(B0<0
)B0=-B0;if(BN<0)BN=-BN;if(B0>=BN){if(x2>x1)x2=x2-1;if(x2<x1)x2=x2+1;}if(BN>=B0){
if(y2>y1)y2=y2-1;if(y2<y1)y2=y2+1;}if(x2<x1){tmp=x1;x1=x2;x2=tmp;}if(y2<y1){tmp=
y1;y1=y2;y2=tmp;}return[x1,y1,x2+1,y2+1];},DE:function(E){var B;if(A.aaX(E,this.
EG))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.
Ex=null;this.EG=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.
U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JU],this);}},DO:function(
E){var B;if(A.aaX(E,this.Ev))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(
this.GetClipping());this.Ex=null;this.Ev=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&
0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab
,B.JU],this);}},_Init:function(aArg){C.Ck._Init.call(this,aArg);this.__proto__=C.
Akr;},_className:"Core::LineView"};C.ZR={KI:A.wf,MU:A.wf,EG:A.wf,Ev:A.wf,Aue:function(
BL,Aih){var As=A._NewObject(C.AEC,0);this.Ex=null;As.extent=this.GetExtent();As.
Bf=BL;As.NS=Aih;As.Ai4=this.Ev;As.Ai5=this.EG;As.ABh=this.MU;As.ABi=this.KI;this.
Ex=As;},Au$:function(BL,M4){var B;var E0=this.P5;var As=(C.AEC.isPrototypeOf(B=this.
Ex)?B:null);var x1=As.extent[0];var y1=As.extent[1];var x2=As.extent[2];var y2=As.
extent[3];var Ki=[BL[2]-BL[0],BL[3]-BL[1]];var B0=x2-x1;var BN=y2-y1;if(!M4){var
NV=[(B=As.Bf)[2]-B[0],B[3]-B[1]];x1=x1-As.Bf[0];y1=y1-As.Bf[1];if(NV[0]!==Ki[0]){
var HW=((E0&0x4)===0x4);var HX=((E0&0x8)===0x8);var QN=((E0&0x1)===0x1);if(!HW&&(
QN||!HX))x1=((x1*Ki[0])/NV[0])|0;if(!HX&&(QN||!HW)){x2=x2-As.Bf[0];x2=((x2*Ki[0]
)/NV[0])|0;x2=x2-Ki[0];}else x2=x2-As.Bf[2];x1=x1+BL[0];x2=x2+BL[2];if(!QN){if(HW&&
!HX)x2=x1+B0;else if(!HW&&HX)x1=x2-B0;else{x1=x1+((((x2-x1)-B0)/2)|0);x2=x1+B0;}
}}else{x2=x2-As.Bf[2];x1=x1+BL[0];x2=x2+BL[2];}if(NV[1]!==Ki[1]){var HY=((E0&0x10
)===0x10);var HV=((E0&0x20)===0x20);var QO=((E0&0x2)===0x2);if(!HY&&(QO||!HV))y1=((
y1*Ki[1])/NV[1])|0;if(!HV&&(QO||!HY)){y2=y2-As.Bf[1];y2=((y2*Ki[1])/NV[1])|0;y2=
y2-Ki[1];}else y2=y2-As.Bf[3];y1=y1+BL[1];y2=y2+BL[3];if(!QO){if(HY&&!HV)y2=y1+BN;
else if(!HY&&HV)y1=y2-BN;else{y1=y1+((((y2-y1)-BN)/2)|0);y2=y1+BN;}}}else{y2=y2-
As.Bf[3];y1=y1+BL[1];y2=y2+BL[3];}}else{switch(M4){case 3:{x1=BL[0];x2=x1+B0;}break;
case 4:{x2=BL[2];x1=x2-B0;}break;case 1:{y1=BL[1];y2=y1+BN;}break;case 2:{y2=BL[
3];y1=y2-BN;}break;default:;}if((M4===3)||(M4===4)){var HY=((E0&0x10)===0x10);var
HV=((E0&0x20)===0x20);var QO=((E0&0x2)===0x2);if(QO){y1=BL[1];y2=BL[3];}else if(
HY&&!HV){y1=BL[1];y2=y1+BN;}else if(HV&&!HY){y2=BL[3];y1=y2-BN;}else{y1=BL[1]+((((
BL[3]-BL[1])-BN)/2)|0);y2=y1+BN;}}if((M4===1)||(M4===2)){var HW=((E0&0x4)===0x4);
var HX=((E0&0x8)===0x8);var QN=((E0&0x1)===0x1);if(QN){x1=BL[0];x2=BL[2];}else if(
HW&&!HX){x1=BL[0];x2=x1+B0;}else if(HX&&!HW){x2=BL[2];x1=x2-B0;}else{x1=BL[0]+((((
BL[2]-BL[0])-B0)/2)|0);x2=x1+B0;}}}As.isEmpty=(x1>=x2)||(y1>=y2);B0=(x2-x1)-1;BN=(
y2-y1)-1;var AiJ=As.extent[0];var AiL=As.extent[1];var Agh=(As.extent[2]-AiJ)-1;
var Agg=(As.extent[3]-AiL)-1;if(!Agh)Agh=1;if(!Agg)Agg=1;if(((this.U&0x100)===0x100
)){this.Ev=[x1+((((As.Ai4[0]-AiJ)*B0)/Agh)|0),y1+((((As.Ai4[1]-AiL)*BN)/Agg)|0)];
this.EG=[x1+((((As.Ai5[0]-AiJ)*B0)/Agh)|0),y1+((((As.Ai5[1]-AiL)*BN)/Agg)|0)];this.
MU=[x1+((((As.ABh[0]-AiJ)*B0)/Agh)|0),y1+((((As.ABh[1]-AiL)*BN)/Agg)|0)];this.KI=[
x1+((((As.ABi[0]-AiJ)*B0)/Agh)|0),y1+((((As.ABi[1]-AiL)*BN)/Agg)|0)];}else{this.
DO([x1+((((As.Ai4[0]-AiJ)*B0)/Agh)|0),y1+((((As.Ai4[1]-AiL)*BN)/Agg)|0)]);this.DE([
x1+((((As.Ai5[0]-AiJ)*B0)/Agh)|0),y1+((((As.Ai5[1]-AiL)*BN)/Agg)|0)]);this.KF([x1+((((
As.ABh[0]-AiJ)*B0)/Agh)|0),y1+((((As.ABh[1]-AiL)*BN)/Agg)|0)]);this.J7([x1+((((As.
ABi[0]-AiJ)*B0)/Agh)|0),y1+((((As.ABi[1]-AiL)*BN)/Agg)|0)]);this.Ex=As;}return[B0+
1,BN+1];},Anw:function(aOffset,AtL){if(AtL){this.Ev=A.abf(this.Ev,aOffset);this.
EG=A.abf(this.EG,aOffset);this.MU=A.abf(this.MU,aOffset);this.KI=A.abf(this.KI,aOffset
);}else{this.DO(A.abf(this.Ev,aOffset));this.DE(A.abf(this.EG,aOffset));this.KF(
A.abf(this.MU,aOffset));this.J7(A.abf(this.KI,aOffset));}},GetExtent:function(){
if(!!this.Ex&&this.Ex.isEmpty)return BC;var x1=this.Ev[0];var y1=this.Ev[1];var x2=
this.MU[0];var y2=this.MU[1];if((((this.KI[0]!==x1)||(this.EG[1]!==y1))||(this.EG[
0]!==x2))||(this.KI[1]!==y2)){if(this.EG[0]<x1)x1=this.EG[0];if(this.MU[0]<x1)x1=
this.MU[0];if(this.KI[0]<x1)x1=this.KI[0];if(this.EG[1]<y1)y1=this.EG[1];if(this.
MU[1]<y1)y1=this.MU[1];if(this.KI[1]<y1)y1=this.KI[1];if(this.Ev[0]>x2)x2=this.Ev[
0];if(this.EG[0]>x2)x2=this.EG[0];if(this.KI[0]>x2)x2=this.KI[0];if(this.Ev[1]>y2
)y2=this.Ev[1];if(this.EG[1]>y2)y2=this.EG[1];if(this.KI[1]>y2)y2=this.KI[1];}else{
var tmp;if(x2<x1){tmp=x1;x1=x2;x2=tmp;}if(y2<y1){tmp=y1;y1=y2;y2=tmp;}}return[x1
,y1,x2+1,y2+1];},J7:function(E){var B;if(A.aaX(E,this.KI))return;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Ex=null;this.KI=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&
0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=
this.Ab.U|0x4000;A.pe([B=this.Ab,B.JU],this);}},KF:function(E){var B;if(A.aaX(E,
this.MU))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping()
);this.Ex=null;this.MU=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.
U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JU],this);}},DE:function(
E){var B;if(A.aaX(E,this.EG))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(
this.GetClipping());this.Ex=null;this.EG=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&
0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab
,B.JU],this);}},DO:function(E){var B;if(A.aaX(E,this.Ev))return;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Ex=null;this.Ev=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&
0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=
this.Ab.U|0x4000;A.pe([B=this.Ab,B.JU],this);}},ARW:function(K8){var HF=A.abi(4,
A.wf,null);var O=0;var Ik=3;var A3j=false;var A3k=false;HF.Set(0,this.Ev);HF.Set(
1,this.EG);HF.Set(2,this.MU);HF.Set(3,this.KI);while(O<4){var Bh4=HF.Get(O)[0];var
AL5=HF.Get(O)[1];var BD0=HF.Get(Ik)[0];var A5B=HF.Get(Ik)[1];if(((AL5>K8[1])!==(
A5B>K8[1]))||((AL5<K8[1])!==(A5B<K8[1]))){var Es=((((BD0-Bh4)*(K8[1]-AL5))/(A5B-
AL5))|0)+Bh4;if(K8[0]>Es)A3j=!A3j;if(K8[0]<Es)A3k=!A3k;}Ik=O;O=O+1;}return A3j||
A3k;},Bkx:function(){return((((this.Ev[0]===this.KI[0])&&(this.EG[0]===this.MU[0
]))&&(this.Ev[1]===this.EG[1]))&&(this.MU[1]===this.KI[1]))||((((this.Ev[0]===this.
EG[0])&&(this.MU[0]===this.KI[0]))&&(this.Ev[1]===this.KI[1]))&&(this.EG[1]===this.
MU[1]));},_Init:function(aArg){C.Ck._Init.call(this,aArg);this.__proto__=C.ZR;},
_className:"Core::QuadView"};C.Ew={M:A.wg,Aue:function(BL,Aih){var As=A._NewObject(
C.ArE,0);As.extent=this.M;As.Bf=BL;As.NS=Aih;this.Ex=As;},Au$:function(BL,M4){var
B;var E0=this.P5;var As=this.Ex;var x1=As.extent[0];var y1=As.extent[1];var x2=As.
extent[2];var y2=As.extent[3];var Ki=[BL[2]-BL[0],BL[3]-BL[1]];var B0=x2-x1;var BN=
y2-y1;if(!M4){var NV=[(B=As.Bf)[2]-B[0],B[3]-B[1]];x1=x1-As.Bf[0];y1=y1-As.Bf[1];
if(NV[0]!==Ki[0]){var HW=((E0&0x4)===0x4);var HX=((E0&0x8)===0x8);var QN=((E0&0x1
)===0x1);if(!HW&&(QN||!HX))x1=((x1*Ki[0])/NV[0])|0;if(!HX&&(QN||!HW)){x2=x2-As.Bf[
0];x2=((x2*Ki[0])/NV[0])|0;x2=x2-Ki[0];}else x2=x2-As.Bf[2];x1=x1+BL[0];x2=x2+BL[
2];if(!QN){if(HW&&!HX)x2=x1+B0;else if(!HW&&HX)x1=x2-B0;else{x1=x1+((((x2-x1)-B0
)/2)|0);x2=x1+B0;}}}else{x2=x2-As.Bf[2];x1=x1+BL[0];x2=x2+BL[2];}if(NV[1]!==Ki[1
]){var HY=((E0&0x10)===0x10);var HV=((E0&0x20)===0x20);var QO=((E0&0x2)===0x2);if(
!HY&&(QO||!HV))y1=((y1*Ki[1])/NV[1])|0;if(!HV&&(QO||!HY)){y2=y2-As.Bf[1];y2=((y2
*Ki[1])/NV[1])|0;y2=y2-Ki[1];}else y2=y2-As.Bf[3];y1=y1+BL[1];y2=y2+BL[3];if(!QO
){if(HY&&!HV)y2=y1+BN;else if(!HY&&HV)y1=y2-BN;else{y1=y1+((((y2-y1)-BN)/2)|0);y2=
y1+BN;}}}else{y2=y2-As.Bf[3];y1=y1+BL[1];y2=y2+BL[3];}}else{switch(M4){case 3:{x1=
BL[0];x2=x1+B0;}break;case 4:{x2=BL[2];x1=x2-B0;}break;case 1:{y1=BL[1];y2=y1+BN;
}break;case 2:{y2=BL[3];y1=y2-BN;}break;default:;}if((M4===3)||(M4===4)){var HY=((
E0&0x10)===0x10);var HV=((E0&0x20)===0x20);var QO=((E0&0x2)===0x2);if(QO){y1=BL[
1];y2=BL[3];}else if(HY&&!HV){y1=BL[1];y2=y1+BN;}else if(HV&&!HY){y2=BL[3];y1=y2-
BN;}else{y1=BL[1]+((((BL[3]-BL[1])-BN)/2)|0);y2=y1+BN;}}if((M4===1)||(M4===2)){var
HW=((E0&0x4)===0x4);var HX=((E0&0x8)===0x8);var QN=((E0&0x1)===0x1);if(QN){x1=BL[
0];x2=BL[2];}else if(HW&&!HX){x1=BL[0];x2=x1+B0;}else if(HX&&!HW){x2=BL[2];x1=x2-
B0;}else{x1=BL[0]+((((BL[2]-BL[0])-B0)/2)|0);x2=x1+B0;}}}As.isEmpty=(x1>=x2)||(y1>=
y2);if(((this.U&0x100)===0x100))this.M=[x1,y1,x2,y2];else{this.H([x1,y1,x2,y2]);
this.Ex=As;}return[x2-x1,y2-y1];},Anw:function(aOffset,AtL){if(AtL)this.M=A.abh(
this.M,aOffset);else this.H(A.abh(this.M,aOffset));},GetExtent:function(){return this.
M;},H:function(E){var B;if(A.aaY(E,this.M))return;if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.GetClipping());this.Ex=null;this.M=E;if(!!this.Ab&&((this.U&
0x1)===0x1))this.Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&0x400)===0x400
))&&!((this.Ab.U&0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;
A.pe([B=this.Ab,B.JU],this);}},_Init:function(aArg){C.Ck._Init.call(this,aArg);this.
__proto__=C.Ew;},_className:"Core::RectView"};C.P={B$:null,Ca:null,AKZ:null,FJ:null
,He:null,XN:null,Ap5:null,AV:null,G_:255,Az7:0,Az_:0,Az9:0,Az8:0,Init:function(aArg
){this.An();},Kv:function(C2,aClip,aOffset,Cl,aBlend){var B;Cl=((Cl+1)*this.G_)>>
8;aBlend=aBlend&&((this.U&0x2)===0x2);if(!this.FJ||(C2.C4===this))this.Bd5(C2,aClip
,A.abf(aOffset,this.M.slice(0,2)),Cl,aBlend);else{var B6=255|(255<<8)|(255<<16)|((
Cl&0xFF)<<24);this.FJ.Update();C2.A6P(aClip,this.FJ,0,A.abh(this.M,aOffset),Cg,B6
,B6,B6,B6,aBlend);}},GetClipping:function(){var B;var Az=this.M;if(!!this.FJ)return Az;
Az=[].concat(Az[0]-this.Az8,Az.slice(1,4));Az=A.abP(Az,Az[1]-this.Az_);Az=A.abN(
Az,Az[2]+this.Az9);Az=[].concat(Az.slice(0,3),Az[3]+this.Az7);if(((this.U&0x80000
)===0x80000)){var Aqg=BC;var X;for(X=this.B$;!!X;X=X.Ai)if(((X.U&0x1)===0x1))Aqg=
A.wC(Aqg,X.GetClipping());Az=A.wC(Az,A.abh(Aqg,this.M.slice(0,2)));}return Az;},
Yy:function(Dd,BI,Ou,AaB,Adk,Adj){var B;var X=this.Ca;var Apz=null;var AE=BC;var
Kj=null;var A3F=!!this.XN&&(!!this.XN.FW||!!this.XN.B$);if(((B=A.lb(Dd,this.M))[
0]>=B[2])||(B[1]>=B[3]))return null;Dd=A.abg(Dd,this.M.slice(0,2));if(!!Adk){X=Adk;
while(!!X&&(X.Ab!==this))X=X.Ab;}while(!!X){if(((X.U&0x400)===0x400)&&!Kj){Kj=X.
AJ;while(!!Kj&&!((Kj.U&0x200)===0x200))Kj=Kj.AJ;if(!!Kj)AE=A.lb(Dd,Kj.GetExtent(
));else AE=BC;}if(Kj===X){Kj=null;AE=BC;}if((!!AaB&&!!(C.P.isPrototypeOf(X)?X:null
))||((((((X.U&0x8)===0x8)&&((X.U&0x10)===0x10))&&!((X.U&0x40000)===0x40000))&&!((
X.U&0x20000)===0x20000))&&(!((X.U&0x10000)===0x10000)||((this.He.C4===X)&&!A3F))
)){var extent=X.GetExtent();var AKs=AaB;var Apj=null;if(AKs===X)AKs=null;if(((X.
U&0x400)===0x400)){if(!(((B=A.lb(extent,AE))[0]>=B[2])||(B[1]>=B[3])))Apj=X.Yy(AE
,BI,Ou,AKs,Adk,Adj);}else if(!(((B=A.lb(extent,Dd))[0]>=B[2])||(B[1]>=B[3]))||(AaB===
X))Apj=X.Yy(Dd,BI,Ou,AKs,Adk,Adj);X=X.AJ;if(!!Apj){if(!Apz||((Apj.Avj<Apz.Avj)&&(
Apj.Avj>=0)))Apz=Apj;if(!Apj.Avj)X=null;}}else X=X.AJ;Adk=null;}return Apz;},Au1:
function(Dd){var B;var F;var X=this.B$;var LQ=BC;var ABb=true;var result=(Dd=F=A.
abg(Dd,this.M.slice(0,2)),F);while(!!X){if(((X.U&0x200)===0x200)){var Auq=(C.Z.isPrototypeOf(
X)?X:null);LQ=A.lb(Dd,Auq.M);ABb=((Auq.U&0x1)===0x1);}if(((X.U&0x1)===0x1)){if(((
X.U&0x400)===0x400)){if(ABb){var AE=A.lb(X.GetClipping(),LQ);if(!((AE[0]>=AE[2])||(
AE[1]>=AE[3])))result=A.wC(result,X.Au1(AE));}}else{var AE=A.lb(X.GetClipping(),
Dd);if(!((AE[0]>=AE[2])||(AE[1]>=AE[3])))result=A.wC(result,X.Au1(AE));}}X=X.Ai;
}return A.lb(A.abh(result,this.M.slice(0,2)),this.M);},Ct:function(RI,Vk){var B;
var TD=this.U;if(((!!this.Ab&&!!!this.FJ)&&((this.U&0x80001)===0x80001))&&((Vk&0x80000
)===0x80000))this.Ab.Bj(this.GetClipping());C.Ew.Ct.call(this,RI,Vk);if((((!!this.
Ab&&!!!this.FJ)&&((this.U&0x1)===0x1))&&((RI&0x80000)===0x80000))&&!((TD&0x80000
)===0x80000))this.Ab.Bj(this.GetClipping());var XM=this.U^TD;if(!!this.AV&&((XM&
0x40)===0x40)){if(((this.U&0x40)===0x40))this.AV.Ct(0x40,0x0);else this.AV.Ct(0x0
,0x40);}if(!!this.He&&((XM&0x40)===0x40)){if(((this.U&0x40)===0x40)&&((this.He.C4.
U&0x14)===0x14))this.He.C4.Ct(0x40,0x0);else this.He.C4.Ct(0x0,0x40);}if(((XM&0x10
)===0x10)){var X;for(X=this.B$;!!X;X=X.Ai)if((((X.U&0x300000)===0x300000)&&!((X.
U&0x80)===0x80))&&(!((X.U&0x10000)===0x10000)||(this.He.C4===X)))X.Ct(RI&0x10,Vk&
0x10);}if(!!XM){this.U=this.U|0x8000;A.pe([this,this.ABS],this);}},H:function(E){
var B;if(A.aaY(E,this.M))return;var Amc=[(B=this.M)[2]-B[0],B[3]-B[1]];var AK6=[
E[2]-E[0],E[3]-E[1]];var Aqc=!A.aaX(Amc,AK6);if(Aqc&&!!this.FJ){this.FJ.Ar8(AK6);
A.we(this,0);A.we(this.FJ,0);}C.Ew.H.call(this,E);if((Aqc&&(Amc[0]>0))&&(Amc[1]>
0)){var Bf=[].concat(Cg,Amc);var X=this.B$;while(!!X){if((!X.Ex&&(X.P5!==0x14))&&
!((X.U&0x400)===0x400))X.Aue(Bf,null);X=X.Ai;}}if(Aqc){this.U=this.U|0x5000;A.pe([
this,this.ABS],this);}},A4M:function(CP){var Be5=(C.KeyEvent.isPrototypeOf(CP)?CP:
null);var D8=this.AKZ;if(!Be5)return null;while(!!D8&&(!D8.Bw||!D8.G6(Be5)))D8=D8.
Ai;return D8;},BDK:function(G){if(!!this.FJ){this.FJ.C4=this;var AE=A.abg(this.Au1(
A.abh(this.FJ.Q3,this.M.slice(0,2))),this.M.slice(0,2));this.FJ.AvC(AE,AE,0x00000000
,0x00000000,0x00000000,0x00000000,false);this.Bd5(this.FJ,AE,Cg,255,true);this.FJ.
C4=null;}},Bd5:function(C2,aClip,aOffset,Cl,aBlend){var B;var X=this.B$;var LQ=BC;
var ABb=true;this.Bju(C2,aClip,aOffset,Cl,aBlend);while(!!X){if(((X.U&0x200)===0x200
)){var Auq=(C.Z.isPrototypeOf(X)?X:null);ABb=((Auq.U&0x1)===0x1);LQ=aClip;if(!((
Auq.U&0x80000)===0x80000))LQ=A.lb(LQ,A.abh(Auq.M,aOffset));}if(((X.U&0x1)===0x1)
){if(((X.U&0x400)===0x400)){if(ABb){var AE=A.lb(A.abh(X.GetClipping(),aOffset),LQ
);if(!((AE[0]>=AE[2])||(AE[1]>=AE[3])))X.Kv(C2,AE,aOffset,Cl,aBlend);}}else{var AE=
A.lb(A.abh(X.GetClipping(),aOffset),aClip);if(!((AE[0]>=AE[2])||(AE[1]>=AE[3])))
X.Kv(C2,AE,aOffset,Cl,aBlend);}}X=X.Ai;}this.Bjx(C2,aClip,aOffset,Cl,aBlend);},Bg2:
function(){var B;var A3c=((this.U&0x1000)===0x1000);var AiQ=[0,0,(B=this.M)[2]-B[
0],B[3]-B[1]];var AaK=false;var AdC=BC;var K$=BC;var AaL=Cg;var Aua=0;var Aub=0;
var At$=0;var QG=0;var X=this.Ca;var Kj=null;var Al6=null;while(!!X){if(((X.U&0x800
)===0x800)){AaK=true;X.U=X.U&~0x800;}if(AaK&&((X.U&0x200)===0x200)){AaK=false;if(
!!(C.Z.isPrototypeOf(X)?X:null).Ahc)X.U=X.U|0x1000;}X=X.AJ;}AaK=false;X=this.B$;
if(A3c){this.U=this.U&~0x1000;A3c=!((AiQ[0]>=AiQ[2])||(AiQ[1]>=AiQ[3]));}this.U=
this.U|0x2000;while(!!X){if(!Al6&&(At$!==QG)){var Ad0=X;var ALt=0;var ABx=AdC[2]-
AdC[0];var AzH=AdC[3]-AdC[1];var AKg=0;var Aqo=Cg;do if(((Ad0.U&0x200)===0x200))
Ad0=null;else if(((Ad0.U&0x401)===0x401)){Aqo=[(B=Ad0.GetExtent())[2]-B[0],B[3]-
B[1]];if((QG===3)||(QG===4))ABx=ABx-Aqo[0];if((QG===1)||(QG===2))AzH=AzH-Aqo[1];
if(!Al6||((ABx>=0)&&(AzH>=0))){Al6=Ad0;Ad0=Ad0.Ai;if((QG===3)||(QG===4)){ABx=ABx-
Aua;if(Aqo[1]>ALt)ALt=Aqo[1];}if((QG===1)||(QG===2)){AzH=AzH-Aub;if(Aqo[0]>AKg)AKg=
Aqo[0];}}else Ad0=null;}else Ad0=Ad0.Ai;while(!!Ad0);if(!Al6)Al6=Kj;K$=AdC;switch(
At$){case 9:case 11:K$=[].concat(K$.slice(0,3),K$[1]+ALt);break;case 10:case 12:
K$=A.abP(K$,K$[3]-ALt);break;case 5:case 7:K$=A.abN(K$,K$[0]+AKg);break;case 6:case
8:K$=[].concat(K$[2]-AKg,K$.slice(1,4));break;default:;}}if(((X.U&0x400)===0x400
)){if(!!X.Ex&&(X.Ex.NS!==Kj))X.Ex=null;if((!X.Ex&&AaK)&&((X.P5!==0x14)||!!QG))X.
Aue(K$,Kj);}if(!!X.Ex){if(A3c&&!((X.U&0x400)===0x400))X.Au$(AiQ,0);if(AaK&&((X.U&
0x400)===0x400)){var C8=X.Au$(A.abh(K$,AaL),QG);if(((X.U&0x1)===0x1)){var Br=Cg;
switch(QG){case 3:Br=[C8[0]+Aua,Br[1]];break;case 4:Br=[-C8[0]-Aua,Br[1]];break;
case 1:Br=[Br[0],C8[1]+Aub];break;case 2:Br=[Br[0],-C8[1]-Aub];break;default:;}AaL=
A.abf(AaL,Br);}}}if(((X.U&0x200)===0x200)){if(AaK)A.pe(Kj.Eq,Kj);AaK=((X.U&0x1000
)===0x1000);Kj=(C.Z.isPrototypeOf(X)?X:null);if(AaK){X.U=X.U&~0x1000;At$=Kj.Ahc;
QG=At$;AdC=A.abh(Kj.M,Kj.Bs);K$=AdC;AaL=Cg;Aua=Kj.Space+Kj.AVJ;Aub=Kj.Space;AaK=
!((AdC[0]>=AdC[2])||(AdC[1]>=AdC[3]));Al6=null;switch(At$){case 9:case 10:QG=3;break;
case 11:case 12:QG=4;break;case 5:case 6:QG=1;break;case 7:case 8:QG=2;break;default:;
}}if(AaK)this.Bj(Kj.M);}if(X===Al6){switch(At$){case 9:case 11:AaL=[0,(AaL[1]+(K$[
3]-K$[1]))+Aub];break;case 10:case 12:AaL=[0,(AaL[1]-(K$[3]-K$[1]))-Aub];break;case
5:case 7:AaL=[(AaL[0]+(K$[2]-K$[0]))+Aua,0];break;case 6:case 8:AaL=[(AaL[0]-(K$[
2]-K$[0]))-Aua,0];break;default:;}Al6=null;}X=X.Ai;}if(AaK)A.pe(Kj.Eq,Kj);this.U=
this.U&~0x2000;this.Bl([AiQ[2]-AiQ[0],AiQ[3]-AiQ[1]]);},JU:function(G){A.pe([this
,this.ABS],this);},ABS:function(G){var B;var BDS=((this.U&0x1000)===0x1000);if(((
this.U&0x4000)===0x4000)){this.U=this.U&~0x4000;this.Bg2();}if(((this.U&0x8000)===
0x8000)||BDS){this.U=this.U&~0x8000;this.Aj(this.U);}},Bb:function(E){var B;if(!
!E&&(E.Ab!==this))throw new Error(E_);if(!!E&&!((E.U&0x14)===0x14))E=null;if(!!E&&((
E.U&0x10000)===0x10000))E=null;if(E===this.AV)return;if(!!this.AV)this.AV.Ct(0x0
,0x60);this.AV=E;if(!!E){if(((this.U&0x40)===0x40))E.Ct(0x60,0x0);else E.Ct(0x20
,0x0);}},Bcd:function(Ar){this.Bb(Ar);},AS$:function(){return!!this.FJ;},Ar4:function(
E){var B;if(!!this.FJ===E)return;if(!E){this.FJ.AE0=null;this.FJ.Ar8(Cg);this.FJ=
null;}if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if(E){this.
FJ=A._NewObject(A.Graphics.Canvas,0);this.FJ.Ar8([(B=this.M)[2]-B[0],B[3]-B[1]]);
this.FJ.AE0=[this,this.BDK];}A.we(this,0);},A9C:function(){var B;return((this.U&
0x100000)===0x100000);},Aq:function(E){if(E)this.Ct(0x100000,0x0);else this.Ct(0x0
,0x100000);},C0:function(E){var B;if(E>255)E=255;if(E<0)E=0;if(E===this.G_)return;
this.G_=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());},A1b:
function(Ar){this.C0(Ar);},Af:function(E){if(E)this.Ct(0x400,0x0);else this.Ct(0x0
,0x400);},Bm1:function(E){if(E)this.Ct(0x2,0x0);else this.Ct(0x0,0x2);},Ft:function(
){var B;return((this.U&0x1)===0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.
Ct(0x0,0x1);},ExtendClipping:function(AoW,AoX,AoY,AoV){var B;var Azy=this.M;var RP=
Azy;if(AoW<0)AoW=0;if(AoW>255)AoW=255;if(AoX<0)AoX=0;if(AoX>255)AoX=255;if(AoY<0
)AoY=0;if(AoY>255)AoY=255;if(AoV<0)AoV=0;if(AoV>255)AoV=255;RP=[].concat(RP[0]-(
Math.max(AoW,this.Az8)&0xFF),RP.slice(1,4));RP=A.abN(RP,RP[2]+(Math.max(AoX,this.
Az9)&0xFF));RP=A.abP(RP,RP[1]-(Math.max(AoY,this.Az_)&0xFF));RP=[].concat(RP.slice(
0,3),RP[3]+(Math.max(AoV,this.Az7)&0xFF));if(AoW!==this.Az8){if(((!!this.Ab&&((this.
U&0x1)===0x1))&&!!!this.FJ)&&!((this.U&0x80000)===0x80000)){var Az=RP;Az=A.abN(Az
,Azy[0]);this.Ab.Bj(Az);}this.Az8=AoW&0xFF;}if(AoX!==this.Az9){if(((!!this.Ab&&((
this.U&0x1)===0x1))&&!!!this.FJ)&&!((this.U&0x80000)===0x80000)){var Az=RP;Az=[].
concat(Azy[2],Az.slice(1,4));this.Ab.Bj(Az);}this.Az9=AoX&0xFF;}if(AoY!==this.Az_
){if(((!!this.Ab&&((this.U&0x1)===0x1))&&!!!this.FJ)&&!((this.U&0x80000)===0x80000
)){var Az=RP;Az=[].concat(Az.slice(0,3),Azy[1]);this.Ab.Bj(Az);}this.Az_=AoY&0xFF;
}if(AoV!==this.Az7){if(((!!this.Ab&&((this.U&0x1)===0x1))&&!!!this.FJ)&&!((this.
U&0x80000)===0x80000)){var Az=RP;Az=A.abP(Az,Azy[3]);this.Ab.Bj(Az);}this.Az7=AoV&
0xFF;}},Bjx:function(C2,aClip,aOffset,Cl,aBlend){},Bju:function(C2,aClip,aOffset
,Cl,aBlend){},GetMaximalSize:function(){return Ht;},GetMinimalSize:function(){return Cg;
},AVQ:function(IB,Ot,Xz,Tt,Tu,Aii,Pq,RH,LO,LM,LN){var B;if(!this.He){this.AkX(IB
,Ot,Xz,Tt,Tu,null,null,LO,LM,LN);return;}var Amb=this.He;var JR=Amb.Ai;if(((IB.U&
0x10000)===0x10000)&&(this.He.C4!==IB))throw new Error(I5);var AdI=A._NewObject(
C.AOx,0);var RS=Amb.RS;var R2=null;var Ms=null;if(!!JR){R2=JR.R2;Ms=JR.Ms;}if(!!
JR&&!!Amb.Ap4)R2=Amb.Ap4;if(!!JR&&!!Pq)Ms=Pq;if(!!Aii)RS=Aii;if(!Ot)Ot=A._GetAutoObject(
A.acl.AsV);if(!Xz)Xz=Ot;if(!Tu)Tu=Tt;if(!Tt)Tt=Tu;AdI.RS=Xz;AdI.Ms=Tt;AdI.R2=Tu;
AdI.Ap4=RH;AdI.C4=IB;AdI.Ai=this.He.Ai;this.He.Ai=null;this.He=AdI;if(this.AV===
IB)this.Bb(null);Amb.C4.Ct(0x0,0x10040);if(((this.U&0x40)===0x40)&&((IB.U&0x4)===
0x4))IB.Ct(0x10040,0x0);else IB.Ct(0x10000,0x0);if(!!Ms){this.N6(JR.C4,Ms.Aer(),
null,null,LN);this.N6(Amb.C4,RS.Sr(),null,null,true);this.N6(AdI.C4,Ot.Ss(),LO,LM
,true);}else if(!!R2){this.N6(JR.C4,R2.Aes(),null,null,LN);this.N6(Amb.C4,RS.Sr(
),null,null,true);this.N6(AdI.C4,Ot.Ss(),LO,LM,true);}else if(!!RS){this.N6(Amb.
C4,RS.Sr(),null,null,LN);this.N6(AdI.C4,Ot.Ss(),LO,LM,true);}else this.N6(AdI.C4
,Ot.Ss(),LO,LM,LN);},AqX:function(IB,Aii,Pq,RH,LO,LM,LN){var B;if(!this.He)return;
if(!IB)return;var KO=this.He;var JR=this.He.Ai;var Ap_=null;while((!!KO&&(KO.C4!==
IB))&&!!KO.Ai){Ap_=KO;KO=JR;JR=KO.Ai;}if(!KO||(KO.C4!==IB))throw new Error(Iy);if(
!Ap_){this.He=JR;KO.Ai=null;}else{Ap_.Ai=JR;KO.Ai=null;}KO.C4.Ct(0x0,0x10040);if(((((
this.U&0x10)===0x10)&&!!JR)&&!Ap_)&&((JR.C4.U&0x200000)===0x200000))JR.C4.Ct(0x10
,0x0);if(((((this.U&0x40)===0x40)&&!!JR)&&!Ap_)&&((JR.C4.U&0x4)===0x4))JR.C4.Ct(
0x40,0x0);var RS=KO.RS;var R2=null;var Ms=null;if(!!JR)R2=JR.R2;if(!!JR&&!!KO.Ap4
)R2=KO.Ap4;if(!!JR&&!!RH)R2=RH;if(!!Ap_&&!!JR)Ms=JR.Ms;if((!!Ap_&&!!JR)&&!!Pq)Ms=
Pq;if(!!Aii)RS=Aii;if(!!Ms){this.N6(JR.C4,Ms.Aer(),null,null,LN);this.N6(KO.C4,RS.
Sr(),LO,LM,true);}else if(!!R2){this.N6(JR.C4,R2.Aes(),null,null,LN);this.N6(KO.
C4,RS.Sr(),LO,LM,true);}else this.N6(KO.C4,RS.Sr(),LO,LM,LN);},AkX:function(IB,Ot
,Xz,Tt,Tu,Pq,RH,LO,LM,LN){var B;if(!IB)return;if(!!this.He&&(this.He.C4===IB)){this.
AVQ(IB,Ot,Xz,Tt,Tu,null,Pq,RH,LO,LM,LN);return;}if(((IB.U&0x10000)===0x10000))throw new
Error(I5);var KO=A._NewObject(C.AOx,0);if(!!this.He&&!this.He.Ms){if(!RH)RH=Pq;if(
!Pq)Pq=RH;}var Ms=null;if(!!this.He)Ms=this.He.Ms;if(!!this.He&&!!Pq)Ms=Pq;if(!Ot
)Ot=A._GetAutoObject(A.acl.AsV);if(!Xz)Xz=Ot;if(!Tu)Tu=Tt;if(!Tt)Tt=Tu;KO.RS=Xz;
KO.Ms=Tt;KO.R2=Tu;KO.Ap4=RH;if(this.AV===IB)this.Bb(null);if(!!this.He&&((this.He.
C4.U&0x200000)===0x200000))this.He.C4.Ct(0x0,0x10);if(!!this.He)this.He.C4.Ct(0x0
,0x40);if(((this.U&0x40)===0x40)&&((IB.U&0x4)===0x4))IB.Ct(0x10040,0x0);else IB.
Ct(0x10000,0x0);KO.C4=IB;KO.Ai=this.He;this.He=KO;if(!!Ms){this.N6(this.He.Ai.C4
,Ms.Aer(),null,null,LN);this.N6(IB,Ot.Ss(),LO,LM,true);}else this.N6(IB,Ot.Ss(),
LO,LM,LN);},A7Z:function(Ae){var B;return(B=Ae)&&((this.U&B)===B);},A8B:function(
K8){var tmp=this;while(!!tmp){K8=A.abe(K8,tmp.M.slice(0,2));tmp=tmp.Ab;}return K8;
},Bku:function(K8){var tmp=this;while(!!tmp){K8=A.abf(K8,tmp.M.slice(0,2));tmp=tmp.
Ab;}return K8;},DispatchEvent:function(CP){var B;var X=this.AV;var B2=(C.P.isPrototypeOf(
X)?X:null);var GG=null;var A3F=!!this.XN&&(!!this.XN.FW||!!this.XN.B$);if(!!X&&((((
X.U&0x10000)===0x10000)||((X.U&0x40000)===0x40000))||((X.U&0x20000)===0x20000))){
X=null;B2=null;}if(!!this.He&&!A3F)GG=this.He.C4.DispatchEvent(CP);if(!GG&&!!B2)
GG=B2.DispatchEvent(CP);else if(!GG&&!!X)GG=X.G6(CP);if(!GG)GG=this.G6(CP);if(!GG
)GG=this.A4M(CP);return GG;},BroadcastEventAtPosition:function(CP,HC,aFilter){var
B;var X=this.Ca;var GG=null;while(!!X&&!GG){if((!aFilter||((B=aFilter)&&((X.U&B)===
B)))&&A.wa(X.GetExtent(),HC)){var B2=(C.P.isPrototypeOf(X)?X:null);if(!!B2)GG=B2.
BroadcastEventAtPosition(CP,A.abe(HC,B2.M.slice(0,2)),aFilter);else GG=X.G6(CP);
}X=X.AJ;}if(!GG)GG=this.G6(CP);return GG;},BroadcastEvent:function(CP,aFilter){var
B;var X=this.Ca;var GG=null;while(!!X&&!GG){if(!aFilter||((B=aFilter)&&((X.U&B)===
B))){var B2=(C.P.isPrototypeOf(X)?X:null);if(!!B2)GG=B2.BroadcastEvent(CP,aFilter
);else GG=X.G6(CP);}X=X.AJ;}if(!GG)GG=this.G6(CP);if(!GG)GG=this.A4M(CP);return GG;
},Bl:function(aSize){},Aj:function(Ae){},BkK:function(){this.U=this.U|0x4000;A.pe([
this,this.ABS],this);},An:function(){this.U=this.U|0x8000;A.pe([this,this.ABS],this
);},Bj:function(Dd){var B;var B2=this;while(!!B2&&!((Dd[0]>=Dd[2])||(Dd[1]>=Dd[3
]))){var AaH=B2.FJ;if(!B2.Ab&&(B2!==this)){B2.Bj(Dd);return;}if(!!AaH){var BBw=AaH.
Q3;AaH.Q3=A.wC(AaH.Q3,Dd);if(!A.aaY(BBw,AaH.Q3)){A.we(B2,0);A.we(AaH,0);}}if(!((
B2.U&0x1)===0x1))return;var Az=B2.M;Dd=A.abh(Dd,Az.slice(0,2));if(!!B2.FJ||!((B2.
U&0x80000)===0x80000)){if(!!!B2.FJ){Az=[].concat(Az[0]-B2.Az8,Az.slice(1,4));Az=
A.abP(Az,Az[1]-B2.Az_);Az=A.abN(Az,Az[2]+B2.Az9);Az=[].concat(Az.slice(0,3),Az[3
]+B2.Az7);}Dd=A.lb(Dd,Az);}B2=B2.Ab;}},QY:function(Ah,GD,aFilter){var B;if(!Ah||(
Ah.Ab!==this))return null;var Agz=A.aaI(Ah.GetExtent());var X=Ah;var A2n=null;var
BdI=0;var I_=0x10000;var ALp;if(((aFilter&0x10000)===0x10000))I_=0x0;var top=((GD===
4)||(GD===1))||(GD===6);var bottom=((GD===5)||(GD===3))||(GD===8);var left=((GD===
2)||(GD===1))||(GD===3);var right=((GD===7)||(GD===6))||(GD===8);if(((!top&&!bottom
)&&!left)&&!right)return null;while(!!X){X=X.AJ;if(!X)X=this.Ca;if(X===Ah)X=null;
if((!!X&&(!aFilter||((B=aFilter)&&((X.U&B)===B))))&&(!I_||!((B=I_)&&((X.U&B)===B
))))for(ALp=0;ALp<2;ALp++){var Az=X.GetExtent();var s=[Az[2]-Az[0],Az[3]-Az[1]];
if(!!!ALp){if((left&&(s[0]>s[1]))&&(Az[2]<Agz[0]))Az=[].concat(Az[2]-s[1],Az.slice(
1,4));if((right&&(s[0]>s[1]))&&(Az[0]>Agz[0]))Az=A.abN(Az,Az[0]+s[1]);if((top&&(
s[1]>s[0]))&&(Az[3]<Agz[1]))Az=A.abP(Az,Az[3]-s[0]);if((bottom&&(s[1]>s[0]))&&(Az[
1]>Agz[1]))Az=[].concat(Az.slice(0,3),Az[1]+s[0]);}var Br=A.abe(A.aaI(Az),Agz);var
RK=Br;if(RK[0]<0)RK=[-RK[0],RK[1]];if(RK[1]<0)RK=[RK[0],-RK[1]];if(((((!left||(Br[
0]<=-RK[1]))&&(!right||(Br[0]>=RK[1])))&&(!top||(Br[1]<=-RK[0])))&&(!bottom||(Br[
1]>=RK[0])))&&((RK[0]>0)||(RK[1]>0))){var RU=Br[0];var RW=Br[1];var Jv=Math.sqrt((
RU*RU)+(RW*RW));var AKY=0;if(!left&&!right)AKY=Jv/RK[1];if(!top&&!bottom)AKY=Jv/
RK[0];Jv=(Jv*AKY)*AKY;if((Jv<BdI)||!A2n){BdI=Jv;A2n=X;}}}}return A2n;},Aq5:function(
Ah,aFilter){var B;if(!!Ah&&(Ah.Ab!==this))return null;var X=this.Ca;var I_=0x10000;
if(((aFilter&0x10000)===0x10000))I_=0x0;if(!!Ah)X=Ah.AJ;while(!!X){if((!aFilter||((
B=aFilter)&&((X.U&B)===B)))&&(!I_||!((B=I_)&&((X.U&B)===B))))return X;X=X.AJ;}return null;
},T5:function(Ah,aFilter){var B;if(!!Ah&&(Ah.Ab!==this))return null;var X=this.B$;
var I_=0x10000;if(((aFilter&0x10000)===0x10000))I_=0x0;if(!!Ah)X=Ah.Ai;while(!!X
){if((!aFilter||((B=aFilter)&&((X.U&B)===B)))&&(!I_||!((B=I_)&&((X.U&B)===B))))return X;
X=X.Ai;}return null;},ADh:function(Ah,aFilter){var B;if(!Ah||(Ah.Ab!==this))return null;
var Al$=Ah.Ai;var Amm=Ah.AJ;var I_=0x10000;if(((aFilter&0x10000)===0x10000))I_=0x0;
while(!!Al$||!!Amm){if((!!Al$&&(!aFilter||((B=aFilter)&&((Al$.U&B)===B))))&&(!I_||
!((B=I_)&&((Al$.U&B)===B))))return Al$;if((!!Amm&&(!aFilter||((B=aFilter)&&((Amm.
U&B)===B))))&&(!I_||!((B=I_)&&((Amm.U&B)===B))))return Amm;if(!!Al$)Al$=Al$.Ai;if(
!!Amm)Amm=Amm.AJ;}return null;},De:function(aFilter){var B;var X=this.B$;var AE=
BC;var I_=0x10000;if(((aFilter&0x10000)===0x10000))I_=0x0;while(!!X){if((!((X.U&
0x400)===0x400)&&(!aFilter||((B=aFilter)&&((X.U&B)===B))))&&(!I_||!((B=I_)&&((X.
U&B)===B))))AE=A.wC(AE,X.GetExtent());X=X.Ai;}return AE;},N6:function(KN,FV,LO,LM
,LN){var B;if(!KN)return;if(!FV)throw new Error(Pk);if((!!FV.P||!!FV.Ab)||!!FV.PB
)throw new Error(Qn);if(!!KN.Ab&&(KN.Ab!==this))throw new Error(Qo);if(!this.XN)
this.XN=A._NewObject(C.AVV,0);FV.Ab=this;FV.P=KN;FV.AK_=LM;FV.A37=LO;if(!!KN.Ap5
)KN.Ap5.PB.BpF(KN.Ap5);KN.Ap5=FV;KN.U=KN.U|0x20000;if((LN&&!!this.XN.Ca)&&!this.
XN.Ca.ARS())(A.acl.ADc.isPrototypeOf(B=this.XN.Ca)?B:null).A5Q(FV);else{var PB=A.
_NewObject(A.acl.ADc,0);PB.A5Q(FV);this.XN.Bai(PB,false);}},AhQ:function(Ah,Ke){
var B;if(!Ah)throw new Error(CK);if(Ah.Ab!==this)throw new Error(Fi);if(!!Ke&&(Ke.
Ab!==this))throw new Error(LK);if(Ah.Ai===Ke)return;if(((Ah.U&0x401)===0x401)){if(
!!Ah.AJ&&!!Ah.Ex)Ah.AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.pe([
this,this.JU],this);}if(((Ah.U&0x200)===0x200)){if(!!Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;
Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JU],this);}if(!!Ah.Ai)Ah.Ai.
AJ=Ah.AJ;else this.Ca=Ah.AJ;if(!!Ah.AJ)Ah.AJ.Ai=Ah.Ai;else this.B$=Ah.Ai;var GF=
null;var IF=this.Ca;var L4=Ah.J$;if(!!Ke){GF=Ke;IF=Ke.AJ;}if(!!GF&&(L4>GF.J$))L4=
GF.J$;if(!!IF&&(L4<IF.J$))L4=IF.J$;if(L4!==Ah.J$){Ah.Ab=null;Ah.Asm(L4);Ah.Ab=this;
}if(!Ke){if(!!this.Ca)this.Ca.Ai=Ah;Ah.AJ=this.Ca;Ah.Ai=null;this.Ca=Ah;}else{Ah.
Ai=Ke;Ah.AJ=Ke.AJ;Ke.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;}if(this.B$===Ke)this.B$=Ah;if(((
Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());},ZT:function(Ah){var B;if(!Ah)throw new
Error(CK);if(Ah.Ab!==this)throw new Error(Fi);if(!Ah.Ai)return;var IF=this.Ca;var
L4=Ah.J$;while(!!IF&&(IF.J$>L4))IF=IF.AJ;if(((IF===Ah)||!IF)||(IF.Ai===Ah))return;
if(((Ah.U&0x401)===0x401)){if(!!Ah.AJ&&!!Ah.Ex)Ah.AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;
this.U=this.U|0x4000;A.pe([this,this.JU],this);}if(((Ah.U&0x200)===0x200)){if(!!
Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JU],this);}if(!
!Ah.AJ)Ah.AJ.Ai=Ah.Ai;else this.B$=Ah.Ai;Ah.Ai.AJ=Ah.AJ;Ah.AJ=IF;Ah.Ai=IF.Ai;IF.
Ai=Ah;if(!!Ah.Ai)Ah.Ai.AJ=Ah;else this.Ca=Ah;if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping(
));},Iw:function(Ah,Qx){var B;if(!Ah)throw new Error(CK);if(Ah.Ab!==this)throw new
Error(Fi);var IF=Ah;var GF=Ah;var L4=Ah.J$;while(((Qx>0)&&!!IF.Ai)&&(IF.Ai.J$<=L4
)){IF=IF.Ai;Qx=Qx-1;}while(((Qx<0)&&!!GF.AJ)&&(GF.AJ.J$>=L4)){GF=GF.AJ;Qx=Qx+1;}
if((IF===Ah)&&(GF===Ah))return;if(((Ah.U&0x401)===0x401)){if(!!Ah.AJ&&!!Ah.Ex)Ah.
AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JU],this
);}if(((Ah.U&0x200)===0x200)){if(!!Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;this.
U=this.U|0x4000;A.pe([this,this.JU],this);}if(!!Ah.AJ)Ah.AJ.Ai=Ah.Ai;if(!!Ah.Ai)
Ah.Ai.AJ=Ah.AJ;if(this.B$===Ah)this.B$=Ah.Ai;if(this.Ca===Ah)this.Ca=Ah.AJ;if(IF
!==Ah){Ah.Ai=IF.Ai;Ah.AJ=IF;IF.Ai=Ah;if(!!Ah.Ai)Ah.Ai.AJ=Ah;}if(GF!==Ah){Ah.Ai=GF;
Ah.AJ=GF.AJ;GF.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;}if(!Ah.Ai)this.Ca=Ah;if(!Ah.AJ)this.
B$=Ah;if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());},HS:function(Ah){var B;if(
!Ah)throw new Error(Qp);if(Ah.Ab!==this)throw new Error(Fi);if((((Ah.U&0x401)===
0x401)&&!!Ah.AJ)&&!!Ah.Ex){Ah.AJ.U=Ah.AJ.U|0x800;this.U=this.U|0x4000;A.pe([this
,this.JU],this);}if(((Ah.U&0x200)===0x200)){if(!!Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;this.
U=this.U|0x4000;A.pe([this,this.JU],this);}Ah.Ex=null;if(this.AV===Ah)this.Bb(this.
ADh(Ah,0x14));if(!!Ah.AJ)Ah.AJ.Ai=Ah.Ai;if(!!Ah.Ai)Ah.Ai.AJ=Ah.AJ;if(this.B$===Ah
)this.B$=Ah.Ai;if(this.Ca===Ah)this.Ca=Ah.AJ;Ah.Ab=null;Ah.Ai=null;Ah.AJ=null;if((
!((Ah.U&0x10)===0x10)&&((Ah.U&0x100000)===0x100000))&&!((this.U&0x80)===0x80))Ah.
Ct(0x10,0x0);if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());},AMJ:function(Ah,Ke
){var B;if(!Ah)throw new Error(Kb);if(!!Ah.Ab)throw new Error(Oq);if(!!Ke&&(Ke.Ab
!==this))throw new Error(LK);var GF=null;var IF=this.Ca;var L4=Ah.J$;if(!!Ke){GF=
Ke;IF=Ke.AJ;}if(!!GF&&(L4>GF.J$))L4=GF.J$;if(!!IF&&(L4<IF.J$))L4=IF.J$;if(L4!==Ah.
J$){Ah.Ab=null;Ah.Asm(L4);Ah.Ab=this;}if(!Ke){if(!!this.Ca)this.Ca.Ai=Ah;Ah.AJ=this.
Ca;this.Ca=Ah;}else{Ah.Ai=Ke;Ah.AJ=Ke.AJ;Ke.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;}Ah.Ab=
this;if(this.B$===Ke)this.B$=Ah;if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());
if(((Ah.U&0x80)===0x80)&&(A.aam().APo()===Ah))Ah.Ct(0x10,0x0);else if(!((this.U&
0x10)===0x10)&&((Ah.U&0x200010)===0x200010))Ah.Ct(0x0,0x10);else if((((this.U&0x10
)===0x10)&&!((Ah.U&0x10)===0x10))&&((Ah.U&0x100000)===0x100000))Ah.Ct(0x10,0x0);
if(((!this.AV&&((Ah.U&0x4)===0x4))&&((Ah.U&0x10)===0x10))&&!((Ah.U&0x10000)===0x10000
))this.Bb(Ah);if(((Ah.U&0x401)===0x401)){Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.
pe([this,this.JU],this);}if(((Ah.U&0x200)===0x200)){Ah.U=Ah.U|0x800;this.U=this.
U|0x4000;A.pe([this,this.JU],this);}},J:function(Ah,Qx){var B;if(!Ah)throw new Error(
Kb);if(!!Ah.Ab)throw new Error(Oq);var GF=null;var L4=Ah.J$;if(((Qx<0)&&!!this.Ca
)&&(this.Ca.J$>=L4)){GF=this.Ca;Qx=Qx+1;}while((((Qx<0)&&!!GF)&&!!GF.AJ)&&(GF.AJ.
J$>=L4)){GF=GF.AJ;Qx=Qx+1;}if((!GF&&!!this.Ca)&&(this.Ca.J$>L4))GF=this.Ca;while((
!!GF&&!!GF.AJ)&&(GF.AJ.J$>L4))GF=GF.AJ;if(!GF){Ah.Ab=this;Ah.AJ=this.Ca;if(!!this.
Ca)this.Ca.Ai=Ah;if(!this.B$)this.B$=Ah;this.Ca=Ah;}else{Ah.Ab=this;Ah.AJ=GF.AJ;
Ah.Ai=GF;GF.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;else this.B$=Ah;}if(((Ah.U&0x1)===0x1))
this.Bj(Ah.GetClipping());if(((Ah.U&0x80)===0x80)&&(A.aam().APo()===Ah))Ah.Ct(0x10
,0x0);else if(!((this.U&0x10)===0x10)&&((Ah.U&0x200010)===0x200010))Ah.Ct(0x0,0x10
);else if((((this.U&0x10)===0x10)&&!((Ah.U&0x10)===0x10))&&((Ah.U&0x100000)===0x100000
))Ah.Ct(0x10,0x0);if(((!this.AV&&((Ah.U&0x4)===0x4))&&((Ah.U&0x10)===0x10))&&!((
Ah.U&0x10000)===0x10000))this.Bb(Ah);if(((Ah.U&0x401)===0x401)){Ah.U=Ah.U|0x800;
this.U=this.U|0x4000;A.pe([this,this.JU],this);}if(((Ah.U&0x200)===0x200)){Ah.U=
Ah.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JU],this);}},A9E:function(){return this.
AV;},AwE:function(){return this.G_;},_Init:function(aArg){C.Ew._Init.call(this,aArg
);this.__proto__=C.P;this.U=0x10001F;this.Init(aArg);},_Mark:function(D){var B;C.
Ew._Mark.call(this,D);if((B=this.B$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Ca)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AKZ)&&(B._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.FJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.He)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.XN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Ap5)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AV)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Core::Group"};C.Root={RZ:null,JQ:null,Fy:A.abi(10,null
,null),AtX:null,AiB:null,ABU:0,Ii:0,Mo:A.abi(10,0,null),AKn:A.abi(10,A.wg,null),
XL:A.abi(10,0,null),Agf:A.abi(10,A.wf,null),At2:A.abi(10,0,null),AiA:A.abi(10,A.
wf,null),XK:A.abi(10,A.wf,null),RR:A.abi(10,A.wf,null),Adt:A.abi(10,A.wf,null),EQ:
0,AKL:0,AKK:0,OH:A.abi(4,0,null),Kp:A.abi(4,A.wg,null),Km:0,AAy:0,Aug:0,AAi:true
,Init:function(aArg){if(!!!this.I){var obj=this;A.abD(obj);}},Ir:function(){return this;
},Kv:function(C2,aClip,aOffset,Cl,aBlend){var fullScreenUpdate=false;fullScreenUpdate=
A.m7;if(!fullScreenUpdate)C2.AvC(aClip,A.abh(A.abh(aClip,aOffset),this.M.slice(0
,2)),0x00000000,0x00000000,0x00000000,0x00000000,false);C.P.Kv.call(this,C2,aClip
,aOffset,Cl,aBlend);},Ct:function(RI,Vk){var B;C.P.Ct.call(this,RI,Vk);if(!this.
Ab&&(((RI&0x1)===0x1)||((Vk&0x1)===0x1)))this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[
1]]);if(!this.Ab&&(((RI&0x2)===0x2)||((Vk&0x2)===0x2)))this.Bj([0,0,(B=this.M)[2
]-B[0],B[3]-B[1]]);},Bb:function(E){if((E!==null)||!E)C.P.Bb.call(this,E);},Ar4:
function(E){var B;var BBu=this.FJ;C.P.Ar4.call(this,E);if(((BBu!==this.FJ)&&!this.
Ab)&&((this.U&0x1)===0x1))this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},C0:function(
E){var B;var BQ=this.G_;C.P.C0.call(this,E);if(((BQ!==this.G_)&&!this.Ab)&&((this.
U&0x1)===0x1))this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},DispatchEvent:function(
CP){if(!!CP){CP.Av$=!!this.Ii;if(!!this.Ii)CP.Bq=this.Ii;}var GG=null;if(!!this.
JQ){GG=this.JQ.C4.DispatchEvent(CP);if(!GG)GG=this.G6(CP);if(!GG)GG=this.A4M(CP);
this.Ii=0;return GG;}GG=C.P.DispatchEvent.call(this,CP);this.Ii=0;return GG;},BroadcastEvent:
function(CP,aFilter){if(!!CP){CP.Av$=!!this.Ii;if(!!this.Ii)CP.Bq=this.Ii;}var GG=
C.P.BroadcastEvent.call(this,CP,aFilter);this.Ii=0;return GG;},Bj:function(Dd){var
B;if(this.ABU>0)throw new Error(Qq);if(!!this.FJ&&!this.Ab){if(((B=this.FJ.Q3)[0
]>=B[2])||(B[1]>=B[3])){A.we(this,0);A.we(this.FJ,0);}this.FJ.Q3=A.wC(this.FJ.Q3
,Dd);}var fullScreenUpdate=false;fullScreenUpdate=A.m7;if(fullScreenUpdate)Dd=[0
,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(!!this.Ab){C.P.Bj.call(this,Dd);return;}Dd=A.
lb(A.abh(Dd,this.M.slice(0,2)),this.M);if((Dd[0]>=Dd[2])||(Dd[1]>=Dd[3]))return;
var O;for(O=0;O<this.Km;O=O+1)if(!(((B=A.lb(this.Kp.Get(O),Dd))[0]>=B[2])||(B[1]>=
B[3]))){this.Kp.Set(O,A.wC(this.Kp.Get(O),Dd));this.OH.Set(O,A.aaH(this.Kp.Get(O
)));return;}if(this.Km<3){this.Kp.Set(this.Km,Dd);this.OH.Set(this.Km,A.aaH(Dd));
this.Km=this.Km+1;return;}var Ik;var RY;var AAx=0;var AAA=0;var BdH=2147483647;this.
Kp.Set(this.Km,Dd);this.OH.Set(this.Km,A.aaH(Dd));for(Ik=0;Ik<=this.Km;Ik=Ik+1)for(
RY=Ik+1;RY<=this.Km;RY=RY+1){var ALT=A.aaH(A.wC(this.Kp.Get(Ik),this.Kp.Get(RY))
);var BgB=((ALT<<8)/(this.OH.Get(Ik)+this.OH.Get(RY)))|0;if(BgB<BdH){BdH=BgB;AAx=
Ik;AAA=RY;}}this.Kp.Set(AAx,A.wC(this.Kp.Get(AAx),this.Kp.Get(AAA)));this.OH.Set(
AAx,A.aaH(this.Kp.Get(AAx)));if(AAA!==this.Km){this.Kp.Set(AAA,this.Kp.Get(this.
Km));this.OH.Set(AAA,this.OH.Get(this.Km));}},Bz1:function(){var LX=A._NewObject(
C.AqZ,0);LX.Av$=!!this.Ii;if(!!this.Ii)LX.Bq=this.Ii;return LX;},Aph:function(){
var LX=A._NewObject(C.Aeu,0);LX.Av$=!!this.Ii;if(!!this.Ii)LX.Bq=this.Ii;return LX;
},At1:function(){var LX=A._NewObject(C.Avg,0);LX.Av$=!!this.Ii;if(!!this.Ii)LX.Bq=
this.Ii;return LX;},Bz6:function(G){var O;var Apz=false;for(O=0;O<10;O=O+1)if(!!
this.Fy.Get(O)){var pos=this.RR.Get(O);var B2=this.Fy.Get(O).Ab;while(!!B2&&(B2!==
this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2&&(this.Fy.Get(O)!==this)){
var tmp=this.Fy.Get(O);this.EQ=O;this.Fy.Set(O,null);tmp.G6(this.Aph().InitializeUp(
O,this.AiA.Get(O),this.Agf.Get(O),this.XL.Get(O),this.Mo.Get(O)+1,this.XK.Get(O)
,false,this.RR.Get(O),this.Adt.Get(O)));this.BroadcastEvent(this.At1().InitializeUp(
O,this.Mo.Get(O)+1,false,tmp,this.RR.Get(O)),0x18);}else{this.XL.Set(O,(this.AiB.
Bq-this.At2.Get(O))|0);if(this.XL.Get(O)<10)this.XL.Set(O,10);this.EQ=O;this.Fy.
Get(O).G6(this.Aph().InitializeHold(O,pos,this.Agf.Get(O),this.XL.Get(O),this.Mo.
Get(O)+1,this.XK.Get(O),this.RR.Get(O),this.Adt.Get(O)));Apz=true;}}if(!Apz)this.
AiB.Aq(false);},GetFPS:function(){var ticksCount=0;var Bel=0;ticksCount=((new Date
).getTime()-A.v$)|0;if(!!this.AKL&&(ticksCount>this.AKL))Bel=((this.AKK*1000)/((
ticksCount-this.AKL)|0))|0;this.AKK=0;this.AKL=ticksCount;return Bel;},Update:function(
){var B;if(!this.AtX)this.AtX=A._NewObject(A.Graphics.Canvas,0);this.AtX.Ar8([(B=
this.M)[2]-B[0],B[3]-B[1]]);this.AtX.Update();return this.UpdateGE20(this.AtX);}
,UpdateGE20:function(C2){if(!this.BeginUpdate())return BC;var AgK=this.UpdateCanvas(
C2,Cg);this.EndUpdate();return AgK;},EndUpdate:function(){if(this.Km>0){this.AKK=
this.AKK+1;this.Km=0;}},UpdateCanvas:function(C2,aOffset){var B;var AgK=BC;var BzJ=[
].concat(aOffset,A.abf(C2.FrameSize,aOffset));var O;var Ik=this.Km;this.ABU=this.
ABU+1;C2.C4=this;for(O=0;(O<Ik)&&(O<4);O=O+1)if(this.OH.Get(O)>0){this.Kv(C2,A.abg(
this.Kp.Get(O),aOffset),[-aOffset[0],-aOffset[1]],255,true);AgK=A.wC(AgK,A.lb(BzJ
,this.Kp.Get(O)));}else Ik=Ik+1;C2.C4=null;this.ABU=this.ABU-1;if(!((AgK[0]>=AgK[
2])||(AgK[1]>=AgK[3])))return A.abg(AgK,aOffset);else return AgK;},GetUpdateRegion:
function(AJI){var O;var Ik=this.Km;if(AJI<0)return BC;for(O=0;(O<Ik)&&(O<4);O=O+
1)if(!this.OH.Get(O)){Ik=Ik+1;AJI=AJI+1;}else if(O===AJI)return this.Kp.Get(O);return BC;
},BeginUpdate:function(){var B;var O;if(!!this.Km&&!A.aaY(this.Kp.Get(0),[0,0,(B=
this.M)[2]-B[0],B[3]-B[1]])){var BhG=A.abi(3,A.wg,null);var BhF=this.Km;for(O=0;
O<BhF;O++)BhG.Set(O,this.Kp.Get(O));for(O=0;O<BhF;O++){var BgX=A.abh(BhG.Get(O),
this.M.slice(0,2));var BgY=this.Au1(BgX);if(!A.aaY(BgX,BgY))this.Bj(A.abg(BgY,this.
M.slice(0,2)));}}var Ik;var RY;for(Ik=0;Ik<(this.Km-1);Ik++)if(this.OH.Get(Ik)>0
)for(RY=Ik+1;RY<this.Km;RY++)if(this.OH.Get(RY)>0){var ALT=A.aaH(A.wC(this.Kp.Get(
Ik),this.Kp.Get(RY)));if(((ALT-this.OH.Get(Ik))-this.OH.Get(RY))<0){this.Kp.Set(
Ik,A.wC(this.Kp.Get(Ik),this.Kp.Get(RY)));this.OH.Set(Ik,ALT);this.OH.Set(RY,0);
}}for(O=this.Km-1;O>=0;O--)if(!this.OH.Get(O))this.Km=this.Km-1;return this.Km;}
,DoesNeedUpdate:function(){if(this.Km>0)return true;return false;},Initialize:function(
aSize){this.H([].concat(Cg,aSize));if(this.AAi)this.U=this.U|0x60;else this.U=this.
U|0x20;this.Bj(this.M);return this;},SetRootFocus:function(A1O){if(A1O===this.AAi
)return false;this.AAi=A1O;if(!A1O){if(!!this.JQ)this.JQ.C4.Ct(0x0,0x40);else this.
Ct(0x0,0x40);}else if(!!this.JQ)this.JQ.C4.Ct(0x40,0x0);else this.Ct(0x40,0x0);return true;
},SetUserInputTimestamp:function(Qy){this.Ii=Qy;},DriveKeyboardHitting:function(
KM,Azj,Ts){var B;var A4N=!!this.RZ;if(!!this.RZ&&((!Ts||(this.AAy!==KM))||(this.
Aug!==Azj))){var LX=null;var X=(C.Ck.isPrototypeOf(B=this.RZ)?B:null);var D8=(C.
BG.isPrototypeOf(B=this.RZ)?B:null);if(!!this.AAy)LX=A._NewObject(C.KeyEvent,0).
Initialize(this.AAy,false);if(this.Aug!==0x00)LX=A._NewObject(C.KeyEvent,0).Initialize2(
this.Aug,false);if(!!D8)D8.G6(LX);else if(!!X)X.G6(LX);this.AAy=0;this.Aug=0x00;
this.RZ=null;}if(!!this.RZ){var LX=null;var X=(C.Ck.isPrototypeOf(B=this.RZ)?B:null
);var D8=(C.BG.isPrototypeOf(B=this.RZ)?B:null);if(!!KM)LX=A._NewObject(C.KeyEvent
,0).Initialize(KM,true);if(this.Aug!==0x00)LX=A._NewObject(C.KeyEvent,0).Initialize2(
Azj,true);if(!!D8)D8.G6(LX);else if(!!X)X.G6(LX);}if(!this.RZ&&Ts){if(!!KM)this.
RZ=this.DispatchEvent(A._NewObject(C.KeyEvent,0).Initialize(KM,true));if(Azj!==0x00
)this.RZ=this.DispatchEvent(A._NewObject(C.KeyEvent,0).Initialize2(Azj,true));if(
!(C.BG.isPrototypeOf(B=this.RZ)?B:null)&&!(C.Ck.isPrototypeOf(B=this.RZ)?B:null)
)this.RZ=null;this.AAy=KM;this.Aug=Azj;A4N=A4N||!!this.RZ;}this.Ii=0;return A4N;
},DriveCursorMovement:function(Fl){return this.DriveMultiTouchMovement(this.EQ,Fl
);},DriveMultiTouchMovement:function(BI,Fl){if((BI<0)||(BI>9)){this.Ii=0;return false;
}var FA=A.abe(Fl,this.RR.Get(BI));this.RR.Set(BI,Fl);if(!this.Fy.Get(BI)||A.aaX(
FA,Cg)){this.Ii=0;return false;}var pos=Fl;var B2=this.Fy.Get(BI).Ab;while(!!B2&&(
B2!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2&&(this.Fy.Get(BI)!==
this)){var tmp=this.Fy.Get(BI);this.EQ=BI;this.Fy.Set(BI,null);tmp.G6(this.Aph().
InitializeUp(BI,this.AiA.Get(BI),this.Agf.Get(BI),this.XL.Get(BI),this.Mo.Get(BI
)+1,this.XK.Get(BI),false,this.RR.Get(BI),this.Adt.Get(BI)));this.BroadcastEvent(
this.At1().InitializeUp(BI,this.Mo.Get(BI)+1,false,tmp,Fl),0x18);}else{this.AiA.
Set(BI,pos);this.EQ=BI;this.Fy.Get(BI).G6(this.Bz1().Initialize(BI,pos,this.Agf.
Get(BI),FA,this.XL.Get(BI),this.Mo.Get(BI)+1,this.XK.Get(BI),Fl,this.Adt.Get(BI)
));}this.Ii=0;return true;},DriveCursorHitting:function(Ts,BI,Fl){return this.DriveMultiTouchHitting(
Ts,BI,Fl);},DriveMultiTouchHitting:function(Ts,BI,Fl){if((BI<0)||(BI>9)){this.Ii=
0;return false;}var ticksCount=this.Ii;if(!ticksCount)ticksCount=((new Date).getTime(
)-A.v$)|0;var BC2=this.Ii;this.DriveMultiTouchMovement(BI,Fl);Fl=this.RR.Get(BI);
this.Ii=BC2;if(Ts)this.Adt.Set(BI,Fl);if(Ts&&!this.Fy.Get(BI)){var JP;var pos=Fl;
if(A.wa(this.AKn.Get(BI),Fl)&&((ticksCount-this.At2.Get(BI))<=250))this.Mo.Set(BI
,this.Mo.Get(BI)+1);else this.Mo.Set(BI,0);this.AKn.Set(BI,A.abh(M0,Fl));this.At2.
Set(BI,ticksCount);if(!!this.JQ)JP=this.Yy(A.abh(M0,Fl),BI,this.Mo.Get(BI)+1,this.
JQ.C4,null,0x0);else JP=this.Yy(A.abh(M0,Fl),BI,this.Mo.Get(BI)+1,null,null,0x0);
if(!!JP){this.BroadcastEvent(this.At1().InitializeDown(BI,this.Mo.Get(BI)+1,false
,JP.Ck,Fl),0x18);this.Fy.Set(BI,JP.Ck);this.XK.Set(BI,JP.DI);}else{this.Fy.Set(BI
,null);this.XK.Set(BI,Cg);this.Ii=0;return false;}var B2=JP.Ck.Ab;while(!!B2&&(B2
!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}this.Agf.Set(BI,pos);this.AiA.
Set(BI,pos);this.XL.Set(BI,0);this.AiB.Aq(true);this.EQ=BI;this.Fy.Get(BI).G6(this.
Aph().InitializeDown(BI,pos,this.Mo.Get(BI)+1,this.XK.Get(BI),false,Fl));this.Ii=
0;return true;}if(!Ts&&!!this.Fy.Get(BI)){var pos=Fl;var B2=this.Fy.Get(BI).Ab;while(
!!B2&&(B2!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2)pos=this.AiA.
Get(BI);this.EQ=BI;var tmp=this.Fy.Get(BI);this.Fy.Set(BI,null);tmp.G6(this.Aph(
).InitializeUp(BI,pos,this.Agf.Get(BI),this.XL.Get(BI),this.Mo.Get(BI)+1,this.XK.
Get(BI),false,Fl,this.Adt.Get(BI)));this.BroadcastEvent(this.At1().InitializeUp(
BI,this.Mo.Get(BI)+1,false,tmp,Fl),0x18);this.Ii=0;return true;}this.Ii=0;return false;
},AVc:function(AaD,Bc4,Adk,Adj){if(AaD===this)AaD=null;if(!!!AaD&&!!this.JQ)AaD=
this.JQ.C4;if(!this.Fy.Get(this.EQ))return;var JP;JP=this.Yy(A.abh(M0,this.RR.Get(
this.EQ)),this.EQ,1,AaD,Adk,Adj);if(!!JP&&(this.Fy.Get(this.EQ)!==JP.Ck))this.AOn(
JP.Ck,JP.DI);if(!JP&&(this.Fy.Get(this.EQ)!==Bc4))this.AOn(Bc4,Cg);},AOn:function(
AaD,XA){if(!this.Fy.Get(this.EQ)||(this.Fy.Get(this.EQ)===AaD))return;var tmp=this.
Fy.Get(this.EQ);this.Fy.Set(this.EQ,null);tmp.G6(this.Aph().InitializeUp(this.EQ
,this.AiA.Get(this.EQ),this.Agf.Get(this.EQ),this.XL.Get(this.EQ),this.Mo.Get(this.
EQ)+1,this.XK.Get(this.EQ),true,this.RR.Get(this.EQ),this.Adt.Get(this.EQ)));this.
BroadcastEvent(this.At1().InitializeUp(this.EQ,this.Mo.Get(this.EQ)+1,true,tmp,this.
RR.Get(this.EQ)),0x18);var pos=this.RR.Get(this.EQ);var B2=null;if(!!AaD)B2=AaD.
Ab;while(!!B2&&(B2!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2&&(AaD
!==this)){this.Fy.Set(this.EQ,null);return;}this.BroadcastEvent(this.At1().InitializeDown(
this.EQ,this.Mo.Get(this.EQ)+1,true,AaD,this.RR.Get(this.EQ)),0x18);var ticksCount=
0;ticksCount=((new Date).getTime()-A.v$)|0;this.Fy.Set(this.EQ,AaD);this.XK.Set(
this.EQ,XA);this.Agf.Set(this.EQ,pos);this.AiA.Set(this.EQ,pos);this.Mo.Set(this.
EQ,0);this.XL.Set(this.EQ,0);this.At2.Set(this.EQ,ticksCount);this.Adt.Set(this.
EQ,this.RR.Get(this.EQ));this.Fy.Get(this.EQ).G6(this.Aph().InitializeDown(this.
EQ,pos,this.Mo.Get(this.EQ)+1,this.XK.Get(this.EQ),true,this.Adt.Get(this.EQ)));
},APo:function(){if(!!this.JQ)return this.JQ.C4;return null;},AC$:function(KN){var
B;if(!KN)throw new Error(Tn);if(!((KN.U&0x80)===0x80))throw new Error(U7);if(this.
JQ.C4===KN)this.JQ=this.JQ.Ai;else{var AAh=this.JQ;while(AAh.Ai.C4!==KN)AAh=AAh.
Ai;AAh.Ai=AAh.Ai.Ai;}KN.Ct(0x0,0xD0);if(this.AAi){if(!!this.JQ)this.JQ.C4.Ct(0x50
,0x0);else this.Ct(0x50,0x0);}},ANs:function(KN){var B;var As=A._NewObject(C.A8N
,0);if(!KN)throw new Error(Aak);if(KN===null)throw new Error(Xn);if(((KN.U&0x80)===
0x80))throw new Error(Iz);if(!!this.JQ)this.JQ.C4.Ct(0x0,0x50);else this.Ct(0x0,
0x50);As.Ai=this.JQ;As.C4=KN;this.JQ=As;if(this.AAi)KN.Ct(0xD0,0x0);else KN.Ct(0x90
,0x0);},_Init:function(aArg){C.P._Init.call(this,aArg);C.Timer._Init.call(this.AiB={
I:this},0);(this.Fy=[]).__proto__=C.Root.Fy;(this.Mo=[]).__proto__=C.Root.Mo;(this.
AKn=[]).__proto__=C.Root.AKn;(this.XL=[]).__proto__=C.Root.XL;(this.Agf=[]).__proto__=
C.Root.Agf;(this.At2=[]).__proto__=C.Root.At2;(this.AiA=[]).__proto__=C.Root.AiA;(
this.XK=[]).__proto__=C.Root.XK;(this.RR=[]).__proto__=C.Root.RR;(this.Adt=[]).__proto__=
C.Root.Adt;(this.OH=[]).__proto__=C.Root.OH;(this.Kp=[]).__proto__=C.Root.Kp;this.
__proto__=C.Root;this.U=0x10007F;this.AiB.P$(10);this.AiB.MS=[this,this.Bz6];this.
Init(aArg);},_Done:function(){this.__proto__=C.P;this.AiB._Done();C.P._Done.call(
this);},_ReInit:function(){C.P._ReInit.call(this);this.AiB._ReInit();},_Mark:function(
D){var B;C.P._Mark.call(this,D);if((B=this.RZ)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.JQ)&&(B._cycle!=D))B._Mark(B._cycle=D);A.aa6(this.Fy,D);if((B=this.
AtX)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AiB)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Core::Root"};C.Event={Bq:0,Av$:false,Init:function(aArg){this.Bq=
this.AvK();},AvK:function(){var ticksCount=0;ticksCount=((new Date).getTime()-A.
v$)|0;return ticksCount;},_Init:function(aArg){this.__proto__=C.Event;this.Init(
aArg);A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Core::Event"};C.KeyEvent={CR:0,Dz:0,Down:false
,Initialize2:function(KM,Ts){this.CR=0;this.Dz=KM;this.Down=Ts;if((KM>=0x30)&&(KM<=
0x39))this.CR=(10+KM)-48;if((KM>=0x41)&&(KM<=0x5A))this.CR=(105+KM)-65;if((KM>=0x61
)&&(KM<=0x7A))this.CR=(105+KM)-97;if(KM===0x20)this.CR=131;if(!this.CR)switch(KM
){case 0x2B:this.CR=132;break;case 0x2D:this.CR=133;break;case 0x2A:this.CR=134;
break;case 0x2F:this.CR=135;break;case 0x3D:this.CR=136;break;case 0x2E:this.CR=
137;break;case 0x2C:this.CR=138;break;case 0x3A:this.CR=139;break;case 0x3B:this.
CR=140;break;default:;}return this;},Initialize:function(KM,Ts){this.CR=KM;this.
Down=Ts;this.Dz=0x00;var A2t=KM-10;var AtW=KM-105;if((A2t>=0)&&(A2t<=9))this.Dz=(
48+A2t)&0xFFFF;if((AtW>=0)&&(AtW<=25))this.Dz=(65+AtW)&0xFFFF;if(KM===131)this.Dz=
0x20;if(this.Dz===0x00)switch(KM){case 132:this.Dz=0x2B;break;case 133:this.Dz=0x2D;
break;case 134:this.Dz=0x2A;break;case 135:this.Dz=0x2F;break;case 136:this.Dz=0x3D;
break;case 137:this.Dz=0x2E;break;case 138:this.Dz=0x2C;break;case 139:this.Dz=0x3A;
break;case 140:this.Dz=0x3B;break;default:;}return this;},BkP:function(BcT){switch(
BcT){case 141:return((this.Dz>=0x41)&&(this.Dz<=0x5A))||((this.Dz>=0x61)&&(this.
Dz<=0x7A));case 142:return(((this.Dz>=0x41)&&(this.Dz<=0x5A))||((this.Dz>=0x61)&&(
this.Dz<=0x7A)))||((this.Dz>=0x30)&&(this.Dz<=0x39));case 143:return(this.Dz>=0x30
)&&(this.Dz<=0x39);case 144:return(((this.Dz>=0x41)&&(this.Dz<=0x46))||((this.Dz>=
0x61)&&(this.Dz<=0x66)))||((this.Dz>=0x30)&&(this.Dz<=0x39));case 145:return this.
Dz!==0x00;case 146:return(this.Dz===0x00)&&!!this.CR;case 147:return(((this.CR===
6)||(this.CR===7))||(this.CR===4))||(this.CR===5);case 148:return(this.Dz!==0x00
)||!!this.CR;default:;}return BcT===this.CR;},_Init:function(aArg){C.Event._Init.
call(this,aArg);this.__proto__=C.KeyEvent;},_className:"Core::KeyEvent"};C.AR$={
_Init:function(aArg){C.Event._Init.call(this,aArg);this.__proto__=C.AR$;},_className:
"Core::LanguageEvent"};C.Avg={Ax9:null,L9:A.wf,Om:0,IT:0,Down:false,NZ:false,InitializeUp:
function(BI,Ou,AoR,A16,AaC){this.Down=false;this.IT=BI;this.Om=Ou;this.L9=AaC;this.
Ax9=A16;this.NZ=AoR;return this;},InitializeDown:function(BI,Ou,AoR,A16,AaC){this.
Down=true;this.IT=BI;this.Om=Ou;this.L9=AaC;this.Ax9=A16;this.NZ=AoR;return this;
},_Init:function(aArg){C.Event._Init.call(this,aArg);this.__proto__=C.Avg;},_Mark:
function(D){var B;C.Event._Mark.call(this,D);if((B=this.Ax9)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Core::CursorGrabEvent"};C.Aeu={Ahe:A.wf,L9:A.wf,Om:0,JB:
0,N8:A.wf,H5:A.wf,IT:0,Down:false,NZ:false,InitializeHold:function(BI,Aly,Azl,Azm
,Ou,XA,AaC,Azk){this.Down=true;this.IT=BI;this.H5=A.abf(Aly,XA);this.N8=A.abf(Azl
,XA);this.JB=Azm;this.Om=Ou;this.L9=AaC;this.Ahe=Azk;return this;},InitializeUp:
function(BI,Aly,Azl,Azm,Ou,XA,AoR,AaC,Azk){this.Down=false;this.IT=BI;this.H5=A.
abf(Aly,XA);this.N8=A.abf(Azl,XA);this.JB=Azm;this.Om=Ou;this.NZ=AoR;this.L9=AaC;
this.Ahe=Azk;return this;},InitializeDown:function(BI,Aly,Ou,XA,AoR,AaC){this.Down=
true;this.IT=BI;this.H5=A.abf(Aly,XA);this.N8=A.abf(Aly,XA);this.JB=0;this.Om=Ou;
this.NZ=AoR;this.L9=AaC;this.Ahe=AaC;return this;},_Init:function(aArg){C.Event.
_Init.call(this,aArg);this.__proto__=C.Aeu;},_className:"Core::CursorEvent"};C.AqZ={
Ahe:A.wf,L9:A.wf,Om:0,JB:0,DI:A.wf,N8:A.wf,H5:A.wf,IT:0,Initialize:function(BI,Aly
,Azl,aOffset,Azm,By5,XA,AaC,Azk){this.IT=BI;this.H5=A.abf(Aly,XA);this.N8=A.abf(
Azl,XA);this.DI=aOffset;this.JB=Azm;this.Om=By5;this.L9=AaC;this.Ahe=Azk;return this;
},_Init:function(aArg){C.Event._Init.call(this,aArg);this.__proto__=C.AqZ;},_className:
"Core::DragEvent"};C.Z={BZ:null,NQ:null,Eq:null,Bs:A.wf,AVJ:0,Space:0,Ahc:0,Kv:function(
C2,aClip,aOffset,Cl,aBlend){},GetClipping:function(){var B;var Az=C.Ew.GetClipping.
call(this);if(((this.U&0x80000)===0x80000)){var Aqg=BC;var X;for(X=this.Ai;!!X&&
!((X.U&0x200)===0x200);X=X.Ai)if(((X.U&0x1)===0x1))Aqg=A.wC(Aqg,X.GetClipping());
Az=A.wC(Az,Aqg);}return Az;},Ct:function(RI,Vk){var B;var TD=this.U;if((!!this.Ab&&((
this.U&0x80001)===0x80001))&&((Vk&0x80000)===0x80000))this.Ab.Bj(this.GetClipping(
));C.Ew.Ct.call(this,RI,Vk);if(((!!this.Ab&&((this.U&0x1)===0x1))&&((RI&0x80000)===
0x80000))&&!((TD&0x80000)===0x80000))this.Ab.Bj(this.GetClipping());},H:function(
E){var B;if(A.aaY(E,this.M))return;var Amc=[(B=this.M)[2]-B[0],B[3]-B[1]];var AK6=[
E[2]-E[0],E[3]-E[1]];var Aqc=!A.aaX(Amc,AK6);var FA=A.abe(E.slice(0,2),this.M.slice(
0,2));if(!A.aaX(FA,Cg)&&!Aqc){var X=this.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((
X.U&0x400)===0x400)){var tmp=((X.U&0x100)===0x100);X.Anw(FA,tmp);}X=X.Ai;}A.pe(this.
Eq,this);}if((Aqc&&(Amc[0]>0))&&(Amc[1]>0)){var Bf=A.abh(this.M,this.Bs);var X=this.
Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){if(!!X.Ex&&(X.Ex.
NS!==this))X.Ex=null;if(!X.Ex&&((X.P5!==0x14)||!!this.Ahc))X.Aue(Bf,this);}X=X.Ai;
}A.pe(this.Eq,this);}C.Ew.H.call(this,E);if(!!this.Ab&&Aqc){this.U=this.U|0x1000;
if(!((this.Ab.U&0x2000)===0x2000)){this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.
JU],this);}}},BgR:function(){var B;if((!this.Ahc||!!!this.Ab)||!((this.Ab.U&0x4000
)===0x4000))return;var X=this.Ai;var A2N=((this.U&0x1000)===0x1000);for(;!!X&&!A2N;
X=X.Ai){if(((X.U&0x400)===0x400)&&((X.U&0x800)===0x800))A2N=true;if(((X.U&0x200)===
0x200))break;}if(A2N){this.U=this.U&~0x4000;this.Ab.Bg2();}},ApZ:function(G){var
B;this.BZ.Q=null;this.BZ.QM=null;this.BZ=null;(B=this.NQ)?B[1].call(B[0],this):null;
},Gi:function(E){var B;var FA=A.abe(E,this.Bs);if(A.aaX(FA,Cg))return;this.Bs=E;
var X=this.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var tmp=((
X.U&0x100)===0x100);X.Anw(FA,tmp);}X=X.Ai;}if(!!this.Ab)this.Ab.Bj(this.M);A.pe(
this.Eq,this);},A$A:function(E){var B;if(E<0)E=0;if(E===this.AVJ)return;this.AVJ=
E;if(!!this.Ab&&!!this.Ahc){this.U=this.U|0x1000;this.Ab.U=this.Ab.U|0x4000;A.pe([
B=this.Ab,B.JU],this);}},BoL:function(E){var B;if(E<0)E=0;if(E===this.Space)return;
this.Space=E;if(!!this.Ab&&!!this.Ahc){this.U=this.U|0x1000;this.Ab.U=this.Ab.U|
0x4000;A.pe([B=this.Ab,B.JU],this);}},J5:function(E){var B;if(E===this.Ahc)return;
this.Ahc=E;if(!!this.Ab){this.U=this.U|0x1000;this.Ab.U=this.Ab.U|0x4000;A.pe([B=
this.Ab,B.JU],this);}},VP:function(Ade,E$){var AtW=this.De(0x1);var RO=this.M;var
Vy=A.abe(AtW.slice(0,2),RO.slice(0,2));var Mq=A.abe(AtW.slice(2,4),RO.slice(2,4)
);var Br=Cg;if((Vy[0]>0)&&(Mq[0]>Vy[0]))Br=[Vy[0],Br[1]];else if((Vy[0]>0)&&(Mq[
0]>0))Br=[Mq[0],Br[1]];if((Mq[0]<0)&&(Vy[0]<Mq[0]))Br=[Mq[0],Br[1]];else if((Mq[
0]<0)&&(Vy[0]<0))Br=[Vy[0],Br[1]];if((Vy[1]>0)&&(Mq[1]>Vy[1]))Br=[Br[0],Vy[1]];else
if((Vy[1]>0)&&(Mq[1]>0))Br=[Br[0],Mq[1]];if((Mq[1]<0)&&(Vy[1]<Mq[1]))Br=[Br[0],Mq[
1]];else if((Mq[1]<0)&&(Vy[1]<0))Br=[Br[0],Vy[1]];if(A.aaX(Br,Cg)){(E$)?E$[1].call(
E$[0],this):null;return;}if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.BZ.
QM=null;this.NQ=null;}this.BZ=Ade;if(!this.BZ){this.Gi(A.abe(this.Bs,Br));(E$)?E$[
1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HR(1);this.BZ.Q=[this,this.
AnH,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=A.abe(this.Bs,Br);this.BZ.QM=[this,this.
ApZ];this.BZ.Afp(false);this.BZ.Aq(true);this.NQ=E$;}},HL:function(Ah,Adh,Ade,E$
){var B;if(!Ah)return;if((Ah.Ab!==this.Ab)||!((Ah.U&0x400)===0x400))throw new Error(
U8);this.BgR();var Az=Ah.GetExtent();var Bf=this.M;var L2=A.lb(Az,Bf);if((!Adh&&
!((L2[0]>=L2[2])||(L2[1]>=L2[3])))||(Adh&&A.aaY(L2,Az))){(E$)?E$[1].call(E$[0],this
):null;return;}var Br=Cg;if(Az[2]>Bf[2])Br=[Az[2]-Bf[2],Br[1]];if(Az[3]>Bf[3])Br=[
Br[0],Az[3]-Bf[3]];if(Br[0]>(Az[0]-Bf[0]))Br=[Az[0]-Bf[0],Br[1]];if(Br[1]>(Az[1]-
Bf[1]))Br=[Br[0],Az[1]-Bf[1]];if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.
BZ.QM=null;this.NQ=null;}this.BZ=Ade;if(!this.BZ){this.Gi(A.abe(this.Bs,Br));(E$
)?E$[1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HR(1);this.BZ.Q=[this
,this.AnH,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=A.abe(this.Bs,Br);this.BZ.QM=[this
,this.ApZ];this.BZ.Afp(false);this.BZ.Aq(true);this.NQ=E$;}},Bkg:function(Ah){var
B;if(!!Ah&&((Ah.Ab!==this.Ab)||!((Ah.U&0x400)===0x400)))return-1;var CB=-1;while(
!!Ah&&!((Ah.U&0x200)===0x200)){if(((Ah.U&0x400)===0x400))CB=CB+1;Ah=Ah.AJ;}return CB;
},T5:function(Ah,aFilter){var B;if(!!Ah&&((Ah.Ab!==this.Ab)||!((Ah.U&0x400)===0x400
)))return null;var X=this.Ai;var I_=0x10000;if(((aFilter&0x10000)===0x10000))I_=
0x0;if(!!Ah)X=Ah.Ai;aFilter=aFilter|0x400;while(!!X&&!((X.U&0x200)===0x200)){if(((
B=aFilter)&&((X.U&B)===B))&&(!I_||!((B=I_)&&((X.U&B)===B))))return X;X=X.Ai;}return null;
},De:function(aFilter){var B;var X=this.Ai;var AE=BC;var I_=0x10000;this.BgR();if(((
aFilter&0x10000)===0x10000))I_=0x0;aFilter=aFilter|0x400;while(!!X&&!((X.U&0x200
)===0x200)){if(((B=aFilter)&&((X.U&B)===B))&&(!I_||!((B=I_)&&((X.U&B)===B))))AE=
A.wC(AE,X.GetExtent());X=X.Ai;}return AE;},AnH:function(){return this.Bs;},_Init:
function(aArg){C.Ew._Init.call(this,aArg);this.__proto__=C.Z;this.U=0x203;},_Mark:
function(D){var B;C.Ew._Mark.call(this,D);if((B=this.BZ)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.NQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Eq)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::Outline"};C.CO={
HD:null,BZ:null,Ck:null,W_:null,NQ:null,Eq:null,Ho:null,TA:-1,Tz:0,Jy:-1,Hv:0,AiT:
8,OB:0,UN:0,Ac2:A.wf,G8:-1,Bs:0,Gw:-1,O7:0,GT:24,A0:0,Ls:null,N5:false,Auh:false
,AVQ:function(IB,Ot,Xz,Tt,Tu,Aii,Pq,RH,LO,LM,LN){throw new Error(Aal);},AqX:function(
IB,Aii,Pq,RH,LO,LM,LN){throw new Error(U9);},AkX:function(IB,Ot,Xz,Tt,Tu,Pq,RH,LO
,LM,LN){throw new Error(Aam);},DispatchEvent:function(CP){var B;var result=null;
if(((this.Gw>=0)&&(this.Gw<this.A0))&&!this.AV){this.G8=this.Gw;this.Ck=(C.Ck.isPrototypeOf(
B=A._NewObject(this.Ls,0))?B:null);if(!!this.Ca)this.Ca.Ai=this.Ck;else this.B$=
this.Ck;this.Ck.AJ=this.Ca;this.Ca=this.Ck;this.Ck.Ab=this;this.Ac2=[(B=this.M)[
2]-B[0],this.GT];(B=this.Ho)?B[1].call(B[0],this):null;var B2=(C.P.isPrototypeOf(
B=this.Ck)?B:null);if(!!B2)result=B2.DispatchEvent(CP);else result=this.Ck.G6(CP
);if(!!this.Ck.AJ)this.Ck.AJ.Ai=null;else this.B$=null;this.Ca=this.Ck.AJ;this.Ck.
AJ=null;this.Ck.Ab=null;this.Ck=null;}if(!result)result=C.P.DispatchEvent.call(this
,CP);return result;},Aj:function(Ae){var B;if(!this.Ls){A.pe(this.Eq,this);return;
}this.Auh=true;var ABe=0;if(!this.N5)ABe=this.O7;var FY=this.Aml(-ABe-this.Bs,1);
var G3=this.Aml(((((B=this.M)[3]-B[1])-ABe)-this.Bs)-1,2);var CB=G3-FY;if(CB<1)CB=
1;var Aiv=(CB/2)|0;var Aiw=(CB/3)|0;if(!Aiv)Aiv=1;if(!Aiw)Aiw=1;if(FY<this.Hv){FY=
FY-Aiv;G3=G3+Aiw;}else if(G3>this.Jy){FY=FY-Aiw;G3=G3+Aiv;}else{FY=this.Hv;G3=this.
Jy;}if(!this.N5){if(FY>=this.A0){FY=0;G3=-1;}else if(G3<0){FY=0;G3=-1;}if(G3>=this.
A0)G3=this.A0-1;if(FY<0)FY=0;}else if(this.A0<=0){FY=0;G3=-1;}var Ai_=this.Hv;var
Ai$=this.Jy;var ApM=0;var ApN=-1;if(FY>Ai_)Ai_=FY;if(G3<Ai$)Ai$=G3;if(Ai_<=Ai$){
while((this.Jy<G3)&&(this.Hv<Ai_)){this.AdU();this.AzM();}while((this.Hv>FY)&&(this.
Jy>Ai$)){this.ABr();this.AzL();}}else{this.Jy=(this.Jy-this.Hv)+FY;this.Hv=FY;ApM=
this.Hv;ApN=this.Jy;}while(this.Hv<FY)this.AdU();while(this.Jy>G3)this.ABr();while(
this.Hv>FY)this.AzL();while(this.Jy<G3)this.AzM();var Aa=this.B$;var inx=this.Hv;
var pos=[0,(ABe+this.Bs)+this.Jw(inx,0)];var BN=(B=this.M)[3]-B[1];var AlW=null;
var BhQ=(B=this.M)[2]-B[0];while(!!Aa){var IK=inx;if(this.N5){if(IK<0)IK=this.A0-(-
IK%this.A0);if(IK>0)IK=IK%this.A0;}var AdV=((IK>=this.Tz)&&(IK<=this.TA))||((inx>=
ApM)&&(inx<=ApN));var Aps=Aa.GetExtent();var Br=A.abe(pos,Aps.slice(0,2));if(AdV
)this.UN=this.GT;else this.UN=Aps[3]-Aps[1];var A3t=pos[1];var A3u=pos[1]+this.UN;
if(!A.aaX(Br,Cg))Aa.Anw(Br,true);if((AdV&&(A3t<BN))&&(A3u>0)){this.Ck=Aa;this.G8=
IK;this.Ac2=[BhQ,this.UN];(B=this.Ho)?B[1].call(B[0],this):null;}Aa=Aa.Ai;inx+=1;
pos=[pos[0],pos[1]+this.UN];}inx=this.Hv;Aa=this.B$;pos=[0,(ABe+this.Bs)+this.Jw(
inx,0)];while(!!Aa){var IK=inx;if(this.N5){if(IK<0)IK=this.A0-(-IK%this.A0);if(IK>
0)IK=IK%this.A0;}var AdV=((IK>=this.Tz)&&(IK<=this.TA))||((inx>=ApM)&&(inx<=ApN)
);if(AdV)this.UN=this.GT;else this.UN=(B=Aa.GetExtent())[3]-B[1];var A3t=pos[1];
var A3u=pos[1]+this.UN;if(AdV&&!((A3t<BN)&&(A3u>0))){this.Ck=Aa;this.G8=IK;this.
Ac2=[BhQ,this.UN];(B=this.Ho)?B[1].call(B[0],this):null;}if(((IK===this.Gw)&&this.
N5)&&!!AlW){var RO=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(A.aaH(A.lb(Aa.GetExtent(
),RO))>A.aaH(A.lb(AlW.GetExtent(),RO)))AlW=Aa;}else if(IK===this.Gw)AlW=Aa;Aa=Aa.
Ai;inx+=1;pos=[pos[0],pos[1]+this.UN];}this.Tz=0;this.TA=-1;this.Ck=null;this.G8=-
1;this.Bb(AlW);this.Auh=false;A.pe(this.Eq,this);},QY:function(Ah,GD,aFilter){return null;
},Aq5:function(Ah,aFilter){return null;},T5:function(Ah,aFilter){return null;},ADh:
function(Ah,aFilter){return null;},De:function(aFilter){return BC;},N6:function(
KN,FV,LO,LM,LN){throw new Error(Xo);},AhQ:function(Ah,Ke){throw new Error(Aan);}
,ZT:function(Ah){throw new Error(Aao);},Iw:function(Ah,Qx){throw new Error(U_);}
,HS:function(Ah){throw new Error(Xp);},AMJ:function(Ah,Ke){throw new Error(Pl);}
,J:function(Ah,Qx){throw new Error(Aap);},Jw:function(Hb,A1F){return Hb*this.GT;
},Aml:function(Fl,A1F){return(Fl/this.GT)|0;},ABr:function(){var Aa=this.Ca;if(!
Aa)return null;if(Aa===this.AV)this.Bb(null);this.Jy=this.Jy-1;if(!!Aa.AJ)Aa.AJ.
Ai=null;else this.B$=null;this.Ca=Aa.AJ;Aa.AJ=null;Aa.Ab=null;Aa.Ex=null;if(this.
OB<this.AiT){if(!!this.HD)this.HD.AJ=Aa;Aa.Ai=this.HD;this.HD=Aa;this.OB++;}return Aa;
},AzM:function(){var B;var Aa=this.HD;var AdF=this.Ls;var AdZ=++this.Jy;if(this.
N5){if(AdZ<0)AdZ=this.A0-(-AdZ%this.A0);if(AdZ>0)AdZ=AdZ%this.A0;}while(!!Aa&&(((
B=Aa)?B.__proto__:null)!==AdF))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!
Aa.AJ)Aa.AJ.Ai=Aa.Ai;if(this.HD===Aa)this.HD=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OB--;
}else{Aa=(C.Ck.isPrototypeOf(B=A._NewObject(AdF,0))?B:null);Aa.A1(0x1D);if(!!this.
OB)this.AiT++;}this.UN=this.GT;this.G8=AdZ;this.Ac2=[(B=this.M)[2]-B[0],this.UN];
this.Ck=Aa;(B=this.Ho)?B[1].call(B[0],this):null;this.Ck=null;this.G8=-1;if(!!this.
Ca)this.Ca.Ai=Aa;Aa.Ab=this;Aa.AJ=this.Ca;this.Ca=Aa;if(!this.B$)this.B$=Aa;if(AdZ===
this.Gw)this.Bb(Aa);return Aa;},AdU:function(){var Aa=this.B$;if(!Aa)return null;
if(Aa===this.AV)this.Bb(null);this.Hv=this.Hv+1;if(!!Aa.Ai)Aa.Ai.AJ=null;else this.
Ca=null;this.B$=Aa.Ai;Aa.Ai=null;Aa.Ab=null;Aa.Ex=null;if(this.OB<this.AiT){if(!
!this.HD)this.HD.AJ=Aa;Aa.Ai=this.HD;this.HD=Aa;this.OB++;}return Aa;},AzL:function(
){var B;var Aa=this.HD;var AdF=this.Ls;var Nf=--this.Hv;if(this.N5){if(Nf<0)Nf=this.
A0-(-Nf%this.A0);if(Nf>0)Nf=Nf%this.A0;}while(!!Aa&&(((B=Aa)?B.__proto__:null)!==
AdF))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!Aa.AJ)Aa.AJ.Ai=Aa.Ai;if(this.
HD===Aa)this.HD=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OB--;}else{Aa=(C.Ck.isPrototypeOf(
B=A._NewObject(AdF,0))?B:null);Aa.A1(0x1D);if(!!this.OB)this.AiT++;}this.UN=this.
GT;this.G8=Nf;this.Ac2=[(B=this.M)[2]-B[0],this.UN];this.Ck=Aa;(B=this.Ho)?B[1].
call(B[0],this):null;this.Ck=null;this.G8=-1;if(!!this.B$)this.B$.AJ=Aa;Aa.Ab=this;
Aa.Ai=this.B$;this.B$=Aa;if(!this.Ca)this.Ca=Aa;if(Nf===this.Gw)this.Bb(Aa);return Aa;
},ApZ:function(G){var B;this.BZ.Q=null;this.BZ.QM=null;this.BZ=null;(B=this.NQ)?
B[1].call(B[0],this):null;},BCn:function(G){this.Gi(this.W_.DI[1]);},BCo:function(
G){var B;if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.BZ.QM=null;this.BZ=
null;}if(!this.N5){var AE=this.Ara(0,this.A0-1);var Agz=this.M.slice(0,2);AE=A.abP(
AE,AE[1]-this.O7);if(AE[0]>Agz[0])AE=[].concat(Agz[0],AE.slice(1,4));if(AE[1]>Agz[
1])AE=A.abP(AE,Agz[1]);var FA=AE[1]-this.M[1];var A3K=((B=this.M)[3]-B[1])-(AE[3
]-AE[1]);if(A3K>0)A3K=0;this.W_.DI=[0,this.Bs];this.W_.Gs=[0,(this.Bs+A3K)-FA];this.
W_.Gf=[0,this.Bs-FA];}else{var FA=32000-(32000%this.GT);this.W_.DI=[0,this.Bs];this.
W_.Gs=[0,this.Bs-FA];this.W_.Gf=[0,this.Bs+FA];}},ATQ:function(E){var B;if(this.
N5===E)return;this.N5=E;while(!!this.AdU());this.An();this.Bj([0,0,(B=this.M)[2]-
B[0],B[3]-B[1]]);},Axp:function(E){if(E===this.W_)return;if(!!E&&!!E.Auu){A.ab5(
"%s%*%s",Or,E,RB);throw new Error(Xq);}if(!!this.W_){this.W_.ALj=null;this.W_.Auu=
null;}this.W_=E;if(!!E){E.ALj=[this,this.BCo];E.Auu=[this,this.BCn];}},Gi:function(
E){var B;if(this.N5&&(this.A0>0)){var HG=this.Jw(this.A0,3);if(E<0)E=HG-(-E%HG);
if(E>0)E=E%HG;if(E>0)E=E-HG;}if(E===this.Bs)return;this.Bs=E;this.An();this.Bj([
0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},GX:function(E){if(E<0)E=-1;if(E===this.Gw)return;
this.Gw=E;this.An();},A$n:function(E){var B;if(E<0)E=0;if(E===this.O7)return;this.
O7=E;if(!this.N5){this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);}},Afl:function(
E){var B;if(E<1)E=1;if(E===this.GT)return;this.GT=E;while(!!this.AdU());this.An(
);this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},JG:function(E){var B;if(E<0)E=0;
if(E===this.A0)return;var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(!this.N5){if(
E>this.A0){AE=[].concat(AE.slice(0,3),(this.O7+this.Bs)+this.Jw(E,3));AE=A.abP(AE
,(this.O7+this.Bs)+this.Jw(this.A0,3));}else{AE=A.abP(AE,(this.O7+this.Bs)+this.
Jw(E,3));AE=[].concat(AE.slice(0,3),(this.O7+this.Bs)+this.Jw(this.A0,3));}}else
while(!!this.AdU());this.A0=E;this.An();this.Bj(AE);},Oe:function(E){var B;if(E===
this.Ls)return;this.Ls=E;while(!!this.AdU());this.HD=null;this.OB=0;this.An();this.
Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},Bkt:function(Hb){if(this.Auh)return null;
if((Hb<0)||(Hb>=this.A0))return null;if(!this.N5){if((Hb<this.Hv)||(Hb>this.Jy))
return null;var X=this.B$;while(Hb>this.Hv){X=X.Ai;Hb=Hb-1;}return X;}else{var Nf=
this.Hv;if(Nf<0)Nf=this.A0-(-Nf%this.A0);if(Nf>0)Nf=Nf%this.A0;var X=this.B$;while(
!!X){if((Nf%this.A0)===Hb)return X;X=X.Ai;Nf=Nf+1;}return null;}},AB$:function(Ade
,E$){var B;if(this.N5){(E$)?E$[1].call(E$[0],this):null;return;}var AKM=this.Bs;
var Bem=((((B=this.M)[3]-B[1])-this.Bs)-this.O7)-this.Jw(this.A0,3);var Br=0;if(
AKM>0)Br=-AKM;else if(Bem>0)Br=Bem;if((Br>0)&&(Br>-AKM))Br=-AKM;if(!Br){(E$)?E$[
1].call(E$[0],this):null;return;}if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;
this.BZ.QM=null;this.NQ=null;}this.BZ=Ade;if(!this.BZ){this.Gi(this.Bs+Br);(E$)?
E$[1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HR(1);this.BZ.Q=[this
,this.AnH,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=this.Bs+Br;this.BZ.QM=[this,this.
ApZ];this.BZ.Afp(false);this.BZ.Aq(true);this.NQ=E$;}},HL:function(Hb,Adh,Ade,E$
){var B;if((Hb<0)||(Hb>=this.A0))return;var Az=this.Ara(Hb,Hb);var Bf=this.M;var
L2=A.lb(Az,Bf);if((!Adh&&!((L2[0]>=L2[2])||(L2[1]>=L2[3])))||(Adh&&A.aaY(L2,Az))
){(E$)?E$[1].call(E$[0],this):null;return;}var Br=0;if(Az[3]>Bf[3])Br=Az[3]-Bf[3
];if(Br>(Az[1]-Bf[1]))Br=Az[1]-Bf[1];if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;
this.BZ.QM=null;this.NQ=null;}this.BZ=Ade;if(!this.BZ){this.Gi(this.Bs-Br);(E$)?
E$[1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HR(1);this.BZ.Q=[this
,this.AnH,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=this.Bs-Br;this.BZ.QM=[this,this.
ApZ];this.BZ.Afp(false);this.BZ.Aq(true);this.NQ=E$;}},Bkl:function(){return BC;
},APq:function(){if((this.O7<=0)||this.N5)return BC;var AE=this.M;AE=A.abP(AE,AE[
1]+this.Bs);AE=[].concat(AE.slice(0,3),AE[1]+this.O7);return AE;},A7N:function(Fl
){if(((this.A0<=0)||(Fl[0]<this.M[0]))||(Fl[0]>=this.M[2]))return-1;Fl=A.abe(Fl,
this.M.slice(0,2));if(!this.N5){var Aa=(Fl[1]-this.Bs)-this.O7;if(Aa>0)Aa=this.Aml(
Aa,0);if((Aa<0)||(Aa>=this.A0))return-1;return Aa;}var Aa=Fl[1]-this.Bs;if(Aa>0)
Aa=this.Aml(Aa,0);if(Aa<0)Aa=this.Aml(Aa,0)-1;if(Aa<0)Aa=this.A0-(-Aa%this.A0);if(
Aa>0)Aa=Aa%this.A0;return Aa;},Ara:function(Kd,Mi){if(Kd<0)Kd=0;if(Mi>=this.A0)Mi=
this.A0-1;if(Kd>Mi)return BC;var AE=this.M;var Br=this.Bs;if(this.N5){var HG=this.
Jw(this.A0,3);if(Br<0)Br=HG-(-Br%HG);if(Br>0)Br=Br%HG;if(Br>0)Br=Br-HG;}else Br=
Br+this.O7;AE=[].concat(AE.slice(0,3),(AE[1]+Br)+this.Jw(Mi+1,0));AE=A.abP(AE,(AE[
1]+Br)+this.Jw(Kd,0));return AE;},AbY:function(Kd,Mi){var B;if(Kd<0)Kd=0;if(Kd>Mi
)return;if(this.Tz>this.TA){this.Tz=Kd;this.TA=Mi;}else{if(Kd<this.Tz)this.Tz=Kd;
if(Mi>this.TA)this.TA=Mi;}var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(!this.N5){
AE=A.abP(AE,(this.O7+this.Bs)+this.Jw(Kd,0));AE=[].concat(AE.slice(0,3),(this.O7+
this.Bs)+this.Jw(Mi+1,0));}else if((this.Jw(this.A0-1,3)>=(AE[3]-AE[1]))&&((AE[3
]-AE[1])>0)){var Br=this.Bs;var HG=this.Jw(this.A0,3);if(Br<0)Br=HG-(-Br%HG);if(
Br>0)Br=Br%HG;if(Br>0)Br=Br-HG;AE=A.abP(AE,Br+this.Jw(Kd,0));AE=[].concat(AE.slice(
0,3),Br+this.Jw(Mi+1,0));}this.An();this.Bj(AE);},AnH:function(){return this.Bs;
},_Init:function(aArg){C.P._Init.call(this,aArg);this.__proto__=C.CO;this.H(Xr);
this.Ls=A.acg.Text;},_Mark:function(D){var B;C.P._Mark.call(this,D);if((B=this.HD
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.BZ)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ck)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.W_)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.NQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Eq)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ho)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::VerticalList"};C.DC={HD:null
,BZ:null,Ck:null,NQ:null,Ho:null,TA:-1,Tz:0,Jy:-1,Hv:0,AiT:8,OB:0,S5:0,Ac2:A.wf,
G8:-1,Bs:0,Gw:-1,Wt:24,A0:0,Ls:null,Auh:false,AVQ:function(IB,Ot,Xz,Tt,Tu,Aii,Pq
,RH,LO,LM,LN){throw new Error(U$);},AqX:function(IB,Aii,Pq,RH,LO,LM,LN){throw new
Error(Xs);},AkX:function(IB,Ot,Xz,Tt,Tu,Pq,RH,LO,LM,LN){throw new Error(Aaq);},DispatchEvent:
function(CP){var B;var result=null;if(((this.Gw>=0)&&(this.Gw<this.A0))&&!this.AV
){this.G8=this.Gw;this.Ck=(C.Ck.isPrototypeOf(B=A._NewObject(this.Ls,0))?B:null);
if(!!this.Ca)this.Ca.Ai=this.Ck;else this.B$=this.Ck;this.Ck.AJ=this.Ca;this.Ca=
this.Ck;this.Ck.Ab=this;this.Ac2=[this.S5,(B=this.M)[3]-B[1]];(B=this.Ho)?B[1].call(
B[0],this):null;var B2=(C.P.isPrototypeOf(B=this.Ck)?B:null);if(!!B2)result=B2.DispatchEvent(
CP);else result=this.Ck.G6(CP);if(!!this.Ck.AJ)this.Ck.AJ.Ai=null;else this.B$=null;
this.Ca=this.Ck.AJ;this.Ck.AJ=null;this.Ck.Ab=null;this.Ck=null;}if(!result)result=
C.P.DispatchEvent.call(this,CP);return result;},Aj:function(Ae){var B;if(!this.Ls
)return;this.Auh=true;var FY=this.Aml(0-this.Bs,1);var G3=this.Aml((((B=this.M)[
2]-B[0])-this.Bs)-1,2);var CB=G3-FY;if(CB<1)CB=1;var Aiv=(CB/2)|0;var Aiw=(CB/3)|
0;if(!Aiv)Aiv=1;if(!Aiw)Aiw=1;if(FY<this.Hv){FY=FY-Aiv;G3=G3+Aiw;}else if(G3>this.
Jy){FY=FY-Aiw;G3=G3+Aiv;}else{FY=this.Hv;G3=this.Jy;}if(FY>=this.A0){FY=0;G3=-1;
}else if(G3<0){FY=0;G3=-1;}if(G3>=this.A0)G3=this.A0-1;if(FY<0)FY=0;var Ai_=this.
Hv;var Ai$=this.Jy;var ApM=0;var ApN=-1;if(FY>Ai_)Ai_=FY;if(G3<Ai$)Ai$=G3;if(Ai_<=
Ai$){while((this.Jy<G3)&&(this.Hv<Ai_)){this.AdU();this.AzM();}while((this.Hv>FY
)&&(this.Jy>Ai$)){this.ABr();this.AzL();}}else{this.Jy=(this.Jy-this.Hv)+FY;this.
Hv=FY;ApM=this.Hv;ApN=this.Jy;}while(this.Hv<FY)this.AdU();while(this.Jy>G3)this.
ABr();while(this.Hv>FY)this.AzL();while(this.Jy<G3)this.AzM();var Aa=this.B$;var
inx=this.Hv;var pos=[this.Bs+this.Jw(inx,0),0];var B0=(B=this.M)[2]-B[0];var AlW=
null;var BhD=(B=this.M)[3]-B[1];while(!!Aa){var IK=inx;var AdV=((IK>=this.Tz)&&(
IK<=this.TA))||((inx>=ApM)&&(inx<=ApN));var Aps=Aa.GetExtent();var Br=A.abe(pos,
Aps.slice(0,2));if(AdV)this.S5=this.Wt;else this.S5=Aps[2]-Aps[0];var A3r=pos[0];
var A3s=pos[0]+this.S5;if(!A.aaX(Br,Cg))Aa.Anw(Br,true);if((AdV&&(A3r<B0))&&(A3s>
0)){this.Ck=Aa;this.G8=IK;this.Ac2=[this.S5,BhD];(B=this.Ho)?B[1].call(B[0],this
):null;}Aa=Aa.Ai;inx+=1;pos=[pos[0]+this.S5,pos[1]];}inx=this.Hv;Aa=this.B$;pos=[
this.Bs+this.Jw(inx,0),0];while(!!Aa){var IK=inx;var AdV=((IK>=this.Tz)&&(IK<=this.
TA))||((inx>=ApM)&&(inx<=ApN));if(AdV)this.S5=this.Wt;else this.S5=(B=Aa.GetExtent(
))[2]-B[0];var A3r=pos[0];var A3s=pos[0]+this.S5;if(AdV&&!((A3r<B0)&&(A3s>0))){this.
Ck=Aa;this.G8=IK;this.Ac2=[this.S5,BhD];(B=this.Ho)?B[1].call(B[0],this):null;}if(
IK===this.Gw)AlW=Aa;Aa=Aa.Ai;inx+=1;pos=[pos[0]+this.S5,pos[1]];}this.Tz=0;this.
TA=-1;this.Ck=null;this.G8=-1;this.Bb(AlW);this.Auh=false;},QY:function(Ah,GD,aFilter
){return null;},Aq5:function(Ah,aFilter){return null;},T5:function(Ah,aFilter){return null;
},ADh:function(Ah,aFilter){return null;},De:function(aFilter){return BC;},N6:function(
KN,FV,LO,LM,LN){throw new Error(Xt);},AhQ:function(Ah,Ke){throw new Error(Xu);},
ZT:function(Ah){throw new Error(RC);},Iw:function(Ah,Qx){throw new Error(To);},HS:
function(Ah){throw new Error(Tp);},AMJ:function(Ah,Ke){throw new Error(Aar);},J:
function(Ah,Qx){throw new Error(Tq);},Jw:function(Hb,A1F){return Hb*this.Wt;},Aml:
function(Fl,A1F){return(Fl/this.Wt)|0;},ABr:function(){var Aa=this.Ca;if(!Aa)return null;
if(Aa===this.AV)this.Bb(null);this.Jy=this.Jy-1;if(!!Aa.AJ)Aa.AJ.Ai=null;else this.
B$=null;this.Ca=Aa.AJ;Aa.AJ=null;Aa.Ab=null;Aa.Ex=null;if(this.OB<this.AiT){if(!
!this.HD)this.HD.AJ=Aa;Aa.Ai=this.HD;this.HD=Aa;this.OB++;}return Aa;},AzM:function(
){var B;var Aa=this.HD;var AdF=this.Ls;var AdZ=++this.Jy;while(!!Aa&&(((B=Aa)?B.
__proto__:null)!==AdF))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!Aa.AJ)Aa.
AJ.Ai=Aa.Ai;if(this.HD===Aa)this.HD=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OB--;}else{
Aa=(C.Ck.isPrototypeOf(B=A._NewObject(AdF,0))?B:null);Aa.A1(0x1D);if(!!this.OB)this.
AiT++;}this.S5=this.Wt;this.G8=AdZ;this.Ac2=[this.S5,(B=this.M)[3]-B[1]];this.Ck=
Aa;(B=this.Ho)?B[1].call(B[0],this):null;this.Ck=null;this.G8=-1;if(!!this.Ca)this.
Ca.Ai=Aa;Aa.Ab=this;Aa.AJ=this.Ca;this.Ca=Aa;if(!this.B$)this.B$=Aa;if(AdZ===this.
Gw)this.Bb(Aa);return Aa;},AdU:function(){var Aa=this.B$;if(!Aa)return null;if(Aa===
this.AV)this.Bb(null);this.Hv=this.Hv+1;if(!!Aa.Ai)Aa.Ai.AJ=null;else this.Ca=null;
this.B$=Aa.Ai;Aa.Ai=null;Aa.Ab=null;Aa.Ex=null;if(this.OB<this.AiT){if(!!this.HD
)this.HD.AJ=Aa;Aa.Ai=this.HD;this.HD=Aa;this.OB++;}return Aa;},AzL:function(){var
B;var Aa=this.HD;var AdF=this.Ls;var Nf=--this.Hv;while(!!Aa&&(((B=Aa)?B.__proto__:
null)!==AdF))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!Aa.AJ)Aa.AJ.Ai=Aa.
Ai;if(this.HD===Aa)this.HD=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OB--;}else{Aa=(C.Ck.
isPrototypeOf(B=A._NewObject(AdF,0))?B:null);Aa.A1(0x1D);if(!!this.OB)this.AiT++;
}this.S5=this.Wt;this.G8=Nf;this.Ac2=[this.S5,(B=this.M)[3]-B[1]];this.Ck=Aa;(B=
this.Ho)?B[1].call(B[0],this):null;this.Ck=null;this.G8=-1;if(!!this.B$)this.B$.
AJ=Aa;Aa.Ab=this;Aa.Ai=this.B$;this.B$=Aa;if(!this.Ca)this.Ca=Aa;if(Nf===this.Gw
)this.Bb(Aa);return Aa;},ApZ:function(G){var B;this.BZ.Q=null;this.BZ.QM=null;this.
BZ=null;(B=this.NQ)?B[1].call(B[0],this):null;},Gi:function(E){var B;if(E===this.
Bs)return;this.Bs=E;this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},GX:function(
E){if(E<0)E=-1;if(E===this.Gw)return;this.Gw=E;this.An();},AFO:function(E){var B;
if(E<1)E=1;if(E===this.Wt)return;this.Wt=E;while(!!this.AdU());this.An();this.Bj([
0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},JG:function(E){var B;if(E<0)E=0;if(E===this.
A0)return;var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(E>this.A0){AE=[].concat(this.
Bs+this.Jw(this.A0,3),AE.slice(1,4));AE=A.abN(AE,this.Bs+this.Jw(E,3));}else{AE=
A.abN(AE,this.Bs+this.Jw(this.A0,3));AE=[].concat(this.Bs+this.Jw(E,3),AE.slice(
1,4));}this.A0=E;this.An();this.Bj(AE);},Oe:function(E){var B;if(E===this.Ls)return;
this.Ls=E;while(!!this.AdU());this.HD=null;this.OB=0;this.An();this.Bj([0,0,(B=this.
M)[2]-B[0],B[3]-B[1]]);},Bqo:function(By6,By7){if(!this.BZ)return;if(By6)this.Gi(
this.BZ.B5);var A5o=this.NQ;this.BZ.Aq(false);this.BZ.Q=null;this.BZ.QM=null;this.
NQ=null;this.BZ=null;if(By7)(A5o)?A5o[1].call(A5o[0],this):null;},BkU:function(){
return!!this.BZ;},HL:function(Hb,Adh,Ade,E$){var B;if((Hb<0)||(Hb>=this.A0))return;
var Az=this.Ara(Hb,Hb);var Bf=this.M;var L2=A.lb(Az,Bf);if((!Adh&&!((L2[0]>=L2[2
])||(L2[1]>=L2[3])))||(Adh&&A.aaY(L2,Az))){(E$)?E$[1].call(E$[0],this):null;return;
}var Br=0;if(Az[2]>Bf[2])Br=Az[2]-Bf[2];if(Br>(Az[0]-Bf[0]))Br=Az[0]-Bf[0];if(!!
this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.BZ.QM=null;this.NQ=null;}this.BZ=
Ade;if(!this.BZ){this.Gi(this.Bs-Br);(E$)?E$[1].call(E$[0],this):null;}else{this.
BZ.Aq(false);this.BZ.HR(1);this.BZ.Q=[this,this.AnH,this.Gi];this.BZ.Cy=this.Bs;
this.BZ.B5=this.Bs-Br;this.BZ.QM=[this,this.ApZ];this.BZ.Afp(false);this.BZ.Aq(true
);this.NQ=E$;}},Ara:function(Kd,Mi){if(Kd<0)Kd=0;if(Mi>=this.A0)Mi=this.A0-1;if(
Kd>Mi)return BC;var AE=this.M;var Br=this.Bs;AE=A.abN(AE,(AE[0]+Br)+this.Jw(Mi+1
,0));AE=[].concat((AE[0]+Br)+this.Jw(Kd,0),AE.slice(1,4));return AE;},AbY:function(
Kd,Mi){var B;if(Kd<0)Kd=0;if(Kd>Mi)return;if(this.Tz>this.TA){this.Tz=Kd;this.TA=
Mi;}else{if(Kd<this.Tz)this.Tz=Kd;if(Mi>this.TA)this.TA=Mi;}var AE=[0,0,(B=this.
M)[2]-B[0],B[3]-B[1]];AE=[].concat(this.Bs+this.Jw(Kd,0),AE.slice(1,4));AE=A.abN(
AE,this.Bs+this.Jw(Mi+1,0));this.An();this.Bj(AE);},AnH:function(){return this.Bs;
},_Init:function(aArg){C.P._Init.call(this,aArg);this.__proto__=C.DC;this.H(Xr);
this.Ls=A.acg.Text;},_Mark:function(D){var B;C.P._Mark.call(this,D);if((B=this.HD
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.BZ)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ck)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.NQ)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ho)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);},_className:"Core::HorizontalList"};C.Bn={AS3:null,AFe:null,Awo:null,D3:null,
Lx:null,BH:null,ALI:0,Bp:0,IT:0,Bq:0,Om:0,JB:0,DI:A.wf,N8:A.wf,H5:A.wf,AxQ:8,Afw:
0,A8G:1,Down:false,YW:false,NZ:false,A2U:false,AAJ:0,Kv:function(C2,aClip,aOffset
,Cl,aBlend){},G6:function(CP){var B;var BP=(C.Aeu.isPrototypeOf(CP)?CP:null);var
D7=(C.AqZ.isPrototypeOf(CP)?CP:null);var AKW=this.YW;var Aa1;var Vv;var ABM;var Nc;
var Az5;if(!BP&&!D7)return null;Aa1=(!!BP&&BP.Down)&&!BP.JB;Vv=(!!BP&&BP.Down)&&(
BP.JB>0);ABM=(!!BP&&BP.Down)&&(BP.JB>this.AAJ);Nc=!!BP&&!BP.Down;Az5=!!D7;if(Aa1
)this.AAJ=((B=(BP.NZ?0:50))&0x80)?B|0xFFFFFF00:B&0xFF;if((((this.Afw&0x20)===0x20
)&&(this.Bp>0))&&(this.Bp<33554432)){var II=(C.Avg.isPrototypeOf(CP)?CP:null);if(((
!!II&&II.Down)&&(II.Ax9!==this))&&A.wa(this.GetExtent(),this.Ab.A8B(II.L9))){this.
ALI=0x20;this.Bp=this.Bp|67108864;return null;}}if(Aa1){var ApT=0;var AdA;this.Bp=
this.Bp|(1<<BP.IT);for(AdA=this.Bp&4095;AdA>0;AdA=AdA>>1)if(!!(AdA&1))ApT=ApT+1;
if(ApT===1)this.Bp=(this.Bp|16777216)|(4096<<BP.IT);}if(Nc&&(this.Bp<16777216)){
var IN=this.Ir();var JP=null;if(!!IN){var A5f=(!!this.AJ?this.AJ:this.Ab);var A2I=(
!!IN.JQ?IN.JQ.C4:null);JP=IN.Yy(A.abh(Aas,BP.L9),BP.IT,BP.Om,A2I,A5f,0x0);}if(!!
JP){var O;for(O=0;O<10;O++)if(!!(this.Bp&(1<<O)))JP.Ck.G6(A._NewObject(C.Aeu,0).
InitializeDown(O,BP.H5,BP.Om,Cg,true,BP.L9));for(O=0;O<10;O++)if(!!(this.Bp&(1<<
O)))JP.Ck.G6(A._NewObject(C.Aeu,0).InitializeUp(O,BP.H5,BP.H5,0,BP.Om,Cg,false,BP.
L9,BP.L9));}}if(Nc)this.Bp=(this.Bp&~(1<<BP.IT))|33554432;if(ABM&&(this.Bp<16777216
))this.Bp=this.Bp|67108864;if(Nc&&BP.NZ)this.Bp=this.Bp|67108864;if(Nc&&!(this.Bp&
4095))this.ALI=0x0;if(Nc&&!(this.Bp&16777215))this.Bp=0;if(Vv&&(this.Bp>=67108864
)){var IN=this.Ir();if(!!IN)IN.AVc(null,null,this,this.ALI);}if((Vv&&!!(this.Bp&
16777216))&&!!(this.Bp&33554432)){Vv=false;Nc=true;}if(!!BP&&!(this.Bp&(4096<<BP.
IT)))return this;if(!!D7&&!(this.Bp&(4096<<D7.IT)))return this;if(Nc&&!(this.Bp&
16777216))return this;if(((Aa1||Az5)||Vv)&&((this.Bp<16777216)||(this.Bp>=33554432
)))return this;if(Nc)this.Bp=this.Bp&3758100479;if(Nc&&!(this.Bp&16777215))this.
Bp=0;if(!!BP){this.Down=Aa1||Vv;this.YW=this.ARW(BP.H5);this.N8=BP.N8;this.H5=BP.
H5;this.DI=Cg;this.JB=BP.JB;this.Om=BP.Om;this.NZ=BP.NZ;this.IT=BP.IT;this.Bq=BP.
Bq;if(BP.Down&&!BP.JB)AKW=false;}if(!!D7){this.Down=true;this.YW=this.ARW(D7.H5);
this.N8=D7.N8;this.H5=D7.H5;this.DI=D7.DI;this.JB=D7.JB;this.Om=D7.Om;this.IT=D7.
IT;this.NZ=false;this.Bq=D7.Bq;}var A2O=this.Down;if(!!D7)(B=this.AS3)?B[1].call(
B[0],this):null;if((!!BP&&this.Down)&&!this.JB)(B=this.BH)?B[1].call(B[0],this):
null;if((!!BP&&this.Down)&&(this.JB>0))(B=this.D3)?B[1].call(B[0],this):null;if((
this.Down&&this.YW)&&!AKW){this.A2U=true;(B=this.Awo)?B[1].call(B[0],this):null;
}if(this.A2U&&(((A2O&&!this.YW)&&AKW)||((!A2O&&this.YW)&&AKW))){this.A2U=false;(
B=this.AFe)?B[1].call(B[0],this):null;}if(!!BP&&!A2O)(B=this.Lx)?B[1].call(B[0],
this):null;if(!!this.Afw){var AdT=0x0;if(((((this.Afw&0x10)===0x10)&&!!BP)&&BP.Down
)&&(BP.JB>=1000))AdT=0x10;if((((this.Afw&0x1)===0x1)&&!!D7)&&((D7.L9[1]-D7.Ahe[1
])<=-this.AxQ))AdT=0x1;if((((this.Afw&0x2)===0x2)&&!!D7)&&((D7.L9[1]-D7.Ahe[1])>=
this.AxQ))AdT=0x2;if((((this.Afw&0x4)===0x4)&&!!D7)&&((D7.L9[0]-D7.Ahe[0])<=-this.
AxQ))AdT=0x4;if((((this.Afw&0x8)===0x8)&&!!D7)&&((D7.L9[0]-D7.Ahe[0])>=this.AxQ)
)AdT=0x8;if(!!AdT){var IN=this.Ir();if(!!IN){this.ALI=AdT;IN.AVc(null,this,this,
AdT);}}}return this;},Yy:function(Dd,BI,Ou,AaB,Adk,Adj){var B;if(!!AaB&&(AaB!==this
))return null;if((Ou<1)||(Ou>this.A8G))return null;if(this.Bp>=33554432)return null;
if((this.Bp>=16777216)&&!(this.Bp&(4096<<BI)))return null;if(!!(Adj&this.Afw))return null;
if(this.Bkx()){var Az=A.lb(Dd,this.GetExtent());if(!((Az[0]>=Az[2])||(Az[1]>=Az[
3]))){var QA=A.aaI(Dd);var FA=Cg;if(QA[0]<Az[0])FA=[Az[0]-QA[0],FA[1]];if(QA[0]>=
Az[2])FA=[(Az[2]-QA[0])-1,FA[1]];if(QA[1]<Az[1])FA=[FA[0],Az[1]-QA[1]];if(QA[1]>=
Az[3])FA=[FA[0],(Az[3]-QA[1])-1];return A._NewObject(C.Avh,0).Initialize(this,FA
);}}else{var HF=A.abi(9,A.wf,null);var O;HF.Set(0,A.aaI(Dd));HF.Set(1,HF.Get(0));
HF.Set(2,HF.Get(0));HF.Set(3,HF.Get(0));HF.Set(4,HF.Get(0));HF.Set(1,[Dd[0],HF.Get(
1)[1]]);HF.Set(2,[HF.Get(2)[0],Dd[1]]);HF.Set(3,[Dd[2],HF.Get(3)[1]]);HF.Set(4,[
HF.Get(4)[0],Dd[3]]);HF.Set(5,Dd.slice(0,2));HF.Set(6,[Dd[2],Dd[1]]);HF.Set(7,[Dd[
0],Dd[3]]);HF.Set(8,Dd.slice(2,4));for(O=0;O<9;O=O+1)if(this.ARW(HF.Get(O)))return A.
_NewObject(C.Avh,0).Initialize(this,A.abe(HF.Get(O),HF.Get(0)));}return null;},BoD:
function(E){if(E<1)E=1;this.AxQ=E;},AFX:function(E){if(E<1)E=1;this.A8G=E;},Aq:function(
E){if(E)this.Ct(0x100000,0x0);else this.Ct(0x0,0x100000);},_Init:function(aArg){
C.ZR._Init.call(this,aArg);this.__proto__=C.Bn;this.U=0x10011B;},_Mark:function(
D){var B;C.ZR._Mark.call(this,D);if((B=this.AS3)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AFe)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Awo
)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.D3)&&((B=B[0])._cycle!=D)
)B._Mark(B._cycle=D);if((B=this.Lx)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.BH)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::SimpleTouchHandler"
};C.Ic={timer:null,ALj:null,Auu:null,AGx:null,ZB:null,S2:null,Bp:0,AJU:0,AdD:5000
,Aqb:0,AKV:A.wf,App:0,Af6:0,E2:0,Amw:0,AuI:0,Apo:0,Af5:0,E1:0,Amv:0,Amt:0,N8:A.wf
,A6Z:A.wf,Gf:A.wf,Gs:A.wf,DI:A.wf,Xa:A.wf,A7A:0.5,Baf:true,AHc:true,Z3:false,XX:
false,XY:false,Ao_:false,AAJ:0,Kv:function(C2,aClip,aOffset,Cl,aBlend){},G6:function(
CP){var B;var BP=(C.Aeu.isPrototypeOf(CP)?CP:null);var D7=(C.AqZ.isPrototypeOf(CP
)?CP:null);var II=(C.Avg.isPrototypeOf(CP)?CP:null);var Aa1;var Vv;var ABM;var Nc;
var Az5;Aa1=(!!BP&&BP.Down)&&!BP.JB;Vv=(!!BP&&BP.Down)&&(BP.JB>0);ABM=(!!BP&&BP.
Down)&&(BP.JB>this.AAJ);Nc=!!BP&&!BP.Down;Az5=!!D7;if(Aa1)this.AAJ=((B=(BP.NZ?0:
50))&0x80)?B|0xFFFFFF00:B&0xFF;if(Aa1){var ApT=0;var AdA;this.Bp=this.Bp|(1<<BP.
IT);for(AdA=this.Bp&4095;AdA>0;AdA=AdA>>1)if(!!(AdA&1))ApT=ApT+1;if(ApT===1)this.
Bp=(this.Bp|16777216)|(4096<<BP.IT);}if(Nc&&(this.Bp<16777216)){var IN=this.Ir();
var JP=null;if(!!IN){var A5f=(!!this.AJ?this.AJ:this.Ab);var A2I=(!!IN.JQ?IN.JQ.
C4:null);JP=IN.Yy(A.abh(Aas,BP.L9),BP.IT,BP.Om,A2I,A5f,0x0);}if(!!JP){var O;for(
O=0;O<10;O++)if(!!(this.Bp&(1<<O)))JP.Ck.G6(A._NewObject(C.Aeu,0).InitializeDown(
O,BP.H5,BP.Om,Cg,true,BP.L9));for(O=0;O<10;O++)if(!!(this.Bp&(1<<O)))JP.Ck.G6(A.
_NewObject(C.Aeu,0).InitializeUp(O,BP.H5,BP.H5,0,BP.Om,Cg,false,BP.L9,BP.L9));}}
if(Nc)this.Bp=(this.Bp&~(1<<BP.IT))|33554432;if(ABM&&(this.Bp<16777216))this.Bp=
this.Bp|67108864;if(Nc&&BP.NZ)this.Bp=this.Bp|67108864;if(Nc&&!(this.Bp&16777215
))this.Bp=0;if(Vv&&(this.Bp>=67108864)){var IN=this.Ir();if(!!IN)IN.AVc(null,null
,this,0x0);}if((Vv&&!!(this.Bp&16777216))&&!!(this.Bp&33554432)){Vv=false;Nc=true;
}if(!!BP&&!(this.Bp&(4096<<BP.IT)))return this;if(!!D7&&!(this.Bp&(4096<<D7.IT))
)return this;if(Nc&&!(this.Bp&16777216))return this;if(((Aa1||Az5)||Vv)&&((this.
Bp<16777216)||(this.Bp>=33554432)))return this;if(Nc)this.Bp=this.Bp&3758100479;
if(Nc&&!(this.Bp&16777215))this.Bp=0;if(!!II&&(II.Ax9===this))return null;if((!!
II&&II.Down)&&(this.Ao_||!this.Z3))return null;if((!!II&&II.Down)&&!A.wa(this.M,
this.Ab.A8B(II.L9)))return null;if((!!II&&!II.Down)&&(!this.Ao_||(this.AJU!==II.
IT)))return null;if((!BP&&!D7)&&!II)return null;if(!!BP){this.Ao_=Aa1||Vv;this.AJU=
BP.IT;this.N8=BP.N8;}if(!!D7)this.AJU=D7.IT;if(!!II){this.Ao_=II.Down;this.AJU=II.
IT;}if(!!II&&II.Down){this.A5g();this.E1=(((II.Bq-this.Amt)*0.001)*this.Af5)+this.
E1;this.E2=(((II.Bq-this.AuI)*0.001)*this.Af6)+this.E2;if(this.XX)this.E1=0;if(this.
XY)this.E2=0;this.Af5=0;this.Af6=0;this.XX=false;this.XY=false;this.AKV=this.DI;
this.Aqb=II.Bq;return this;}if(Aa1){this.A5g();this.E1=(((BP.Bq-this.Amt)*0.001)
*this.Af5)+this.E1;this.E2=(((BP.Bq-this.AuI)*0.001)*this.Af6)+this.E2;if(this.XX||
!this.Z3)this.E1=0;if(this.XY||!this.Z3)this.E2=0;this.Af5=0;this.Af6=0;this.XX=
false;this.XY=false;if(!this.Z3){this.Z3=true;(B=this.S2)?B[1].call(B[0],this):null;(
B=this.ALj)?B[1].call(B[0],this):null;}this.AKV=this.DI;this.Aqb=BP.Bq;}if(!!D7){
var Hd=A.abe(D7.H5,D7.N8);var CD=this.DI;if(this.AHc)CD=[this.AKV[0]+Hd[0],CD[1]
];CD=[CD[0],this.AKV[1]+Hd[1]];if(this.Baf){if(CD[0]<this.Gs[0])CD=[this.Gs[0]+(((
CD[0]-this.Gs[0])/2)|0),CD[1]];else if(CD[0]>this.Gf[0])CD=[this.Gf[0]+(((CD[0]-
this.Gf[0])/2)|0),CD[1]];if(CD[1]<this.Gs[1])CD=[CD[0],this.Gs[1]+(((CD[1]-this.
Gs[1])/2)|0)];else if(CD[1]>this.Gf[1])CD=[CD[0],this.Gf[1]+(((CD[1]-this.Gf[1])
/2)|0)];}else{if(CD[0]<this.Gs[0])CD=[this.Gs[0],CD[1]];else if(CD[0]>this.Gf[0]
)CD=[this.Gf[0],CD[1]];if(CD[1]<this.Gs[1])CD=[CD[0],this.Gs[1]];else if(CD[1]>this.
Gf[1])CD=[CD[0],this.Gf[1]];}if(!A.aaX(CD,this.DI)){this.A6Z=A.abe(CD,this.DI);this.
DI=CD;(B=this.Auu)?B[1].call(B[0],this):null;(B=this.AGx)?B[1].call(B[0],this):null;
}}if((!!II&&!II.Down)&&((II.Bq-this.Aqb)>=200)){this.E1=0;this.E2=0;}if(Vv&&((BP.
Bq-this.Aqb)>=200)){this.E1=0;this.E2=0;}if(!!D7&&(D7.Bq>this.Aqb)){var Hd=D7.DI;
var BeR=1000/(D7.Bq-this.Aqb);var AiW=0;var AiX;if(this.AHc)AiW=Hd[0]*BeR;AiX=Hd[
1]*BeR;if((AiW*this.E1)<0)this.E1=0;if((AiX*this.E2)<0)this.E2=0;this.E1=(this.E1+
AiW)*0.5;this.E2=(this.E2+AiX)*0.5;this.Aqb=D7.Bq;}if(!Nc&&!II)return this;if(!!
BP&&BP.NZ){this.E1=0;this.E2=0;}if((this.DI[0]<=this.Gs[0])||(this.DI[0]>=this.Gf[
0]))this.E1=0;else if(!this.E1){var ET=this.DI[0];var Fn=this.Gs[0];var EL=this.
Gf[0];if(ET<Fn)EL=this.Gs[0];else if(ET>EL)Fn=this.Gf[0];else if(this.Xa[0]<=1){
Fn=ET;EL=ET;}else{var AdH=(EL-ET)%this.Xa[0];EL=(ET-this.Xa[0])+AdH;Fn=ET+AdH;if(
EL<this.Gs[0])EL=this.Gs[0];if(Fn>this.Gf[0])Fn=this.Gf[0];}if((Fn-ET)<=(ET-EL))
ET=Fn;else ET=EL;if(ET!==this.DI[0]){var Jv=ET-this.DI[0];if(Jv>0)this.E1=Math.sqrt((
Jv*2)*this.AdD)+20;if(Jv<0)this.E1=-Math.sqrt((-Jv*2)*this.AdD)-20;this.Af5=(400-(
this.E1*this.E1))/(2*Jv);this.Apo=ET;}}else{var BDl=this.E1*this.E1;var Jv=BDl/(
2*this.AdD);var ET=this.DI[0];if(this.E1>0)ET=ET+(Jv|0);if(this.E1<0)ET=ET-(Jv|0
);if(ET>this.Gf[0])ET=this.Gf[0];else if(ET<this.Gs[0])ET=this.Gs[0];var Bhy=ET;
var Fn=this.Gs[0];var EL=this.Gf[0];if(ET<Fn)EL=this.Gs[0];else if(ET>EL)Fn=this.
Gf[0];else if(this.Xa[0]<=1){Fn=ET;EL=ET;}else{var AdH=(EL-ET)%this.Xa[0];EL=(ET-
this.Xa[0])+AdH;Fn=ET+AdH;if(EL<this.Gs[0])EL=this.Gs[0];if(Fn>this.Gf[0])Fn=this.
Gf[0];}if(this.E1>0){if(EL<=this.DI[0])ET=Fn;else if((ET-EL)<(Fn-ET))ET=EL;else ET=
Fn;}else if(Fn>=this.DI[0])ET=EL;else if((ET-EL)>(Fn-ET))ET=Fn;else ET=EL;if(ET!==
this.DI[0]){Jv=ET-this.DI[0];if(ET!==Bhy){var Ajh=ET-Bhy;if(Ajh>0)this.E1=this.E1+
Math.sqrt((Ajh*2)*this.AdD);if(Ajh<0)this.E1=this.E1-Math.sqrt((-Ajh*2)*this.AdD
);}if(this.E1>0)this.E1=this.E1+20;if(this.E1<0)this.E1=this.E1-20;this.Af5=(400-(
this.E1*this.E1))/(2*Jv);this.Apo=ET;}else this.E1=0;}if((this.DI[1]<=this.Gs[1]
)||(this.DI[1]>=this.Gf[1]))this.E2=0;else if(!this.E2){var EU=this.DI[1];var Fn=
this.Gs[1];var EL=this.Gf[1];if(EU<Fn)EL=this.Gs[1];else if(EU>EL)Fn=this.Gf[1];
else if(this.Xa[1]<=1){Fn=EU;EL=EU;}else{var AdH=(EL-EU)%this.Xa[1];EL=(EU-this.
Xa[1])+AdH;Fn=EU+AdH;if(EL<this.Gs[1])EL=this.Gs[1];if(Fn>this.Gf[1])Fn=this.Gf[
1];}if((Fn-EU)<=(EU-EL))EU=Fn;else EU=EL;if(EU!==this.DI[1]){var Jv=EU-this.DI[1
];if(Jv>0)this.E2=Math.sqrt((Jv*2)*this.AdD)+20;if(Jv<0)this.E2=-Math.sqrt((-Jv*
2)*this.AdD)-20;this.Af6=(400-(this.E2*this.E2))/(2*Jv);this.App=EU;}}else{var BDm=
this.E2*this.E2;var Jv=BDm/(2*this.AdD);var EU=this.DI[1];if(this.E2>0)EU=EU+(Jv|
0);if(this.E2<0)EU=EU-(Jv|0);if(EU>this.Gf[1])EU=this.Gf[1];else if(EU<this.Gs[1
])EU=this.Gs[1];var Bhz=EU;var Fn=this.Gs[1];var EL=this.Gf[1];if(EU<Fn)EL=this.
Gs[1];else if(EU>EL)Fn=this.Gf[1];else if(this.Xa[1]<=1){Fn=EU;EL=EU;}else{var AdH=(
EL-EU)%this.Xa[1];EL=(EU-this.Xa[1])+AdH;Fn=EU+AdH;if(EL<this.Gs[1])EL=this.Gs[1
];if(Fn>this.Gf[1])Fn=this.Gf[1];}if(this.E2>0){if(EL<=this.DI[1])EU=Fn;else if((
EU-EL)<(Fn-EU))EU=EL;else EU=Fn;}else if(Fn>=this.DI[1])EU=EL;else if((EU-EL)>(Fn-
EU))EU=Fn;else EU=EL;if(EU!==this.DI[1]){Jv=EU-this.DI[1];if(EU!==Bhz){var Ajh=EU-
Bhz;if(Ajh>0)this.E2=this.E2+Math.sqrt((Ajh*2)*this.AdD);if(Ajh<0)this.E2=this.E2-
Math.sqrt((-Ajh*2)*this.AdD);}if(this.E2>0)this.E2=this.E2+20;if(this.E2<0)this.
E2=this.E2-20;this.Af6=(400-(this.E2*this.E2))/(2*Jv);this.App=EU;}else this.E2=
0;}if(!!BP)this.Amt=BP.Bq;if(!!II)this.Amt=II.Bq;this.AuI=this.Amt;this.Amv=this.
DI[0];this.Amw=this.DI[1];this.BDn();return this;},Yy:function(Dd,BI,Ou,AaB,Adk,
Adj){var B;if(!!AaB&&(AaB!==this))return null;if(this.Bp>=33554432)return null;if((
this.Bp>=16777216)&&!(this.Bp&(4096<<BI)))return null;if(!this.AHc&&!!(Adj&0xC))
return null;var Az=A.lb(Dd,this.M);if(!((Az[0]>=Az[2])||(Az[1]>=Az[3]))){var QA=
A.aaI(Dd);var FA=Cg;if(QA[0]<Az[0])FA=[Az[0]-QA[0],FA[1]];if(QA[0]>=Az[2])FA=[(Az[
2]-QA[0])-1,FA[1]];if(QA[1]<Az[1])FA=[FA[0],Az[1]-QA[1]];if(QA[1]>=Az[3])FA=[FA[
0],(Az[3]-QA[1])-1];return A._NewObject(C.Avh,0).Initialize(this,FA);}return null;
},A5g:function(){if(!!this.timer){A.z9([this,this.Mu],this.timer,0);this.timer=null;
}},BDn:function(){this.timer=A._GetAutoObject(A.acl.Aey);A.zV([this,this.Mu],this.
timer,0);},Mu:function(G){var B;if(!this.timer)return;var AuN=(this.timer.Bq-this.
Amt)*0.001;var AuO=(this.timer.Bq-this.AuI)*0.001;var BDy=AuN*AuN;var BDz=AuO*AuO;
var AiW=(this.Af5*AuN)+this.E1;var AiX=(this.Af6*AuO)+this.E2;var CD=[((((this.Af5
*0.5)*BDy)+(this.E1*AuN))+this.Amv)|0,((((this.Af6*0.5)*BDz)+(this.E2*AuO))+this.
Amw)|0];if(this.XX&&(AuN>=0.5)){CD=[this.Apo,CD[1]];this.E1=0;this.Af5=0;this.Amv=
CD[0];this.XX=false;}else if(this.XX){var LY=1-Math.pow(1-(AuN/0.5),5);CD=[(this.
Amv+((this.Apo-this.Amv)*LY))|0,CD[1]];}if(this.XY&&(AuO>=0.5)){CD=[CD[0],this.App
];this.E2=0;this.Af6=0;this.Amw=CD[1];this.XY=false;}else if(this.XY){var LY=1-Math.
pow(1-(AuO/0.5),5);CD=[CD[0],(this.Amw+((this.App-this.Amw)*LY))|0];}if(((this.E1>
0)&&(AiW<0))||((this.E1<0)&&(AiW>0))){AiW=0;CD=[this.DI[0],CD[1]];}if(((this.E2>
0)&&(AiX<0))||((this.E2<0)&&(AiX>0))){AiX=0;CD=[CD[0],this.DI[1]];}if(!this.XX&&(
CD[0]<this.Gs[0])){this.Amv=CD[0];this.Apo=this.Gs[0];this.Amt=this.timer.Bq;this.
XX=true;}else if(!this.XX&&(CD[0]>this.Gf[0])){this.Amv=CD[0];this.Apo=this.Gf[0
];this.Amt=this.timer.Bq;this.XX=true;}if(!this.XY&&(CD[1]<this.Gs[1])){this.Amw=
CD[1];this.App=this.Gs[1];this.AuI=this.timer.Bq;this.XY=true;}else if(!this.XY&&(
CD[1]>this.Gf[1])){this.Amw=CD[1];this.App=this.Gf[1];this.AuI=this.timer.Bq;this.
XY=true;}if(((!this.XX&&!!this.E1)&&(AiW>-20))&&(AiW<20)){CD=[this.Apo,CD[1]];this.
E1=0;this.Af5=0;this.Amv=CD[0];}if(((!this.XY&&!!this.E2)&&(AiX>-20))&&(AiX<20)){
CD=[CD[0],this.App];this.E2=0;this.Af6=0;this.Amw=CD[1];}if(!A.aaX(CD,this.DI)){
this.A6Z=A.abe(CD,this.DI);this.DI=CD;(B=this.Auu)?B[1].call(B[0],this):null;(B=
this.AGx)?B[1].call(B[0],this):null;}if(((!this.E1&&!this.E2)&&!this.XX)&&!this.
XY){this.A5g();this.Z3=false;(B=this.ZB)?B[1].call(B[0],this):null;}},AUl:function(
E){if(E[0]<0)E=[0,E[1]];if(E[1]<0)E=[E[0],0];this.Xa=E;},ATS:function(E){if(E<0)
E=0;if(E>1)E=1;if(E===this.A7A)return;this.A7A=E;if(E<(1e-007))E=1e-007;this.AdD=
E*10000;},_Init:function(aArg){C.Ew._Init.call(this,aArg);this.__proto__=C.Ic;this.
U=0x10011B;},_Mark:function(D){var B;C.Ew._Mark.call(this,D);if((B=this.timer)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ALj)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.Auu)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AGx
)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ZB)&&((B=B[0])._cycle!=D)
)B._Mark(B._cycle=D);if((B=this.S2)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},
_className:"Core::SlideTouchHandler"};C.BG={Ai:null,Lx:null,BH:null,D3:null,Ap8:
0,Bq:0,Baa:0,Filter:148,CR:0,Dz:0,Bw:true,Down:false,AcC:false,MF:false,Init:function(
aArg){var B;var C4=(C.P.isPrototypeOf(B=this.I)?B:null);if(!C4)throw new Error(AfS
);this.Ai=C4.AKZ;C4.AKZ=this;},G6:function(CP){var B;if(!!CP&&CP.BkP(this.Filter
)){this.Down=CP.Down;this.CR=CP.CR;this.Dz=CP.Dz;this.Bq=CP.Bq;this.MF=false;if(
CP.Down){this.Baa=this.Ap8;this.AcC=this.Ap8>0;if(this.AcC)(B=this.D3)?B[1].call(
B[0],this):null;else(B=this.BH)?B[1].call(B[0],this):null;if(!this.MF)this.Ap8=this.
Ap8+1;return!this.MF;}if(!CP.Down){this.AcC=this.Ap8>1;this.Baa=this.Ap8-1;this.
Ap8=0;(B=this.Lx)?B[1].call(B[0],this):null;return!this.MF;}}return false;},_Init:
function(aArg){this.__proto__=C.BG;this.Init(aArg);A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Lx)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.BH)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
D3)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Core::KeyPressHandler"
};C.Avh={Ck:null,Avj:0,DI:A.wf,Initialize:function(Ah,aOffset){this.Ck=Ah;this.DI=
aOffset;this.Avj=(aOffset[0]*aOffset[0])+(aOffset[1]*aOffset[1]);return this;},_Init:
function(aArg){this.__proto__=C.Avh;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ck)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Core::CursorHit"};C.A8N={Ai:null,C4:null,_Init:
function(aArg){this.__proto__=C.A8N;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.C4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Core::ModalContext"};C.ArE={NS:null,extent:A.wg,Bf:A.wg,isEmpty:false,_Init:function(
aArg){this.__proto__=C.ArE;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.NS)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Core::LayoutContext"};C.AEB={Ai5:A.wf,Ai4:A.wf,_Init:function(aArg
){C.ArE._Init.call(this,aArg);this.__proto__=C.AEB;},_className:"Core::LayoutLineContext"
};C.AEC={ABi:A.wf,ABh:A.wf,Ai5:A.wf,Ai4:A.wf,_Init:function(aArg){C.ArE._Init.call(
this,aArg);this.__proto__=C.AEC;},_className:"Core::LayoutQuadContext"};C.AOx={C4:
null,Ai:null,RS:null,R2:null,Ms:null,Ap4:null,_Init:function(aArg){this.__proto__=
C.AOx;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.C4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.RS)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.R2)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ms)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.Ap4)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Core::DialogContext"};C.AVV={FW:null,Ca:null,B$:null,BeZ:false,
BzV:function(){if(!this.FW)return;var PB=this.FW;this.FW.Pw=null;this.FW=null;A.
pe([this,this.A4o],this);PB.A9c(this);},BBP:function(G){if(!!this.FW)return;if(!
this.B$)return;this.FW=this.B$;this.B$=this.B$.Ai;if(!!this.B$)this.B$.AJ=null;else
this.Ca=null;this.FW.Ai=null;this.BeZ=true;this.FW.S2(this);this.BeZ=false;},BB$:
function(G){A.pe([this,this.BBP],this);},BB_:function(G){A.pe([this,this.BB$],this
);},A4o:function(G){A.pe([this,this.BB_],this);},BiK:function(Js){if(!Js||!Js.Pw
)return;if(Js.Pw!==this)throw new Error(Aat);var Bh5=false;if(this.FW===Js){this.
FW=null;Bh5=true;A.pe([this,this.A4o],this);}else{if(!!Js.Ai)Js.Ai.AJ=Js.AJ;else
this.Ca=Js.AJ;if(!!Js.AJ)Js.AJ.Ai=Js.Ai;else this.B$=Js.Ai;Js.AJ=null;Js.Ai=null;
}Js.Pw=null;if(Bh5)Js.A9b(this);},Bai:function(Js,A2a){if(!Js)return;if(!!Js.Pw)
throw new Error(Xv);Js.Pw=this;if(A2a){Js.Ai=this.B$;if(!!this.B$)this.B$.AJ=Js;
else this.Ca=Js;this.B$=Js;}else{Js.AJ=this.Ca;if(!!this.Ca)this.Ca.Ai=Js;else this.
B$=Js;this.Ca=Js;}if(!this.FW)A.pe([this,this.A4o],this);},_Init:function(aArg){
this.__proto__=C.AVV;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){var B;if((B=this.FW)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ca)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.B$)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Core::TaskQueue"};C.Ak$={Pw:null,AJ:null,Ai:
null,A9c:function(AtP){},A9b:function(AtP){},S2:function(AtP){this.AmP();},ME:function(
){if(!!this.Pw&&(this.Pw.FW===this))this.Pw.BzV();},AmP:function(){if(!!this.Pw)
this.Pw.BiK(this);},ARS:function(){return!!this.Pw&&(this.Pw.FW===this);},_Init:
function(aArg){this.__proto__=C.Ak$;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Pw)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
D);},I:null,_cycle:0,_observers:null,_className:"Core::Task"};C.AVT={As:null,AuK:
null,S2:function(AtP){this.AuK.As=this.As;A.we(this.AuK,0);A.pe([this,this.BBM],
this);},BBM:function(G){this.AuK.As=null;this.AuK=null;this.As=null;this.ME();},
_Init:function(aArg){C.Ak$._Init.call(this,aArg);this.__proto__=C.AVT;},_Mark:function(
D){var B;C.Ak$._Mark.call(this,D);if((B=this.As)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AuK)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::SystemEventTask"
};C.Ax8={_Init:function(){C.AVV._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AhP={resource:null,Lm:function(){this.resource=
null;},Init:function(aArg){this.resource=aArg;},_Init:function(aArg){this.__proto__=
C.AhP;this.Init(aArg);A.h7++;},_Done:function(){this.Lm();this.__proto__=null;A.
h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D)
)B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Core::Resource"
};C.Timer={MS:null,timer:null,Bq:0,Period:1000,VZ:0,Bw:false,Lm:function(){var tmp=
this.timer;if(!!tmp)tmp.DestroyTimer();this.timer=null;},ALr:function(aBegin,aPeriod
){if(aBegin<0)aBegin=0;if(aPeriod<0)aPeriod=0;var tmp=this.timer;if(!tmp&&((aBegin>
0)||(aPeriod>0)))tmp=A.z8(this,this.Trigger);if(!!tmp){tmp.ResetTimer();tmp.StartTimer(
aBegin,aPeriod);}this.timer=tmp;},P$:function(E){if(E<0)E=0;if(E===this.Period)return;
this.Period=E;if(this.Bw)this.ALr(this.VZ,E);},WX:function(E){if(E<0)E=0;if(E===
this.VZ)return;this.VZ=E;if(this.Bw)this.ALr(E,this.Period);},Aq:function(E){if(
E===this.Bw)return;this.Bw=E;if(E)this.ALr(this.VZ,this.Period);else this.ALr(0,
0);this.Bq=this.AvK();},AvK:function(){var ticksCount=0;ticksCount=((new Date).getTime(
)-A.v$)|0;return ticksCount;},Trigger:function(){var B;this.Bq=this.AvK();if(!this.
Period)this.Aq(false);(B=this.MS)?B[1].call(B[0],this):null;},Ax6:function(G){this.
Aq(false);},StartTimer:function(G){if(this.Bw)this.Aq(false);this.Aq(true);},_Init:
function(aArg){this.__proto__=C.Timer;A.h7++;},_Done:function(){this.Lm();this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.MS)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
D);},I:null,_cycle:0,_observers:null,_className:"Core::Timer"};C.Bq={AVm:0,Awh:0
,Aj4:0,GO:0,Hm:0,Year:0,Beu:function(Af2,A1D){if(A1D)switch(Af2){case 1:return A.
aci.BkY;case 2:return A.aci.BjR;case 3:return A.aci.Blf;case 4:return A.aci.Bio;
case 5:return A.aci.Blj;case 6:return A.aci.Bk1;case 7:return A.aci.Bk0;case 8:return A.
aci.Biq;case 9:return A.aci.Bp0;case 10:return A.aci.BlD;case 11:return A.aci.BlC;
case 12:return A.aci.Bi9;default:return A.jV;}else switch(Af2){case 1:return A.aci.
AEv;case 2:return A.aci.ADe;case 3:return A.aci.AEH;case 4:return A.aci.ACf;case
5:return A.aci.AEJ;case 6:return A.aci.AEx;case 7:return A.aci.AEw;case 8:return A.
aci.ACm;case 9:return A.aci.AG2;case 10:return A.aci.AEW;case 11:return A.aci.AEU;
case 12:return A.aci.AC1;default:return A.jV;}},Ber:function(BcY,A1D){if(A1D)switch(
BcY){case 1:return A.aci.Blo;case 2:return A.aci.Brh;case 3:return A.aci.Br0;case
4:return A.aci.Bq6;case 5:return A.aci.Bj4;case 6:return A.aci.BpS;case 0:return A.
aci.BqT;default:return A.jV;}else switch(BcY){case 1:return A.aci.Bln;case 2:return A.
aci.Brg;case 3:return A.aci.BrZ;case 4:return A.aci.Bq5;case 5:return A.aci.Bj3;
case 6:return A.aci.BpR;case 0:return A.aci.BqS;default:return A.jV;}},Beq:function(
){var result=0;{var d=new Date;result=Math.trunc(d.getTime()/1000-(d.getTimezoneOffset(
)*60));}return result;},J4:function(){var d=this.GO;var Lb=this.Hm;var Dj=this.Year-((
Lb<=2)?1:0);var Az6=(((Dj>=0)?Dj:Dj-399)/400)|0;var AmD=Dj-(Az6*400);var Vt=(((((
153*(Lb+((Lb>2)?-3:9)))+2)/5)|0)+d)-1;var Apl=(((AmD*365)+((AmD/4)|0))-((AmD/100
)|0))+Vt;var QC=((Az6*146097)+Apl)-719468;return(((QC*86400)+(this.Aj4*3600))+(this.
Awh*60))+this.AVm;},AGg:function(E){var B;E+=62162035200;if(E<0)E=0;var VI=Math.
trunc(E/86400)|0;var Az6=(((VI>=0)?VI:VI-146096)/146097)|0;var Apl=VI-(Az6*146097
);var AmD=((((Apl-((Apl/1460)|0))+((Apl/36524)|0))-((Apl/146096)|0))/365)|0;var Dj=
AmD+(Az6*400);var Vt=Apl-(((365*AmD)+((AmD/4)|0))-((AmD/100)|0));var A3N=(((5*Vt
)+2)/153)|0;var d=(Vt-((((153*A3N)+2)/5)|0))+1;var Lb=A3N+((A3N<10)?3:-9);var BN=
Math.trunc(E/3600)%24|0;var O=Math.trunc(E/60)%60|0;var s=E%60|0;this.Year=Dj+((
Lb<=2)?1:0);this.UH(Lb);this.LA(d);this.AnP(BN+((BN<0)?24:0));this.AnS(O+((O<0)?
60:0));this.AnV(s+((s<0)?60:0));},ZC:function(){if(this.Hm===2){if(!(this.Year%4
)&&(!!(this.Year%100)||!(this.Year%400)))return 29;else return 28;}else if((((this.
Hm===4)||(this.Hm===6))||(this.Hm===9))||(this.Hm===11))return 30;else return 31;
},BmP:function(){var B;var Vt=this.Ach()-1;var At7=(6+this.Awu())%7;var Apn=((371+
At7)-Vt)%7;if(this.Hm===12){var d=this.GO;if((d===31)&&(At7<3))return 0;if((d===
30)&&(At7<2))return 0;if((d===29)&&(At7<1))return 0;}if(Apn<=3)Vt+=Apn;else Vt-=(
7-Apn);if(Vt<0){var d=this.GO;var Lb=this.Hm;this.Year--;this.LA(31);this.UH(12);
Vt=this.Ach()-1;At7=(6+this.Awu())%7;Apn=((371+At7)-Vt)%7;if(Apn<=3)Vt+=Apn;else
Vt-=Apn;this.Year++;this.LA(d);this.UH(Lb);}return(Vt/7)|0;},Ach:function(){var B;
var d=this.GO;var Lb=this.Hm;var Dj=this.Year;var Agn=((!!!(Dj%4)&&(!!(Dj%100)||
!!!(Dj%400)))?1:0);switch(Lb){case 2:d+=31;break;case 3:d+=(59+Agn);break;case 4:
d+=(90+Agn);break;case 5:d+=(120+Agn);break;case 6:d+=(151+Agn);break;case 7:d+=(
181+Agn);break;case 8:d+=(212+Agn);break;case 9:d+=(243+Agn);break;case 10:d+=(273+
Agn);break;case 11:d+=(304+Agn);break;case 12:d+=(334+Agn);break;default:;}return d;
},Awu:function(){var B;var d=this.GO;var Lb=this.Hm+((this.Hm>2)?-2:10);var Dj=this.
Year-((this.Hm<=2)?1:0);var B6=(Dj/100)|0;Dj%=100;d+=((((((((26*Lb)-2)/10)|0)+Dj
)+((Dj/4)|0))+((B6/4)|0))-(2*B6));if(d>=0)return d%7;else return(7-(-d%7))%7;},AnV:
function(E){if(E<0)E=0;if(E>59)E=59;this.AVm=E;},AnS:function(E){if(E<0)E=0;if(E>
59)E=59;this.Awh=E;},AnP:function(E){if(E<0)E=0;if(E>23)E=23;this.Aj4=E;},LA:function(
E){if(E<1)E=1;if(E>31)E=31;this.GO=E;},UH:function(E){if(E<1)E=1;if(E>12)E=12;this.
Hm=E;},Format:function(IC){var result=A.jV;var inx=0;while(!!(IC.charCodeAt(inx)||
0))if((IC.charCodeAt(inx)||0)===0x25){var AaU=1;inx=inx+1;if((IC.charCodeAt(inx)||
0)===0x23){inx=inx+1;AaU=0;}switch(IC.charCodeAt(inx)||0){case 0x64:result=result+
A.abl(this.GO,2*AaU,10);break;case 0x48:result=result+A.abl(this.Aj4,2*AaU,10);break;
case 0x49:if(!(this.Aj4%12))result=result+Qr;else result=result+A.abl(this.Aj4%12
,2*AaU,10);break;case 0x6D:result=result+A.abl(this.Hm,2*AaU,10);break;case 0x4D:
result=result+A.abl(this.Awh,2*AaU,10);break;case 0x70:if(this.Aj4<12)result=result+
A.aci.Bh$;else result=result+A.aci.Bpc;break;case 0x53:result=result+A.abl(this.
AVm,2*AaU,10);break;case 0x77:result=result+A.abl(this.Awu(),AaU,10);break;case 0x79:
result=result+A.abl(this.Year%100,2*AaU,10);break;case 0x59:result=result+A.abl(
this.Year,4*AaU,10);break;case 0x25:result=result+Aau;break;case 0x6A:result=result+
A.abl(this.Ach(),3*AaU,10);break;case 0x57:result=result+A.abl(this.BmP(),2*AaU,
10);break;case 0x61:result=result+this.Ber(this.Awu(),true);break;case 0x41:result=
result+this.Ber(this.Awu(),false);break;case 0x62:result=result+this.Beu(this.Hm
,true);break;case 0x42:result=result+this.Beu(this.Hm,false);break;default:;}inx=
inx+1;}else{result=result+String.fromCharCode(IC.charCodeAt(inx)||0);inx=inx+1;}
return result;},Initialize2:function(Adl,Af2,Byb,Byt,ByJ,By1){this.Year=Adl;this.
UH(Af2);this.LA(Byb);this.AnP(Byt);this.AnS(ByJ);this.AnV(By1);return this;},Initialize:
function(Aij){this.AGg(Aij);return this;},Bjc:function(Aij){if(!Aij)return A._NewObject(
C.Aog,0).Initialize(this.J4());return A._NewObject(C.Aog,0).Initialize(this.J4()-
Aij.J4());},Bqs:function(Azo){if(!Azo)return this;return A._NewObject(C.Bq,0).Initialize(
this.J4()-Azo.J4());},J:function(Azo){if(!Azo)return this;return A._NewObject(C.
Bq,0).Initialize(this.J4()+Azo.J4());},_Init:function(aArg){this.__proto__=C.Bq;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:
0,_observers:null,_className:"Core::Time"};C.Aog={AGZ:0,AEM:0,AD0:0,Kt:0,J4:function(
){return(((this.Kt*86400)+(this.AD0*3600))+(this.AEM*60))+this.AGZ;},AGg:function(
E){var ALF=1;this.Kt=Math.trunc(E/86400)|0;if(E<0){E=-E;ALF=-1;}this.AD0=ALF*(Math.
trunc(E/3600)%24|0);this.AEM=ALF*(Math.trunc(E/60)%60|0);this.AGZ=ALF*(E%60|0);}
,Initialize2:function(Byc,Byu,ByK,By4){this.Kt=Byc;this.AD0=Byu;this.AEM=ByK;this.
AGZ=By4;return this;},Initialize:function(Aij){this.AGg(Aij);return this;},_Init:
function(aArg){this.__proto__=C.Aog;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Core::TimeSpan"
};C.BaI={As:null,Pw:null,Trigger:function(AoS,A2a){var PB=A._NewObject(C.AVT,0);
PB.AuK=this;PB.As=AoS;this.Pw.Bai(PB,A2a);},_Init:function(aArg){this.__proto__=
C.BaI;this.Pw=A._GetAutoObject(C.Ax8);A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.As)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Pw)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Core::SystemEvent"};C.BaJ={JX:null,Event:null,AS4:null,Aun:function(G){var B;if(
!this.Event)return;this.JX=this.Event.As;(B=this.AS4)?B[1].call(B[0],this):null;
this.JX=null;},Bnq:function(E){if(this.Event===E)return;if(!!this.Event)A.z9([this
,this.Aun],this.Event,0);this.Event=E;if(!!this.Event)A.zV([this,this.Aun],this.
Event,0);},_Init:function(aArg){this.__proto__=C.BaJ;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
JX)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Event)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AS4)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Core::SystemEventHandler"};C.BHA={Dw:0x1,BEh:0x2,BFr:0x4,BHp:0x8,Bw:0x10,Ib:0x20
,BFs:0x40,BF6:0x80,BFn:0x100,BFJ:0x200,BFb:0x400,BGK:0x800,Bl:0x1000,BHx:0x2000,
BGr:0x4000,BGs:0x8000,AbC:0x10000,BGq:0x20000,BGW:0x40000,BE4:0x80000,BGB:0x100000
,BEY:0x200000};C.P5={BGL:0x1,BGM:0x2,BEd:0x4,BEe:0x8,BEf:0x10,BEc:0x20};C.Ahc={None:
0,BHl:1,BEA:2,BFP:3,BGP:4,BHm:5,BHn:6,BEB:7,BEC:8,BFR:9,BFQ:10,BGR:11,BGQ:12};C.
Avl={None:0,BHj:1,Left:2,BEy:3,Z8:4,A6s:5,BHk:6,Right:7,BEz:8};C.KeyCode={NoKey:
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
343,ShiftHome:344,ShiftEnd:345,ShiftTab:346};C.BGN={BHG:0x1,BHD:0x2,BHE:0x4,BHF:
0x8,BFT:0x10,BFu:0x20};
C._Init=function(){C.Akr.__proto__=C.Ck;C.ZR.__proto__=C.Ck;C.Ew.__proto__=C.Ck;C.
P.__proto__=C.Ew;C.Root.__proto__=C.P;C.KeyEvent.__proto__=C.Event;C.AR$.__proto__=
C.Event;C.Avg.__proto__=C.Event;C.Aeu.__proto__=C.Event;C.AqZ.__proto__=C.Event;
C.Z.__proto__=C.Ew;C.CO.__proto__=C.P;C.DC.__proto__=C.P;C.Bn.__proto__=C.ZR;C.Ic.
__proto__=C.Ew;C.AEB.__proto__=C.ArE;C.AEC.__proto__=C.ArE;C.AVT.__proto__=C.Ak$;
};C._ReInit=function(){var B;if((B=C.Ax8._this))B._ReInit(),C.Ax8._ReInit.call(B
);};C.DJ=function(D){var B;if((B=C.Ax8._this)&&(B._cycle!=D))B._Done(C.Ax8._this=
null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
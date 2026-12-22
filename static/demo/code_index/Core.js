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
Hu=[1000,740];var I6="The dialog component is already presented";var IC="The dialog component is actually not presented";
var Po="No fader to perform the fade-in/out operation";var Qr="Trying to use the same fader twice";
var Qs="Trying to fade-in/out a group which belongs to another owner";var CK="No view to restack";
var Fi="View is not in this group";var LL="Sibling view does not belong to the group";
var Qt="No view to remove";var Kc="No view to add";var Ou="View already in a group";
var Qu="Recursive invalidate during active update cycle.";var M4=[-8,-8,9,9];var
RD="No group to end the modal state.";var Vc="The group is not modal.";var Aap="No group to obtain the modal state.";
var Xt="The group serves already as the \'virtual keyboard\'.";var ID="The group is already modal.";
var Tr="View is not in the same group or it is not embedded within the Outline "+
"Box";var Aaq="The method SwitchToDialog() is not available in Core::VerticalList.";
var Vd="The method DismissDialog() is not available in Core::VerticalList.";var Aar=
"The method PresentDialog() is not available in Core::VerticalList.";var Xu="The method FadeGroup() is not available in Core::VerticalList.";
var Aas="The method RestackBehind() is not available in Core::VerticalList.";var
Aat="The method RestackTop() is not available in Core::VerticalList.";var Ve="The method Restack() is not available in Core::VerticalList.";
var Xv="The method Remove() is not available in Core::VerticalList.";var Pp="The method AddBehind() is not available in Core::VerticalList.";
var Aau="The method Add() is not available in Core::VerticalList.";var Ov="The Slide Touch Handler:";
var RE="is already connected with a view.";var Xw="The Slide Touch Handler is already connected with a view to scroll "+
"its content.";var Xx=[0,0,170,120];var Vf="The method SwitchToDialog() is not available in Core::HorizontalList.";
var Xy="The method DismissDialog() is not available in Core::HorizontalList.";var
Aav="The method PresentDialog() is not available in Core::HorizontalList.";var Xz=
"The method FadeGroup() is not available in Core::HorizontalList.";var XA="The method RestackBehind() is not available in Core::HorizontalList.";
var Ts="The method RestackTop() is not available in Core::HorizontalList.";var Tt=
"The method Restack() is not available in Core::HorizontalList.";var RF="The method Remove() is not available in Core::HorizontalList.";
var Aaw="The method AddBehind() is not available in Core::HorizontalList.";var Tu=
"The method Add() is not available in Core::HorizontalList.";var Aax=[0,0,1,1];var
AfY="The KeyPressHandler is embedded within an object not being derived "+"from Core::Group.";
var Aay="Trying to cancel a task not belonging to this queue!";var XB="Trying to enqueue a task twice!";
var Aaz="12";var AaA="%";
C.Ck={Ai:null,AJ:null,Ab:null,Ey:null,U:0x103,Ka:0,P_:0x14,Auw:function(BM,Aiu){}
,AsL:function(E){if(this.Ka===E)return;this.Ka=E;if(!!this.Ab){var Ajs=this.Ai;var
He=0;while(!!Ajs&&(E>Ajs.Ka)){Ajs=Ajs.Ai;He=He+1;}Ajs=this.AJ;while(!!Ajs&&(E<Ajs.
Ka)){Ajs=Ajs.AJ;He=He-1;}if(!!He)this.Ab.IA(this,He);}},A1:function(E){var B;var
He=E^this.P_;if(!He)return;this.P_=E;if(!!this.Ey&&!((this.U&0x400)===0x400)){this.
Ab.U=this.Ab.U|0x5000;A.pe([B=this.Ab,B.JV],this);this.Ab.Bj([0,0,(B=this.Ab.M)[
2]-B[0],B[3]-B[1]]);}if(!!this.Ey&&((this.U&0x400)===0x400)){this.Ey.NW.U=this.Ey.
NW.U|0x1000;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}},Iv:function(
){var B2=this.Ab;while(!!B2){var IO=(C.Root.isPrototypeOf(B2)?B2:null);if(!!IO)return IO;
B2=B2.Ab;}return null;},Kx:function(C2,aClip,aOffset,Cl,aBlend){},GetClipping:function(
){return this.GetExtent();},G7:function(CP){return null;},YE:function(Dd,BK,Ox,AaJ
,Adr,Adq){return null;},Avh:function(Dd){return Dd;},Avr:function(BM,M8){return Cg;
},AnM:function(aOffset,At2){},GetExtent:function(){return BC;},Ct:function(RK,Vq
){var B;if(((this.U&0x200)===0x200))RK=RK&~0x400;var A33=(this.U&~Vq)|RK;var XS=
A33^this.U;this.U=A33;if(!!this.Ab&&!!(XS&0x14)){var Bem=((this.U&0x14)===0x14);
if(Bem&&!this.Ab.AW)this.Ab.Bb(this);if(!Bem&&(this.Ab.AW===this))this.Ab.Bb(this.
Ab.ADp(this,0x14));}if(!!this.Ab&&!!(XS&0x403))this.Ab.Bj(this.GetClipping());if(((
!!this.Ey&&!!this.Ab)&&((A33&0x400)===0x400))&&((XS&0x1)===0x1)){this.U=this.U|0x800;
this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}if(!!this.Ab&&((XS&0x400
)===0x400)){this.Ey=null;this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=
this.Ab,B.JV],this);}if(((((XS&0x100000)===0x100000)&&((Vq&0x100000)===0x100000)
)&&((this.U&0x10)===0x10))&&!((this.U&0x200080)===0x200080))this.Ct(0x0,0x10);if(((((
XS&0x100000)===0x100000)&&((RK&0x100000)===0x100000))&&!((this.U&0x10)===0x10))&&(
!((this.U&0x200000)===0x200000)||((!((this.U&0x80)===0x80)&&!!this.Ab)&&((this.Ab.
U&0x10)===0x10))))this.Ct(0x10,0x0);if(((((XS&0x200000)===0x200000)&&((Vq&0x200000
)===0x200000))&&!((this.U&0x10)===0x10))&&((this.U&0x100000)===0x100000))this.Ct(
0x10,0x0);if((((((XS&0x200000)===0x200000)&&((RK&0x200000)===0x200000))&&((this.
U&0x100010)===0x100010))&&!((this.U&0x80)===0x80))&&((!!this.Ab&&!((this.Ab.U&0x10
)===0x10))||((((this.U&0x10000)===0x10000)&&!!this.Ab)&&(this.Ab.Hf.C4!==this)))
)this.Ct(0x0,0x10);},_Init:function(aArg){this.__proto__=C.Ck;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Ab)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ey)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);
},I:null,_cycle:0,_observers:null,_className:"Core::View"};C.AkE={EH:A.wf,Ew:A.wf
,Auw:function(BM,Aiu){var At=A._NewObject(C.AEJ,0);this.Ey=null;At.extent=this.getExtent(
);At.Bf=BM;At.NW=Aiu;At.Ajf=this.Ew;At.Ajg=this.EH;this.Ey=At;},Avr:function(BM,
M8){var B;var E0=this.P_;var At=(C.AEJ.isPrototypeOf(B=this.Ey)?B:null);var x1=At.
extent[0];var y1=At.extent[1];var x2=At.extent[2];var y2=At.extent[3];var Kk=[BM[
2]-BM[0],BM[3]-BM[1]];var B0=x2-x1;var BO=y2-y1;var tmp;if(!M8){var NZ=[(B=At.Bf
)[2]-B[0],B[3]-B[1]];x1=x1-At.Bf[0];y1=y1-At.Bf[1];if(NZ[0]!==Kk[0]){var HZ=((E0&
0x4)===0x4);var H0=((E0&0x8)===0x8);var QP=((E0&0x1)===0x1);if(!HZ&&(QP||!H0))x1=((
x1*Kk[0])/NZ[0])|0;if(!H0&&(QP||!HZ)){x2=x2-At.Bf[0];x2=((x2*Kk[0])/NZ[0])|0;x2=
x2-Kk[0];}else x2=x2-At.Bf[2];x1=x1+BM[0];x2=x2+BM[2];if(!QP){if(HZ&&!H0)x2=x1+B0;
else if(!HZ&&H0)x1=x2-B0;else{x1=x1+((((x2-x1)-B0)/2)|0);x2=x1+B0;}}}else{x2=x2-
At.Bf[2];x1=x1+BM[0];x2=x2+BM[2];}if(NZ[1]!==Kk[1]){var H1=((E0&0x10)===0x10);var
HY=((E0&0x20)===0x20);var QQ=((E0&0x2)===0x2);if(!H1&&(QQ||!HY))y1=((y1*Kk[1])/NZ[
1])|0;if(!HY&&(QQ||!H1)){y2=y2-At.Bf[1];y2=((y2*Kk[1])/NZ[1])|0;y2=y2-Kk[1];}else
y2=y2-At.Bf[3];y1=y1+BM[1];y2=y2+BM[3];if(!QQ){if(H1&&!HY)y2=y1+BO;else if(!H1&&
HY)y1=y2-BO;else{y1=y1+((((y2-y1)-BO)/2)|0);y2=y1+BO;}}}else{y2=y2-At.Bf[3];y1=y1+
BM[1];y2=y2+BM[3];}}else{switch(M8){case 3:{x1=BM[0];x2=x1+B0;}break;case 4:{x2=
BM[2];x1=x2-B0;}break;case 1:{y1=BM[1];y2=y1+BO;}break;case 2:{y2=BM[3];y1=y2-BO;
}break;default:;}if((M8===3)||(M8===4)){var H1=((E0&0x10)===0x10);var HY=((E0&0x20
)===0x20);var QQ=((E0&0x2)===0x2);if(QQ){y1=BM[1];y2=BM[3];}else if(H1&&!HY){y1=
BM[1];y2=y1+BO;}else if(HY&&!H1){y2=BM[3];y1=y2-BO;}else{y1=BM[1]+((((BM[3]-BM[1
])-BO)/2)|0);y2=y1+BO;}}if((M8===1)||(M8===2)){var HZ=((E0&0x4)===0x4);var H0=((
E0&0x8)===0x8);var QP=((E0&0x1)===0x1);if(QP){x1=BM[0];x2=BM[2];}else if(HZ&&!H0
){x1=BM[0];x2=x1+B0;}else if(H0&&!HZ){x2=BM[2];x1=x2-B0;}else{x1=BM[0]+((((BM[2]-
BM[0])-B0)/2)|0);x2=x1+B0;}}}At.isEmpty=(x1>=x2)||(y1>=y2);B0=x2-x1;BO=y2-y1;if(
At.Ajg[0]<At.Ajf[0]){tmp=x1;x1=x2-1;x2=tmp-1;}if(At.Ajg[1]<At.Ajf[1]){tmp=y1;y1=
y2-1;y2=tmp-1;}if((x2-x1)===1)x2=x1;if((y2-y1)===1)y2=y1;if(((this.U&0x100)===0x100
)){this.Ew=[x1,y1];this.EH=[x2,y2];}else{this.DO([x1,y1]);this.DE([x2,y2]);this.
Ey=At;}return[B0,BO];},AnM:function(aOffset,At2){if(At2){this.Ew=A.abf(this.Ew,aOffset
);this.EH=A.abf(this.EH,aOffset);}else{this.DO(A.abf(this.Ew,aOffset));this.DE(A.
abf(this.EH,aOffset));}},GetExtent:function(){if(!!this.Ey&&this.Ey.isEmpty)return BC;
return this.getExtent();},getExtent:function(){var x1=this.Ew[0];var y1=this.Ew[
1];var x2=this.EH[0];var y2=this.EH[1];var B0=x2-x1;var BO=y2-y1;var tmp;if(B0<0
)B0=-B0;if(BO<0)BO=-BO;if(B0>=BO){if(x2>x1)x2=x2-1;if(x2<x1)x2=x2+1;}if(BO>=B0){
if(y2>y1)y2=y2-1;if(y2<y1)y2=y2+1;}if(x2<x1){tmp=x1;x1=x2;x2=tmp;}if(y2<y1){tmp=
y1;y1=y2;y2=tmp;}return[x1,y1,x2+1,y2+1];},DE:function(E){var B;if(A.aaX(E,this.
EH))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.
Ey=null;this.EH=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.
U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}},DO:function(
E){var B;if(A.aaX(E,this.Ew))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(
this.GetClipping());this.Ey=null;this.Ew=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&
0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab
,B.JV],this);}},_Init:function(aArg){C.Ck._Init.call(this,aArg);this.__proto__=C.
AkE;},_className:"Core::LineView"};C.ZW={KK:A.wf,MY:A.wf,EH:A.wf,Ew:A.wf,Auw:function(
BM,Aiu){var At=A._NewObject(C.AEK,0);this.Ey=null;At.extent=this.GetExtent();At.
Bf=BM;At.NW=Aiu;At.Ajf=this.Ew;At.Ajg=this.EH;At.ABo=this.MY;At.ABp=this.KK;this.
Ey=At;},Avr:function(BM,M8){var B;var E0=this.P_;var At=(C.AEK.isPrototypeOf(B=this.
Ey)?B:null);var x1=At.extent[0];var y1=At.extent[1];var x2=At.extent[2];var y2=At.
extent[3];var Kk=[BM[2]-BM[0],BM[3]-BM[1]];var B0=x2-x1;var BO=y2-y1;if(!M8){var
NZ=[(B=At.Bf)[2]-B[0],B[3]-B[1]];x1=x1-At.Bf[0];y1=y1-At.Bf[1];if(NZ[0]!==Kk[0]){
var HZ=((E0&0x4)===0x4);var H0=((E0&0x8)===0x8);var QP=((E0&0x1)===0x1);if(!HZ&&(
QP||!H0))x1=((x1*Kk[0])/NZ[0])|0;if(!H0&&(QP||!HZ)){x2=x2-At.Bf[0];x2=((x2*Kk[0]
)/NZ[0])|0;x2=x2-Kk[0];}else x2=x2-At.Bf[2];x1=x1+BM[0];x2=x2+BM[2];if(!QP){if(HZ&&
!H0)x2=x1+B0;else if(!HZ&&H0)x1=x2-B0;else{x1=x1+((((x2-x1)-B0)/2)|0);x2=x1+B0;}
}}else{x2=x2-At.Bf[2];x1=x1+BM[0];x2=x2+BM[2];}if(NZ[1]!==Kk[1]){var H1=((E0&0x10
)===0x10);var HY=((E0&0x20)===0x20);var QQ=((E0&0x2)===0x2);if(!H1&&(QQ||!HY))y1=((
y1*Kk[1])/NZ[1])|0;if(!HY&&(QQ||!H1)){y2=y2-At.Bf[1];y2=((y2*Kk[1])/NZ[1])|0;y2=
y2-Kk[1];}else y2=y2-At.Bf[3];y1=y1+BM[1];y2=y2+BM[3];if(!QQ){if(H1&&!HY)y2=y1+BO;
else if(!H1&&HY)y1=y2-BO;else{y1=y1+((((y2-y1)-BO)/2)|0);y2=y1+BO;}}}else{y2=y2-
At.Bf[3];y1=y1+BM[1];y2=y2+BM[3];}}else{switch(M8){case 3:{x1=BM[0];x2=x1+B0;}break;
case 4:{x2=BM[2];x1=x2-B0;}break;case 1:{y1=BM[1];y2=y1+BO;}break;case 2:{y2=BM[
3];y1=y2-BO;}break;default:;}if((M8===3)||(M8===4)){var H1=((E0&0x10)===0x10);var
HY=((E0&0x20)===0x20);var QQ=((E0&0x2)===0x2);if(QQ){y1=BM[1];y2=BM[3];}else if(
H1&&!HY){y1=BM[1];y2=y1+BO;}else if(HY&&!H1){y2=BM[3];y1=y2-BO;}else{y1=BM[1]+((((
BM[3]-BM[1])-BO)/2)|0);y2=y1+BO;}}if((M8===1)||(M8===2)){var HZ=((E0&0x4)===0x4);
var H0=((E0&0x8)===0x8);var QP=((E0&0x1)===0x1);if(QP){x1=BM[0];x2=BM[2];}else if(
HZ&&!H0){x1=BM[0];x2=x1+B0;}else if(H0&&!HZ){x2=BM[2];x1=x2-B0;}else{x1=BM[0]+((((
BM[2]-BM[0])-B0)/2)|0);x2=x1+B0;}}}At.isEmpty=(x1>=x2)||(y1>=y2);B0=(x2-x1)-1;BO=(
y2-y1)-1;var AiW=At.extent[0];var AiY=At.extent[1];var Agp=(At.extent[2]-AiW)-1;
var Ago=(At.extent[3]-AiY)-1;if(!Agp)Agp=1;if(!Ago)Ago=1;if(((this.U&0x100)===0x100
)){this.Ew=[x1+((((At.Ajf[0]-AiW)*B0)/Agp)|0),y1+((((At.Ajf[1]-AiY)*BO)/Ago)|0)];
this.EH=[x1+((((At.Ajg[0]-AiW)*B0)/Agp)|0),y1+((((At.Ajg[1]-AiY)*BO)/Ago)|0)];this.
MY=[x1+((((At.ABo[0]-AiW)*B0)/Agp)|0),y1+((((At.ABo[1]-AiY)*BO)/Ago)|0)];this.KK=[
x1+((((At.ABp[0]-AiW)*B0)/Agp)|0),y1+((((At.ABp[1]-AiY)*BO)/Ago)|0)];}else{this.
DO([x1+((((At.Ajf[0]-AiW)*B0)/Agp)|0),y1+((((At.Ajf[1]-AiY)*BO)/Ago)|0)]);this.DE([
x1+((((At.Ajg[0]-AiW)*B0)/Agp)|0),y1+((((At.Ajg[1]-AiY)*BO)/Ago)|0)]);this.KH([x1+((((
At.ABo[0]-AiW)*B0)/Agp)|0),y1+((((At.ABo[1]-AiY)*BO)/Ago)|0)]);this.J8([x1+((((At.
ABp[0]-AiW)*B0)/Agp)|0),y1+((((At.ABp[1]-AiY)*BO)/Ago)|0)]);this.Ey=At;}return[B0+
1,BO+1];},AnM:function(aOffset,At2){if(At2){this.Ew=A.abf(this.Ew,aOffset);this.
EH=A.abf(this.EH,aOffset);this.MY=A.abf(this.MY,aOffset);this.KK=A.abf(this.KK,aOffset
);}else{this.DO(A.abf(this.Ew,aOffset));this.DE(A.abf(this.EH,aOffset));this.KH(
A.abf(this.MY,aOffset));this.J8(A.abf(this.KK,aOffset));}},GetExtent:function(){
if(!!this.Ey&&this.Ey.isEmpty)return BC;var x1=this.Ew[0];var y1=this.Ew[1];var x2=
this.MY[0];var y2=this.MY[1];if((((this.KK[0]!==x1)||(this.EH[1]!==y1))||(this.EH[
0]!==x2))||(this.KK[1]!==y2)){if(this.EH[0]<x1)x1=this.EH[0];if(this.MY[0]<x1)x1=
this.MY[0];if(this.KK[0]<x1)x1=this.KK[0];if(this.EH[1]<y1)y1=this.EH[1];if(this.
MY[1]<y1)y1=this.MY[1];if(this.KK[1]<y1)y1=this.KK[1];if(this.Ew[0]>x2)x2=this.Ew[
0];if(this.EH[0]>x2)x2=this.EH[0];if(this.KK[0]>x2)x2=this.KK[0];if(this.Ew[1]>y2
)y2=this.Ew[1];if(this.EH[1]>y2)y2=this.EH[1];if(this.KK[1]>y2)y2=this.KK[1];}else{
var tmp;if(x2<x1){tmp=x1;x1=x2;x2=tmp;}if(y2<y1){tmp=y1;y1=y2;y2=tmp;}}return[x1
,y1,x2+1,y2+1];},J8:function(E){var B;if(A.aaX(E,this.KK))return;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Ey=null;this.KK=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&
0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=
this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}},KH:function(E){var B;if(A.aaX(E,
this.MY))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping()
);this.Ey=null;this.MY=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping(
));if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.
U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}},DE:function(
E){var B;if(A.aaX(E,this.EH))return;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(
this.GetClipping());this.Ey=null;this.EH=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.
Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&0x400)===0x400))&&!((this.Ab.U&
0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab
,B.JV],this);}},DO:function(E){var B;if(A.aaX(E,this.Ew))return;if(!!this.Ab&&((
this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());this.Ey=null;this.Ew=E;if(!!this.
Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&
0x400)===0x400))&&!((this.Ab.U&0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=
this.Ab.U|0x4000;A.pe([B=this.Ab,B.JV],this);}},AR4:function(K$){var HH=A.abi(4,
A.wf,null);var O=0;var Io=3;var A3u=false;var A3v=false;HH.Set(0,this.Ew);HH.Set(
1,this.EH);HH.Set(2,this.MY);HH.Set(3,this.KK);while(O<4){var Bib=HH.Get(O)[0];var
AMa=HH.Get(O)[1];var BEe=HH.Get(Io)[0];var A5N=HH.Get(Io)[1];if(((AMa>K$[1])!==(
A5N>K$[1]))||((AMa<K$[1])!==(A5N<K$[1]))){var Et=((((BEe-Bib)*(K$[1]-AMa))/(A5N-
AMa))|0)+Bib;if(K$[0]>Et)A3u=!A3u;if(K$[0]<Et)A3v=!A3v;}Io=O;O=O+1;}return A3u||
A3v;},BkJ:function(){return((((this.Ew[0]===this.KK[0])&&(this.EH[0]===this.MY[0
]))&&(this.Ew[1]===this.EH[1]))&&(this.MY[1]===this.KK[1]))||((((this.Ew[0]===this.
EH[0])&&(this.MY[0]===this.KK[0]))&&(this.Ew[1]===this.KK[1]))&&(this.EH[1]===this.
MY[1]));},_Init:function(aArg){C.Ck._Init.call(this,aArg);this.__proto__=C.ZW;},
_className:"Core::QuadView"};C.Ex={M:A.wg,Auw:function(BM,Aiu){var At=A._NewObject(
C.Ar3,0);At.extent=this.M;At.Bf=BM;At.NW=Aiu;this.Ey=At;},Avr:function(BM,M8){var
B;var E0=this.P_;var At=this.Ey;var x1=At.extent[0];var y1=At.extent[1];var x2=At.
extent[2];var y2=At.extent[3];var Kk=[BM[2]-BM[0],BM[3]-BM[1]];var B0=x2-x1;var BO=
y2-y1;if(!M8){var NZ=[(B=At.Bf)[2]-B[0],B[3]-B[1]];x1=x1-At.Bf[0];y1=y1-At.Bf[1];
if(NZ[0]!==Kk[0]){var HZ=((E0&0x4)===0x4);var H0=((E0&0x8)===0x8);var QP=((E0&0x1
)===0x1);if(!HZ&&(QP||!H0))x1=((x1*Kk[0])/NZ[0])|0;if(!H0&&(QP||!HZ)){x2=x2-At.Bf[
0];x2=((x2*Kk[0])/NZ[0])|0;x2=x2-Kk[0];}else x2=x2-At.Bf[2];x1=x1+BM[0];x2=x2+BM[
2];if(!QP){if(HZ&&!H0)x2=x1+B0;else if(!HZ&&H0)x1=x2-B0;else{x1=x1+((((x2-x1)-B0
)/2)|0);x2=x1+B0;}}}else{x2=x2-At.Bf[2];x1=x1+BM[0];x2=x2+BM[2];}if(NZ[1]!==Kk[1
]){var H1=((E0&0x10)===0x10);var HY=((E0&0x20)===0x20);var QQ=((E0&0x2)===0x2);if(
!H1&&(QQ||!HY))y1=((y1*Kk[1])/NZ[1])|0;if(!HY&&(QQ||!H1)){y2=y2-At.Bf[1];y2=((y2
*Kk[1])/NZ[1])|0;y2=y2-Kk[1];}else y2=y2-At.Bf[3];y1=y1+BM[1];y2=y2+BM[3];if(!QQ
){if(H1&&!HY)y2=y1+BO;else if(!H1&&HY)y1=y2-BO;else{y1=y1+((((y2-y1)-BO)/2)|0);y2=
y1+BO;}}}else{y2=y2-At.Bf[3];y1=y1+BM[1];y2=y2+BM[3];}}else{switch(M8){case 3:{x1=
BM[0];x2=x1+B0;}break;case 4:{x2=BM[2];x1=x2-B0;}break;case 1:{y1=BM[1];y2=y1+BO;
}break;case 2:{y2=BM[3];y1=y2-BO;}break;default:;}if((M8===3)||(M8===4)){var H1=((
E0&0x10)===0x10);var HY=((E0&0x20)===0x20);var QQ=((E0&0x2)===0x2);if(QQ){y1=BM[
1];y2=BM[3];}else if(H1&&!HY){y1=BM[1];y2=y1+BO;}else if(HY&&!H1){y2=BM[3];y1=y2-
BO;}else{y1=BM[1]+((((BM[3]-BM[1])-BO)/2)|0);y2=y1+BO;}}if((M8===1)||(M8===2)){var
HZ=((E0&0x4)===0x4);var H0=((E0&0x8)===0x8);var QP=((E0&0x1)===0x1);if(QP){x1=BM[
0];x2=BM[2];}else if(HZ&&!H0){x1=BM[0];x2=x1+B0;}else if(H0&&!HZ){x2=BM[2];x1=x2-
B0;}else{x1=BM[0]+((((BM[2]-BM[0])-B0)/2)|0);x2=x1+B0;}}}At.isEmpty=(x1>=x2)||(y1>=
y2);if(((this.U&0x100)===0x100))this.M=[x1,y1,x2,y2];else{this.H([x1,y1,x2,y2]);
this.Ey=At;}return[x2-x1,y2-y1];},AnM:function(aOffset,At2){if(At2)this.M=A.abh(
this.M,aOffset);else this.H(A.abh(this.M,aOffset));},GetExtent:function(){return this.
M;},H:function(E){var B;if(A.aaY(E,this.M))return;if(!!this.Ab&&((this.U&0x1)===
0x1))this.Ab.Bj(this.GetClipping());this.Ey=null;this.M=E;if(!!this.Ab&&((this.U&
0x1)===0x1))this.Ab.Bj(this.GetClipping());if((!!this.Ab&&((this.U&0x400)===0x400
))&&!((this.Ab.U&0x2000)===0x2000)){this.U=this.U|0x800;this.Ab.U=this.Ab.U|0x4000;
A.pe([B=this.Ab,B.JV],this);}},_Init:function(aArg){C.Ck._Init.call(this,aArg);this.
__proto__=C.Ex;},_className:"Core::RectView"};C.P={B$:null,Ca:null,AK7:null,FJ:null
,Hf:null,XT:null,Aqt:null,AW:null,G$:255,AAd:0,AAg:0,AAf:0,AAe:0,Init:function(aArg
){this.An();},Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;Cl=((Cl+1)*this.G$)>>
8;aBlend=aBlend&&((this.U&0x2)===0x2);if(!this.FJ||(C2.C4===this))this.Beb(C2,aClip
,A.abf(aOffset,this.M.slice(0,2)),Cl,aBlend);else{var B6=255|(255<<8)|(255<<16)|((
Cl&0xFF)<<24);this.FJ.Update();C2.A60(aClip,this.FJ,0,A.abh(this.M,aOffset),Cg,B6
,B6,B6,B6,aBlend);}},GetClipping:function(){var B;var Az=this.M;if(!!this.FJ)return Az;
Az=[].concat(Az[0]-this.AAe,Az.slice(1,4));Az=A.abP(Az,Az[1]-this.AAg);Az=A.abN(
Az,Az[2]+this.AAf);Az=[].concat(Az.slice(0,3),Az[3]+this.AAd);if(((this.U&0x80000
)===0x80000)){var AqG=BC;var X;for(X=this.B$;!!X;X=X.Ai)if(((X.U&0x1)===0x1))AqG=
A.wC(AqG,X.GetClipping());Az=A.wC(Az,A.abh(AqG,this.M.slice(0,2)));}return Az;},
YE:function(Dd,BK,Ox,AaJ,Adr,Adq){var B;var X=this.Ca;var ApZ=null;var AE=BC;var
Kl=null;var A3Q=!!this.XT&&(!!this.XT.FW||!!this.XT.B$);if(((B=A.lb(Dd,this.M))[
0]>=B[2])||(B[1]>=B[3]))return null;Dd=A.abg(Dd,this.M.slice(0,2));if(!!Adr){X=Adr;
while(!!X&&(X.Ab!==this))X=X.Ab;}while(!!X){if(((X.U&0x400)===0x400)&&!Kl){Kl=X.
AJ;while(!!Kl&&!((Kl.U&0x200)===0x200))Kl=Kl.AJ;if(!!Kl)AE=A.lb(Dd,Kl.GetExtent(
));else AE=BC;}if(Kl===X){Kl=null;AE=BC;}if((!!AaJ&&!!(C.P.isPrototypeOf(X)?X:null
))||((((((X.U&0x8)===0x8)&&((X.U&0x10)===0x10))&&!((X.U&0x40000)===0x40000))&&!((
X.U&0x20000)===0x20000))&&(!((X.U&0x10000)===0x10000)||((this.Hf.C4===X)&&!A3Q))
)){var extent=X.GetExtent();var AKA=AaJ;var ApJ=null;if(AKA===X)AKA=null;if(((X.
U&0x400)===0x400)){if(!(((B=A.lb(extent,AE))[0]>=B[2])||(B[1]>=B[3])))ApJ=X.YE(AE
,BK,Ox,AKA,Adr,Adq);}else if(!(((B=A.lb(extent,Dd))[0]>=B[2])||(B[1]>=B[3]))||(AaJ===
X))ApJ=X.YE(Dd,BK,Ox,AKA,Adr,Adq);X=X.AJ;if(!!ApJ){if(!ApZ||((ApJ.AvB<ApZ.AvB)&&(
ApJ.AvB>=0)))ApZ=ApJ;if(!ApJ.AvB)X=null;}}else X=X.AJ;Adr=null;}return ApZ;},Avh:
function(Dd){var B;var F;var X=this.B$;var LS=BC;var ABh=true;var result=(Dd=F=A.
abg(Dd,this.M.slice(0,2)),F);while(!!X){if(((X.U&0x200)===0x200)){var AuI=(C.Z.isPrototypeOf(
X)?X:null);LS=A.lb(Dd,AuI.M);ABh=((AuI.U&0x1)===0x1);}if(((X.U&0x1)===0x1)){if(((
X.U&0x400)===0x400)){if(ABh){var AE=A.lb(X.GetClipping(),LS);if(!((AE[0]>=AE[2])||(
AE[1]>=AE[3])))result=A.wC(result,X.Avh(AE));}}else{var AE=A.lb(X.GetClipping(),
Dd);if(!((AE[0]>=AE[2])||(AE[1]>=AE[3])))result=A.wC(result,X.Avh(AE));}}X=X.Ai;
}return A.lb(A.abh(result,this.M.slice(0,2)),this.M);},Ct:function(RK,Vq){var B;
var TI=this.U;if(((!!this.Ab&&!!!this.FJ)&&((this.U&0x80001)===0x80001))&&((Vq&0x80000
)===0x80000))this.Ab.Bj(this.GetClipping());C.Ex.Ct.call(this,RK,Vq);if((((!!this.
Ab&&!!!this.FJ)&&((this.U&0x1)===0x1))&&((RK&0x80000)===0x80000))&&!((TI&0x80000
)===0x80000))this.Ab.Bj(this.GetClipping());var XS=this.U^TI;if(!!this.AW&&((XS&
0x40)===0x40)){if(((this.U&0x40)===0x40))this.AW.Ct(0x40,0x0);else this.AW.Ct(0x0
,0x40);}if(!!this.Hf&&((XS&0x40)===0x40)){if(((this.U&0x40)===0x40)&&((this.Hf.C4.
U&0x14)===0x14))this.Hf.C4.Ct(0x40,0x0);else this.Hf.C4.Ct(0x0,0x40);}if(((XS&0x10
)===0x10)){var X;for(X=this.B$;!!X;X=X.Ai)if((((X.U&0x300000)===0x300000)&&!((X.
U&0x80)===0x80))&&(!((X.U&0x10000)===0x10000)||(this.Hf.C4===X)))X.Ct(RK&0x10,Vq&
0x10);}if(!!XS){this.U=this.U|0x8000;A.pe([this,this.ABZ],this);}},H:function(E){
var B;if(A.aaY(E,this.M))return;var Ams=[(B=this.M)[2]-B[0],B[3]-B[1]];var ALc=[
E[2]-E[0],E[3]-E[1]];var AqC=!A.aaX(Ams,ALc);if(AqC&&!!this.FJ){this.FJ.Asv(ALc);
A.we(this,0);A.we(this.FJ,0);}C.Ex.H.call(this,E);if((AqC&&(Ams[0]>0))&&(Ams[1]>
0)){var Bf=[].concat(Cg,Ams);var X=this.B$;while(!!X){if((!X.Ey&&(X.P_!==0x14))&&
!((X.U&0x400)===0x400))X.Auw(Bf,null);X=X.Ai;}}if(AqC){this.U=this.U|0x5000;A.pe([
this,this.ABZ],this);}},A4Y:function(CP){var Bfc=(C.KeyEvent.isPrototypeOf(CP)?CP:
null);var D8=this.AK7;if(!Bfc)return null;while(!!D8&&(!D8.Bw||!D8.G7(Bfc)))D8=D8.
Ai;return D8;},BD0:function(G){if(!!this.FJ){this.FJ.C4=this;var AE=A.abg(this.Avh(
A.abh(this.FJ.Q5,this.M.slice(0,2))),this.M.slice(0,2));this.FJ.AvU(AE,AE,0x00000000
,0x00000000,0x00000000,0x00000000,false);this.Beb(this.FJ,AE,Cg,255,true);this.FJ.
C4=null;}},Beb:function(C2,aClip,aOffset,Cl,aBlend){var B;var X=this.B$;var LS=BC;
var ABh=true;this.BjD(C2,aClip,aOffset,Cl,aBlend);while(!!X){if(((X.U&0x200)===0x200
)){var AuI=(C.Z.isPrototypeOf(X)?X:null);ABh=((AuI.U&0x1)===0x1);LS=aClip;if(!((
AuI.U&0x80000)===0x80000))LS=A.lb(LS,A.abh(AuI.M,aOffset));}if(((X.U&0x1)===0x1)
){if(((X.U&0x400)===0x400)){if(ABh){var AE=A.lb(A.abh(X.GetClipping(),aOffset),LS
);if(!((AE[0]>=AE[2])||(AE[1]>=AE[3])))X.Kx(C2,AE,aOffset,Cl,aBlend);}}else{var AE=
A.lb(A.abh(X.GetClipping(),aOffset),aClip);if(!((AE[0]>=AE[2])||(AE[1]>=AE[3])))
X.Kx(C2,AE,aOffset,Cl,aBlend);}}X=X.Ai;}this.BjG(C2,aClip,aOffset,Cl,aBlend);},Bg$:
function(){var B;var A3n=((this.U&0x1000)===0x1000);var Ai3=[0,0,(B=this.M)[2]-B[
0],B[3]-B[1]];var AaS=false;var AdJ=BC;var Lb=BC;var AaT=Cg;var Aus=0;var Aut=0;
var Aur=0;var QI=0;var X=this.Ca;var Kl=null;var Ami=null;while(!!X){if(((X.U&0x800
)===0x800)){AaS=true;X.U=X.U&~0x800;}if(AaS&&((X.U&0x200)===0x200)){AaS=false;if(
!!(C.Z.isPrototypeOf(X)?X:null).Ahl)X.U=X.U|0x1000;}X=X.AJ;}AaS=false;X=this.B$;
if(A3n){this.U=this.U&~0x1000;A3n=!((Ai3[0]>=Ai3[2])||(Ai3[1]>=Ai3[3]));}this.U=
this.U|0x2000;while(!!X){if(!Ami&&(Aur!==QI)){var Ad6=X;var ALA=0;var ABE=AdJ[2]-
AdJ[0];var AzO=AdJ[3]-AdJ[1];var AKp=0;var AqO=Cg;do if(((Ad6.U&0x200)===0x200))
Ad6=null;else if(((Ad6.U&0x401)===0x401)){AqO=[(B=Ad6.GetExtent())[2]-B[0],B[3]-
B[1]];if((QI===3)||(QI===4))ABE=ABE-AqO[0];if((QI===1)||(QI===2))AzO=AzO-AqO[1];
if(!Ami||((ABE>=0)&&(AzO>=0))){Ami=Ad6;Ad6=Ad6.Ai;if((QI===3)||(QI===4)){ABE=ABE-
Aus;if(AqO[1]>ALA)ALA=AqO[1];}if((QI===1)||(QI===2)){AzO=AzO-Aut;if(AqO[0]>AKp)AKp=
AqO[0];}}else Ad6=null;}else Ad6=Ad6.Ai;while(!!Ad6);if(!Ami)Ami=Kl;Lb=AdJ;switch(
Aur){case 9:case 11:Lb=[].concat(Lb.slice(0,3),Lb[1]+ALA);break;case 10:case 12:
Lb=A.abP(Lb,Lb[3]-ALA);break;case 5:case 7:Lb=A.abN(Lb,Lb[0]+AKp);break;case 6:case
8:Lb=[].concat(Lb[2]-AKp,Lb.slice(1,4));break;default:;}}if(((X.U&0x400)===0x400
)){if(!!X.Ey&&(X.Ey.NW!==Kl))X.Ey=null;if((!X.Ey&&AaS)&&((X.P_!==0x14)||!!QI))X.
Auw(Lb,Kl);}if(!!X.Ey){if(A3n&&!((X.U&0x400)===0x400))X.Avr(Ai3,0);if(AaS&&((X.U&
0x400)===0x400)){var C8=X.Avr(A.abh(Lb,AaT),QI);if(((X.U&0x1)===0x1)){var Br=Cg;
switch(QI){case 3:Br=[C8[0]+Aus,Br[1]];break;case 4:Br=[-C8[0]-Aus,Br[1]];break;
case 1:Br=[Br[0],C8[1]+Aut];break;case 2:Br=[Br[0],-C8[1]-Aut];break;default:;}AaT=
A.abf(AaT,Br);}}}if(((X.U&0x200)===0x200)){if(AaS)A.pe(Kl.Eq,Kl);AaS=((X.U&0x1000
)===0x1000);Kl=(C.Z.isPrototypeOf(X)?X:null);if(AaS){X.U=X.U&~0x1000;Aur=Kl.Ahl;
QI=Aur;AdJ=A.abh(Kl.M,Kl.Bs);Lb=AdJ;AaT=Cg;Aus=Kl.Space+Kl.AVS;Aut=Kl.Space;AaS=
!((AdJ[0]>=AdJ[2])||(AdJ[1]>=AdJ[3]));Ami=null;switch(Aur){case 9:case 10:QI=3;break;
case 11:case 12:QI=4;break;case 5:case 6:QI=1;break;case 7:case 8:QI=2;break;default:;
}}if(AaS)this.Bj(Kl.M);}if(X===Ami){switch(Aur){case 9:case 11:AaT=[0,(AaT[1]+(Lb[
3]-Lb[1]))+Aut];break;case 10:case 12:AaT=[0,(AaT[1]-(Lb[3]-Lb[1]))-Aut];break;case
5:case 7:AaT=[(AaT[0]+(Lb[2]-Lb[0]))+Aus,0];break;case 6:case 8:AaT=[(AaT[0]-(Lb[
2]-Lb[0]))-Aus,0];break;default:;}Ami=null;}X=X.Ai;}if(AaS)A.pe(Kl.Eq,Kl);this.U=
this.U&~0x2000;this.Bl([Ai3[2]-Ai3[0],Ai3[3]-Ai3[1]]);},JV:function(G){A.pe([this
,this.ABZ],this);},ABZ:function(G){var B;var BD8=((this.U&0x1000)===0x1000);if(((
this.U&0x4000)===0x4000)){this.U=this.U&~0x4000;this.Bg$();}if(((this.U&0x8000)===
0x8000)||BD8){this.U=this.U&~0x8000;this.Aj(this.U);}},Bb:function(E){var B;if(!
!E&&(E.Ab!==this))throw new Error(E_);if(!!E&&!((E.U&0x14)===0x14))E=null;if(!!E&&((
E.U&0x10000)===0x10000))E=null;if(E===this.AW)return;if(!!this.AW)this.AW.Ct(0x0
,0x60);this.AW=E;if(!!E){if(((this.U&0x40)===0x40))E.Ct(0x60,0x0);else E.Ct(0x20
,0x0);}},Bcj:function(Ar){this.Bb(Ar);},ATh:function(){return!!this.FJ;},Asr:function(
E){var B;if(!!this.FJ===E)return;if(!E){this.FJ.AE8=null;this.FJ.Asv(Cg);this.FJ=
null;}if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());if(E){this.
FJ=A._NewObject(A.Graphics.Canvas,0);this.FJ.Asv([(B=this.M)[2]-B[0],B[3]-B[1]]);
this.FJ.AE8=[this,this.BD0];}A.we(this,0);},A9K:function(){var B;return((this.U&
0x100000)===0x100000);},Aq:function(E){if(E)this.Ct(0x100000,0x0);else this.Ct(0x0
,0x100000);},C1:function(E){var B;if(E>255)E=255;if(E<0)E=0;if(E===this.G$)return;
this.G$=E;if(!!this.Ab&&((this.U&0x1)===0x1))this.Ab.Bj(this.GetClipping());},A1l:
function(Ar){this.C1(Ar);},Af:function(E){if(E)this.Ct(0x400,0x0);else this.Ct(0x0
,0x400);},Bnb:function(E){if(E)this.Ct(0x2,0x0);else this.Ct(0x0,0x2);},Ft:function(
){var B;return((this.U&0x1)===0x1);},Y:function(E){if(E)this.Ct(0x1,0x0);else this.
Ct(0x0,0x1);},ExtendClipping:function(Apj,Apk,Apl,Api){var B;var AzF=this.M;var RR=
AzF;if(Apj<0)Apj=0;if(Apj>255)Apj=255;if(Apk<0)Apk=0;if(Apk>255)Apk=255;if(Apl<0
)Apl=0;if(Apl>255)Apl=255;if(Api<0)Api=0;if(Api>255)Api=255;RR=[].concat(RR[0]-(
Math.max(Apj,this.AAe)&0xFF),RR.slice(1,4));RR=A.abN(RR,RR[2]+(Math.max(Apk,this.
AAf)&0xFF));RR=A.abP(RR,RR[1]-(Math.max(Apl,this.AAg)&0xFF));RR=[].concat(RR.slice(
0,3),RR[3]+(Math.max(Api,this.AAd)&0xFF));if(Apj!==this.AAe){if(((!!this.Ab&&((this.
U&0x1)===0x1))&&!!!this.FJ)&&!((this.U&0x80000)===0x80000)){var Az=RR;Az=A.abN(Az
,AzF[0]);this.Ab.Bj(Az);}this.AAe=Apj&0xFF;}if(Apk!==this.AAf){if(((!!this.Ab&&((
this.U&0x1)===0x1))&&!!!this.FJ)&&!((this.U&0x80000)===0x80000)){var Az=RR;Az=[].
concat(AzF[2],Az.slice(1,4));this.Ab.Bj(Az);}this.AAf=Apk&0xFF;}if(Apl!==this.AAg
){if(((!!this.Ab&&((this.U&0x1)===0x1))&&!!!this.FJ)&&!((this.U&0x80000)===0x80000
)){var Az=RR;Az=[].concat(Az.slice(0,3),AzF[1]);this.Ab.Bj(Az);}this.AAg=Apl&0xFF;
}if(Api!==this.AAd){if(((!!this.Ab&&((this.U&0x1)===0x1))&&!!!this.FJ)&&!((this.
U&0x80000)===0x80000)){var Az=RR;Az=A.abP(Az,AzF[3]);this.Ab.Bj(Az);}this.AAd=Api&
0xFF;}},BjG:function(C2,aClip,aOffset,Cl,aBlend){},BjD:function(C2,aClip,aOffset
,Cl,aBlend){},GetMaximalSize:function(){return Hu;},GetMinimalSize:function(){return Cg;
},AVZ:function(IE,Ow,XE,Ty,Tz,Aiv,Pv,RJ,LP,LN,LO){var B;if(!this.Hf){this.Ak_(IE
,Ow,XE,Ty,Tz,null,null,LP,LN,LO);return;}var Amr=this.Hf;var JS=Amr.Ai;if(((IE.U&
0x10000)===0x10000)&&(this.Hf.C4!==IE))throw new Error(I6);var AdP=A._NewObject(
C.AOE,0);var RU=Amr.RU;var R4=null;var Mw=null;if(!!JS){R4=JS.R4;Mw=JS.Mw;}if(!!
JS&&!!Amr.Aqs)R4=Amr.Aqs;if(!!JS&&!!Pv)Mw=Pv;if(!!Aiv)RU=Aiv;if(!Ow)Ow=A._GetAutoObject(
A.acl.Atj);if(!XE)XE=Ow;if(!Tz)Tz=Ty;if(!Ty)Ty=Tz;AdP.RU=XE;AdP.Mw=Ty;AdP.R4=Tz;
AdP.Aqs=RJ;AdP.C4=IE;AdP.Ai=this.Hf.Ai;this.Hf.Ai=null;this.Hf=AdP;if(this.AW===
IE)this.Bb(null);Amr.C4.Ct(0x0,0x10040);if(((this.U&0x40)===0x40)&&((IE.U&0x4)===
0x4))IE.Ct(0x10040,0x0);else IE.Ct(0x10000,0x0);if(!!Mw){this.N_(JS.C4,Mw.Aex(),
null,null,LO);this.N_(Amr.C4,RU.St(),null,null,true);this.N_(AdP.C4,Ow.Su(),LP,LN
,true);}else if(!!R4){this.N_(JS.C4,R4.Aey(),null,null,LO);this.N_(Amr.C4,RU.St(
),null,null,true);this.N_(AdP.C4,Ow.Su(),LP,LN,true);}else if(!!RU){this.N_(Amr.
C4,RU.St(),null,null,LO);this.N_(AdP.C4,Ow.Su(),LP,LN,true);}else this.N_(AdP.C4
,Ow.Su(),LP,LN,LO);},Arl:function(IE,Aiv,Pv,RJ,LP,LN,LO){var B;if(!this.Hf)return;
if(!IE)return;var KQ=this.Hf;var JS=this.Hf.Ai;var Aqy=null;while((!!KQ&&(KQ.C4!==
IE))&&!!KQ.Ai){Aqy=KQ;KQ=JS;JS=KQ.Ai;}if(!KQ||(KQ.C4!==IE))throw new Error(IC);if(
!Aqy){this.Hf=JS;KQ.Ai=null;}else{Aqy.Ai=JS;KQ.Ai=null;}KQ.C4.Ct(0x0,0x10040);if(((((
this.U&0x10)===0x10)&&!!JS)&&!Aqy)&&((JS.C4.U&0x200000)===0x200000))JS.C4.Ct(0x10
,0x0);if(((((this.U&0x40)===0x40)&&!!JS)&&!Aqy)&&((JS.C4.U&0x4)===0x4))JS.C4.Ct(
0x40,0x0);var RU=KQ.RU;var R4=null;var Mw=null;if(!!JS)R4=JS.R4;if(!!JS&&!!KQ.Aqs
)R4=KQ.Aqs;if(!!JS&&!!RJ)R4=RJ;if(!!Aqy&&!!JS)Mw=JS.Mw;if((!!Aqy&&!!JS)&&!!Pv)Mw=
Pv;if(!!Aiv)RU=Aiv;if(!!Mw){this.N_(JS.C4,Mw.Aex(),null,null,LO);this.N_(KQ.C4,RU.
St(),LP,LN,true);}else if(!!R4){this.N_(JS.C4,R4.Aey(),null,null,LO);this.N_(KQ.
C4,RU.St(),LP,LN,true);}else this.N_(KQ.C4,RU.St(),LP,LN,LO);},Ak_:function(IE,Ow
,XE,Ty,Tz,Pv,RJ,LP,LN,LO){var B;if(!IE)return;if(!!this.Hf&&(this.Hf.C4===IE)){this.
AVZ(IE,Ow,XE,Ty,Tz,null,Pv,RJ,LP,LN,LO);return;}if(((IE.U&0x10000)===0x10000))throw new
Error(I6);var KQ=A._NewObject(C.AOE,0);if(!!this.Hf&&!this.Hf.Mw){if(!RJ)RJ=Pv;if(
!Pv)Pv=RJ;}var Mw=null;if(!!this.Hf)Mw=this.Hf.Mw;if(!!this.Hf&&!!Pv)Mw=Pv;if(!Ow
)Ow=A._GetAutoObject(A.acl.Atj);if(!XE)XE=Ow;if(!Tz)Tz=Ty;if(!Ty)Ty=Tz;KQ.RU=XE;
KQ.Mw=Ty;KQ.R4=Tz;KQ.Aqs=RJ;if(this.AW===IE)this.Bb(null);if(!!this.Hf&&((this.Hf.
C4.U&0x200000)===0x200000))this.Hf.C4.Ct(0x0,0x10);if(!!this.Hf)this.Hf.C4.Ct(0x0
,0x40);if(((this.U&0x40)===0x40)&&((IE.U&0x4)===0x4))IE.Ct(0x10040,0x0);else IE.
Ct(0x10000,0x0);KQ.C4=IE;KQ.Ai=this.Hf;this.Hf=KQ;if(!!Mw){this.N_(this.Hf.Ai.C4
,Mw.Aex(),null,null,LO);this.N_(IE,Ow.Su(),LP,LN,true);}else this.N_(IE,Ow.Su(),
LP,LN,LO);},A78:function(Ae){var B;return(B=Ae)&&((this.U&B)===B);},A8K:function(
K$){var tmp=this;while(!!tmp){K$=A.abe(K$,tmp.M.slice(0,2));tmp=tmp.Ab;}return K$;
},BkG:function(K$){var tmp=this;while(!!tmp){K$=A.abf(K$,tmp.M.slice(0,2));tmp=tmp.
Ab;}return K$;},DispatchEvent:function(CP){var B;var X=this.AW;var B2=(C.P.isPrototypeOf(
X)?X:null);var GG=null;var A3Q=!!this.XT&&(!!this.XT.FW||!!this.XT.B$);if(!!X&&((((
X.U&0x10000)===0x10000)||((X.U&0x40000)===0x40000))||((X.U&0x20000)===0x20000))){
X=null;B2=null;}if(!!this.Hf&&!A3Q)GG=this.Hf.C4.DispatchEvent(CP);if(!GG&&!!B2)
GG=B2.DispatchEvent(CP);else if(!GG&&!!X)GG=X.G7(CP);if(!GG)GG=this.G7(CP);if(!GG
)GG=this.A4Y(CP);return GG;},BroadcastEventAtPosition:function(CP,HF,aFilter){var
B;var X=this.Ca;var GG=null;while(!!X&&!GG){if((!aFilter||((B=aFilter)&&((X.U&B)===
B)))&&A.wa(X.GetExtent(),HF)){var B2=(C.P.isPrototypeOf(X)?X:null);if(!!B2)GG=B2.
BroadcastEventAtPosition(CP,A.abe(HF,B2.M.slice(0,2)),aFilter);else GG=X.G7(CP);
}X=X.AJ;}if(!GG)GG=this.G7(CP);return GG;},BroadcastEvent:function(CP,aFilter){var
B;var X=this.Ca;var GG=null;while(!!X&&!GG){if(!aFilter||((B=aFilter)&&((X.U&B)===
B))){var B2=(C.P.isPrototypeOf(X)?X:null);if(!!B2)GG=B2.BroadcastEvent(CP,aFilter
);else GG=X.G7(CP);}X=X.AJ;}if(!GG)GG=this.G7(CP);if(!GG)GG=this.A4Y(CP);return GG;
},Bl:function(aSize){},Aj:function(Ae){},BkW:function(){this.U=this.U|0x4000;A.pe([
this,this.ABZ],this);},An:function(){this.U=this.U|0x8000;A.pe([this,this.ABZ],this
);},Bj:function(Dd){var B;var B2=this;while(!!B2&&!((Dd[0]>=Dd[2])||(Dd[1]>=Dd[3
]))){var AaP=B2.FJ;if(!B2.Ab&&(B2!==this)){B2.Bj(Dd);return;}if(!!AaP){var BBM=AaP.
Q5;AaP.Q5=A.wC(AaP.Q5,Dd);if(!A.aaY(BBM,AaP.Q5)){A.we(B2,0);A.we(AaP,0);}}if(!((
B2.U&0x1)===0x1))return;var Az=B2.M;Dd=A.abh(Dd,Az.slice(0,2));if(!!B2.FJ||!((B2.
U&0x80000)===0x80000)){if(!!!B2.FJ){Az=[].concat(Az[0]-B2.AAe,Az.slice(1,4));Az=
A.abP(Az,Az[1]-B2.AAg);Az=A.abN(Az,Az[2]+B2.AAf);Az=[].concat(Az.slice(0,3),Az[3
]+B2.AAd);}Dd=A.lb(Dd,Az);}B2=B2.Ab;}},Q0:function(Ah,GD,aFilter){var B;if(!Ah||(
Ah.Ab!==this))return null;var AgH=A.aaI(Ah.GetExtent());var X=Ah;var A2w=null;var
BdP=0;var I$=0x10000;var ALw;if(((aFilter&0x10000)===0x10000))I$=0x0;var top=((GD===
4)||(GD===1))||(GD===6);var bottom=((GD===5)||(GD===3))||(GD===8);var left=((GD===
2)||(GD===1))||(GD===3);var right=((GD===7)||(GD===6))||(GD===8);if(((!top&&!bottom
)&&!left)&&!right)return null;while(!!X){X=X.AJ;if(!X)X=this.Ca;if(X===Ah)X=null;
if((!!X&&(!aFilter||((B=aFilter)&&((X.U&B)===B))))&&(!I$||!((B=I$)&&((X.U&B)===B
))))for(ALw=0;ALw<2;ALw++){var Az=X.GetExtent();var s=[Az[2]-Az[0],Az[3]-Az[1]];
if(!!!ALw){if((left&&(s[0]>s[1]))&&(Az[2]<AgH[0]))Az=[].concat(Az[2]-s[1],Az.slice(
1,4));if((right&&(s[0]>s[1]))&&(Az[0]>AgH[0]))Az=A.abN(Az,Az[0]+s[1]);if((top&&(
s[1]>s[0]))&&(Az[3]<AgH[1]))Az=A.abP(Az,Az[3]-s[0]);if((bottom&&(s[1]>s[0]))&&(Az[
1]>AgH[1]))Az=[].concat(Az.slice(0,3),Az[1]+s[0]);}var Br=A.abe(A.aaI(Az),AgH);var
RM=Br;if(RM[0]<0)RM=[-RM[0],RM[1]];if(RM[1]<0)RM=[RM[0],-RM[1]];if(((((!left||(Br[
0]<=-RM[1]))&&(!right||(Br[0]>=RM[1])))&&(!top||(Br[1]<=-RM[0])))&&(!bottom||(Br[
1]>=RM[0])))&&((RM[0]>0)||(RM[1]>0))){var RX=Br[0];var RY=Br[1];var Jw=Math.sqrt((
RX*RX)+(RY*RY));var AK6=0;if(!left&&!right)AK6=Jw/RM[1];if(!top&&!bottom)AK6=Jw/
RM[0];Jw=(Jw*AK6)*AK6;if((Jw<BdP)||!A2w){BdP=Jw;A2w=X;}}}}return A2w;},Ars:function(
Ah,aFilter){var B;if(!!Ah&&(Ah.Ab!==this))return null;var X=this.Ca;var I$=0x10000;
if(((aFilter&0x10000)===0x10000))I$=0x0;if(!!Ah)X=Ah.AJ;while(!!X){if((!aFilter||((
B=aFilter)&&((X.U&B)===B)))&&(!I$||!((B=I$)&&((X.U&B)===B))))return X;X=X.AJ;}return null;
},Ua:function(Ah,aFilter){var B;if(!!Ah&&(Ah.Ab!==this))return null;var X=this.B$;
var I$=0x10000;if(((aFilter&0x10000)===0x10000))I$=0x0;if(!!Ah)X=Ah.Ai;while(!!X
){if((!aFilter||((B=aFilter)&&((X.U&B)===B)))&&(!I$||!((B=I$)&&((X.U&B)===B))))return X;
X=X.Ai;}return null;},ADp:function(Ah,aFilter){var B;if(!Ah||(Ah.Ab!==this))return null;
var Amo=Ah.Ai;var AmC=Ah.AJ;var I$=0x10000;if(((aFilter&0x10000)===0x10000))I$=0x0;
while(!!Amo||!!AmC){if((!!Amo&&(!aFilter||((B=aFilter)&&((Amo.U&B)===B))))&&(!I$||
!((B=I$)&&((Amo.U&B)===B))))return Amo;if((!!AmC&&(!aFilter||((B=aFilter)&&((AmC.
U&B)===B))))&&(!I$||!((B=I$)&&((AmC.U&B)===B))))return AmC;if(!!Amo)Amo=Amo.Ai;if(
!!AmC)AmC=AmC.AJ;}return null;},De:function(aFilter){var B;var X=this.B$;var AE=
BC;var I$=0x10000;if(((aFilter&0x10000)===0x10000))I$=0x0;while(!!X){if((!((X.U&
0x400)===0x400)&&(!aFilter||((B=aFilter)&&((X.U&B)===B))))&&(!I$||!((B=I$)&&((X.
U&B)===B))))AE=A.wC(AE,X.GetExtent());X=X.Ai;}return AE;},N_:function(KP,FV,LP,LN
,LO){var B;if(!KP)return;if(!FV)throw new Error(Po);if((!!FV.P||!!FV.Ab)||!!FV.PG
)throw new Error(Qr);if(!!KP.Ab&&(KP.Ab!==this))throw new Error(Qs);if(!this.XT)
this.XT=A._NewObject(C.AV4,0);FV.Ab=this;FV.P=KP;FV.ALg=LN;FV.A4h=LP;if(!!KP.Aqt
)KP.Aqt.PG.BpR(KP.Aqt);KP.Aqt=FV;KP.U=KP.U|0x20000;if((LO&&!!this.XT.Ca)&&!this.
XT.Ca.AR0())(A.acl.ADk.isPrototypeOf(B=this.XT.Ca)?B:null).A52(FV);else{var PG=A.
_NewObject(A.acl.ADk,0);PG.A52(FV);this.XT.Baq(PG,false);}},AhZ:function(Ah,Kg){
var B;if(!Ah)throw new Error(CK);if(Ah.Ab!==this)throw new Error(Fi);if(!!Kg&&(Kg.
Ab!==this))throw new Error(LL);if(Ah.Ai===Kg)return;if(((Ah.U&0x401)===0x401)){if(
!!Ah.AJ&&!!Ah.Ey)Ah.AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.pe([
this,this.JV],this);}if(((Ah.U&0x200)===0x200)){if(!!Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;
Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JV],this);}if(!!Ah.Ai)Ah.Ai.
AJ=Ah.AJ;else this.Ca=Ah.AJ;if(!!Ah.AJ)Ah.AJ.Ai=Ah.Ai;else this.B$=Ah.Ai;var GF=
null;var IH=this.Ca;var L5=Ah.Ka;if(!!Kg){GF=Kg;IH=Kg.AJ;}if(!!GF&&(L5>GF.Ka))L5=
GF.Ka;if(!!IH&&(L5<IH.Ka))L5=IH.Ka;if(L5!==Ah.Ka){Ah.Ab=null;Ah.AsL(L5);Ah.Ab=this;
}if(!Kg){if(!!this.Ca)this.Ca.Ai=Ah;Ah.AJ=this.Ca;Ah.Ai=null;this.Ca=Ah;}else{Ah.
Ai=Kg;Ah.AJ=Kg.AJ;Kg.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;}if(this.B$===Kg)this.B$=Ah;if(((
Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());},ZY:function(Ah){var B;if(!Ah)throw new
Error(CK);if(Ah.Ab!==this)throw new Error(Fi);if(!Ah.Ai)return;var IH=this.Ca;var
L5=Ah.Ka;while(!!IH&&(IH.Ka>L5))IH=IH.AJ;if(((IH===Ah)||!IH)||(IH.Ai===Ah))return;
if(((Ah.U&0x401)===0x401)){if(!!Ah.AJ&&!!Ah.Ey)Ah.AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;
this.U=this.U|0x4000;A.pe([this,this.JV],this);}if(((Ah.U&0x200)===0x200)){if(!!
Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JV],this);}if(!
!Ah.AJ)Ah.AJ.Ai=Ah.Ai;else this.B$=Ah.Ai;Ah.Ai.AJ=Ah.AJ;Ah.AJ=IH;Ah.Ai=IH.Ai;IH.
Ai=Ah;if(!!Ah.Ai)Ah.Ai.AJ=Ah;else this.Ca=Ah;if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping(
));},IA:function(Ah,Qz){var B;if(!Ah)throw new Error(CK);if(Ah.Ab!==this)throw new
Error(Fi);var IH=Ah;var GF=Ah;var L5=Ah.Ka;while(((Qz>0)&&!!IH.Ai)&&(IH.Ai.Ka<=L5
)){IH=IH.Ai;Qz=Qz-1;}while(((Qz<0)&&!!GF.AJ)&&(GF.AJ.Ka>=L5)){GF=GF.AJ;Qz=Qz+1;}
if((IH===Ah)&&(GF===Ah))return;if(((Ah.U&0x401)===0x401)){if(!!Ah.AJ&&!!Ah.Ey)Ah.
AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JV],this
);}if(((Ah.U&0x200)===0x200)){if(!!Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;Ah.U=Ah.U|0x800;this.
U=this.U|0x4000;A.pe([this,this.JV],this);}if(!!Ah.AJ)Ah.AJ.Ai=Ah.Ai;if(!!Ah.Ai)
Ah.Ai.AJ=Ah.AJ;if(this.B$===Ah)this.B$=Ah.Ai;if(this.Ca===Ah)this.Ca=Ah.AJ;if(IH
!==Ah){Ah.Ai=IH.Ai;Ah.AJ=IH;IH.Ai=Ah;if(!!Ah.Ai)Ah.Ai.AJ=Ah;}if(GF!==Ah){Ah.Ai=GF;
Ah.AJ=GF.AJ;GF.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;}if(!Ah.Ai)this.Ca=Ah;if(!Ah.AJ)this.
B$=Ah;if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());},HU:function(Ah){var B;if(
!Ah)throw new Error(Qt);if(Ah.Ab!==this)throw new Error(Fi);if((((Ah.U&0x401)===
0x401)&&!!Ah.AJ)&&!!Ah.Ey){Ah.AJ.U=Ah.AJ.U|0x800;this.U=this.U|0x4000;A.pe([this
,this.JV],this);}if(((Ah.U&0x200)===0x200)){if(!!Ah.AJ)Ah.AJ.U=Ah.AJ.U|0x800;this.
U=this.U|0x4000;A.pe([this,this.JV],this);}Ah.Ey=null;if(this.AW===Ah)this.Bb(this.
ADp(Ah,0x14));if(!!Ah.AJ)Ah.AJ.Ai=Ah.Ai;if(!!Ah.Ai)Ah.Ai.AJ=Ah.AJ;if(this.B$===Ah
)this.B$=Ah.Ai;if(this.Ca===Ah)this.Ca=Ah.AJ;Ah.Ab=null;Ah.Ai=null;Ah.AJ=null;if((
!((Ah.U&0x10)===0x10)&&((Ah.U&0x100000)===0x100000))&&!((this.U&0x80)===0x80))Ah.
Ct(0x10,0x0);if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());},AMQ:function(Ah,Kg
){var B;if(!Ah)throw new Error(Kc);if(!!Ah.Ab)throw new Error(Ou);if(!!Kg&&(Kg.Ab
!==this))throw new Error(LL);var GF=null;var IH=this.Ca;var L5=Ah.Ka;if(!!Kg){GF=
Kg;IH=Kg.AJ;}if(!!GF&&(L5>GF.Ka))L5=GF.Ka;if(!!IH&&(L5<IH.Ka))L5=IH.Ka;if(L5!==Ah.
Ka){Ah.Ab=null;Ah.AsL(L5);Ah.Ab=this;}if(!Kg){if(!!this.Ca)this.Ca.Ai=Ah;Ah.AJ=this.
Ca;this.Ca=Ah;}else{Ah.Ai=Kg;Ah.AJ=Kg.AJ;Kg.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;}Ah.Ab=
this;if(this.B$===Kg)this.B$=Ah;if(((Ah.U&0x1)===0x1))this.Bj(Ah.GetClipping());
if(((Ah.U&0x80)===0x80)&&(A.aam().APw()===Ah))Ah.Ct(0x10,0x0);else if(!((this.U&
0x10)===0x10)&&((Ah.U&0x200010)===0x200010))Ah.Ct(0x0,0x10);else if((((this.U&0x10
)===0x10)&&!((Ah.U&0x10)===0x10))&&((Ah.U&0x100000)===0x100000))Ah.Ct(0x10,0x0);
if(((!this.AW&&((Ah.U&0x4)===0x4))&&((Ah.U&0x10)===0x10))&&!((Ah.U&0x10000)===0x10000
))this.Bb(Ah);if(((Ah.U&0x401)===0x401)){Ah.U=Ah.U|0x800;this.U=this.U|0x4000;A.
pe([this,this.JV],this);}if(((Ah.U&0x200)===0x200)){Ah.U=Ah.U|0x800;this.U=this.
U|0x4000;A.pe([this,this.JV],this);}},J:function(Ah,Qz){var B;if(!Ah)throw new Error(
Kc);if(!!Ah.Ab)throw new Error(Ou);var GF=null;var L5=Ah.Ka;if(((Qz<0)&&!!this.Ca
)&&(this.Ca.Ka>=L5)){GF=this.Ca;Qz=Qz+1;}while((((Qz<0)&&!!GF)&&!!GF.AJ)&&(GF.AJ.
Ka>=L5)){GF=GF.AJ;Qz=Qz+1;}if((!GF&&!!this.Ca)&&(this.Ca.Ka>L5))GF=this.Ca;while((
!!GF&&!!GF.AJ)&&(GF.AJ.Ka>L5))GF=GF.AJ;if(!GF){Ah.Ab=this;Ah.AJ=this.Ca;if(!!this.
Ca)this.Ca.Ai=Ah;if(!this.B$)this.B$=Ah;this.Ca=Ah;}else{Ah.Ab=this;Ah.AJ=GF.AJ;
Ah.Ai=GF;GF.AJ=Ah;if(!!Ah.AJ)Ah.AJ.Ai=Ah;else this.B$=Ah;}if(((Ah.U&0x1)===0x1))
this.Bj(Ah.GetClipping());if(((Ah.U&0x80)===0x80)&&(A.aam().APw()===Ah))Ah.Ct(0x10
,0x0);else if(!((this.U&0x10)===0x10)&&((Ah.U&0x200010)===0x200010))Ah.Ct(0x0,0x10
);else if((((this.U&0x10)===0x10)&&!((Ah.U&0x10)===0x10))&&((Ah.U&0x100000)===0x100000
))Ah.Ct(0x10,0x0);if(((!this.AW&&((Ah.U&0x4)===0x4))&&((Ah.U&0x10)===0x10))&&!((
Ah.U&0x10000)===0x10000))this.Bb(Ah);if(((Ah.U&0x401)===0x401)){Ah.U=Ah.U|0x800;
this.U=this.U|0x4000;A.pe([this,this.JV],this);}if(((Ah.U&0x200)===0x200)){Ah.U=
Ah.U|0x800;this.U=this.U|0x4000;A.pe([this,this.JV],this);}},A9M:function(){return this.
AW;},AwW:function(){return this.G$;},_Init:function(aArg){C.Ex._Init.call(this,aArg
);this.__proto__=C.P;this.U=0x10001F;this.Init(aArg);},_Mark:function(D){var B;C.
Ex._Mark.call(this,D);if((B=this.B$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Ca)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AK7)&&(B._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.FJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Hf)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.XT)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Aqt)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AW)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Core::Group"};C.Root={R1:null,JR:null,Fy:A.abi(10,null
,null),Auc:null,AiO:null,AB1:0,Im:0,Ms:A.abi(10,0,null),AKw:A.abi(10,A.wg,null),
XR:A.abi(10,0,null),Agn:A.abi(10,A.wf,null),Auh:A.abi(10,0,null),AiN:A.abi(10,A.
wf,null),XQ:A.abi(10,A.wf,null),RT:A.abi(10,A.wf,null),AdA:A.abi(10,A.wf,null),ET:
0,AKT:0,AKS:0,OK:A.abi(4,0,null),Kr:A.abi(4,A.wg,null),Ko:0,AAF:0,Auy:0,AAp:true
,Init:function(aArg){if(!!!this.I){var obj=this;A.abD(obj);}},Iv:function(){return this;
},Kx:function(C2,aClip,aOffset,Cl,aBlend){var fullScreenUpdate=false;fullScreenUpdate=
A.m7;if(!fullScreenUpdate)C2.AvU(aClip,A.abh(A.abh(aClip,aOffset),this.M.slice(0
,2)),0x00000000,0x00000000,0x00000000,0x00000000,false);C.P.Kx.call(this,C2,aClip
,aOffset,Cl,aBlend);},Ct:function(RK,Vq){var B;C.P.Ct.call(this,RK,Vq);if(!this.
Ab&&(((RK&0x1)===0x1)||((Vq&0x1)===0x1)))this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[
1]]);if(!this.Ab&&(((RK&0x2)===0x2)||((Vq&0x2)===0x2)))this.Bj([0,0,(B=this.M)[2
]-B[0],B[3]-B[1]]);},Bb:function(E){if((E!==null)||!E)C.P.Bb.call(this,E);},Asr:
function(E){var B;var BBK=this.FJ;C.P.Asr.call(this,E);if(((BBK!==this.FJ)&&!this.
Ab)&&((this.U&0x1)===0x1))this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},C1:function(
E){var B;var BR=this.G$;C.P.C1.call(this,E);if(((BR!==this.G$)&&!this.Ab)&&((this.
U&0x1)===0x1))this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},DispatchEvent:function(
CP){if(!!CP){CP.Awr=!!this.Im;if(!!this.Im)CP.Bp=this.Im;}var GG=null;if(!!this.
JR){GG=this.JR.C4.DispatchEvent(CP);if(!GG)GG=this.G7(CP);if(!GG)GG=this.A4Y(CP);
this.Im=0;return GG;}GG=C.P.DispatchEvent.call(this,CP);this.Im=0;return GG;},BroadcastEvent:
function(CP,aFilter){if(!!CP){CP.Awr=!!this.Im;if(!!this.Im)CP.Bp=this.Im;}var GG=
C.P.BroadcastEvent.call(this,CP,aFilter);this.Im=0;return GG;},Bj:function(Dd){var
B;if(this.AB1>0)throw new Error(Qu);if(!!this.FJ&&!this.Ab){if(((B=this.FJ.Q5)[0
]>=B[2])||(B[1]>=B[3])){A.we(this,0);A.we(this.FJ,0);}this.FJ.Q5=A.wC(this.FJ.Q5
,Dd);}var fullScreenUpdate=false;fullScreenUpdate=A.m7;if(fullScreenUpdate)Dd=[0
,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(!!this.Ab){C.P.Bj.call(this,Dd);return;}Dd=A.
lb(A.abh(Dd,this.M.slice(0,2)),this.M);if((Dd[0]>=Dd[2])||(Dd[1]>=Dd[3]))return;
var O;for(O=0;O<this.Ko;O=O+1)if(!(((B=A.lb(this.Kr.Get(O),Dd))[0]>=B[2])||(B[1]>=
B[3]))){this.Kr.Set(O,A.wC(this.Kr.Get(O),Dd));this.OK.Set(O,A.aaH(this.Kr.Get(O
)));return;}if(this.Ko<3){this.Kr.Set(this.Ko,Dd);this.OK.Set(this.Ko,A.aaH(Dd));
this.Ko=this.Ko+1;return;}var Io;var R0;var AAE=0;var AAH=0;var BdO=2147483647;this.
Kr.Set(this.Ko,Dd);this.OK.Set(this.Ko,A.aaH(Dd));for(Io=0;Io<=this.Ko;Io=Io+1)for(
R0=Io+1;R0<=this.Ko;R0=R0+1){var AL0=A.aaH(A.wC(this.Kr.Get(Io),this.Kr.Get(R0))
);var BgL=((AL0<<8)/(this.OK.Get(Io)+this.OK.Get(R0)))|0;if(BgL<BdO){BdO=BgL;AAE=
Io;AAH=R0;}}this.Kr.Set(AAE,A.wC(this.Kr.Get(AAE),this.Kr.Get(AAH)));this.OK.Set(
AAE,A.aaH(this.Kr.Get(AAE)));if(AAH!==this.Ko){this.Kr.Set(AAH,this.Kr.Get(this.
Ko));this.OK.Set(AAH,this.OK.Get(this.Ko));}},BAe:function(){var LY=A._NewObject(
C.Arn,0);LY.Awr=!!this.Im;if(!!this.Im)LY.Bp=this.Im;return LY;},ApH:function(){
var LY=A._NewObject(C.AeA,0);LY.Awr=!!this.Im;if(!!this.Im)LY.Bp=this.Im;return LY;
},Aug:function(){var LY=A._NewObject(C.Avy,0);LY.Awr=!!this.Im;if(!!this.Im)LY.Bp=
this.Im;return LY;},BAj:function(G){var O;var ApZ=false;for(O=0;O<10;O=O+1)if(!!
this.Fy.Get(O)){var pos=this.RT.Get(O);var B2=this.Fy.Get(O).Ab;while(!!B2&&(B2!==
this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2&&(this.Fy.Get(O)!==this)){
var tmp=this.Fy.Get(O);this.ET=O;this.Fy.Set(O,null);tmp.G7(this.ApH().InitializeUp(
O,this.AiN.Get(O),this.Agn.Get(O),this.XR.Get(O),this.Ms.Get(O)+1,this.XQ.Get(O)
,false,this.RT.Get(O),this.AdA.Get(O)));this.BroadcastEvent(this.Aug().InitializeUp(
O,this.Ms.Get(O)+1,false,tmp,this.RT.Get(O)),0x18);}else{this.XR.Set(O,(this.AiO.
Bp-this.Auh.Get(O))|0);if(this.XR.Get(O)<10)this.XR.Set(O,10);this.ET=O;this.Fy.
Get(O).G7(this.ApH().InitializeHold(O,pos,this.Agn.Get(O),this.XR.Get(O),this.Ms.
Get(O)+1,this.XQ.Get(O),this.RT.Get(O),this.AdA.Get(O)));ApZ=true;}}if(!ApZ)this.
AiO.Aq(false);},GetFPS:function(){var ticksCount=0;var Beu=0;ticksCount=((new Date
).getTime()-A.v$)|0;if(!!this.AKT&&(ticksCount>this.AKT))Beu=((this.AKS*1000)/((
ticksCount-this.AKT)|0))|0;this.AKS=0;this.AKT=ticksCount;return Beu;},Update:function(
){var B;if(!this.Auc)this.Auc=A._NewObject(A.Graphics.Canvas,0);this.Auc.Asv([(B=
this.M)[2]-B[0],B[3]-B[1]]);this.Auc.Update();return this.UpdateGE20(this.Auc);}
,UpdateGE20:function(C2){if(!this.BeginUpdate())return BC;var AgS=this.UpdateCanvas(
C2,Cg);this.EndUpdate();return AgS;},EndUpdate:function(){if(this.Ko>0){this.AKS=
this.AKS+1;this.Ko=0;}},UpdateCanvas:function(C2,aOffset){var B;var AgS=BC;var BzX=[
].concat(aOffset,A.abf(C2.FrameSize,aOffset));var O;var Io=this.Ko;this.AB1=this.
AB1+1;C2.C4=this;for(O=0;(O<Io)&&(O<4);O=O+1)if(this.OK.Get(O)>0){this.Kx(C2,A.abg(
this.Kr.Get(O),aOffset),[-aOffset[0],-aOffset[1]],255,true);AgS=A.wC(AgS,A.lb(BzX
,this.Kr.Get(O)));}else Io=Io+1;C2.C4=null;this.AB1=this.AB1-1;if(!((AgS[0]>=AgS[
2])||(AgS[1]>=AgS[3])))return A.abg(AgS,aOffset);else return AgS;},GetUpdateRegion:
function(AJR){var O;var Io=this.Ko;if(AJR<0)return BC;for(O=0;(O<Io)&&(O<4);O=O+
1)if(!this.OK.Get(O)){Io=Io+1;AJR=AJR+1;}else if(O===AJR)return this.Kr.Get(O);return BC;
},BeginUpdate:function(){var B;var O;if(!!this.Ko&&!A.aaY(this.Kr.Get(0),[0,0,(B=
this.M)[2]-B[0],B[3]-B[1]])){var BhP=A.abi(3,A.wg,null);var BhO=this.Ko;for(O=0;
O<BhO;O++)BhP.Set(O,this.Kr.Get(O));for(O=0;O<BhO;O++){var Bg6=A.abh(BhP.Get(O),
this.M.slice(0,2));var Bg7=this.Avh(Bg6);if(!A.aaY(Bg6,Bg7))this.Bj(A.abg(Bg7,this.
M.slice(0,2)));}}var Io;var R0;for(Io=0;Io<(this.Ko-1);Io++)if(this.OK.Get(Io)>0
)for(R0=Io+1;R0<this.Ko;R0++)if(this.OK.Get(R0)>0){var AL0=A.aaH(A.wC(this.Kr.Get(
Io),this.Kr.Get(R0)));if(((AL0-this.OK.Get(Io))-this.OK.Get(R0))<0){this.Kr.Set(
Io,A.wC(this.Kr.Get(Io),this.Kr.Get(R0)));this.OK.Set(Io,AL0);this.OK.Set(R0,0);
}}for(O=this.Ko-1;O>=0;O--)if(!this.OK.Get(O))this.Ko=this.Ko-1;return this.Ko;}
,DoesNeedUpdate:function(){if(this.Ko>0)return true;return false;},Initialize:function(
aSize){this.H([].concat(Cg,aSize));if(this.AAp)this.U=this.U|0x60;else this.U=this.
U|0x20;this.Bj(this.M);return this;},SetRootFocus:function(A1Y){if(A1Y===this.AAp
)return false;this.AAp=A1Y;if(!A1Y){if(!!this.JR)this.JR.C4.Ct(0x0,0x40);else this.
Ct(0x0,0x40);}else if(!!this.JR)this.JR.C4.Ct(0x40,0x0);else this.Ct(0x40,0x0);return true;
},SetUserInputTimestamp:function(QA){this.Im=QA;},DriveKeyboardHitting:function(
KO,Azq,Tx){var B;var A4Z=!!this.R1;if(!!this.R1&&((!Tx||(this.AAF!==KO))||(this.
Auy!==Azq))){var LY=null;var X=(C.Ck.isPrototypeOf(B=this.R1)?B:null);var D8=(C.
BI.isPrototypeOf(B=this.R1)?B:null);if(!!this.AAF)LY=A._NewObject(C.KeyEvent,0).
Initialize(this.AAF,false);if(this.Auy!==0x00)LY=A._NewObject(C.KeyEvent,0).Initialize2(
this.Auy,false);if(!!D8)D8.G7(LY);else if(!!X)X.G7(LY);this.AAF=0;this.Auy=0x00;
this.R1=null;}if(!!this.R1){var LY=null;var X=(C.Ck.isPrototypeOf(B=this.R1)?B:null
);var D8=(C.BI.isPrototypeOf(B=this.R1)?B:null);if(!!KO)LY=A._NewObject(C.KeyEvent
,0).Initialize(KO,true);if(this.Auy!==0x00)LY=A._NewObject(C.KeyEvent,0).Initialize2(
Azq,true);if(!!D8)D8.G7(LY);else if(!!X)X.G7(LY);}if(!this.R1&&Tx){if(!!KO)this.
R1=this.DispatchEvent(A._NewObject(C.KeyEvent,0).Initialize(KO,true));if(Azq!==0x00
)this.R1=this.DispatchEvent(A._NewObject(C.KeyEvent,0).Initialize2(Azq,true));if(
!(C.BI.isPrototypeOf(B=this.R1)?B:null)&&!(C.Ck.isPrototypeOf(B=this.R1)?B:null)
)this.R1=null;this.AAF=KO;this.Auy=Azq;A4Z=A4Z||!!this.R1;}this.Im=0;return A4Z;
},DriveCursorMovement:function(Fl){return this.DriveMultiTouchMovement(this.ET,Fl
);},DriveMultiTouchMovement:function(BK,Fl){if((BK<0)||(BK>9)){this.Im=0;return false;
}var FA=A.abe(Fl,this.RT.Get(BK));this.RT.Set(BK,Fl);if(!this.Fy.Get(BK)||A.aaX(
FA,Cg)){this.Im=0;return false;}var pos=Fl;var B2=this.Fy.Get(BK).Ab;while(!!B2&&(
B2!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2&&(this.Fy.Get(BK)!==
this)){var tmp=this.Fy.Get(BK);this.ET=BK;this.Fy.Set(BK,null);tmp.G7(this.ApH().
InitializeUp(BK,this.AiN.Get(BK),this.Agn.Get(BK),this.XR.Get(BK),this.Ms.Get(BK
)+1,this.XQ.Get(BK),false,this.RT.Get(BK),this.AdA.Get(BK)));this.BroadcastEvent(
this.Aug().InitializeUp(BK,this.Ms.Get(BK)+1,false,tmp,Fl),0x18);}else{this.AiN.
Set(BK,pos);this.ET=BK;this.Fy.Get(BK).G7(this.BAe().Initialize(BK,pos,this.Agn.
Get(BK),FA,this.XR.Get(BK),this.Ms.Get(BK)+1,this.XQ.Get(BK),Fl,this.AdA.Get(BK)
));}this.Im=0;return true;},DriveCursorHitting:function(Tx,BK,Fl){return this.DriveMultiTouchHitting(
Tx,BK,Fl);},DriveMultiTouchHitting:function(Tx,BK,Fl){if((BK<0)||(BK>9)){this.Im=
0;return false;}var ticksCount=this.Im;if(!ticksCount)ticksCount=((new Date).getTime(
)-A.v$)|0;var BDg=this.Im;this.DriveMultiTouchMovement(BK,Fl);Fl=this.RT.Get(BK);
this.Im=BDg;if(Tx)this.AdA.Set(BK,Fl);if(Tx&&!this.Fy.Get(BK)){var JQ;var pos=Fl;
if(A.wa(this.AKw.Get(BK),Fl)&&((ticksCount-this.Auh.Get(BK))<=250))this.Ms.Set(BK
,this.Ms.Get(BK)+1);else this.Ms.Set(BK,0);this.AKw.Set(BK,A.abh(M4,Fl));this.Auh.
Set(BK,ticksCount);if(!!this.JR)JQ=this.YE(A.abh(M4,Fl),BK,this.Ms.Get(BK)+1,this.
JR.C4,null,0x0);else JQ=this.YE(A.abh(M4,Fl),BK,this.Ms.Get(BK)+1,null,null,0x0);
if(!!JQ){this.BroadcastEvent(this.Aug().InitializeDown(BK,this.Ms.Get(BK)+1,false
,JQ.Ck,Fl),0x18);this.Fy.Set(BK,JQ.Ck);this.XQ.Set(BK,JQ.DJ);}else{this.Fy.Set(BK
,null);this.XQ.Set(BK,Cg);this.Im=0;return false;}var B2=JQ.Ck.Ab;while(!!B2&&(B2
!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}this.Agn.Set(BK,pos);this.AiN.
Set(BK,pos);this.XR.Set(BK,0);this.AiO.Aq(true);this.ET=BK;this.Fy.Get(BK).G7(this.
ApH().InitializeDown(BK,pos,this.Ms.Get(BK)+1,this.XQ.Get(BK),false,Fl));this.Im=
0;return true;}if(!Tx&&!!this.Fy.Get(BK)){var pos=Fl;var B2=this.Fy.Get(BK).Ab;while(
!!B2&&(B2!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2)pos=this.AiN.
Get(BK);this.ET=BK;var tmp=this.Fy.Get(BK);this.Fy.Set(BK,null);tmp.G7(this.ApH(
).InitializeUp(BK,pos,this.Agn.Get(BK),this.XR.Get(BK),this.Ms.Get(BK)+1,this.XQ.
Get(BK),false,Fl,this.AdA.Get(BK)));this.BroadcastEvent(this.Aug().InitializeUp(
BK,this.Ms.Get(BK)+1,false,tmp,Fl),0x18);this.Im=0;return true;}this.Im=0;return false;
},AVl:function(AaL,Bc_,Adr,Adq){if(AaL===this)AaL=null;if(!!!AaL&&!!this.JR)AaL=
this.JR.C4;if(!this.Fy.Get(this.ET))return;var JQ;JQ=this.YE(A.abh(M4,this.RT.Get(
this.ET)),this.ET,1,AaL,Adr,Adq);if(!!JQ&&(this.Fy.Get(this.ET)!==JQ.Ck))this.AOt(
JQ.Ck,JQ.DJ);if(!JQ&&(this.Fy.Get(this.ET)!==Bc_))this.AOt(Bc_,Cg);},AOt:function(
AaL,XF){if(!this.Fy.Get(this.ET)||(this.Fy.Get(this.ET)===AaL))return;var tmp=this.
Fy.Get(this.ET);this.Fy.Set(this.ET,null);tmp.G7(this.ApH().InitializeUp(this.ET
,this.AiN.Get(this.ET),this.Agn.Get(this.ET),this.XR.Get(this.ET),this.Ms.Get(this.
ET)+1,this.XQ.Get(this.ET),true,this.RT.Get(this.ET),this.AdA.Get(this.ET)));this.
BroadcastEvent(this.Aug().InitializeUp(this.ET,this.Ms.Get(this.ET)+1,true,tmp,this.
RT.Get(this.ET)),0x18);var pos=this.RT.Get(this.ET);var B2=null;if(!!AaL)B2=AaL.
Ab;while(!!B2&&(B2!==this)){pos=A.abe(pos,B2.M.slice(0,2));B2=B2.Ab;}if(!B2&&(AaL
!==this)){this.Fy.Set(this.ET,null);return;}this.BroadcastEvent(this.Aug().InitializeDown(
this.ET,this.Ms.Get(this.ET)+1,true,AaL,this.RT.Get(this.ET)),0x18);var ticksCount=
0;ticksCount=((new Date).getTime()-A.v$)|0;this.Fy.Set(this.ET,AaL);this.XQ.Set(
this.ET,XF);this.Agn.Set(this.ET,pos);this.AiN.Set(this.ET,pos);this.Ms.Set(this.
ET,0);this.XR.Set(this.ET,0);this.Auh.Set(this.ET,ticksCount);this.AdA.Set(this.
ET,this.RT.Get(this.ET));this.Fy.Get(this.ET).G7(this.ApH().InitializeDown(this.
ET,pos,this.Ms.Get(this.ET)+1,this.XQ.Get(this.ET),true,this.AdA.Get(this.ET)));
},APw:function(){if(!!this.JR)return this.JR.C4;return null;},ADh:function(KP){var
B;if(!KP)throw new Error(RD);if(!((KP.U&0x80)===0x80))throw new Error(Vc);if(this.
JR.C4===KP)this.JR=this.JR.Ai;else{var AAo=this.JR;while(AAo.Ai.C4!==KP)AAo=AAo.
Ai;AAo.Ai=AAo.Ai.Ai;}KP.Ct(0x0,0xD0);if(this.AAp){if(!!this.JR)this.JR.C4.Ct(0x50
,0x0);else this.Ct(0x50,0x0);}},ANz:function(KP){var B;var At=A._NewObject(C.A8W
,0);if(!KP)throw new Error(Aap);if(KP===null)throw new Error(Xt);if(((KP.U&0x80)===
0x80))throw new Error(ID);if(!!this.JR)this.JR.C4.Ct(0x0,0x50);else this.Ct(0x0,
0x50);At.Ai=this.JR;At.C4=KP;this.JR=At;if(this.AAp)KP.Ct(0xD0,0x0);else KP.Ct(0x90
,0x0);},_Init:function(aArg){C.P._Init.call(this,aArg);C.Timer._Init.call(this.AiO={
I:this},0);(this.Fy=[]).__proto__=C.Root.Fy;(this.Ms=[]).__proto__=C.Root.Ms;(this.
AKw=[]).__proto__=C.Root.AKw;(this.XR=[]).__proto__=C.Root.XR;(this.Agn=[]).__proto__=
C.Root.Agn;(this.Auh=[]).__proto__=C.Root.Auh;(this.AiN=[]).__proto__=C.Root.AiN;(
this.XQ=[]).__proto__=C.Root.XQ;(this.RT=[]).__proto__=C.Root.RT;(this.AdA=[]).__proto__=
C.Root.AdA;(this.OK=[]).__proto__=C.Root.OK;(this.Kr=[]).__proto__=C.Root.Kr;this.
__proto__=C.Root;this.U=0x10007F;this.AiO.Qe(10);this.AiO.MV=[this,this.BAj];this.
Init(aArg);},_Done:function(){this.__proto__=C.P;this.AiO._Done();C.P._Done.call(
this);},_ReInit:function(){C.P._ReInit.call(this);this.AiO._ReInit();},_Mark:function(
D){var B;C.P._Mark.call(this,D);if((B=this.R1)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.JR)&&(B._cycle!=D))B._Mark(B._cycle=D);A.aa6(this.Fy,D);if((B=this.
Auc)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AiO)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Core::Root"};C.Event={Bp:0,Awr:false,Init:function(aArg){this.Bp=
this.Av2();},Av2:function(){var ticksCount=0;ticksCount=((new Date).getTime()-A.
v$)|0;return ticksCount;},_Init:function(aArg){this.__proto__=C.Event;this.Init(
aArg);A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Core::Event"};C.KeyEvent={CS:0,Dz:0,Down:false
,Initialize2:function(KO,Tx){this.CS=0;this.Dz=KO;this.Down=Tx;if((KO>=0x30)&&(KO<=
0x39))this.CS=(10+KO)-48;if((KO>=0x41)&&(KO<=0x5A))this.CS=(105+KO)-65;if((KO>=0x61
)&&(KO<=0x7A))this.CS=(105+KO)-97;if(KO===0x20)this.CS=131;if(!this.CS)switch(KO
){case 0x2B:this.CS=132;break;case 0x2D:this.CS=133;break;case 0x2A:this.CS=134;
break;case 0x2F:this.CS=135;break;case 0x3D:this.CS=136;break;case 0x2E:this.CS=
137;break;case 0x2C:this.CS=138;break;case 0x3A:this.CS=139;break;case 0x3B:this.
CS=140;break;default:;}return this;},Initialize:function(KO,Tx){this.CS=KO;this.
Down=Tx;this.Dz=0x00;var A2C=KO-10;var Aub=KO-105;if((A2C>=0)&&(A2C<=9))this.Dz=(
48+A2C)&0xFFFF;if((Aub>=0)&&(Aub<=25))this.Dz=(65+Aub)&0xFFFF;if(KO===131)this.Dz=
0x20;if(this.Dz===0x00)switch(KO){case 132:this.Dz=0x2B;break;case 133:this.Dz=0x2D;
break;case 134:this.Dz=0x2A;break;case 135:this.Dz=0x2F;break;case 136:this.Dz=0x3D;
break;case 137:this.Dz=0x2E;break;case 138:this.Dz=0x2C;break;case 139:this.Dz=0x3A;
break;case 140:this.Dz=0x3B;break;default:;}return this;},Bk1:function(BcZ){switch(
BcZ){case 141:return((this.Dz>=0x41)&&(this.Dz<=0x5A))||((this.Dz>=0x61)&&(this.
Dz<=0x7A));case 142:return(((this.Dz>=0x41)&&(this.Dz<=0x5A))||((this.Dz>=0x61)&&(
this.Dz<=0x7A)))||((this.Dz>=0x30)&&(this.Dz<=0x39));case 143:return(this.Dz>=0x30
)&&(this.Dz<=0x39);case 144:return(((this.Dz>=0x41)&&(this.Dz<=0x46))||((this.Dz>=
0x61)&&(this.Dz<=0x66)))||((this.Dz>=0x30)&&(this.Dz<=0x39));case 145:return this.
Dz!==0x00;case 146:return(this.Dz===0x00)&&!!this.CS;case 147:return(((this.CS===
6)||(this.CS===7))||(this.CS===4))||(this.CS===5);case 148:return(this.Dz!==0x00
)||!!this.CS;default:;}return BcZ===this.CS;},_Init:function(aArg){C.Event._Init.
call(this,aArg);this.__proto__=C.KeyEvent;},_className:"Core::KeyEvent"};C.ASh={
_Init:function(aArg){C.Event._Init.call(this,aArg);this.__proto__=C.ASh;},_className:
"Core::LanguageEvent"};C.Avy={Ayo:null,L$:A.wf,Oq:0,IU:0,Down:false,N3:false,InitializeUp:
function(BK,Ox,Apf,A2e,AaK){this.Down=false;this.IU=BK;this.Oq=Ox;this.L$=AaK;this.
Ayo=A2e;this.N3=Apf;return this;},InitializeDown:function(BK,Ox,Apf,A2e,AaK){this.
Down=true;this.IU=BK;this.Oq=Ox;this.L$=AaK;this.Ayo=A2e;this.N3=Apf;return this;
},_Init:function(aArg){C.Event._Init.call(this,aArg);this.__proto__=C.Avy;},_Mark:
function(D){var B;C.Event._Mark.call(this,D);if((B=this.Ayo)&&(B._cycle!=D))B._Mark(
B._cycle=D);},_className:"Core::CursorGrabEvent"};C.AeA={Ahn:A.wf,L$:A.wf,Oq:0,JC:
0,Oa:A.wf,H8:A.wf,IU:0,Down:false,N3:false,InitializeHold:function(BK,AlN,Azs,Azt
,Ox,XF,AaK,Azr){this.Down=true;this.IU=BK;this.H8=A.abf(AlN,XF);this.Oa=A.abf(Azs
,XF);this.JC=Azt;this.Oq=Ox;this.L$=AaK;this.Ahn=Azr;return this;},InitializeUp:
function(BK,AlN,Azs,Azt,Ox,XF,Apf,AaK,Azr){this.Down=false;this.IU=BK;this.H8=A.
abf(AlN,XF);this.Oa=A.abf(Azs,XF);this.JC=Azt;this.Oq=Ox;this.N3=Apf;this.L$=AaK;
this.Ahn=Azr;return this;},InitializeDown:function(BK,AlN,Ox,XF,Apf,AaK){this.Down=
true;this.IU=BK;this.H8=A.abf(AlN,XF);this.Oa=A.abf(AlN,XF);this.JC=0;this.Oq=Ox;
this.N3=Apf;this.L$=AaK;this.Ahn=AaK;return this;},_Init:function(aArg){C.Event.
_Init.call(this,aArg);this.__proto__=C.AeA;},_className:"Core::CursorEvent"};C.Arn={
Ahn:A.wf,L$:A.wf,Oq:0,JC:0,DJ:A.wf,Oa:A.wf,H8:A.wf,IU:0,Initialize:function(BK,AlN
,Azs,aOffset,Azt,Bzh,XF,AaK,Azr){this.IU=BK;this.H8=A.abf(AlN,XF);this.Oa=A.abf(
Azs,XF);this.DJ=aOffset;this.JC=Azt;this.Oq=Bzh;this.L$=AaK;this.Ahn=Azr;return this;
},_Init:function(aArg){C.Event._Init.call(this,aArg);this.__proto__=C.Arn;},_className:
"Core::DragEvent"};C.Z={BZ:null,NU:null,Eq:null,Bs:A.wf,AVS:0,Space:0,Ahl:0,Kx:function(
C2,aClip,aOffset,Cl,aBlend){},GetClipping:function(){var B;var Az=C.Ex.GetClipping.
call(this);if(((this.U&0x80000)===0x80000)){var AqG=BC;var X;for(X=this.Ai;!!X&&
!((X.U&0x200)===0x200);X=X.Ai)if(((X.U&0x1)===0x1))AqG=A.wC(AqG,X.GetClipping());
Az=A.wC(Az,AqG);}return Az;},Ct:function(RK,Vq){var B;var TI=this.U;if((!!this.Ab&&((
this.U&0x80001)===0x80001))&&((Vq&0x80000)===0x80000))this.Ab.Bj(this.GetClipping(
));C.Ex.Ct.call(this,RK,Vq);if(((!!this.Ab&&((this.U&0x1)===0x1))&&((RK&0x80000)===
0x80000))&&!((TI&0x80000)===0x80000))this.Ab.Bj(this.GetClipping());},H:function(
E){var B;if(A.aaY(E,this.M))return;var Ams=[(B=this.M)[2]-B[0],B[3]-B[1]];var ALc=[
E[2]-E[0],E[3]-E[1]];var AqC=!A.aaX(Ams,ALc);var FA=A.abe(E.slice(0,2),this.M.slice(
0,2));if(!A.aaX(FA,Cg)&&!AqC){var X=this.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((
X.U&0x400)===0x400)){var tmp=((X.U&0x100)===0x100);X.AnM(FA,tmp);}X=X.Ai;}A.pe(this.
Eq,this);}if((AqC&&(Ams[0]>0))&&(Ams[1]>0)){var Bf=A.abh(this.M,this.Bs);var X=this.
Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){if(!!X.Ey&&(X.Ey.
NW!==this))X.Ey=null;if(!X.Ey&&((X.P_!==0x14)||!!this.Ahl))X.Auw(Bf,this);}X=X.Ai;
}A.pe(this.Eq,this);}C.Ex.H.call(this,E);if(!!this.Ab&&AqC){this.U=this.U|0x1000;
if(!((this.Ab.U&0x2000)===0x2000)){this.Ab.U=this.Ab.U|0x4000;A.pe([B=this.Ab,B.
JV],this);}}},Bg0:function(){var B;if((!this.Ahl||!!!this.Ab)||!((this.Ab.U&0x4000
)===0x4000))return;var X=this.Ai;var A2W=((this.U&0x1000)===0x1000);for(;!!X&&!A2W;
X=X.Ai){if(((X.U&0x400)===0x400)&&((X.U&0x800)===0x800))A2W=true;if(((X.U&0x200)===
0x200))break;}if(A2W){this.U=this.U&~0x4000;this.Ab.Bg$();}},Aqn:function(G){var
B;this.BZ.Q=null;this.BZ.QO=null;this.BZ=null;(B=this.NU)?B[1].call(B[0],this):null;
},Gi:function(E){var B;var FA=A.abe(E,this.Bs);if(A.aaX(FA,Cg))return;this.Bs=E;
var X=this.Ai;while(!!X&&!((X.U&0x200)===0x200)){if(((X.U&0x400)===0x400)){var tmp=((
X.U&0x100)===0x100);X.AnM(FA,tmp);}X=X.Ai;}if(!!this.Ab)this.Ab.Bj(this.M);A.pe(
this.Eq,this);},A$I:function(E){var B;if(E<0)E=0;if(E===this.AVS)return;this.AVS=
E;if(!!this.Ab&&!!this.Ahl){this.U=this.U|0x1000;this.Ab.U=this.Ab.U|0x4000;A.pe([
B=this.Ab,B.JV],this);}},BoX:function(E){var B;if(E<0)E=0;if(E===this.Space)return;
this.Space=E;if(!!this.Ab&&!!this.Ahl){this.U=this.U|0x1000;this.Ab.U=this.Ab.U|
0x4000;A.pe([B=this.Ab,B.JV],this);}},J6:function(E){var B;if(E===this.Ahl)return;
this.Ahl=E;if(!!this.Ab){this.U=this.U|0x1000;this.Ab.U=this.Ab.U|0x4000;A.pe([B=
this.Ab,B.JV],this);}},VV:function(Adk,E$){var Aub=this.De(0x1);var RQ=this.M;var
VE=A.abe(Aub.slice(0,2),RQ.slice(0,2));var Mu=A.abe(Aub.slice(2,4),RQ.slice(2,4)
);var Br=Cg;if((VE[0]>0)&&(Mu[0]>VE[0]))Br=[VE[0],Br[1]];else if((VE[0]>0)&&(Mu[
0]>0))Br=[Mu[0],Br[1]];if((Mu[0]<0)&&(VE[0]<Mu[0]))Br=[Mu[0],Br[1]];else if((Mu[
0]<0)&&(VE[0]<0))Br=[VE[0],Br[1]];if((VE[1]>0)&&(Mu[1]>VE[1]))Br=[Br[0],VE[1]];else
if((VE[1]>0)&&(Mu[1]>0))Br=[Br[0],Mu[1]];if((Mu[1]<0)&&(VE[1]<Mu[1]))Br=[Br[0],Mu[
1]];else if((Mu[1]<0)&&(VE[1]<0))Br=[Br[0],VE[1]];if(A.aaX(Br,Cg)){(E$)?E$[1].call(
E$[0],this):null;return;}if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.BZ.
QO=null;this.NU=null;}this.BZ=Adk;if(!this.BZ){this.Gi(A.abe(this.Bs,Br));(E$)?E$[
1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HT(1);this.BZ.Q=[this,this.
AnX,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=A.abe(this.Bs,Br);this.BZ.QO=[this,this.
Aqn];this.BZ.Afv(false);this.BZ.Aq(true);this.NU=E$;}},HN:function(Ah,Ado,Adk,E$
){var B;if(!Ah)return;if((Ah.Ab!==this.Ab)||!((Ah.U&0x400)===0x400))throw new Error(
Tr);this.Bg0();var Az=Ah.GetExtent();var Bf=this.M;var L3=A.lb(Az,Bf);if((!Ado&&
!((L3[0]>=L3[2])||(L3[1]>=L3[3])))||(Ado&&A.aaY(L3,Az))){(E$)?E$[1].call(E$[0],this
):null;return;}var Br=Cg;if(Az[2]>Bf[2])Br=[Az[2]-Bf[2],Br[1]];if(Az[3]>Bf[3])Br=[
Br[0],Az[3]-Bf[3]];if(Br[0]>(Az[0]-Bf[0]))Br=[Az[0]-Bf[0],Br[1]];if(Br[1]>(Az[1]-
Bf[1]))Br=[Br[0],Az[1]-Bf[1]];if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.
BZ.QO=null;this.NU=null;}this.BZ=Adk;if(!this.BZ){this.Gi(A.abe(this.Bs,Br));(E$
)?E$[1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HT(1);this.BZ.Q=[this
,this.AnX,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=A.abe(this.Bs,Br);this.BZ.QO=[this
,this.Aqn];this.BZ.Afv(false);this.BZ.Aq(true);this.NU=E$;}},Bks:function(Ah){var
B;if(!!Ah&&((Ah.Ab!==this.Ab)||!((Ah.U&0x400)===0x400)))return-1;var CC=-1;while(
!!Ah&&!((Ah.U&0x200)===0x200)){if(((Ah.U&0x400)===0x400))CC=CC+1;Ah=Ah.AJ;}return CC;
},Ua:function(Ah,aFilter){var B;if(!!Ah&&((Ah.Ab!==this.Ab)||!((Ah.U&0x400)===0x400
)))return null;var X=this.Ai;var I$=0x10000;if(((aFilter&0x10000)===0x10000))I$=
0x0;if(!!Ah)X=Ah.Ai;aFilter=aFilter|0x400;while(!!X&&!((X.U&0x200)===0x200)){if(((
B=aFilter)&&((X.U&B)===B))&&(!I$||!((B=I$)&&((X.U&B)===B))))return X;X=X.Ai;}return null;
},De:function(aFilter){var B;var X=this.Ai;var AE=BC;var I$=0x10000;this.Bg0();if(((
aFilter&0x10000)===0x10000))I$=0x0;aFilter=aFilter|0x400;while(!!X&&!((X.U&0x200
)===0x200)){if(((B=aFilter)&&((X.U&B)===B))&&(!I$||!((B=I$)&&((X.U&B)===B))))AE=
A.wC(AE,X.GetExtent());X=X.Ai;}return AE;},AnX:function(){return this.Bs;},_Init:
function(aArg){C.Ex._Init.call(this,aArg);this.__proto__=C.Z;this.U=0x203;},_Mark:
function(D){var B;C.Ex._Mark.call(this,D);if((B=this.BZ)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.NU)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Eq)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::Outline"};C.CO={
HG:null,BZ:null,Ck:null,Xe:null,NU:null,Eq:null,Hp:null,TF:-1,TE:0,Jz:-1,Hw:0,Ai6:
8,OE:0,UU:0,Ac9:A.wf,G9:-1,Bs:0,Gw:-1,O_:0,GT:24,A0:0,Lt:null,N9:false,Auz:false
,AVZ:function(IE,Ow,XE,Ty,Tz,Aiv,Pv,RJ,LP,LN,LO){throw new Error(Aaq);},Arl:function(
IE,Aiv,Pv,RJ,LP,LN,LO){throw new Error(Vd);},Ak_:function(IE,Ow,XE,Ty,Tz,Pv,RJ,LP
,LN,LO){throw new Error(Aar);},DispatchEvent:function(CP){var B;var result=null;
if(((this.Gw>=0)&&(this.Gw<this.A0))&&!this.AW){this.G9=this.Gw;this.Ck=(C.Ck.isPrototypeOf(
B=A._NewObject(this.Lt,0))?B:null);if(!!this.Ca)this.Ca.Ai=this.Ck;else this.B$=
this.Ck;this.Ck.AJ=this.Ca;this.Ca=this.Ck;this.Ck.Ab=this;this.Ac9=[(B=this.M)[
2]-B[0],this.GT];(B=this.Hp)?B[1].call(B[0],this):null;var B2=(C.P.isPrototypeOf(
B=this.Ck)?B:null);if(!!B2)result=B2.DispatchEvent(CP);else result=this.Ck.G7(CP
);if(!!this.Ck.AJ)this.Ck.AJ.Ai=null;else this.B$=null;this.Ca=this.Ck.AJ;this.Ck.
AJ=null;this.Ck.Ab=null;this.Ck=null;}if(!result)result=C.P.DispatchEvent.call(this
,CP);return result;},Aj:function(Ae){var B;if(!this.Lt){A.pe(this.Eq,this);return;
}this.Auz=true;var ABk=0;if(!this.N9)ABk=this.O_;var FY=this.AmB(-ABk-this.Bs,1);
var G4=this.AmB(((((B=this.M)[3]-B[1])-ABk)-this.Bs)-1,2);var CC=G4-FY;if(CC<1)CC=
1;var AiI=(CC/2)|0;var AiJ=(CC/3)|0;if(!AiI)AiI=1;if(!AiJ)AiJ=1;if(FY<this.Hw){FY=
FY-AiI;G4=G4+AiJ;}else if(G4>this.Jz){FY=FY-AiJ;G4=G4+AiI;}else{FY=this.Hw;G4=this.
Jz;}if(!this.N9){if(FY>=this.A0){FY=0;G4=-1;}else if(G4<0){FY=0;G4=-1;}if(G4>=this.
A0)G4=this.A0-1;if(FY<0)FY=0;}else if(this.A0<=0){FY=0;G4=-1;}var Ajl=this.Hw;var
Ajm=this.Jz;var Aqa=0;var Aqb=-1;if(FY>Ajl)Ajl=FY;if(G4<Ajm)Ajm=G4;if(Ajl<=Ajm){
while((this.Jz<G4)&&(this.Hw<Ajl)){this.Ad1();this.AzT();}while((this.Hw>FY)&&(this.
Jz>Ajm)){this.ABy();this.AzS();}}else{this.Jz=(this.Jz-this.Hw)+FY;this.Hw=FY;Aqa=
this.Hw;Aqb=this.Jz;}while(this.Hw<FY)this.Ad1();while(this.Jz>G4)this.ABy();while(
this.Hw>FY)this.AzS();while(this.Jz<G4)this.AzT();var Aa=this.B$;var inx=this.Hw;
var pos=[0,(ABk+this.Bs)+this.Jx(inx,0)];var BO=(B=this.M)[3]-B[1];var Al_=null;
var BhZ=(B=this.M)[2]-B[0];while(!!Aa){var IL=inx;if(this.N9){if(IL<0)IL=this.A0-(-
IL%this.A0);if(IL>0)IL=IL%this.A0;}var Ad2=((IL>=this.TE)&&(IL<=this.TF))||((inx>=
Aqa)&&(inx<=Aqb));var ApS=Aa.GetExtent();var Br=A.abe(pos,ApS.slice(0,2));if(Ad2
)this.UU=this.GT;else this.UU=ApS[3]-ApS[1];var A3E=pos[1];var A3F=pos[1]+this.UU;
if(!A.aaX(Br,Cg))Aa.AnM(Br,true);if((Ad2&&(A3E<BO))&&(A3F>0)){this.Ck=Aa;this.G9=
IL;this.Ac9=[BhZ,this.UU];(B=this.Hp)?B[1].call(B[0],this):null;}Aa=Aa.Ai;inx+=1;
pos=[pos[0],pos[1]+this.UU];}inx=this.Hw;Aa=this.B$;pos=[0,(ABk+this.Bs)+this.Jx(
inx,0)];while(!!Aa){var IL=inx;if(this.N9){if(IL<0)IL=this.A0-(-IL%this.A0);if(IL>
0)IL=IL%this.A0;}var Ad2=((IL>=this.TE)&&(IL<=this.TF))||((inx>=Aqa)&&(inx<=Aqb)
);if(Ad2)this.UU=this.GT;else this.UU=(B=Aa.GetExtent())[3]-B[1];var A3E=pos[1];
var A3F=pos[1]+this.UU;if(Ad2&&!((A3E<BO)&&(A3F>0))){this.Ck=Aa;this.G9=IL;this.
Ac9=[BhZ,this.UU];(B=this.Hp)?B[1].call(B[0],this):null;}if(((IL===this.Gw)&&this.
N9)&&!!Al_){var RQ=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(A.aaH(A.lb(Aa.GetExtent(
),RQ))>A.aaH(A.lb(Al_.GetExtent(),RQ)))Al_=Aa;}else if(IL===this.Gw)Al_=Aa;Aa=Aa.
Ai;inx+=1;pos=[pos[0],pos[1]+this.UU];}this.TE=0;this.TF=-1;this.Ck=null;this.G9=-
1;this.Bb(Al_);this.Auz=false;A.pe(this.Eq,this);},Q0:function(Ah,GD,aFilter){return null;
},Ars:function(Ah,aFilter){return null;},Ua:function(Ah,aFilter){return null;},ADp:
function(Ah,aFilter){return null;},De:function(aFilter){return BC;},N_:function(
KP,FV,LP,LN,LO){throw new Error(Xu);},AhZ:function(Ah,Kg){throw new Error(Aas);}
,ZY:function(Ah){throw new Error(Aat);},IA:function(Ah,Qz){throw new Error(Ve);}
,HU:function(Ah){throw new Error(Xv);},AMQ:function(Ah,Kg){throw new Error(Pp);}
,J:function(Ah,Qz){throw new Error(Aau);},Jx:function(Hc,A1P){return Hc*this.GT;
},AmB:function(Fl,A1P){return(Fl/this.GT)|0;},ABy:function(){var Aa=this.Ca;if(!
Aa)return null;if(Aa===this.AW)this.Bb(null);this.Jz=this.Jz-1;if(!!Aa.AJ)Aa.AJ.
Ai=null;else this.B$=null;this.Ca=Aa.AJ;Aa.AJ=null;Aa.Ab=null;Aa.Ey=null;if(this.
OE<this.Ai6){if(!!this.HG)this.HG.AJ=Aa;Aa.Ai=this.HG;this.HG=Aa;this.OE++;}return Aa;
},AzT:function(){var B;var Aa=this.HG;var AdM=this.Lt;var Ad5=++this.Jz;if(this.
N9){if(Ad5<0)Ad5=this.A0-(-Ad5%this.A0);if(Ad5>0)Ad5=Ad5%this.A0;}while(!!Aa&&(((
B=Aa)?B.__proto__:null)!==AdM))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!
Aa.AJ)Aa.AJ.Ai=Aa.Ai;if(this.HG===Aa)this.HG=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OE--;
}else{Aa=(C.Ck.isPrototypeOf(B=A._NewObject(AdM,0))?B:null);Aa.A1(0x1D);if(!!this.
OE)this.Ai6++;}this.UU=this.GT;this.G9=Ad5;this.Ac9=[(B=this.M)[2]-B[0],this.UU];
this.Ck=Aa;(B=this.Hp)?B[1].call(B[0],this):null;this.Ck=null;this.G9=-1;if(!!this.
Ca)this.Ca.Ai=Aa;Aa.Ab=this;Aa.AJ=this.Ca;this.Ca=Aa;if(!this.B$)this.B$=Aa;if(Ad5===
this.Gw)this.Bb(Aa);return Aa;},Ad1:function(){var Aa=this.B$;if(!Aa)return null;
if(Aa===this.AW)this.Bb(null);this.Hw=this.Hw+1;if(!!Aa.Ai)Aa.Ai.AJ=null;else this.
Ca=null;this.B$=Aa.Ai;Aa.Ai=null;Aa.Ab=null;Aa.Ey=null;if(this.OE<this.Ai6){if(!
!this.HG)this.HG.AJ=Aa;Aa.Ai=this.HG;this.HG=Aa;this.OE++;}return Aa;},AzS:function(
){var B;var Aa=this.HG;var AdM=this.Lt;var Nj=--this.Hw;if(this.N9){if(Nj<0)Nj=this.
A0-(-Nj%this.A0);if(Nj>0)Nj=Nj%this.A0;}while(!!Aa&&(((B=Aa)?B.__proto__:null)!==
AdM))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!Aa.AJ)Aa.AJ.Ai=Aa.Ai;if(this.
HG===Aa)this.HG=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OE--;}else{Aa=(C.Ck.isPrototypeOf(
B=A._NewObject(AdM,0))?B:null);Aa.A1(0x1D);if(!!this.OE)this.Ai6++;}this.UU=this.
GT;this.G9=Nj;this.Ac9=[(B=this.M)[2]-B[0],this.UU];this.Ck=Aa;(B=this.Hp)?B[1].
call(B[0],this):null;this.Ck=null;this.G9=-1;if(!!this.B$)this.B$.AJ=Aa;Aa.Ab=this;
Aa.Ai=this.B$;this.B$=Aa;if(!this.Ca)this.Ca=Aa;if(Nj===this.Gw)this.Bb(Aa);return Aa;
},Aqn:function(G){var B;this.BZ.Q=null;this.BZ.QO=null;this.BZ=null;(B=this.NU)?
B[1].call(B[0],this):null;},BCD:function(G){this.Gi(this.Xe.DJ[1]);},BCE:function(
G){var B;if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.BZ.QO=null;this.BZ=
null;}if(!this.N9){var AE=this.Arz(0,this.A0-1);var AgH=this.M.slice(0,2);AE=A.abP(
AE,AE[1]-this.O_);if(AE[0]>AgH[0])AE=[].concat(AgH[0],AE.slice(1,4));if(AE[1]>AgH[
1])AE=A.abP(AE,AgH[1]);var FA=AE[1]-this.M[1];var A3W=((B=this.M)[3]-B[1])-(AE[3
]-AE[1]);if(A3W>0)A3W=0;this.Xe.DJ=[0,this.Bs];this.Xe.Gs=[0,(this.Bs+A3W)-FA];this.
Xe.Gf=[0,this.Bs-FA];}else{var FA=32000-(32000%this.GT);this.Xe.DJ=[0,this.Bs];this.
Xe.Gs=[0,this.Bs-FA];this.Xe.Gf=[0,this.Bs+FA];}},ATZ:function(E){var B;if(this.
N9===E)return;this.N9=E;while(!!this.Ad1());this.An();this.Bj([0,0,(B=this.M)[2]-
B[0],B[3]-B[1]]);},AxH:function(E){if(E===this.Xe)return;if(!!E&&!!E.AuM){A.ab5(
"%s%*%s",Ov,E,RE);throw new Error(Xw);}if(!!this.Xe){this.Xe.ALq=null;this.Xe.AuM=
null;}this.Xe=E;if(!!E){E.ALq=[this,this.BCE];E.AuM=[this,this.BCD];}},Gi:function(
E){var B;if(this.N9&&(this.A0>0)){var HI=this.Jx(this.A0,3);if(E<0)E=HI-(-E%HI);
if(E>0)E=E%HI;if(E>0)E=E-HI;}if(E===this.Bs)return;this.Bs=E;this.An();this.Bj([
0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},GX:function(E){if(E<0)E=-1;if(E===this.Gw)return;
this.Gw=E;this.An();},A$v:function(E){var B;if(E<0)E=0;if(E===this.O_)return;this.
O_=E;if(!this.N9){this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);}},Afr:function(
E){var B;if(E<1)E=1;if(E===this.GT)return;this.GT=E;while(!!this.Ad1());this.An(
);this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},JH:function(E){var B;if(E<0)E=0;
if(E===this.A0)return;var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(!this.N9){if(
E>this.A0){AE=[].concat(AE.slice(0,3),(this.O_+this.Bs)+this.Jx(E,3));AE=A.abP(AE
,(this.O_+this.Bs)+this.Jx(this.A0,3));}else{AE=A.abP(AE,(this.O_+this.Bs)+this.
Jx(E,3));AE=[].concat(AE.slice(0,3),(this.O_+this.Bs)+this.Jx(this.A0,3));}}else
while(!!this.Ad1());this.A0=E;this.An();this.Bj(AE);},Oi:function(E){var B;if(E===
this.Lt)return;this.Lt=E;while(!!this.Ad1());this.HG=null;this.OE=0;this.An();this.
Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},BkF:function(Hc){if(this.Auz)return null;
if((Hc<0)||(Hc>=this.A0))return null;if(!this.N9){if((Hc<this.Hw)||(Hc>this.Jz))
return null;var X=this.B$;while(Hc>this.Hw){X=X.Ai;Hc=Hc-1;}return X;}else{var Nj=
this.Hw;if(Nj<0)Nj=this.A0-(-Nj%this.A0);if(Nj>0)Nj=Nj%this.A0;var X=this.B$;while(
!!X){if((Nj%this.A0)===Hc)return X;X=X.Ai;Nj=Nj+1;}return null;}},ACg:function(Adk
,E$){var B;if(this.N9){(E$)?E$[1].call(E$[0],this):null;return;}var AKU=this.Bs;
var Bev=((((B=this.M)[3]-B[1])-this.Bs)-this.O_)-this.Jx(this.A0,3);var Br=0;if(
AKU>0)Br=-AKU;else if(Bev>0)Br=Bev;if((Br>0)&&(Br>-AKU))Br=-AKU;if(!Br){(E$)?E$[
1].call(E$[0],this):null;return;}if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;
this.BZ.QO=null;this.NU=null;}this.BZ=Adk;if(!this.BZ){this.Gi(this.Bs+Br);(E$)?
E$[1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HT(1);this.BZ.Q=[this
,this.AnX,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=this.Bs+Br;this.BZ.QO=[this,this.
Aqn];this.BZ.Afv(false);this.BZ.Aq(true);this.NU=E$;}},HN:function(Hc,Ado,Adk,E$
){var B;if((Hc<0)||(Hc>=this.A0))return;var Az=this.Arz(Hc,Hc);var Bf=this.M;var
L3=A.lb(Az,Bf);if((!Ado&&!((L3[0]>=L3[2])||(L3[1]>=L3[3])))||(Ado&&A.aaY(L3,Az))
){(E$)?E$[1].call(E$[0],this):null;return;}var Br=0;if(Az[3]>Bf[3])Br=Az[3]-Bf[3
];if(Br>(Az[1]-Bf[1]))Br=Az[1]-Bf[1];if(!!this.BZ){this.BZ.Aq(false);this.BZ.Q=null;
this.BZ.QO=null;this.NU=null;}this.BZ=Adk;if(!this.BZ){this.Gi(this.Bs-Br);(E$)?
E$[1].call(E$[0],this):null;}else{this.BZ.Aq(false);this.BZ.HT(1);this.BZ.Q=[this
,this.AnX,this.Gi];this.BZ.Cy=this.Bs;this.BZ.B5=this.Bs-Br;this.BZ.QO=[this,this.
Aqn];this.BZ.Afv(false);this.BZ.Aq(true);this.NU=E$;}},Bkx:function(){return BC;
},APy:function(){if((this.O_<=0)||this.N9)return BC;var AE=this.M;AE=A.abP(AE,AE[
1]+this.Bs);AE=[].concat(AE.slice(0,3),AE[1]+this.O_);return AE;},A7X:function(Fl
){if(((this.A0<=0)||(Fl[0]<this.M[0]))||(Fl[0]>=this.M[2]))return-1;Fl=A.abe(Fl,
this.M.slice(0,2));if(!this.N9){var Aa=(Fl[1]-this.Bs)-this.O_;if(Aa>0)Aa=this.AmB(
Aa,0);if((Aa<0)||(Aa>=this.A0))return-1;return Aa;}var Aa=Fl[1]-this.Bs;if(Aa>0)
Aa=this.AmB(Aa,0);if(Aa<0)Aa=this.AmB(Aa,0)-1;if(Aa<0)Aa=this.A0-(-Aa%this.A0);if(
Aa>0)Aa=Aa%this.A0;return Aa;},Arz:function(Kf,Mm){if(Kf<0)Kf=0;if(Mm>=this.A0)Mm=
this.A0-1;if(Kf>Mm)return BC;var AE=this.M;var Br=this.Bs;if(this.N9){var HI=this.
Jx(this.A0,3);if(Br<0)Br=HI-(-Br%HI);if(Br>0)Br=Br%HI;if(Br>0)Br=Br-HI;}else Br=
Br+this.O_;AE=[].concat(AE.slice(0,3),(AE[1]+Br)+this.Jx(Mm+1,0));AE=A.abP(AE,(AE[
1]+Br)+this.Jx(Kf,0));return AE;},Ab5:function(Kf,Mm){var B;if(Kf<0)Kf=0;if(Kf>Mm
)return;if(this.TE>this.TF){this.TE=Kf;this.TF=Mm;}else{if(Kf<this.TE)this.TE=Kf;
if(Mm>this.TF)this.TF=Mm;}var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(!this.N9){
AE=A.abP(AE,(this.O_+this.Bs)+this.Jx(Kf,0));AE=[].concat(AE.slice(0,3),(this.O_+
this.Bs)+this.Jx(Mm+1,0));}else if((this.Jx(this.A0-1,3)>=(AE[3]-AE[1]))&&((AE[3
]-AE[1])>0)){var Br=this.Bs;var HI=this.Jx(this.A0,3);if(Br<0)Br=HI-(-Br%HI);if(
Br>0)Br=Br%HI;if(Br>0)Br=Br-HI;AE=A.abP(AE,Br+this.Jx(Kf,0));AE=[].concat(AE.slice(
0,3),Br+this.Jx(Mm+1,0));}this.An();this.Bj(AE);},AnX:function(){return this.Bs;
},_Init:function(aArg){C.P._Init.call(this,aArg);this.__proto__=C.CO;this.H(Xx);
this.Lt=A.acg.Text;},_Mark:function(D){var B;C.P._Mark.call(this,D);if((B=this.HG
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.BZ)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ck)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Xe)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.NU)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Eq)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Hp)&&((B=B[0
])._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::VerticalList"};C.DC={HG:null
,BZ:null,Ck:null,NU:null,Hp:null,TF:-1,TE:0,Jz:-1,Hw:0,Ai6:8,OE:0,S9:0,Ac9:A.wf,
G9:-1,Bs:0,Gw:-1,Wz:24,A0:0,Lt:null,Auz:false,AVZ:function(IE,Ow,XE,Ty,Tz,Aiv,Pv
,RJ,LP,LN,LO){throw new Error(Vf);},Arl:function(IE,Aiv,Pv,RJ,LP,LN,LO){throw new
Error(Xy);},Ak_:function(IE,Ow,XE,Ty,Tz,Pv,RJ,LP,LN,LO){throw new Error(Aav);},DispatchEvent:
function(CP){var B;var result=null;if(((this.Gw>=0)&&(this.Gw<this.A0))&&!this.AW
){this.G9=this.Gw;this.Ck=(C.Ck.isPrototypeOf(B=A._NewObject(this.Lt,0))?B:null);
if(!!this.Ca)this.Ca.Ai=this.Ck;else this.B$=this.Ck;this.Ck.AJ=this.Ca;this.Ca=
this.Ck;this.Ck.Ab=this;this.Ac9=[this.S9,(B=this.M)[3]-B[1]];(B=this.Hp)?B[1].call(
B[0],this):null;var B2=(C.P.isPrototypeOf(B=this.Ck)?B:null);if(!!B2)result=B2.DispatchEvent(
CP);else result=this.Ck.G7(CP);if(!!this.Ck.AJ)this.Ck.AJ.Ai=null;else this.B$=null;
this.Ca=this.Ck.AJ;this.Ck.AJ=null;this.Ck.Ab=null;this.Ck=null;}if(!result)result=
C.P.DispatchEvent.call(this,CP);return result;},Aj:function(Ae){var B;if(!this.Lt
)return;this.Auz=true;var FY=this.AmB(0-this.Bs,1);var G4=this.AmB((((B=this.M)[
2]-B[0])-this.Bs)-1,2);var CC=G4-FY;if(CC<1)CC=1;var AiI=(CC/2)|0;var AiJ=(CC/3)|
0;if(!AiI)AiI=1;if(!AiJ)AiJ=1;if(FY<this.Hw){FY=FY-AiI;G4=G4+AiJ;}else if(G4>this.
Jz){FY=FY-AiJ;G4=G4+AiI;}else{FY=this.Hw;G4=this.Jz;}if(FY>=this.A0){FY=0;G4=-1;
}else if(G4<0){FY=0;G4=-1;}if(G4>=this.A0)G4=this.A0-1;if(FY<0)FY=0;var Ajl=this.
Hw;var Ajm=this.Jz;var Aqa=0;var Aqb=-1;if(FY>Ajl)Ajl=FY;if(G4<Ajm)Ajm=G4;if(Ajl<=
Ajm){while((this.Jz<G4)&&(this.Hw<Ajl)){this.Ad1();this.AzT();}while((this.Hw>FY
)&&(this.Jz>Ajm)){this.ABy();this.AzS();}}else{this.Jz=(this.Jz-this.Hw)+FY;this.
Hw=FY;Aqa=this.Hw;Aqb=this.Jz;}while(this.Hw<FY)this.Ad1();while(this.Jz>G4)this.
ABy();while(this.Hw>FY)this.AzS();while(this.Jz<G4)this.AzT();var Aa=this.B$;var
inx=this.Hw;var pos=[this.Bs+this.Jx(inx,0),0];var B0=(B=this.M)[2]-B[0];var Al_=
null;var BhM=(B=this.M)[3]-B[1];while(!!Aa){var IL=inx;var Ad2=((IL>=this.TE)&&(
IL<=this.TF))||((inx>=Aqa)&&(inx<=Aqb));var ApS=Aa.GetExtent();var Br=A.abe(pos,
ApS.slice(0,2));if(Ad2)this.S9=this.Wz;else this.S9=ApS[2]-ApS[0];var A3C=pos[0];
var A3D=pos[0]+this.S9;if(!A.aaX(Br,Cg))Aa.AnM(Br,true);if((Ad2&&(A3C<B0))&&(A3D>
0)){this.Ck=Aa;this.G9=IL;this.Ac9=[this.S9,BhM];(B=this.Hp)?B[1].call(B[0],this
):null;}Aa=Aa.Ai;inx+=1;pos=[pos[0]+this.S9,pos[1]];}inx=this.Hw;Aa=this.B$;pos=[
this.Bs+this.Jx(inx,0),0];while(!!Aa){var IL=inx;var Ad2=((IL>=this.TE)&&(IL<=this.
TF))||((inx>=Aqa)&&(inx<=Aqb));if(Ad2)this.S9=this.Wz;else this.S9=(B=Aa.GetExtent(
))[2]-B[0];var A3C=pos[0];var A3D=pos[0]+this.S9;if(Ad2&&!((A3C<B0)&&(A3D>0))){this.
Ck=Aa;this.G9=IL;this.Ac9=[this.S9,BhM];(B=this.Hp)?B[1].call(B[0],this):null;}if(
IL===this.Gw)Al_=Aa;Aa=Aa.Ai;inx+=1;pos=[pos[0]+this.S9,pos[1]];}this.TE=0;this.
TF=-1;this.Ck=null;this.G9=-1;this.Bb(Al_);this.Auz=false;},Q0:function(Ah,GD,aFilter
){return null;},Ars:function(Ah,aFilter){return null;},Ua:function(Ah,aFilter){return null;
},ADp:function(Ah,aFilter){return null;},De:function(aFilter){return BC;},N_:function(
KP,FV,LP,LN,LO){throw new Error(Xz);},AhZ:function(Ah,Kg){throw new Error(XA);},
ZY:function(Ah){throw new Error(Ts);},IA:function(Ah,Qz){throw new Error(Tt);},HU:
function(Ah){throw new Error(RF);},AMQ:function(Ah,Kg){throw new Error(Aaw);},J:
function(Ah,Qz){throw new Error(Tu);},Jx:function(Hc,A1P){return Hc*this.Wz;},AmB:
function(Fl,A1P){return(Fl/this.Wz)|0;},ABy:function(){var Aa=this.Ca;if(!Aa)return null;
if(Aa===this.AW)this.Bb(null);this.Jz=this.Jz-1;if(!!Aa.AJ)Aa.AJ.Ai=null;else this.
B$=null;this.Ca=Aa.AJ;Aa.AJ=null;Aa.Ab=null;Aa.Ey=null;if(this.OE<this.Ai6){if(!
!this.HG)this.HG.AJ=Aa;Aa.Ai=this.HG;this.HG=Aa;this.OE++;}return Aa;},AzT:function(
){var B;var Aa=this.HG;var AdM=this.Lt;var Ad5=++this.Jz;while(!!Aa&&(((B=Aa)?B.
__proto__:null)!==AdM))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!Aa.AJ)Aa.
AJ.Ai=Aa.Ai;if(this.HG===Aa)this.HG=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OE--;}else{
Aa=(C.Ck.isPrototypeOf(B=A._NewObject(AdM,0))?B:null);Aa.A1(0x1D);if(!!this.OE)this.
Ai6++;}this.S9=this.Wz;this.G9=Ad5;this.Ac9=[this.S9,(B=this.M)[3]-B[1]];this.Ck=
Aa;(B=this.Hp)?B[1].call(B[0],this):null;this.Ck=null;this.G9=-1;if(!!this.Ca)this.
Ca.Ai=Aa;Aa.Ab=this;Aa.AJ=this.Ca;this.Ca=Aa;if(!this.B$)this.B$=Aa;if(Ad5===this.
Gw)this.Bb(Aa);return Aa;},Ad1:function(){var Aa=this.B$;if(!Aa)return null;if(Aa===
this.AW)this.Bb(null);this.Hw=this.Hw+1;if(!!Aa.Ai)Aa.Ai.AJ=null;else this.Ca=null;
this.B$=Aa.Ai;Aa.Ai=null;Aa.Ab=null;Aa.Ey=null;if(this.OE<this.Ai6){if(!!this.HG
)this.HG.AJ=Aa;Aa.Ai=this.HG;this.HG=Aa;this.OE++;}return Aa;},AzS:function(){var
B;var Aa=this.HG;var AdM=this.Lt;var Nj=--this.Hw;while(!!Aa&&(((B=Aa)?B.__proto__:
null)!==AdM))Aa=Aa.Ai;if(!!Aa){if(!!Aa.Ai)Aa.Ai.AJ=Aa.AJ;if(!!Aa.AJ)Aa.AJ.Ai=Aa.
Ai;if(this.HG===Aa)this.HG=Aa.Ai;Aa.Ai=null;Aa.AJ=null;this.OE--;}else{Aa=(C.Ck.
isPrototypeOf(B=A._NewObject(AdM,0))?B:null);Aa.A1(0x1D);if(!!this.OE)this.Ai6++;
}this.S9=this.Wz;this.G9=Nj;this.Ac9=[this.S9,(B=this.M)[3]-B[1]];this.Ck=Aa;(B=
this.Hp)?B[1].call(B[0],this):null;this.Ck=null;this.G9=-1;if(!!this.B$)this.B$.
AJ=Aa;Aa.Ab=this;Aa.Ai=this.B$;this.B$=Aa;if(!this.Ca)this.Ca=Aa;if(Nj===this.Gw
)this.Bb(Aa);return Aa;},Aqn:function(G){var B;this.BZ.Q=null;this.BZ.QO=null;this.
BZ=null;(B=this.NU)?B[1].call(B[0],this):null;},Gi:function(E){var B;if(E===this.
Bs)return;this.Bs=E;this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},GX:function(
E){if(E<0)E=-1;if(E===this.Gw)return;this.Gw=E;this.An();},AFW:function(E){var B;
if(E<1)E=1;if(E===this.Wz)return;this.Wz=E;while(!!this.Ad1());this.An();this.Bj([
0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},JH:function(E){var B;if(E<0)E=0;if(E===this.
A0)return;var AE=[0,0,(B=this.M)[2]-B[0],B[3]-B[1]];if(E>this.A0){AE=[].concat(this.
Bs+this.Jx(this.A0,3),AE.slice(1,4));AE=A.abN(AE,this.Bs+this.Jx(E,3));}else{AE=
A.abN(AE,this.Bs+this.Jx(this.A0,3));AE=[].concat(this.Bs+this.Jx(E,3),AE.slice(
1,4));}this.A0=E;this.An();this.Bj(AE);},Oi:function(E){var B;if(E===this.Lt)return;
this.Lt=E;while(!!this.Ad1());this.HG=null;this.OE=0;this.An();this.Bj([0,0,(B=this.
M)[2]-B[0],B[3]-B[1]]);},BqA:function(Bzi,Bzj){if(!this.BZ)return;if(Bzi)this.Gi(
this.BZ.B5);var A5A=this.NU;this.BZ.Aq(false);this.BZ.Q=null;this.BZ.QO=null;this.
NU=null;this.BZ=null;if(Bzj)(A5A)?A5A[1].call(A5A[0],this):null;},Bk6:function(){
return!!this.BZ;},HN:function(Hc,Ado,Adk,E$){var B;if((Hc<0)||(Hc>=this.A0))return;
var Az=this.Arz(Hc,Hc);var Bf=this.M;var L3=A.lb(Az,Bf);if((!Ado&&!((L3[0]>=L3[2
])||(L3[1]>=L3[3])))||(Ado&&A.aaY(L3,Az))){(E$)?E$[1].call(E$[0],this):null;return;
}var Br=0;if(Az[2]>Bf[2])Br=Az[2]-Bf[2];if(Br>(Az[0]-Bf[0]))Br=Az[0]-Bf[0];if(!!
this.BZ){this.BZ.Aq(false);this.BZ.Q=null;this.BZ.QO=null;this.NU=null;}this.BZ=
Adk;if(!this.BZ){this.Gi(this.Bs-Br);(E$)?E$[1].call(E$[0],this):null;}else{this.
BZ.Aq(false);this.BZ.HT(1);this.BZ.Q=[this,this.AnX,this.Gi];this.BZ.Cy=this.Bs;
this.BZ.B5=this.Bs-Br;this.BZ.QO=[this,this.Aqn];this.BZ.Afv(false);this.BZ.Aq(true
);this.NU=E$;}},Arz:function(Kf,Mm){if(Kf<0)Kf=0;if(Mm>=this.A0)Mm=this.A0-1;if(
Kf>Mm)return BC;var AE=this.M;var Br=this.Bs;AE=A.abN(AE,(AE[0]+Br)+this.Jx(Mm+1
,0));AE=[].concat((AE[0]+Br)+this.Jx(Kf,0),AE.slice(1,4));return AE;},Ab5:function(
Kf,Mm){var B;if(Kf<0)Kf=0;if(Kf>Mm)return;if(this.TE>this.TF){this.TE=Kf;this.TF=
Mm;}else{if(Kf<this.TE)this.TE=Kf;if(Mm>this.TF)this.TF=Mm;}var AE=[0,0,(B=this.
M)[2]-B[0],B[3]-B[1]];AE=[].concat(this.Bs+this.Jx(Kf,0),AE.slice(1,4));AE=A.abN(
AE,this.Bs+this.Jx(Mm+1,0));this.An();this.Bj(AE);},AnX:function(){return this.Bs;
},_Init:function(aArg){C.P._Init.call(this,aArg);this.__proto__=C.DC;this.H(Xx);
this.Lt=A.acg.Text;},_Mark:function(D){var B;C.P._Mark.call(this,D);if((B=this.HG
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.BZ)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ck)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.NU)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Hp)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);},_className:"Core::HorizontalList"};C.Bn={AS$:null,AFm:null,AwG:null,D3:null,
Ly:null,BJ:null,ALP:0,Bq:0,IU:0,Bp:0,Oq:0,JC:0,DJ:A.wf,Oa:A.wf,H8:A.wf,Ax8:8,AfC:
0,A8P:1,Down:false,Y2:false,N3:false,A23:false,AAQ:0,Kx:function(C2,aClip,aOffset
,Cl,aBlend){},G7:function(CP){var B;var BQ=(C.AeA.isPrototypeOf(CP)?CP:null);var
D7=(C.Arn.isPrototypeOf(CP)?CP:null);var AK4=this.Y2;var Aa9;var VB;var ABT;var Ng;
var AAb;if(!BQ&&!D7)return null;Aa9=(!!BQ&&BQ.Down)&&!BQ.JC;VB=(!!BQ&&BQ.Down)&&(
BQ.JC>0);ABT=(!!BQ&&BQ.Down)&&(BQ.JC>this.AAQ);Ng=!!BQ&&!BQ.Down;AAb=!!D7;if(Aa9
)this.AAQ=((B=(BQ.N3?0:50))&0x80)?B|0xFFFFFF00:B&0xFF;if((((this.AfC&0x20)===0x20
)&&(this.Bq>0))&&(this.Bq<33554432)){var IK=(C.Avy.isPrototypeOf(CP)?CP:null);if(((
!!IK&&IK.Down)&&(IK.Ayo!==this))&&A.wa(this.GetExtent(),this.Ab.A8K(IK.L$))){this.
ALP=0x20;this.Bq=this.Bq|67108864;return null;}}if(Aa9){var Aqh=0;var AdH;this.Bq=
this.Bq|(1<<BQ.IU);for(AdH=this.Bq&4095;AdH>0;AdH=AdH>>1)if(!!(AdH&1))Aqh=Aqh+1;
if(Aqh===1)this.Bq=(this.Bq|16777216)|(4096<<BQ.IU);}if(Ng&&(this.Bq<16777216)){
var IO=this.Iv();var JQ=null;if(!!IO){var A5r=(!!this.AJ?this.AJ:this.Ab);var A2R=(
!!IO.JR?IO.JR.C4:null);JQ=IO.YE(A.abh(Aax,BQ.L$),BQ.IU,BQ.Oq,A2R,A5r,0x0);}if(!!
JQ){var O;for(O=0;O<10;O++)if(!!(this.Bq&(1<<O)))JQ.Ck.G7(A._NewObject(C.AeA,0).
InitializeDown(O,BQ.H8,BQ.Oq,Cg,true,BQ.L$));for(O=0;O<10;O++)if(!!(this.Bq&(1<<
O)))JQ.Ck.G7(A._NewObject(C.AeA,0).InitializeUp(O,BQ.H8,BQ.H8,0,BQ.Oq,Cg,false,BQ.
L$,BQ.L$));}}if(Ng)this.Bq=(this.Bq&~(1<<BQ.IU))|33554432;if(ABT&&(this.Bq<16777216
))this.Bq=this.Bq|67108864;if(Ng&&BQ.N3)this.Bq=this.Bq|67108864;if(Ng&&!(this.Bq&
4095))this.ALP=0x0;if(Ng&&!(this.Bq&16777215))this.Bq=0;if(VB&&(this.Bq>=67108864
)){var IO=this.Iv();if(!!IO)IO.AVl(null,null,this,this.ALP);}if((VB&&!!(this.Bq&
16777216))&&!!(this.Bq&33554432)){VB=false;Ng=true;}if(!!BQ&&!(this.Bq&(4096<<BQ.
IU)))return this;if(!!D7&&!(this.Bq&(4096<<D7.IU)))return this;if(Ng&&!(this.Bq&
16777216))return this;if(((Aa9||AAb)||VB)&&((this.Bq<16777216)||(this.Bq>=33554432
)))return this;if(Ng)this.Bq=this.Bq&3758100479;if(Ng&&!(this.Bq&16777215))this.
Bq=0;if(!!BQ){this.Down=Aa9||VB;this.Y2=this.AR4(BQ.H8);this.Oa=BQ.Oa;this.H8=BQ.
H8;this.DJ=Cg;this.JC=BQ.JC;this.Oq=BQ.Oq;this.N3=BQ.N3;this.IU=BQ.IU;this.Bp=BQ.
Bp;if(BQ.Down&&!BQ.JC)AK4=false;}if(!!D7){this.Down=true;this.Y2=this.AR4(D7.H8);
this.Oa=D7.Oa;this.H8=D7.H8;this.DJ=D7.DJ;this.JC=D7.JC;this.Oq=D7.Oq;this.IU=D7.
IU;this.N3=false;this.Bp=D7.Bp;}var A2X=this.Down;if(!!D7)(B=this.AS$)?B[1].call(
B[0],this):null;if((!!BQ&&this.Down)&&!this.JC)(B=this.BJ)?B[1].call(B[0],this):
null;if((!!BQ&&this.Down)&&(this.JC>0))(B=this.D3)?B[1].call(B[0],this):null;if((
this.Down&&this.Y2)&&!AK4){this.A23=true;(B=this.AwG)?B[1].call(B[0],this):null;
}if(this.A23&&(((A2X&&!this.Y2)&&AK4)||((!A2X&&this.Y2)&&AK4))){this.A23=false;(
B=this.AFm)?B[1].call(B[0],this):null;}if(!!BQ&&!A2X)(B=this.Ly)?B[1].call(B[0],
this):null;if(!!this.AfC){var Ad0=0x0;if(((((this.AfC&0x10)===0x10)&&!!BQ)&&BQ.Down
)&&(BQ.JC>=1000))Ad0=0x10;if((((this.AfC&0x1)===0x1)&&!!D7)&&((D7.L$[1]-D7.Ahn[1
])<=-this.Ax8))Ad0=0x1;if((((this.AfC&0x2)===0x2)&&!!D7)&&((D7.L$[1]-D7.Ahn[1])>=
this.Ax8))Ad0=0x2;if((((this.AfC&0x4)===0x4)&&!!D7)&&((D7.L$[0]-D7.Ahn[0])<=-this.
Ax8))Ad0=0x4;if((((this.AfC&0x8)===0x8)&&!!D7)&&((D7.L$[0]-D7.Ahn[0])>=this.Ax8)
)Ad0=0x8;if(!!Ad0){var IO=this.Iv();if(!!IO){this.ALP=Ad0;IO.AVl(null,this,this,
Ad0);}}}return this;},YE:function(Dd,BK,Ox,AaJ,Adr,Adq){var B;if(!!AaJ&&(AaJ!==this
))return null;if((Ox<1)||(Ox>this.A8P))return null;if(this.Bq>=33554432)return null;
if((this.Bq>=16777216)&&!(this.Bq&(4096<<BK)))return null;if(!!(Adq&this.AfC))return null;
if(this.BkJ()){var Az=A.lb(Dd,this.GetExtent());if(!((Az[0]>=Az[2])||(Az[1]>=Az[
3]))){var QC=A.aaI(Dd);var FA=Cg;if(QC[0]<Az[0])FA=[Az[0]-QC[0],FA[1]];if(QC[0]>=
Az[2])FA=[(Az[2]-QC[0])-1,FA[1]];if(QC[1]<Az[1])FA=[FA[0],Az[1]-QC[1]];if(QC[1]>=
Az[3])FA=[FA[0],(Az[3]-QC[1])-1];return A._NewObject(C.Avz,0).Initialize(this,FA
);}}else{var HH=A.abi(9,A.wf,null);var O;HH.Set(0,A.aaI(Dd));HH.Set(1,HH.Get(0));
HH.Set(2,HH.Get(0));HH.Set(3,HH.Get(0));HH.Set(4,HH.Get(0));HH.Set(1,[Dd[0],HH.Get(
1)[1]]);HH.Set(2,[HH.Get(2)[0],Dd[1]]);HH.Set(3,[Dd[2],HH.Get(3)[1]]);HH.Set(4,[
HH.Get(4)[0],Dd[3]]);HH.Set(5,Dd.slice(0,2));HH.Set(6,[Dd[2],Dd[1]]);HH.Set(7,[Dd[
0],Dd[3]]);HH.Set(8,Dd.slice(2,4));for(O=0;O<9;O=O+1)if(this.AR4(HH.Get(O)))return A.
_NewObject(C.Avz,0).Initialize(this,A.abe(HH.Get(O),HH.Get(0)));}return null;},BoP:
function(E){if(E<1)E=1;this.Ax8=E;},AF5:function(E){if(E<1)E=1;this.A8P=E;},Aq:function(
E){if(E)this.Ct(0x100000,0x0);else this.Ct(0x0,0x100000);},_Init:function(aArg){
C.ZW._Init.call(this,aArg);this.__proto__=C.Bn;this.U=0x10011B;},_Mark:function(
D){var B;C.ZW._Mark.call(this,D);if((B=this.AS$)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AFm)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AwG
)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.D3)&&((B=B[0])._cycle!=D)
)B._Mark(B._cycle=D);if((B=this.Ly)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.BJ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::SimpleTouchHandler"
};C.Ig={timer:null,ALq:null,AuM:null,AGF:null,ZG:null,S6:null,Bq:0,AJ3:0,AdK:5000
,AqB:0,AK3:A.wf,ApP:0,Agd:0,E2:0,AmM:0,Au0:0,ApO:0,Agc:0,E1:0,AmL:0,AmJ:0,Oa:A.wf
,A6_:A.wf,Gf:A.wf,Gs:A.wf,DJ:A.wf,Xg:A.wf,A7L:0.5,Ban:true,AHk:true,Z8:false,X3:
false,X4:false,Apx:false,AAQ:0,Kx:function(C2,aClip,aOffset,Cl,aBlend){},G7:function(
CP){var B;var BQ=(C.AeA.isPrototypeOf(CP)?CP:null);var D7=(C.Arn.isPrototypeOf(CP
)?CP:null);var IK=(C.Avy.isPrototypeOf(CP)?CP:null);var Aa9;var VB;var ABT;var Ng;
var AAb;Aa9=(!!BQ&&BQ.Down)&&!BQ.JC;VB=(!!BQ&&BQ.Down)&&(BQ.JC>0);ABT=(!!BQ&&BQ.
Down)&&(BQ.JC>this.AAQ);Ng=!!BQ&&!BQ.Down;AAb=!!D7;if(Aa9)this.AAQ=((B=(BQ.N3?0:
50))&0x80)?B|0xFFFFFF00:B&0xFF;if(Aa9){var Aqh=0;var AdH;this.Bq=this.Bq|(1<<BQ.
IU);for(AdH=this.Bq&4095;AdH>0;AdH=AdH>>1)if(!!(AdH&1))Aqh=Aqh+1;if(Aqh===1)this.
Bq=(this.Bq|16777216)|(4096<<BQ.IU);}if(Ng&&(this.Bq<16777216)){var IO=this.Iv();
var JQ=null;if(!!IO){var A5r=(!!this.AJ?this.AJ:this.Ab);var A2R=(!!IO.JR?IO.JR.
C4:null);JQ=IO.YE(A.abh(Aax,BQ.L$),BQ.IU,BQ.Oq,A2R,A5r,0x0);}if(!!JQ){var O;for(
O=0;O<10;O++)if(!!(this.Bq&(1<<O)))JQ.Ck.G7(A._NewObject(C.AeA,0).InitializeDown(
O,BQ.H8,BQ.Oq,Cg,true,BQ.L$));for(O=0;O<10;O++)if(!!(this.Bq&(1<<O)))JQ.Ck.G7(A.
_NewObject(C.AeA,0).InitializeUp(O,BQ.H8,BQ.H8,0,BQ.Oq,Cg,false,BQ.L$,BQ.L$));}}
if(Ng)this.Bq=(this.Bq&~(1<<BQ.IU))|33554432;if(ABT&&(this.Bq<16777216))this.Bq=
this.Bq|67108864;if(Ng&&BQ.N3)this.Bq=this.Bq|67108864;if(Ng&&!(this.Bq&16777215
))this.Bq=0;if(VB&&(this.Bq>=67108864)){var IO=this.Iv();if(!!IO)IO.AVl(null,null
,this,0x0);}if((VB&&!!(this.Bq&16777216))&&!!(this.Bq&33554432)){VB=false;Ng=true;
}if(!!BQ&&!(this.Bq&(4096<<BQ.IU)))return this;if(!!D7&&!(this.Bq&(4096<<D7.IU))
)return this;if(Ng&&!(this.Bq&16777216))return this;if(((Aa9||AAb)||VB)&&((this.
Bq<16777216)||(this.Bq>=33554432)))return this;if(Ng)this.Bq=this.Bq&3758100479;
if(Ng&&!(this.Bq&16777215))this.Bq=0;if(!!IK&&(IK.Ayo===this))return null;if((!!
IK&&IK.Down)&&(this.Apx||!this.Z8))return null;if((!!IK&&IK.Down)&&!A.wa(this.M,
this.Ab.A8K(IK.L$)))return null;if((!!IK&&!IK.Down)&&(!this.Apx||(this.AJ3!==IK.
IU)))return null;if((!BQ&&!D7)&&!IK)return null;if(!!BQ){this.Apx=Aa9||VB;this.AJ3=
BQ.IU;this.Oa=BQ.Oa;}if(!!D7)this.AJ3=D7.IU;if(!!IK){this.Apx=IK.Down;this.AJ3=IK.
IU;}if(!!IK&&IK.Down){this.A5s();this.E1=(((IK.Bp-this.AmJ)*0.001)*this.Agc)+this.
E1;this.E2=(((IK.Bp-this.Au0)*0.001)*this.Agd)+this.E2;if(this.X3)this.E1=0;if(this.
X4)this.E2=0;this.Agc=0;this.Agd=0;this.X3=false;this.X4=false;this.AK3=this.DJ;
this.AqB=IK.Bp;return this;}if(Aa9){this.A5s();this.E1=(((BQ.Bp-this.AmJ)*0.001)
*this.Agc)+this.E1;this.E2=(((BQ.Bp-this.Au0)*0.001)*this.Agd)+this.E2;if(this.X3||
!this.Z8)this.E1=0;if(this.X4||!this.Z8)this.E2=0;this.Agc=0;this.Agd=0;this.X3=
false;this.X4=false;if(!this.Z8){this.Z8=true;(B=this.S6)?B[1].call(B[0],this):null;(
B=this.ALq)?B[1].call(B[0],this):null;}this.AK3=this.DJ;this.AqB=BQ.Bp;}if(!!D7){
var He=A.abe(D7.H8,D7.Oa);var CE=this.DJ;if(this.AHk)CE=[this.AK3[0]+He[0],CE[1]
];CE=[CE[0],this.AK3[1]+He[1]];if(this.Ban){if(CE[0]<this.Gs[0])CE=[this.Gs[0]+(((
CE[0]-this.Gs[0])/2)|0),CE[1]];else if(CE[0]>this.Gf[0])CE=[this.Gf[0]+(((CE[0]-
this.Gf[0])/2)|0),CE[1]];if(CE[1]<this.Gs[1])CE=[CE[0],this.Gs[1]+(((CE[1]-this.
Gs[1])/2)|0)];else if(CE[1]>this.Gf[1])CE=[CE[0],this.Gf[1]+(((CE[1]-this.Gf[1])
/2)|0)];}else{if(CE[0]<this.Gs[0])CE=[this.Gs[0],CE[1]];else if(CE[0]>this.Gf[0]
)CE=[this.Gf[0],CE[1]];if(CE[1]<this.Gs[1])CE=[CE[0],this.Gs[1]];else if(CE[1]>this.
Gf[1])CE=[CE[0],this.Gf[1]];}if(!A.aaX(CE,this.DJ)){this.A6_=A.abe(CE,this.DJ);this.
DJ=CE;(B=this.AuM)?B[1].call(B[0],this):null;(B=this.AGF)?B[1].call(B[0],this):null;
}}if((!!IK&&!IK.Down)&&((IK.Bp-this.AqB)>=200)){this.E1=0;this.E2=0;}if(VB&&((BQ.
Bp-this.AqB)>=200)){this.E1=0;this.E2=0;}if(!!D7&&(D7.Bp>this.AqB)){var He=D7.DJ;
var Be0=1000/(D7.Bp-this.AqB);var Ai9=0;var Ai_;if(this.AHk)Ai9=He[0]*Be0;Ai_=He[
1]*Be0;if((Ai9*this.E1)<0)this.E1=0;if((Ai_*this.E2)<0)this.E2=0;this.E1=(this.E1+
Ai9)*0.5;this.E2=(this.E2+Ai_)*0.5;this.AqB=D7.Bp;}if(!Ng&&!IK)return this;if(!!
BQ&&BQ.N3){this.E1=0;this.E2=0;}if((this.DJ[0]<=this.Gs[0])||(this.DJ[0]>=this.Gf[
0]))this.E1=0;else if(!this.E1){var EV=this.DJ[0];var Fn=this.Gs[0];var EM=this.
Gf[0];if(EV<Fn)EM=this.Gs[0];else if(EV>EM)Fn=this.Gf[0];else if(this.Xg[0]<=1){
Fn=EV;EM=EV;}else{var AdO=(EM-EV)%this.Xg[0];EM=(EV-this.Xg[0])+AdO;Fn=EV+AdO;if(
EM<this.Gs[0])EM=this.Gs[0];if(Fn>this.Gf[0])Fn=this.Gf[0];}if((Fn-EV)<=(EV-EM))
EV=Fn;else EV=EM;if(EV!==this.DJ[0]){var Jw=EV-this.DJ[0];if(Jw>0)this.E1=Math.sqrt((
Jw*2)*this.AdK)+20;if(Jw<0)this.E1=-Math.sqrt((-Jw*2)*this.AdK)-20;this.Agc=(400-(
this.E1*this.E1))/(2*Jw);this.ApO=EV;}}else{var BDB=this.E1*this.E1;var Jw=BDB/(
2*this.AdK);var EV=this.DJ[0];if(this.E1>0)EV=EV+(Jw|0);if(this.E1<0)EV=EV-(Jw|0
);if(EV>this.Gf[0])EV=this.Gf[0];else if(EV<this.Gs[0])EV=this.Gs[0];var BhH=EV;
var Fn=this.Gs[0];var EM=this.Gf[0];if(EV<Fn)EM=this.Gs[0];else if(EV>EM)Fn=this.
Gf[0];else if(this.Xg[0]<=1){Fn=EV;EM=EV;}else{var AdO=(EM-EV)%this.Xg[0];EM=(EV-
this.Xg[0])+AdO;Fn=EV+AdO;if(EM<this.Gs[0])EM=this.Gs[0];if(Fn>this.Gf[0])Fn=this.
Gf[0];}if(this.E1>0){if(EM<=this.DJ[0])EV=Fn;else if((EV-EM)<(Fn-EV))EV=EM;else EV=
Fn;}else if(Fn>=this.DJ[0])EV=EM;else if((EV-EM)>(Fn-EV))EV=Fn;else EV=EM;if(EV!==
this.DJ[0]){Jw=EV-this.DJ[0];if(EV!==BhH){var Aju=EV-BhH;if(Aju>0)this.E1=this.E1+
Math.sqrt((Aju*2)*this.AdK);if(Aju<0)this.E1=this.E1-Math.sqrt((-Aju*2)*this.AdK
);}if(this.E1>0)this.E1=this.E1+20;if(this.E1<0)this.E1=this.E1-20;this.Agc=(400-(
this.E1*this.E1))/(2*Jw);this.ApO=EV;}else this.E1=0;}if((this.DJ[1]<=this.Gs[1]
)||(this.DJ[1]>=this.Gf[1]))this.E2=0;else if(!this.E2){var EW=this.DJ[1];var Fn=
this.Gs[1];var EM=this.Gf[1];if(EW<Fn)EM=this.Gs[1];else if(EW>EM)Fn=this.Gf[1];
else if(this.Xg[1]<=1){Fn=EW;EM=EW;}else{var AdO=(EM-EW)%this.Xg[1];EM=(EW-this.
Xg[1])+AdO;Fn=EW+AdO;if(EM<this.Gs[1])EM=this.Gs[1];if(Fn>this.Gf[1])Fn=this.Gf[
1];}if((Fn-EW)<=(EW-EM))EW=Fn;else EW=EM;if(EW!==this.DJ[1]){var Jw=EW-this.DJ[1
];if(Jw>0)this.E2=Math.sqrt((Jw*2)*this.AdK)+20;if(Jw<0)this.E2=-Math.sqrt((-Jw*
2)*this.AdK)-20;this.Agd=(400-(this.E2*this.E2))/(2*Jw);this.ApP=EW;}}else{var BDC=
this.E2*this.E2;var Jw=BDC/(2*this.AdK);var EW=this.DJ[1];if(this.E2>0)EW=EW+(Jw|
0);if(this.E2<0)EW=EW-(Jw|0);if(EW>this.Gf[1])EW=this.Gf[1];else if(EW<this.Gs[1
])EW=this.Gs[1];var BhI=EW;var Fn=this.Gs[1];var EM=this.Gf[1];if(EW<Fn)EM=this.
Gs[1];else if(EW>EM)Fn=this.Gf[1];else if(this.Xg[1]<=1){Fn=EW;EM=EW;}else{var AdO=(
EM-EW)%this.Xg[1];EM=(EW-this.Xg[1])+AdO;Fn=EW+AdO;if(EM<this.Gs[1])EM=this.Gs[1
];if(Fn>this.Gf[1])Fn=this.Gf[1];}if(this.E2>0){if(EM<=this.DJ[1])EW=Fn;else if((
EW-EM)<(Fn-EW))EW=EM;else EW=Fn;}else if(Fn>=this.DJ[1])EW=EM;else if((EW-EM)>(Fn-
EW))EW=Fn;else EW=EM;if(EW!==this.DJ[1]){Jw=EW-this.DJ[1];if(EW!==BhI){var Aju=EW-
BhI;if(Aju>0)this.E2=this.E2+Math.sqrt((Aju*2)*this.AdK);if(Aju<0)this.E2=this.E2-
Math.sqrt((-Aju*2)*this.AdK);}if(this.E2>0)this.E2=this.E2+20;if(this.E2<0)this.
E2=this.E2-20;this.Agd=(400-(this.E2*this.E2))/(2*Jw);this.ApP=EW;}else this.E2=
0;}if(!!BQ)this.AmJ=BQ.Bp;if(!!IK)this.AmJ=IK.Bp;this.Au0=this.AmJ;this.AmL=this.
DJ[0];this.AmM=this.DJ[1];this.BDD();return this;},YE:function(Dd,BK,Ox,AaJ,Adr,
Adq){var B;if(!!AaJ&&(AaJ!==this))return null;if(this.Bq>=33554432)return null;if((
this.Bq>=16777216)&&!(this.Bq&(4096<<BK)))return null;if(!this.AHk&&!!(Adq&0xC))
return null;var Az=A.lb(Dd,this.M);if(!((Az[0]>=Az[2])||(Az[1]>=Az[3]))){var QC=
A.aaI(Dd);var FA=Cg;if(QC[0]<Az[0])FA=[Az[0]-QC[0],FA[1]];if(QC[0]>=Az[2])FA=[(Az[
2]-QC[0])-1,FA[1]];if(QC[1]<Az[1])FA=[FA[0],Az[1]-QC[1]];if(QC[1]>=Az[3])FA=[FA[
0],(Az[3]-QC[1])-1];return A._NewObject(C.Avz,0).Initialize(this,FA);}return null;
},A5s:function(){if(!!this.timer){A.z9([this,this.My],this.timer,0);this.timer=null;
}},BDD:function(){this.timer=A._GetAutoObject(A.acl.AeE);A.zV([this,this.My],this.
timer,0);},My:function(G){var B;if(!this.timer)return;var Au5=(this.timer.Bp-this.
AmJ)*0.001;var Au6=(this.timer.Bp-this.Au0)*0.001;var BDO=Au5*Au5;var BDP=Au6*Au6;
var Ai9=(this.Agc*Au5)+this.E1;var Ai_=(this.Agd*Au6)+this.E2;var CE=[((((this.Agc
*0.5)*BDO)+(this.E1*Au5))+this.AmL)|0,((((this.Agd*0.5)*BDP)+(this.E2*Au6))+this.
AmM)|0];if(this.X3&&(Au5>=0.5)){CE=[this.ApO,CE[1]];this.E1=0;this.Agc=0;this.AmL=
CE[0];this.X3=false;}else if(this.X3){var LZ=1-Math.pow(1-(Au5/0.5),5);CE=[(this.
AmL+((this.ApO-this.AmL)*LZ))|0,CE[1]];}if(this.X4&&(Au6>=0.5)){CE=[CE[0],this.ApP
];this.E2=0;this.Agd=0;this.AmM=CE[1];this.X4=false;}else if(this.X4){var LZ=1-Math.
pow(1-(Au6/0.5),5);CE=[CE[0],(this.AmM+((this.ApP-this.AmM)*LZ))|0];}if(((this.E1>
0)&&(Ai9<0))||((this.E1<0)&&(Ai9>0))){Ai9=0;CE=[this.DJ[0],CE[1]];}if(((this.E2>
0)&&(Ai_<0))||((this.E2<0)&&(Ai_>0))){Ai_=0;CE=[CE[0],this.DJ[1]];}if(!this.X3&&(
CE[0]<this.Gs[0])){this.AmL=CE[0];this.ApO=this.Gs[0];this.AmJ=this.timer.Bp;this.
X3=true;}else if(!this.X3&&(CE[0]>this.Gf[0])){this.AmL=CE[0];this.ApO=this.Gf[0
];this.AmJ=this.timer.Bp;this.X3=true;}if(!this.X4&&(CE[1]<this.Gs[1])){this.AmM=
CE[1];this.ApP=this.Gs[1];this.Au0=this.timer.Bp;this.X4=true;}else if(!this.X4&&(
CE[1]>this.Gf[1])){this.AmM=CE[1];this.ApP=this.Gf[1];this.Au0=this.timer.Bp;this.
X4=true;}if(((!this.X3&&!!this.E1)&&(Ai9>-20))&&(Ai9<20)){CE=[this.ApO,CE[1]];this.
E1=0;this.Agc=0;this.AmL=CE[0];}if(((!this.X4&&!!this.E2)&&(Ai_>-20))&&(Ai_<20)){
CE=[CE[0],this.ApP];this.E2=0;this.Agd=0;this.AmM=CE[1];}if(!A.aaX(CE,this.DJ)){
this.A6_=A.abe(CE,this.DJ);this.DJ=CE;(B=this.AuM)?B[1].call(B[0],this):null;(B=
this.AGF)?B[1].call(B[0],this):null;}if(((!this.E1&&!this.E2)&&!this.X3)&&!this.
X4){this.A5s();this.Z8=false;(B=this.ZG)?B[1].call(B[0],this):null;}},AUu:function(
E){if(E[0]<0)E=[0,E[1]];if(E[1]<0)E=[E[0],0];this.Xg=E;},AT1:function(E){if(E<0)
E=0;if(E>1)E=1;if(E===this.A7L)return;this.A7L=E;if(E<(1e-007))E=1e-007;this.AdK=
E*10000;},_Init:function(aArg){C.Ex._Init.call(this,aArg);this.__proto__=C.Ig;this.
U=0x10011B;},_Mark:function(D){var B;C.Ex._Mark.call(this,D);if((B=this.timer)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ALq)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.AuM)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AGF
)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.ZG)&&((B=B[0])._cycle!=D)
)B._Mark(B._cycle=D);if((B=this.S6)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},
_className:"Core::SlideTouchHandler"};C.BI={Ai:null,Ly:null,BJ:null,D3:null,Aqw:
0,Bp:0,Bai:0,Filter:148,CS:0,Dz:0,Bw:true,Down:false,AcJ:false,MJ:false,Init:function(
aArg){var B;var C4=(C.P.isPrototypeOf(B=this.I)?B:null);if(!C4)throw new Error(AfY
);this.Ai=C4.AK7;C4.AK7=this;},G7:function(CP){var B;if(!!CP&&CP.Bk1(this.Filter
)){this.Down=CP.Down;this.CS=CP.CS;this.Dz=CP.Dz;this.Bp=CP.Bp;this.MJ=false;if(
CP.Down){this.Bai=this.Aqw;this.AcJ=this.Aqw>0;if(this.AcJ)(B=this.D3)?B[1].call(
B[0],this):null;else(B=this.BJ)?B[1].call(B[0],this):null;if(!this.MJ)this.Aqw=this.
Aqw+1;return!this.MJ;}if(!CP.Down){this.AcJ=this.Aqw>1;this.Bai=this.Aqw-1;this.
Aqw=0;(B=this.Ly)?B[1].call(B[0],this):null;return!this.MJ;}}return false;},_Init:
function(aArg){this.__proto__=C.BI;this.Init(aArg);A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ly)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.BJ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
D3)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Core::KeyPressHandler"
};C.Avz={Ck:null,AvB:0,DJ:A.wf,Initialize:function(Ah,aOffset){this.Ck=Ah;this.DJ=
aOffset;this.AvB=(aOffset[0]*aOffset[0])+(aOffset[1]*aOffset[1]);return this;},_Init:
function(aArg){this.__proto__=C.Avz;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ck)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Core::CursorHit"};C.A8W={Ai:null,C4:null,_Init:
function(aArg){this.__proto__=C.A8W;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.C4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Core::ModalContext"};C.Ar3={NW:null,extent:A.wg,Bf:A.wg,isEmpty:false,_Init:function(
aArg){this.__proto__=C.Ar3;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.NW)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Core::LayoutContext"};C.AEJ={Ajg:A.wf,Ajf:A.wf,_Init:function(aArg
){C.Ar3._Init.call(this,aArg);this.__proto__=C.AEJ;},_className:"Core::LayoutLineContext"
};C.AEK={ABp:A.wf,ABo:A.wf,Ajg:A.wf,Ajf:A.wf,_Init:function(aArg){C.Ar3._Init.call(
this,aArg);this.__proto__=C.AEK;},_className:"Core::LayoutQuadContext"};C.AOE={C4:
null,Ai:null,RU:null,R4:null,Mw:null,Aqs:null,_Init:function(aArg){this.__proto__=
C.AOE;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.C4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.RU)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.R4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Mw)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.Aqs)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Core::DialogContext"};C.AV4={FW:null,Ca:null,B$:null,Be8:false,
Bz9:function(){if(!this.FW)return;var PG=this.FW;this.FW.PB=null;this.FW=null;A.
pe([this,this.A4A],this);PG.A9l(this);},BB5:function(G){if(!!this.FW)return;if(!
this.B$)return;this.FW=this.B$;this.B$=this.B$.Ai;if(!!this.B$)this.B$.AJ=null;else
this.Ca=null;this.FW.Ai=null;this.Be8=true;this.FW.S6(this);this.Be8=false;},BCp:
function(G){A.pe([this,this.BB5],this);},BCo:function(G){A.pe([this,this.BCp],this
);},A4A:function(G){A.pe([this,this.BCo],this);},BiT:function(Jt){if(!Jt||!Jt.PB
)return;if(Jt.PB!==this)throw new Error(Aay);var Bic=false;if(this.FW===Jt){this.
FW=null;Bic=true;A.pe([this,this.A4A],this);}else{if(!!Jt.Ai)Jt.Ai.AJ=Jt.AJ;else
this.Ca=Jt.AJ;if(!!Jt.AJ)Jt.AJ.Ai=Jt.Ai;else this.B$=Jt.Ai;Jt.AJ=null;Jt.Ai=null;
}Jt.PB=null;if(Bic)Jt.A9k(this);},Baq:function(Jt,A2k){if(!Jt)return;if(!!Jt.PB)
throw new Error(XB);Jt.PB=this;if(A2k){Jt.Ai=this.B$;if(!!this.B$)this.B$.AJ=Jt;
else this.Ca=Jt;this.B$=Jt;}else{Jt.AJ=this.Ca;if(!!this.Ca)this.Ca.Ai=Jt;else this.
B$=Jt;this.Ca=Jt;}if(!this.FW)A.pe([this,this.A4A],this);},_Init:function(aArg){
this.__proto__=C.AV4;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){var B;if((B=this.FW)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ca)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.B$)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Core::TaskQueue"};C.Alm={PB:null,AJ:null,Ai:
null,A9l:function(At6){},A9k:function(At6){},S6:function(At6){this.Am5();},MI:function(
){if(!!this.PB&&(this.PB.FW===this))this.PB.Bz9();},Am5:function(){if(!!this.PB)
this.PB.BiT(this);},AR0:function(){return!!this.PB&&(this.PB.FW===this);},_Init:
function(aArg){this.__proto__=C.Alm;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.PB)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
D);},I:null,_cycle:0,_observers:null,_className:"Core::Task"};C.AV2={At:null,Au2:
null,S6:function(At6){this.Au2.At=this.At;A.we(this.Au2,0);A.pe([this,this.BB2],
this);},BB2:function(G){this.Au2.At=null;this.Au2=null;this.At=null;this.MI();},
_Init:function(aArg){C.Alm._Init.call(this,aArg);this.__proto__=C.AV2;},_Mark:function(
D){var B;C.Alm._Mark.call(this,D);if((B=this.At)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Au2)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Core::SystemEventTask"
};C.Ayn={_Init:function(){C.AV4._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AhY={resource:null,Ln:function(){this.resource=
null;},Init:function(aArg){this.resource=aArg;},_Init:function(aArg){this.__proto__=
C.AhY;this.Init(aArg);A.h7++;},_Done:function(){this.Ln();this.__proto__=null;A.
h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D)
)B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Core::Resource"
};C.Timer={MV:null,timer:null,Bp:0,Period:1000,V3:0,Bw:false,Ln:function(){var tmp=
this.timer;if(!!tmp)tmp.DestroyTimer();this.timer=null;},ALy:function(aBegin,aPeriod
){if(aBegin<0)aBegin=0;if(aPeriod<0)aPeriod=0;var tmp=this.timer;if(!tmp&&((aBegin>
0)||(aPeriod>0)))tmp=A.z8(this,this.Trigger);if(!!tmp){tmp.ResetTimer();tmp.StartTimer(
aBegin,aPeriod);}this.timer=tmp;},Qe:function(E){if(E<0)E=0;if(E===this.Period)return;
this.Period=E;if(this.Bw)this.ALy(this.V3,E);},W3:function(E){if(E<0)E=0;if(E===
this.V3)return;this.V3=E;if(this.Bw)this.ALy(E,this.Period);},Aq:function(E){if(
E===this.Bw)return;this.Bw=E;if(E)this.ALy(this.V3,this.Period);else this.ALy(0,
0);this.Bp=this.Av2();},Av2:function(){var ticksCount=0;ticksCount=((new Date).getTime(
)-A.v$)|0;return ticksCount;},Trigger:function(){var B;this.Bp=this.Av2();if(!this.
Period)this.Aq(false);(B=this.MV)?B[1].call(B[0],this):null;},Ayl:function(G){this.
Aq(false);},StartTimer:function(G){if(this.Bw)this.Aq(false);this.Aq(true);},_Init:
function(aArg){this.__proto__=C.Timer;A.h7++;},_Done:function(){this.Ln();this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.MV)&&((B=B[
0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
D);},I:null,_cycle:0,_observers:null,_className:"Core::Timer"};C.Bp={AVv:0,Awz:0
,Akf:0,GO:0,Hn:0,Year:0,BeD:function(Af$,A1N){if(A1N)switch(Af$){case 1:return A.
aci.Bk_;case 2:return A.aci.Bj1;case 3:return A.aci.Blr;case 4:return A.aci.Bix;
case 5:return A.aci.Blv;case 6:return A.aci.Blb;case 7:return A.aci.Bla;case 8:return A.
aci.Biz;case 9:return A.aci.Bqa;case 10:return A.aci.BlP;case 11:return A.aci.BlO;
case 12:return A.aci.Bjg;default:return A.jV;}else switch(Af$){case 1:return A.aci.
AED;case 2:return A.aci.ADm;case 3:return A.aci.AEP;case 4:return A.aci.ACm;case
5:return A.aci.AER;case 6:return A.aci.AEF;case 7:return A.aci.AEE;case 8:return A.
aci.ACt;case 9:return A.aci.AG_;case 10:return A.aci.AE4;case 11:return A.aci.AE2;
case 12:return A.aci.AC9;default:return A.jV;}},BeA:function(Bc4,A1N){if(A1N)switch(
Bc4){case 1:return A.aci.BlA;case 2:return A.aci.Brw;case 3:return A.aci.Bsd;case
4:return A.aci.Bri;case 5:return A.aci.Bke;case 6:return A.aci.Bp4;case 0:return A.
aci.Bq7;default:return A.jV;}else switch(Bc4){case 1:return A.aci.Blz;case 2:return A.
aci.Brv;case 3:return A.aci.Bsc;case 4:return A.aci.Brh;case 5:return A.aci.Bkd;
case 6:return A.aci.Bp3;case 0:return A.aci.Bq6;default:return A.jV;}},Bez:function(
){var result=0;{var d=new Date;result=Math.trunc(d.getTime()/1000-(d.getTimezoneOffset(
)*60));}return result;},J5:function(){var d=this.GO;var Ld=this.Hn;var Dj=this.Year-((
Ld<=2)?1:0);var AAc=(((Dj>=0)?Dj:Dj-399)/400)|0;var AmT=Dj-(AAc*400);var Vz=(((((
153*(Ld+((Ld>2)?-3:9)))+2)/5)|0)+d)-1;var ApL=(((AmT*365)+((AmT/4)|0))-((AmT/100
)|0))+Vz;var QE=((AAc*146097)+ApL)-719468;return(((QE*86400)+(this.Akf*3600))+(this.
Awz*60))+this.AVv;},AGo:function(E){var B;E+=62162035200;if(E<0)E=0;var VN=Math.
trunc(E/86400)|0;var AAc=(((VN>=0)?VN:VN-146096)/146097)|0;var ApL=VN-(AAc*146097
);var AmT=((((ApL-((ApL/1460)|0))+((ApL/36524)|0))-((ApL/146096)|0))/365)|0;var Dj=
AmT+(AAc*400);var Vz=ApL-(((365*AmT)+((AmT/4)|0))-((AmT/100)|0));var A3Z=(((5*Vz
)+2)/153)|0;var d=(Vz-((((153*A3Z)+2)/5)|0))+1;var Ld=A3Z+((A3Z<10)?3:-9);var BO=
Math.trunc(E/3600)%24|0;var O=Math.trunc(E/60)%60|0;var s=E%60|0;this.Year=Dj+((
Ld<=2)?1:0);this.UO(Ld);this.LB(d);this.An5(BO+((BO<0)?24:0));this.An8(O+((O<0)?
60:0));this.An$(s+((s<0)?60:0));},ZH:function(){if(this.Hn===2){if(!(this.Year%4
)&&(!!(this.Year%100)||!(this.Year%400)))return 29;else return 28;}else if((((this.
Hn===4)||(this.Hn===6))||(this.Hn===9))||(this.Hn===11))return 30;else return 31;
},Bm1:function(){var B;var Vz=this.Aco()-1;var Aum=(6+this.AwM())%7;var ApN=((371+
Aum)-Vz)%7;if(this.Hn===12){var d=this.GO;if((d===31)&&(Aum<3))return 0;if((d===
30)&&(Aum<2))return 0;if((d===29)&&(Aum<1))return 0;}if(ApN<=3)Vz+=ApN;else Vz-=(
7-ApN);if(Vz<0){var d=this.GO;var Ld=this.Hn;this.Year--;this.LB(31);this.UO(12);
Vz=this.Aco()-1;Aum=(6+this.AwM())%7;ApN=((371+Aum)-Vz)%7;if(ApN<=3)Vz+=ApN;else
Vz-=ApN;this.Year++;this.LB(d);this.UO(Ld);}return(Vz/7)|0;},Aco:function(){var B;
var d=this.GO;var Ld=this.Hn;var Dj=this.Year;var Agv=((!!!(Dj%4)&&(!!(Dj%100)||
!!!(Dj%400)))?1:0);switch(Ld){case 2:d+=31;break;case 3:d+=(59+Agv);break;case 4:
d+=(90+Agv);break;case 5:d+=(120+Agv);break;case 6:d+=(151+Agv);break;case 7:d+=(
181+Agv);break;case 8:d+=(212+Agv);break;case 9:d+=(243+Agv);break;case 10:d+=(273+
Agv);break;case 11:d+=(304+Agv);break;case 12:d+=(334+Agv);break;default:;}return d;
},AwM:function(){var B;var d=this.GO;var Ld=this.Hn+((this.Hn>2)?-2:10);var Dj=this.
Year-((this.Hn<=2)?1:0);var B6=(Dj/100)|0;Dj%=100;d+=((((((((26*Ld)-2)/10)|0)+Dj
)+((Dj/4)|0))+((B6/4)|0))-(2*B6));if(d>=0)return d%7;else return(7-(-d%7))%7;},An$:
function(E){if(E<0)E=0;if(E>59)E=59;this.AVv=E;},An8:function(E){if(E<0)E=0;if(E>
59)E=59;this.Awz=E;},An5:function(E){if(E<0)E=0;if(E>23)E=23;this.Akf=E;},LB:function(
E){if(E<1)E=1;if(E>31)E=31;this.GO=E;},UO:function(E){if(E<1)E=1;if(E>12)E=12;this.
Hn=E;},Format:function(IF){var result=A.jV;var inx=0;while(!!(IF.charCodeAt(inx)||
0))if((IF.charCodeAt(inx)||0)===0x25){var Aa2=1;inx=inx+1;if((IF.charCodeAt(inx)||
0)===0x23){inx=inx+1;Aa2=0;}switch(IF.charCodeAt(inx)||0){case 0x64:result=result+
A.abl(this.GO,2*Aa2,10);break;case 0x48:result=result+A.abl(this.Akf,2*Aa2,10);break;
case 0x49:if(!(this.Akf%12))result=result+Aaz;else result=result+A.abl(this.Akf%
12,2*Aa2,10);break;case 0x6D:result=result+A.abl(this.Hn,2*Aa2,10);break;case 0x4D:
result=result+A.abl(this.Awz,2*Aa2,10);break;case 0x70:if(this.Akf<12)result=result+
A.aci.Bii;else result=result+A.aci.Bpo;break;case 0x53:result=result+A.abl(this.
AVv,2*Aa2,10);break;case 0x77:result=result+A.abl(this.AwM(),Aa2,10);break;case 0x79:
result=result+A.abl(this.Year%100,2*Aa2,10);break;case 0x59:result=result+A.abl(
this.Year,4*Aa2,10);break;case 0x25:result=result+AaA;break;case 0x6A:result=result+
A.abl(this.Aco(),3*Aa2,10);break;case 0x57:result=result+A.abl(this.Bm1(),2*Aa2,
10);break;case 0x61:result=result+this.BeA(this.AwM(),true);break;case 0x41:result=
result+this.BeA(this.AwM(),false);break;case 0x62:result=result+this.BeD(this.Hn
,true);break;case 0x42:result=result+this.BeD(this.Hn,false);break;default:;}inx=
inx+1;}else{result=result+String.fromCharCode(IF.charCodeAt(inx)||0);inx=inx+1;}
return result;},Initialize2:function(Ads,Af$,Byp,ByH,ByX,Bzd){this.Year=Ads;this.
UO(Af$);this.LB(Byp);this.An5(ByH);this.An8(ByX);this.An$(Bzd);return this;},Initialize:
function(Aiw){this.AGo(Aiw);return this;},Bjl:function(Aiw){if(!Aiw)return A._NewObject(
C.Aow,0).Initialize(this.J5());return A._NewObject(C.Aow,0).Initialize(this.J5()-
Aiw.J5());},BqE:function(Azv){if(!Azv)return this;return A._NewObject(C.Bp,0).Initialize(
this.J5()-Azv.J5());},J:function(Azv){if(!Azv)return this;return A._NewObject(C.
Bp,0).Initialize(this.J5()+Azv.J5());},_Init:function(aArg){this.__proto__=C.Bp;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:
0,_observers:null,_className:"Core::Time"};C.Aow={AG7:0,AEU:0,AD8:0,Kv:0,J5:function(
){return(((this.Kv*86400)+(this.AD8*3600))+(this.AEU*60))+this.AG7;},AGo:function(
E){var ALM=1;this.Kv=Math.trunc(E/86400)|0;if(E<0){E=-E;ALM=-1;}this.AD8=ALM*(Math.
trunc(E/3600)%24|0);this.AEU=ALM*(Math.trunc(E/60)%60|0);this.AG7=ALM*(E%60|0);}
,Initialize2:function(Byq,ByI,ByY,Bzg){this.Kv=Byq;this.AD8=ByI;this.AEU=ByY;this.
AG7=Bzg;return this;},Initialize:function(Aiw){this.AGo(Aiw);return this;},_Init:
function(aArg){this.__proto__=C.Aow;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Core::TimeSpan"
};C.BaQ={At:null,PB:null,Trigger:function(Apg,A2k){var PG=A._NewObject(C.AV2,0);
PG.Au2=this;PG.At=Apg;this.PB.Baq(PG,A2k);},_Init:function(aArg){this.__proto__=
C.BaQ;this.PB=A._GetAutoObject(C.Ayn);A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.At)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.PB)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Core::SystemEvent"};C.BaR={JY:null,Event:null,ATa:null,AuF:function(G){var B;if(
!this.Event)return;this.JY=this.Event.At;(B=this.ATa)?B[1].call(B[0],this):null;
this.JY=null;},BnC:function(E){if(this.Event===E)return;if(!!this.Event)A.z9([this
,this.AuF],this.Event,0);this.Event=E;if(!!this.Event)A.zV([this,this.AuF],this.
Event,0);},_Init:function(aArg){this.__proto__=C.BaR;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
JY)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Event)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.ATa)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Core::SystemEventHandler"};C.BHR={Dw:0x1,BEy:0x2,BFI:0x4,BHG:0x8,Bw:0x10,If:0x20
,BFJ:0x40,BGl:0x80,BFE:0x100,BF0:0x200,BFs:0x400,BG1:0x800,Bl:0x1000,BHO:0x2000,
BGJ:0x4000,BGK:0x8000,AbJ:0x10000,BGI:0x20000,BHb:0x40000,BFj:0x80000,BGS:0x100000
,BFd:0x200000};C.P_={BG2:0x1,BG3:0x2,BEu:0x4,BEv:0x8,BEw:0x10,BEt:0x20};C.Ahl={None:
0,BHC:1,BER:2,BF6:3,BG6:4,BHD:5,BHE:6,BES:7,BET:8,BF8:9,BF7:10,BG8:11,BG7:12};C.
AvD={None:0,BHA:1,Left:2,BEP:3,Aab:4,A6E:5,BHB:6,Right:7,BEQ:8};C.KeyCode={NoKey:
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
343,ShiftHome:344,ShiftEnd:345,ShiftTab:346};C.BG4={BHX:0x1,BHU:0x2,BHV:0x4,BHW:
0x8,BF_:0x10,BFL:0x20};
C._Init=function(){C.AkE.__proto__=C.Ck;C.ZW.__proto__=C.Ck;C.Ex.__proto__=C.Ck;C.
P.__proto__=C.Ex;C.Root.__proto__=C.P;C.KeyEvent.__proto__=C.Event;C.ASh.__proto__=
C.Event;C.Avy.__proto__=C.Event;C.AeA.__proto__=C.Event;C.Arn.__proto__=C.Event;
C.Z.__proto__=C.Ex;C.CO.__proto__=C.P;C.DC.__proto__=C.P;C.Bn.__proto__=C.ZW;C.Ig.
__proto__=C.Ex;C.AEJ.__proto__=C.Ar3;C.AEK.__proto__=C.Ar3;C.AV2.__proto__=C.Alm;
};C._ReInit=function(){var B;if((B=C.Ayn._this))B._ReInit(),C.Ayn._ReInit.call(B
);};C.DK=function(D){var B;if((B=C.Ayn._this)&&(B._cycle!=D))B._Done(C.Ayn._this=
null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
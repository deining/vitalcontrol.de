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
);if(index.acl)throw new Error("The unit file 'Effects.js' included twice!");index.
acl=(function(){var A=index;var C={};
var Cg=[100,100];var BC="Trying to remove a fader from a task, which is actually running";
var E_="The fader doesn\'t belong to this task";var Ht="Trying to add a fader to a task, which is actually running";
var I6="The fader belongs already to a task";
C.E4={Nf:null,timer:null,QP:null,SZ:null,AhL:null,TD:0,Ajx:0,Vv:0,Pw:0,AAu:0.001,
QL:0,Ee:0,Dy:0,AOL:0.5,A6A:3,Ax0:3,Avi:0.5,Wd:3,AV$:0,AV_:0,J4:0,PQ:1000,P0:0,Wl:
0,Aia:0,Bw:false,Alk:false,AVj:false,AqL:false,AL8:false,Mv:function(G){var B;if(
!this.timer)return;if(!this.Ajx){if(this.AVj)this.Ajx=-1;else this.Ajx=1;this.TD=
this.Ajx;this.Dy=this.timer.Bp;this.Ee=0;this.QL=-1;}var KR;if((this.Ajx>0)&&(this.
TD>0))KR=this.BC$();else if((this.Ajx<0)&&(this.TD<0))KR=this.BDc();else if(this.
Ajx>0)KR=this.BDa();else KR=this.BDb();if(KR){this.Aq(false);(B=this.QP)?B[1].call(
B[0],this):null;(B=this.SZ)?B[1].call(B[0],this):null;}},ALD:function(AN){var B;
if(!this.Nf&&(((this.Aia===19)||(this.Aia===20))||(this.Aia===21))){var AKe=this.
A6A+1;var BAt=Math.sqrt(this.AOL);var R7=0.5;var O;this.Nf=A._NewObject(C.AHy,0);
this.Nf.PF.Set(0,1);this.Nf.AlT.Set(0,1);for(O=1;O<AKe;O=O+1){this.Nf.PF.Set(O,this.
Nf.PF.Get(O-1)*BAt);this.Nf.AlT.Set(O,this.Nf.AlT.Get(O-1)*this.AOL);R7=R7+this.
Nf.PF.Get(O);}var BBo=1/R7;this.Nf.PF.Set(0,0.5);R7=0;for(O=0;O<AKe;O=O+1){this.
Nf.PF.Set(O,this.Nf.PF.Get(O)*BBo);R7=R7+this.Nf.PF.Get(O);}this.Nf.PF.Set(AKe,this.
Nf.PF.Get(AKe)+(1-R7));}if(this.Alk){if(AN<0.5)AN=AN*2;else AN=2-(AN*2);}switch(
this.Aia){case 1:AN=Math.pow(AN,this.Wd);break;case 2:{AN=1-AN;AN=1-Math.pow(AN,
this.Wd);}break;case 3:{AN=AN*2;if(AN<1)AN=Math.pow(AN,this.Wd)/2;else{AN=2-AN;AN=(
2-Math.pow(AN,this.Wd))*0.5;}}break;case 4:AN=(Math.pow(2.718,this.Wd*AN)-1)/(Math.
pow(2.718,this.Wd)-1);break;case 5:{AN=1-AN;AN=1-((Math.pow(2.718,this.Wd*AN)-1)
/(Math.pow(2.718,this.Wd)-1));}break;case 6:{AN=AN*2;if(AN<1)AN=((Math.pow(2.718
,this.Wd*AN)-1)/(Math.pow(2.718,this.Wd)-1))/2;else{AN=2-AN;AN=(2-((Math.pow(2.718
,this.Wd*AN)-1)/(Math.pow(2.718,this.Wd)-1)))*0.5;}}break;case 7:AN=1-Math.cos((
AN*90)*A.k$);break;case 8:AN=Math.sin((AN*90)*A.k$);break;case 9:{AN=AN*2;if(AN<
1){AN=1-Math.cos((AN*90)*A.k$);AN=AN*0.5;}else{AN=2-AN;AN=1-Math.cos((AN*90)*A.k$
);AN=(2-AN)*0.5;}}break;case 10:AN=1-Math.sqrt(1-(AN*AN));break;case 11:{AN=1-AN;
AN=Math.sqrt(1-(AN*AN));}break;case 12:{AN=AN*2;if(AN<1){AN=1-Math.sqrt(1-(AN*AN
));AN=AN*0.5;}else{AN=2-AN;AN=1-Math.sqrt(1-(AN*AN));AN=(2-AN)*0.5;}}break;case 13:
AN=((AN*AN)*AN)-((AN*this.Avi)*Math.sin((AN*180)*A.k$));break;case 14:{AN=1-AN;AN=((
AN*AN)*AN)-((AN*this.Avi)*Math.sin((AN*180)*A.k$));AN=1-AN;}break;case 15:{AN=AN
*2;if(AN<1){AN=((AN*AN)*AN)-((AN*this.Avi)*Math.sin((AN*180)*A.k$));AN=AN*0.5;}else{
AN=2-AN;AN=((AN*AN)*AN)-((AN*this.Avi)*Math.sin((AN*180)*A.k$));AN=(2-AN)*0.5;}}
break;case 16:AN=((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.Ax0)))*A.k$);break;case
17:{AN=1-AN;AN=1-(((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.Ax0)))*A.k$));}break;
case 18:{AN=AN*2;if(AN<1){AN=((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.Ax0)))*A.
k$);AN=AN*0.5;}else{AN=2-AN;AN=((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.Ax0)))*
A.k$);AN=(2-AN)*0.5;}}break;case 19:{var BD=this.Nf;var O=0;var GJ=0;var Lg=BD.PF.
Get(0);var D$=1-AN;while(D$>Lg){O=O+1;GJ=Lg;Lg=Lg+BD.PF.Get(O);}AN=(D$-GJ)/(Lg-GJ
);if(!O)AN=1-(AN*AN);else{AN=(2*AN)-1;AN=BD.AlT.Get(O)*(1-(AN*AN));}}break;case 20:{
var BD=this.Nf;var O=0;var GJ=0;var Lg=BD.PF.Get(0);while(AN>Lg){O=O+1;GJ=Lg;Lg=
Lg+BD.PF.Get(O);}AN=(AN-GJ)/(Lg-GJ);if(!O)AN=AN*AN;else{AN=(2*AN)-1;AN=1-(BD.AlT.
Get(O)*(1-(AN*AN)));}}break;case 21:{var BD=this.Nf;var O=0;var GJ=0;var Lg=BD.PF.
Get(0);var LZ=AN*2;var D$=LZ-1;if(LZ<1)D$=-D$;while(D$>Lg){O=O+1;GJ=Lg;Lg=Lg+BD.
PF.Get(O);}D$=(D$-GJ)/(Lg-GJ);if(!O)D$=D$*D$;else{D$=(2*D$)-1;D$=1-(BD.AlT.Get(O
)*(1-(D$*D$)));}if(LZ<1)AN=0.5*(1-D$);else AN=0.5*(1+D$);}break;default:if(this.
AqL){var LZ=AN;var AAV=1-LZ;AN=((AAV*LZ)*(this.Pw+1))+(LZ*LZ);}else if(this.AL8){
var LZ=AN;var AAV=1-LZ;var Bed=LZ*LZ;var BBF=AAV*AAV;AN=(((BBF*LZ)*(this.Pw+1))+((
AAV*Bed)*(this.Vv+2)))+(Bed*LZ);}}this.Avn(AN);(B=this.AhL)?B[1].call(B[0],this):
null;},BDc:function(){var Av=(this.timer.Bp-this.Dy)|0;if(Av<0)Av=-Av;var LV=this.
Wl;var OJ=this.Wl+this.PQ;var Hi=this.P0+this.PQ;var KR=false;var Ef=this.QL;if(
!this.Ee&&(Av>=OJ)){this.Ee=1;Av=Av-OJ;this.Dy=this.Dy+OJ;}if((this.Ee>0)&&(Av>=
Hi)){var Im=(Av/Hi)|0;this.Ee=this.Ee+Im;Av=Av-(Im*Hi);this.Dy=this.Dy+(Im*Hi);}
if((this.Ee>2)&&!this.J4)this.Ee=1;if(this.Ee>0)LV=this.P0;if((this.Ee>=this.J4)&&(
this.J4>0)){KR=true;Ef=0;}else if(Av>=LV)Ef=1-((Av-LV)*this.AAu);else if(Ef>=0)Ef=
0;if(Ef!==this.QL){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.QL){this.QL=Ef;this.ALD(
Ef);}return KR;},BDb:function(){var Av=(this.Dy-this.timer.Bp)|0;var LV=this.Wl;
var OJ=this.Wl+this.PQ;var Hi=this.P0+this.PQ;var KR=false;var Ef=this.QL;if((this.
Ee>1)&&(Av<0)){var Im=(((-Av+Hi)-1)/Hi)|0;if((this.Ee-Im)<=0)Im=this.Ee-1;this.Ee=
this.Ee-Im;Av=Av+(Im*Hi);this.Dy=this.Dy+(Im*Hi);}if(((this.Ee===1)&&(Av<0))&&(this.
J4>0)){this.Ee=0;Av=Av+OJ;this.Dy=this.Dy+OJ;}if(((this.Ee===1)&&(Av<0))&&!this.
J4){var Im=(((-Av+Hi)-1)/Hi)|0;Av=Av+(Im*Hi);this.Dy=this.Dy+(Im*Hi);}if(this.Ee>
0)LV=this.P0;if(Av<0){KR=true;Ef=1;}else if(Av>=LV)Ef=1-((Av-LV)*this.AAu);else if(
Ef>=0)Ef=1;if(Ef!==this.QL){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.QL){this.QL=
Ef;this.ALD(Ef);}return KR;},BDa:function(){var Av=(this.Dy-this.timer.Bp)|0;var
LV=this.Wl;var OJ=this.Wl+this.PQ;var Hi=this.P0+this.PQ;var KR=false;var Ef=this.
QL;if((this.Ee>1)&&(Av<0)){var Im=(((-Av+Hi)-1)/Hi)|0;if((this.Ee-Im)<=0)Im=this.
Ee-1;this.Ee=this.Ee-Im;Av=Av+(Im*Hi);this.Dy=this.Dy+(Im*Hi);}if(((this.Ee===1)&&(
Av<0))&&(this.J4>0)){this.Ee=0;Av=Av+OJ;this.Dy=this.Dy+OJ;}if(((this.Ee===1)&&(
Av<0))&&!this.J4){var Im=(((-Av+Hi)-1)/Hi)|0;Av=Av+(Im*Hi);this.Dy=this.Dy+(Im*Hi
);}if(this.Ee>0)LV=this.P0;if(Av<0){KR=true;Ef=0;}else if(Av>=LV)Ef=(Av-LV)*this.
AAu;else if(Ef>=0)Ef=0;if(Ef!==this.QL){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.
QL){this.QL=Ef;this.ALD(Ef);}return KR;},BC$:function(){var Av=(this.timer.Bp-this.
Dy)|0;if(Av<0)Av=-Av;var LV=this.Wl;var OJ=this.Wl+this.PQ;var Hi=this.P0+this.PQ;
var KR=false;var Ef=this.QL;if(!this.Ee&&(Av>=OJ)){this.Ee=1;Av=Av-OJ;this.Dy=this.
Dy+OJ;}if((this.Ee>0)&&(Av>=Hi)){var Im=(Av/Hi)|0;this.Ee=this.Ee+Im;Av=Av-(Im*Hi
);this.Dy=this.Dy+(Im*Hi);}if((this.Ee>2)&&!this.J4)this.Ee=1;if(this.Ee>0)LV=this.
P0;if((this.Ee>=this.J4)&&(this.J4>0)){KR=true;Ef=1;}else if(Av>=LV)Ef=(Av-LV)*this.
AAu;else if(Ef>=0)Ef=1;if(Ef!==this.QL){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.
QL){this.QL=Ef;this.ALD(Ef);}return KR;},Aft:function(E){if(this.AVj===E)return;
this.AVj=E;if(!this.Bw||!this.Ajx)return;if(E)this.TD=-1;else this.TD=1;this.Dy=(
this.timer.Av0()*2)-this.Dy;},AFJ:function(E){if(E<0)E=0;if(E>1)E=1;this.AOL=E;}
,AFA:function(E){if(E<1)E=1;if(E>10)E=10;this.A6A=E;this.Nf=null;},AF$:function(
E){if(E<1)E=1;if(E>10)E=10;this.Ax0=E;},AFt:function(E){if(E<0)E=0;if(E>10)E=10;
this.Avi=E;},Axg:function(E){if(E<1)E=1;if(E>100)E=100;this.Wd=E;},AGq:function(
E){if(this.AV$===E)return;this.AV$=E;if(this.Aia===26){this.Vv=E;this.AqL=(this.
Pw===this.Vv)&&!!this.Pw;this.AL8=!this.AqL&&(this.Pw!==this.Vv);}},AGp:function(
E){if(this.AV_===E)return;this.AV_=E;if(this.Aia===26){this.Pw=E;this.AqL=(this.
Pw===this.Vv)&&!!this.Pw;this.AL8=!this.AqL&&(this.Pw!==this.Vv);}},W2:function(
E){if(this.Aia===E)return;this.Aia=E;this.Nf=null;switch(E){case 24:{this.Pw=-1.1;
this.Vv=1.1;}break;case 22:{this.Pw=-1;this.Vv=-2;}break;case 23:{this.Pw=2;this.
Vv=1;}break;case 25:{this.Pw=1.1;this.Vv=-1.1;}break;case 0:{this.Pw=0;this.Vv=0;
}break;default:{this.Pw=this.AV_;this.Vv=this.AV$;}}this.AqL=(this.Pw===this.Vv)&&
!!this.Pw;this.AL8=!this.AqL&&(this.Pw!==this.Vv);},HS:function(E){if(E<0)E=0;this.
J4=E;},Fu:function(E){if(E<15)E=15;this.PQ=E;this.AAu=1/E;},UM:function(E){if(E<
0)E=0;this.P0=E;},AkY:function(E){if(E<0)E=0;this.Wl=E;},Aq:function(E){if(this.
Bw===E)return;this.Bw=E;if(!E&&!!this.timer){A.z9([this,this.Mv],this.timer,0);this.
timer=null;}if(E){this.timer=A._GetAutoObject(C.AeC);A.zV([this,this.Mv],this.timer
,0);this.Ajx=0;A.pe([this,this.Mv],this);}},Avn:function(AaJ){},Aoo:function(G){
this.Aq(false);},Aom:function(G){if(this.Bw)this.Aq(false);this.Aq(true);},_Init:
function(aArg){this.__proto__=C.E4;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Nf)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.QP)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.SZ)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AhL)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Effects::Effect"};C.Gp={Q:null,A4:0,B5:255,Cy:0,Avn:function(AaJ
){var F;this.A4=this.Cy+(Math.round((this.B5-this.Cy)*AaJ)|0);if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.A4));},_Init:function(aArg){C.E4._Init.call(this,aArg);this.
__proto__=C.Gp;},_Mark:function(D){var B;C.E4._Mark.call(this,D);if((B=this.Q)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Effects::Int32Effect"};C.AGL={
Q:null,A4:A.wf,B5:Cg,Cy:A.wf,Avn:function(AaJ){var F;var Es=this.Cy[0];var Dj=this.
Cy[1];Es=Es+(Math.round((this.B5[0]-Es)*AaJ)|0);Dj=Dj+(Math.round((this.B5[1]-Dj
)*AaJ)|0);this.A4=[Es,Dj];if(!!this.Q)(F=this.Q,F[2].call(F[0],this.A4));},_Init:
function(aArg){C.E4._Init.call(this,aArg);this.__proto__=C.AGL;},_Mark:function(
D){var B;C.E4._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);},_className:"Effects::PointEffect"};C.AN4={Q:null,A4:0,B5:0xFFFFFFFF,Cy:0,Avn:
function(AaJ){var F;var PD=this.Cy&0xFF;var AaU=(this.Cy>>8)&0xFF;var AlZ=(this.
Cy>>16)&0xFF;var AlS=(this.Cy>>24)&0xFF;PD=PD+((((this.B5&0xFF)-PD)*AaJ)|0);AaU=
AaU+(((((this.B5>>8)&0xFF)-AaU)*AaJ)|0);AlZ=AlZ+(((((this.B5>>16)&0xFF)-AlZ)*AaJ
)|0);AlS=AlS+(((((this.B5>>24)&0xFF)-AlS)*AaJ)|0);if(PD<0)PD=0;if(PD>255)PD=255;
if(AaU<0)AaU=0;if(AaU>255)AaU=255;if(AlZ<0)AlZ=0;if(AlZ>255)AlZ=255;if(AlS<0)AlS=
0;if(AlS>255)AlS=255;this.A4=(PD&0xFF)|((AaU&0xFF)<<8)|((AlZ&0xFF)<<16)|((AlS&0xFF
)<<24);if(!!this.Q)(F=this.Q,F[2].call(F[0],this.A4));},_Init:function(aArg){C.E4.
_Init.call(this,aArg);this.__proto__=C.AN4;},_Mark:function(D){var B;C.E4._Mark.
call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:
"Effects::ColorEffect"};C.Nn={A4:0,B5:1,Cy:0,Avn:function(AaJ){this.A4=this.Cy+((
this.B5-this.Cy)*AaJ);},_Init:function(aArg){C.E4._Init.call(this,aArg);this.__proto__=
C.Nn;},_className:"Effects::FloatEffect"};C.T6={timer:null,Q:null,Ee:0,Dy:0,J4:0
,PQ:1000,P0:1000,Wl:0,Bw:false,Cy:false,B5:true,Mv:function(G){var F;if(!this.timer
)return;if(this.Ee<0){this.Dy=this.timer.Bp;this.Ee=0;}var Av=(this.timer.Bp-this.
Dy)|0;var OJ=this.Wl+this.PQ;var Hi=this.P0+this.PQ;var LV=this.Wl;var Jv=this.Ee;
if(!Jv&&(Av>=OJ)){Jv=1;Av=Av-OJ;}if((Jv>0)&&(Av>=Hi)){var Im=(Av/Hi)|0;Av=Av-(Im
*Hi);Jv=Jv+Im;}if((Jv>2)&&!this.J4)Jv=1;if(Jv!==this.Ee){this.Dy=this.timer.Bp-(((
B=Av)<0)?B+0x100000000:B);this.Ee=Jv;}if(Jv>0)LV=this.P0;var KR=(Jv>=this.J4)&&(
this.J4>0);if(!!this.Q){if(!KR&&(Av>=LV))(F=this.Q,F[2].call(F[0],this.Cy));if(KR||((
Av<LV)&&(Jv>0)))(F=this.Q,F[2].call(F[0],this.B5));}if(KR)this.Aq(false);},HS:function(
E){if(E<0)E=0;this.J4=E;},Fu:function(E){if(E<100)E=100;this.PQ=E;},UM:function(
E){if(E<0)E=0;this.P0=E;},AkY:function(E){if(E<0)E=0;this.Wl=E;},Aq:function(E){
if(this.Bw===E)return;this.Bw=E;if(!E&&!!this.timer){A.z9([this,this.Mv],this.timer
,0);this.timer=null;}if(E){this.timer=A._GetAutoObject(C.AeC);A.zV([this,this.Mv
],this.timer,0);this.Ee=-1;}},Aoo:function(G){this.Aq(false);},Aom:function(G){if(
this.Bw)this.Aq(false);this.Aq(true);},_Init:function(aArg){this.__proto__=C.T6;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Effects::BoolEffect"};
C.MI={PG:null,AJ:null,Ai:null,Ab:null,P:null,ALf:null,A4c:null,AkN:null,Dw:true,
Bw:true,Ac6:true,AjJ:false,AjT:true,ZX:true,Rp:true,MF:function(){if(!!this.PG)this.
PG.MF();},Awo:function(){return true;},ZE:function(){},S7:function(){this.MF();}
,_Init:function(aArg){this.__proto__=C.MI;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.PG)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ab)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.P)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ALf)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A4c)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AkN)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Effects::Fader"};C.Atv={AsX:A.wf,M_:false,Awo:function(){return this.M_;},ZE:function(
){if(!this.Dw&&!!this.P.Ab)this.P.Y(false);if((!this.Dw&&this.Rp)&&!!this.P.Ab)this.
P.Ab.HT(this.P);if(!this.Bw)this.P.Aq(false);},S7:function(){if(this.Bw)this.P.Aq(
true);if((this.Dw||this.AjJ)&&!this.P.Ab){this.P.Y(false);this.Ab.J(this.P,0);}if(
this.Dw&&this.ZX)this.P.Ab.ZW(this.P);if(this.Dw&&this.AjT)this.P.Ab.Bb(this.P);
if(this.Dw&&!this.Ac6)this.P.H(A.abJ(this.P.M,this.AsX));if(this.Dw){this.P.C1(255
);this.P.Y(true);}if(!this.Dw&&(this.Ab.AW===this.P))this.Ab.Bb(null);this.M_=true;
this.MF();},_Init:function(aArg){C.MI._Init.call(this,aArg);this.__proto__=C.Atv;
},_className:"Effects::VisibilityFader"};C.AxW={E4:null,M_:false,AqO:false,Awo:function(
){return this.M_;},ZE:function(){if(this.Dw)this.P.C1(this.E4.B5);if(!this.Dw&&!
this.P.G_)this.P.Y(false);if((!this.Dw&&this.Rp)&&!!this.P.Ab)this.P.Ab.HT(this.
P);if(!this.Bw)this.P.Aq(false);},S7:function(){var B;if(this.Ac6){if(this.P.Ft(
)&&!!this.P.Ab)this.E4.Cy=this.P.G_;else this.E4.Cy=0;}var AAx=((!this.P.Ab||!this.
P.G_)||!this.P.Ft())||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[
0]>=B[2])||(B[1]>=B[3]));var AAy=((!this.Dw&&((!this.P.Ab||!this.P.Ft())||this.Rp
))||!this.E4.B5)||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=
B[2])||(B[1]>=B[3]));if(AAx&&AAy){this.E4.Cy=0;this.E4.B5=0;}this.AqO=this.P.ATf(
);if(this.Bw)this.P.Aq(true);if((this.Dw||this.AjJ)&&!this.P.Ab){this.P.Y(false);
this.Ab.J(this.P,0);}if(this.Dw&&this.ZX)this.P.Ab.ZW(this.P);if(this.Dw&&this.AjT
)this.P.Ab.Bb(this.P);if(!this.Dw&&(this.Ab.AW===this.P))this.Ab.Bb(null);if(this.
Dw&&!this.P.Ft()){this.P.C1(this.E4.Cy);this.P.Y(true);}if(!this.Dw&&((!this.P.Ab||
!this.P.Ft())||!this.P.G_)){this.M_=true;this.MF();return;}if(!this.Dw&&(this.E4.
Cy===this.E4.B5))this.P.C1(this.E4.Cy);if(this.P.G_===this.E4.B5){this.M_=true;this.
MF();return;}if(this.E4.Cy===this.E4.B5){this.M_=true;this.MF();return;}if(!this.
E4.J4)this.E4.HS(1);this.E4.Q=[B=this.P,B.AwU,B.A1i];this.E4.Aft(false);this.E4.
Alk=false;this.E4.SZ=[this,this.Ajb];this.E4.AhL=null;this.E4.Aq(true);},Ajb:function(
G){this.M_=true;this.MF();},_Init:function(aArg){C.MI._Init.call(this,aArg);C.Gp.
_Init.call(this.E4={I:this},0);this.__proto__=C.AxW;},_Done:function(){this.__proto__=
C.MI;this.E4._Done();C.MI._Done.call(this);},_ReInit:function(){C.MI._ReInit.call(
this);this.E4._ReInit();},_Mark:function(D){var B;C.MI._Mark.call(this,D);if((B=
this.E4)._cycle!=D)B._Mark(B._cycle=D);},_className:"Effects::OpacityFader"};C.Afw={
Cr:null,Eb:null,Aeq:false,M_:false,AqO:false,Awo:function(){return this.M_;},ZE:
function(){if(this.Dw){this.P.C1(this.Cr.B5);this.P.H(A.abJ(this.P.M,this.Eb.B5)
);}if(!this.Dw&&!this.P.G_)this.P.Y(false);if((!this.Dw&&this.Rp)&&!!this.P.Ab)this.
P.Ab.HT(this.P);if(this.Aeq)this.P.Asp(this.AqO);if(!this.Bw)this.P.Aq(false);},
S7:function(){var B;if(this.Ac6){if(this.P.Ft()&&!!this.P.Ab)this.Cr.Cy=this.P.G_;
else this.Cr.Cy=0;this.Eb.Cy=this.P.M.slice(0,2);}var AAx=((!this.P.Ab||!this.P.
G_)||!this.P.Ft())||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0
]>=B[2])||(B[1]>=B[3]));var AAy=((!this.Dw&&((!this.P.Ab||!this.P.Ft())||this.Rp
))||!this.Cr.B5)||(((B=A.lb(A.abh([0,0,(B=this.P.M)[2]-B[0],B[3]-B[1]],this.Eb.B5
),[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]));if(AAx&&AAy){
this.Cr.Cy=0;this.Cr.B5=0;this.Eb.Cy=this.Eb.B5;}this.AqO=this.P.ATf();if(this.Bw
)this.P.Aq(true);if((this.Dw||this.AjJ)&&!this.P.Ab){this.P.Y(false);this.Ab.J(this.
P,0);}if(this.Dw&&this.ZX)this.P.Ab.ZW(this.P);if(this.Dw&&this.AjT)this.P.Ab.Bb(
this.P);if(!this.Dw&&(this.Ab.AW===this.P))this.Ab.Bb(null);if(this.Dw&&!this.P.
Ft()){this.P.H(A.abJ(this.P.M,this.Eb.Cy));this.P.C1(this.Cr.Cy);this.P.Y(true);
}if(!this.Dw&&((!this.P.Ab||!this.P.Ft())||!this.P.G_)){this.M_=true;this.MF();return;
}if(!this.Dw&&A.aaX(this.Eb.Cy,this.Eb.B5))this.P.H(A.abJ(this.P.M,this.Eb.Cy));
if(!this.Dw&&(this.Cr.Cy===this.Cr.B5))this.P.C1(this.Cr.Cy);if((this.P.G_===this.
Cr.B5)&&A.aaX(this.P.M.slice(0,2),this.Eb.B5)){this.M_=true;this.MF();return;}if((
this.Cr.Cy===this.Cr.B5)&&A.aaX(this.Eb.Cy,this.Eb.B5)){this.M_=true;this.MF();return;
}if(!this.Cr.J4)this.Cr.HS(1);if(!this.Eb.J4)this.Eb.HS(1);if(this.Aeq)this.P.Asp(
true);this.Eb.Q=null;this.Eb.Aft(false);this.Eb.Alk=false;this.Eb.SZ=[this,this.
Ajb];this.Eb.AhL=[this,this.AA3];this.Cr.Q=[B=this.P,B.AwU,B.A1i];this.Cr.Aft(false
);this.Cr.Alk=false;this.Cr.SZ=[this,this.Ajb];this.Cr.AhL=null;this.Eb.Aq(!A.aaX(
this.Eb.Cy,this.Eb.B5));this.Cr.Aq(this.Cr.Cy!==this.Cr.B5);},Ajb:function(G){this.
M_=!this.Cr.Bw&&!this.Eb.Bw;this.MF();},AA3:function(G){this.P.H(A.abJ(this.P.M,
this.Eb.A4));},_Init:function(aArg){C.MI._Init.call(this,aArg);C.Gp._Init.call(this.
Cr={I:this},0);C.AGL._Init.call(this.Eb={I:this},0);this.__proto__=C.Afw;},_Done:
function(){this.__proto__=C.MI;this.Cr._Done();this.Eb._Done();C.MI._Done.call(this
);},_ReInit:function(){C.MI._ReInit.call(this);this.Cr._ReInit();this.Eb._ReInit(
);},_Mark:function(D){var B;C.MI._Mark.call(this,D);if((B=this.Cr)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Eb)._cycle!=D)B._Mark(B._cycle=D);},_className:"Effects::PositionFader"
};C.Atw={Ad6:null,Cr:null,Ha:null,WG:null,FW:null,US:A.wf,Ak8:A.wf,M_:false,AqO:
false,Awo:function(){return this.M_;},ZE:function(){if(this.Dw){this.P.C1(this.Cr.
B5);this.P.H(A.abh(A.abg(this.P.M,A.aaI(this.P.M)),this.US));this.P.Y(true);}if(
!this.Dw&&!this.Cr.B5){this.P.C1(0);this.P.Y(false);}if(((!this.Dw&&(this.Cr.B5>
0))&&!!this.P.Ab)&&!this.Rp){this.P.C1(this.Cr.B5);this.P.H(A.abh(A.abg(this.P.M
,A.aaI(this.P.M)),this.US));this.P.Y(true);}if((!this.Dw&&this.Rp)&&!!this.P.Ab)
this.P.Ab.HT(this.P);this.P.Asp(this.AqO);if(!!this.Ad6)this.Ab.HT(this.Ad6);if(
!this.Bw)this.P.Aq(false);},S7:function(){var B;if(this.Ac6){if(this.P.Ft()&&!!this.
P.Ab)this.Cr.Cy=this.P.G_;else this.Cr.Cy=0;this.Ak8=A.aaI(this.P.M);}var AAx=((
!this.P.Ab||!this.P.G_)||!this.P.Ft())||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-
B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]));var AAy=((!this.Dw&&((!this.P.Ab||!this.
P.Ft())||this.Rp))||!this.Cr.B5)||(((B=A.lb(A.abh(A.abg(this.P.M,A.aaI(this.P.M)
),this.US),[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]));if(AAx&&
AAy){this.Cr.Cy=0;this.Cr.B5=0;this.Ak8=this.US;this.WG.A8G();}this.AqO=this.P.ATf(
);if(this.Bw)this.P.Aq(true);if((this.Dw||this.AjJ)&&!this.P.Ab){this.P.Y(false);
this.Ab.J(this.P,0);}if(this.Dw&&this.ZX)this.P.Ab.ZW(this.P);if(this.Dw&&this.AjT
)this.P.Ab.Bb(this.P);if(!this.Dw&&(this.Ab.AW===this.P))this.Ab.Bb(null);if(this.
Dw&&!this.P.Ft())this.P.C1(this.Cr.Cy);if((!this.Dw&&A.aaX(this.Ak8,this.US))&&this.
WG.AEv())this.P.H(A.abh(A.abg(this.P.M,A.aaI(this.P.M)),this.Ak8));if(!this.Dw&&(
this.Cr.Cy===this.Cr.B5))this.P.C1(this.Cr.Cy);if(!this.Dw&&((!this.P.Ab||!this.
P.Ft())||!this.P.G_)){this.M_=true;this.MF();return;}if(((this.Dw&&(this.P.G_===
this.Cr.B5))&&A.aaX(A.aaI(this.P.M),this.US))&&this.P.Ft()){this.M_=true;this.MF(
);return;}if(((!this.Dw&&(this.P.G_===this.Cr.B5))&&A.aaX(A.aaI(this.P.M),this.US
))&&this.WG.AEv()){this.M_=true;this.MF();return;}if(((this.Cr.Cy===this.Cr.B5)&&
A.aaX(this.Ak8,this.US))&&this.WG.AEv()){this.M_=true;this.MF();return;}this.P.Asp(
true);this.P.Y(false);this.Ad6=A._NewObject(A.acg.AWA,0);this.Ad6.BnY(this.P);this.
Ad6.C1(this.Cr.Cy);this.Ad6.BoT(A.aaI([0,0,(B=this.P.M)[2]-B[0],B[3]-B[1]]));this.
P.Ab.AMP(this.Ad6,this.P);if(!this.Cr.J4)this.Cr.HS(1);if(!this.Ha.J4)this.Ha.HS(
1);this.Ha.Aft(false);this.Ha.Alk=false;this.Ha.SZ=[this,this.Ajb];this.Ha.AhL=[
this,this.AA3];if(this.Dw){this.Ha.Cy=0;this.Ha.B5=1;}else{this.Ha.Cy=1;this.Ha.
B5=0;}this.Cr.Q=[B=this.Ad6,B.AwU,B.C1];this.Cr.Aft(false);this.Cr.Alk=false;this.
Cr.SZ=[this,this.Ajb];this.Cr.AhL=null;this.Ha.Aq(!A.aaX(this.Ak8,this.US)||!this.
WG.AEv());this.Cr.Aq(this.Cr.Cy!==this.Cr.B5);},Ajb:function(G){this.M_=!this.Cr.
Bw&&!this.Ha.Bw;this.MF();},AA3:function(G){var B;var ABU=A.abe(this.US,this.Ak8
);if(!this.Dw)ABU=[-ABU[0],-ABU[1]];this.FW.A8G();this.FW.Ahi=this.WG.Ahi;this.FW.
Brm(ABU[0],ABU[1],0);this.FW.BkR(this.WG,this.FW,this.Ha.A4);if(this.Dw)this.Ad6.
Ba$(this.Ak8,this.FW);else this.Ad6.Ba$(this.US,this.FW);},_Init:function(aArg){
C.MI._Init.call(this,aArg);C.Gp._Init.call(this.Cr={I:this},0);C.Nn._Init.call(this.
Ha={I:this},0);A.Graphics.AyB._Init.call(this.WG={I:this},0);A.Graphics.AyB._Init.
call(this.FW={I:this},0);this.__proto__=C.Atw;},_Done:function(){this.__proto__=
C.MI;this.Cr._Done();this.Ha._Done();this.WG._Done();this.FW._Done();C.MI._Done.
call(this);},_ReInit:function(){C.MI._ReInit.call(this);this.Cr._ReInit();this.Ha.
_ReInit();this.WG._ReInit();this.FW._ReInit();},_Mark:function(D){var B;C.MI._Mark.
call(this,D);if((B=this.Ad6)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cr)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ha)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
WG)._cycle!=D)B._Mark(B._cycle=D);if((B=this.FW)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Effects::WarpFader"};C.Rz={Sw:function(){return null;},Sv:function(
){return null;},Aew:function(){return this.Sw();},Aev:function(){return this.Sv(
);},_Init:function(aArg){this.__proto__=C.Rz;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Effects::Transition"
};C.AVL={Sw:function(){var Ao=A._NewObject(C.Atv,0);Ao.Dw=true;Ao.Bw=true;Ao.AjT=
false;Ao.ZX=true;Ao.Ac6=false;Ao.AkN=[this,this.Aqm];return Ao;},Sv:function(){var
Ao=A._NewObject(C.Atv,0);Ao.Dw=false;Ao.Bw=false;Ao.Rp=true;return Ao;},Aew:function(
){var Ao=C.Rz.Aew.call(this);Ao.ZX=false;Ao.Bw=true;return Ao;},Aev:function(){var
Ao=A._NewObject(C.Atv,0);Ao.Dw=false;Ao.Bw=true;Ao.AjJ=true;Ao.Rp=false;return Ao;
},Aqm:function(G){var B;var Ao=(C.Atv.isPrototypeOf(G)?G:null);var Bf=[0,0,(B=Ao.
Ab.M)[2]-B[0],B[3]-B[1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(
0,2);pos=[(Bf[0]+(((Bf[2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];pos=[pos[0],(Bf[1]+(((
Bf[3]-Bf[1])/2)|0))-((C8[1]/2)|0)];Ao.AsX=pos;},_Init:function(aArg){C.Rz._Init.
call(this,aArg);this.__proto__=C.AVL;},_className:"Effects::ShowHideTransition"};
C.AeG={ADc:500,Sw:function(){var Ao=A._NewObject(C.Afw,0);Ao.Dw=true;Ao.Bw=true;
Ao.AjT=false;Ao.ZX=true;Ao.Ac6=true;Ao.Aeq=false;Ao.AkN=[this,this.Aqm];Ao.Cr.Fu(
this.ADc);Ao.Cr.Cy=0;Ao.Cr.B5=255;Ao.Eb.Fu(this.ADc);Ao.Eb.W2(23);return Ao;},Sv:
function(){var Ao=A._NewObject(C.AxW,0);Ao.Dw=false;Ao.Bw=false;Ao.Rp=true;Ao.Ac6=
true;Ao.E4.Cy=255;Ao.E4.B5=0;Ao.E4.Fu(this.ADc);return Ao;},Aew:function(){var Ao=
C.Rz.Aew.call(this);Ao.ZX=false;Ao.Bw=true;return Ao;},Aev:function(){var Ao=C.Rz.
Aev.call(this);Ao.AjJ=true;Ao.Rp=false;Ao.Bw=true;return Ao;},Aqm:function(G){var
B;var Ao=(C.Afw.isPrototypeOf(G)?G:null);var Bf=[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[
1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(0,2);pos=[(Bf[0]+(((Bf[
2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];pos=[pos[0],(Bf[1]+(((Bf[3]-Bf[1])/2)|0))-((
C8[1]/2)|0)];Ao.Eb.B5=pos;if(((!Ao.P.Ab||!Ao.P.Ft())||!Ao.P.G_)||(((B=A.lb(Ao.P.
M,[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3])))Ao.P.H(A.abJ(Ao.
P.M,pos));},_Init:function(aArg){C.Rz._Init.call(this,aArg);this.__proto__=C.AeG;
},_className:"Effects::FadeInOutTransition"};C.AHk={Ks:0x12,AvB:0,Aeq:false,Sw:function(
){var Ao=A._NewObject(C.Afw,0);Ao.Dw=true;Ao.Bw=true;Ao.AjT=false;Ao.ZX=true;Ao.
Ac6=true;Ao.Aeq=this.Aeq;Ao.AkN=[this,this.Aqm];Ao.Cr.Fu(500);Ao.Cr.AkY(0);Ao.Cr.
Cy=0;Ao.Cr.B5=255;Ao.Eb.Fu(500);Ao.Eb.W2(23);Ao.Eb.AGp(0);Ao.Eb.AGq(0);Ao.Eb.Axg(
3);Ao.Eb.AFt(0.5);Ao.Eb.AF$(3);Ao.Eb.AFA(3);Ao.Eb.AFJ(0.5);return Ao;},Sv:function(
){var Ao=A._NewObject(C.Afw,0);Ao.Dw=false;Ao.Bw=false;Ao.Rp=true;Ao.Ac6=true;Ao.
Aeq=this.Aeq;Ao.AkN=[this,this.A4m];Ao.Cr.Cy=255;Ao.Cr.B5=0;Ao.Cr.Fu(500);Ao.Cr.
AkY(0);Ao.Eb.Fu(500);Ao.Eb.W2(23);Ao.Eb.AGp(0);Ao.Eb.AGq(0);Ao.Eb.Axg(3);Ao.Eb.AFt(
0.5);Ao.Eb.AF$(3);Ao.Eb.AFA(3);Ao.Eb.AFJ(0.5);return Ao;},Aew:function(){var Ao=
C.Rz.Aew.call(this);Ao.ZX=false;Ao.Bw=true;return Ao;},Aev:function(){var Ao=C.Rz.
Aev.call(this);Ao.AjJ=true;Ao.Rp=false;Ao.Bw=true;return Ao;},Aqm:function(G){var
B;var Ao=(C.Afw.isPrototypeOf(G)?G:null);var Bu=this.Ks;var Bf=[0,0,(B=Ao.Ab.M)[
2]-B[0],B[3]-B[1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(0,2);if(((
Bu&0x4)===0x4))pos=[Bf[2]-C8[0],pos[1]];else if(((Bu&0x2)===0x2))pos=[(Bf[0]+(((
Bf[2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];if(((Bu&0x20)===0x20))pos=[pos[0],Bf[3
]-C8[1]];else if(((Bu&0x10)===0x10))pos=[pos[0],(Bf[1]+(((Bf[3]-Bf[1])/2)|0))-((
C8[1]/2)|0)];Ao.Eb.B5=pos;if(((!Ao.P.Ab||!Ao.P.Ft())||!Ao.P.G_)||(((B=A.lb(Ao.P.
M,[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]))){var HH=[(B=Ao.
Ab.M)[2]-B[0],B[3]-B[1]];switch(this.AvB){case 5:pos=[pos[0],-C8[1]];break;case 3:{
pos=[pos[0],-C8[1]];pos=[HH[0],pos[1]];}break;case 8:pos=[-C8[0],-C8[1]];break;case
2:pos=[HH[0],pos[1]];break;case 7:pos=[-C8[0],pos[1]];break;case 4:pos=[pos[0],HH[
1]];break;case 1:{pos=[pos[0],HH[1]];pos=[HH[0],pos[1]];}break;case 6:{pos=[pos[
0],HH[1]];pos=[-C8[0],pos[1]];}break;default:;}Ao.P.H(A.abJ(Ao.P.M,pos));}},A4m:
function(G){var B;var Ao=(C.Afw.isPrototypeOf(G)?G:null);var pos=Ao.P.M.slice(0,
2);var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var HH=[(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]];
switch(this.AvB){case 5:pos=[pos[0],HH[1]];break;case 3:{pos=[pos[0],HH[1]];pos=[-
C8[0],pos[1]];}break;case 8:{pos=[pos[0],HH[1]];pos=[HH[0],pos[1]];}break;case 2:
pos=[-C8[0],pos[1]];break;case 7:pos=[HH[0],pos[1]];break;case 4:pos=[pos[0],-C8[
1]];break;case 1:pos=[-C8[0],-C8[1]];break;case 6:{pos=[pos[0],-C8[1]];pos=[HH[0
],pos[1]];}break;default:;}Ao.Eb.B5=pos;},_Init:function(aArg){C.Rz._Init.call(this
,aArg);this.__proto__=C.AHk;},_className:"Effects::SlideTransition"};C.AfD={Sw:function(
){var Ao=A._NewObject(C.Atw,0);Ao.Dw=true;Ao.Bw=true;Ao.AjT=false;Ao.ZX=true;Ao.
Ac6=true;Ao.AkN=[this,this.Aqm];Ao.Cr.Fu(500);Ao.Cr.AkY(0);Ao.Cr.Cy=0;Ao.Cr.B5=255;
Ao.Ha.Fu(500);Ao.Ha.W2(23);Ao.Ha.AGp(0);Ao.Ha.AGq(0);Ao.Ha.Axg(3);Ao.Ha.AFt(0.5);
Ao.Ha.AF$(3);Ao.Ha.AFA(3);Ao.Ha.AFJ(0.5);Ao.WG.AfC(0.5,0.5,1);return Ao;},Sv:function(
){var Ao=A._NewObject(C.Atw,0);Ao.Dw=false;Ao.Bw=false;Ao.Rp=true;Ao.Ac6=true;Ao.
AkN=[this,this.A4m];Ao.Cr.Cy=255;Ao.Cr.B5=0;Ao.Cr.Fu(500);Ao.Cr.AkY(0);Ao.Ha.Fu(
500);Ao.Ha.W2(23);Ao.Ha.AGp(0);Ao.Ha.AGq(0);Ao.Ha.Axg(3);Ao.Ha.AFt(0.5);Ao.Ha.AF$(
3);Ao.Ha.AFA(3);Ao.Ha.AFJ(0.5);Ao.WG.AfC(0.5,0.5,1);return Ao;},Aew:function(){var
Ao=C.Rz.Aew.call(this);Ao.ZX=false;Ao.Bw=true;return Ao;},Aev:function(){var Ao=
C.Rz.Aev.call(this);Ao.AjJ=true;Ao.Rp=false;Ao.Bw=true;return Ao;},Aqm:function(
G){var B;var Ao=(C.Atw.isPrototypeOf(G)?G:null);var Bf=[0,0,(B=Ao.Ab.M)[2]-B[0],
B[3]-B[1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(0,2);pos=[(Bf[
0]+(((Bf[2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];pos=[pos[0],(Bf[1]+(((Bf[3]-Bf[1
])/2)|0))-((C8[1]/2)|0)];Ao.US=A.abf(pos,[(C8[0]/2)|0,(C8[1]/2)|0]);if(((!Ao.P.Ab||
!Ao.P.Ft())||!Ao.P.G_)||(((B=A.lb(Ao.P.M,[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]]))[0
]>=B[2])||(B[1]>=B[3])))Ao.P.H(A.abJ(Ao.P.M,A.abe(Ao.US,A.aaI([0,0,(B=Ao.P.M)[2]-
B[0],B[3]-B[1]]))));},A4m:function(G){var Ao=(C.Atw.isPrototypeOf(G)?G:null);Ao.
US=A.aaI(Ao.P.M);},_Init:function(aArg){C.Rz._Init.call(this,aArg);this.__proto__=
C.AfD;},_className:"Effects::ScaleTransition"};C.Aia={BF6:0,BGM:1,BGO:2,BGN:3,BFv:
4,BFx:5,BFw:6,BHi:7,BHk:8,BHj:9,BE0:10,BE2:11,BE1:12,BEG:13,BEI:14,BEH:15,BFm:16
,BFo:17,BFn:18,BER:19,BET:20,BES:21,BFl:22,BFz:23,BFk:24,BFA:25,BE8:26};C.BFe={A54:
0x1,A53:0x2,A55:0x4,A58:0x8,A57:0x10,A56:0x20};C.AOK={Trigger:function(){A.Core.
Timer.Trigger.call(this);A.we(this,0);},_Init:function(aArg){A.Core.Timer._Init.
call(this,aArg);this.__proto__=C.AOK;},_className:"Effects::EffectTimerClass"};C.
AeC={_Init:function(){C.AOK._Init.call(this,0);this.Qe(15);this.Aq(true);},_ReInit:
function(){},_variants:function(){return this;},_this:null};C.AHy={PF:A.abi(12,0
,null),AlT:A.abi(12,0,null),_Init:function(aArg){(this.PF=[]).__proto__=C.AHy.PF;(
this.AlT=[]).__proto__=C.AHy.AlT;this.__proto__=C.AHy;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Effects::TimingList"};C.ADj={Ca:null,B$:null,A9i:function(At4){var Ao=this.B$;while(
!!Ao){Ao.ZE();Ao.P.U=Ao.P.U&~0x40000;Ao=Ao.Ai;}Ao=this.B$;while(!!Ao){A.pe(Ao.A4c
,Ao);Ao=Ao.Ai;}},A9h:function(At4){var Ao=this.B$;while(!!Ao){A.pe(Ao.ALf,Ao);Ao=
Ao.Ai;}this.B$=null;this.Ca=null;},S7:function(At4){var B;if(!this.B$)this.MF();
var Ao=this.B$;while(!!Ao){Ao.P.U=(Ao.P.U|0x40000)&~0x20000;Ao.P.Aqr=null;Ao=Ao.
Ai;}Ao=this.B$;while(!!Ao){(B=Ao.AkN)?B[1].call(B[0],Ao):null;Ao.S7();Ao=Ao.Ai;}
},MF:function(){var Ao=this.B$;while(!!Ao&&Ao.Awo())Ao=Ao.Ai;if(!Ao)A.Core.All.MF.
call(this);},BpO:function(FV){if(!FV)return;if(this.ARY())throw new Error(BC);if(
FV.PG!==this)throw new Error(E_);if(!!FV.Ai)FV.Ai.AJ=FV.AJ;else this.Ca=FV.AJ;if(
!!FV.AJ)FV.AJ.Ai=FV.Ai;else this.B$=FV.Ai;FV.PG=null;FV.Ai=null;FV.AJ=null;if(!!
FV.P)FV.P.Aqr=null;A.pe(FV.ALf,FV);if(!this.B$)this.Am3();},A5X:function(FV){if(
!FV)return;if(this.ARY())throw new Error(Ht);if(!!FV.PG)throw new Error(I6);FV.AJ=
this.Ca;FV.Ai=null;if(!!this.Ca)this.Ca.Ai=FV;else this.B$=FV;this.Ca=FV;FV.PG=this;
},_Init:function(aArg){A.Core.All._Init.call(this,aArg);this.__proto__=C.ADj;},_Mark:
function(D){var B;A.Core.All._Mark.call(this,D);if((B=this.Ca)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.B$)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:
"Effects::FaderTask"};C.Ath={_Init:function(){C.AVL._Init.call(this,0);},_ReInit:
function(){},_variants:function(){return this;},_this:null};
C._Init=function(){C.Gp.__proto__=C.E4;C.AGL.__proto__=C.E4;C.AN4.__proto__=C.E4;
C.Nn.__proto__=C.E4;C.Atv.__proto__=C.MI;C.AxW.__proto__=C.MI;C.Afw.__proto__=C.
MI;C.Atw.__proto__=C.MI;C.AVL.__proto__=C.Rz;C.AeG.__proto__=C.Rz;C.AHk.__proto__=
C.Rz;C.AfD.__proto__=C.Rz;C.AOK.__proto__=A.Core.Timer;C.ADj.__proto__=A.Core.All;
};C._ReInit=function(){var B;if((B=C.AeC._this))B._ReInit(),C.AeC._ReInit.call(B
);if((B=C.Ath._this))B._ReInit(),C.Ath._ReInit.call(B);};C.DJ=function(D){var B;
if((B=C.AeC._this)&&(B._cycle!=D))B._Done(C.AeC._this=null);if((B=C.Ath._this)&&(
B._cycle!=D))B._Done(C.Ath._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
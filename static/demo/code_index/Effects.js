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
var E_="The fader doesn\'t belong to this task";var Hu="Trying to add a fader to a task, which is actually running";
var I6="The fader belongs already to a task";
C.E4={Ni:null,timer:null,QO:null,SY:null,AhL:null,TD:0,Ajy:0,Vw:0,Pw:0,AAw:0.001,
QK:0,Ee:0,Dy:0,AOM:0.5,A6F:3,Ax2:3,Avk:0.5,Wf:3,AWc:0,AWb:0,J4:0,PQ:1000,P0:0,Wn:
0,Aia:0,Bw:false,All:false,AVm:false,AqN:false,AL9:false,My:function(G){var B;if(
!this.timer)return;if(!this.Ajy){if(this.AVm)this.Ajy=-1;else this.Ajy=1;this.TD=
this.Ajy;this.Dy=this.timer.Bp;this.Ee=0;this.QK=-1;}var KR;if((this.Ajy>0)&&(this.
TD>0))KR=this.BDc();else if((this.Ajy<0)&&(this.TD<0))KR=this.BDf();else if(this.
Ajy>0)KR=this.BDd();else KR=this.BDe();if(KR){this.Aq(false);(B=this.QO)?B[1].call(
B[0],this):null;(B=this.SY)?B[1].call(B[0],this):null;}},ALE:function(AN){var B;
if(!this.Ni&&(((this.Aia===19)||(this.Aia===20))||(this.Aia===21))){var AKf=this.
A6F+1;var BAw=Math.sqrt(this.AOM);var R5=0.5;var O;this.Ni=A._NewObject(C.AHz,0);
this.Ni.PF.Set(0,1);this.Ni.AlT.Set(0,1);for(O=1;O<AKf;O=O+1){this.Ni.PF.Set(O,this.
Ni.PF.Get(O-1)*BAw);this.Ni.AlT.Set(O,this.Ni.AlT.Get(O-1)*this.AOM);R5=R5+this.
Ni.PF.Get(O);}var BBr=1/R5;this.Ni.PF.Set(0,0.5);R5=0;for(O=0;O<AKf;O=O+1){this.
Ni.PF.Set(O,this.Ni.PF.Get(O)*BBr);R5=R5+this.Ni.PF.Get(O);}this.Ni.PF.Set(AKf,this.
Ni.PF.Get(AKf)+(1-R5));}if(this.All){if(AN<0.5)AN=AN*2;else AN=2-(AN*2);}switch(
this.Aia){case 1:AN=Math.pow(AN,this.Wf);break;case 2:{AN=1-AN;AN=1-Math.pow(AN,
this.Wf);}break;case 3:{AN=AN*2;if(AN<1)AN=Math.pow(AN,this.Wf)/2;else{AN=2-AN;AN=(
2-Math.pow(AN,this.Wf))*0.5;}}break;case 4:AN=(Math.pow(2.718,this.Wf*AN)-1)/(Math.
pow(2.718,this.Wf)-1);break;case 5:{AN=1-AN;AN=1-((Math.pow(2.718,this.Wf*AN)-1)
/(Math.pow(2.718,this.Wf)-1));}break;case 6:{AN=AN*2;if(AN<1)AN=((Math.pow(2.718
,this.Wf*AN)-1)/(Math.pow(2.718,this.Wf)-1))/2;else{AN=2-AN;AN=(2-((Math.pow(2.718
,this.Wf*AN)-1)/(Math.pow(2.718,this.Wf)-1)))*0.5;}}break;case 7:AN=1-Math.cos((
AN*90)*A.k$);break;case 8:AN=Math.sin((AN*90)*A.k$);break;case 9:{AN=AN*2;if(AN<
1){AN=1-Math.cos((AN*90)*A.k$);AN=AN*0.5;}else{AN=2-AN;AN=1-Math.cos((AN*90)*A.k$
);AN=(2-AN)*0.5;}}break;case 10:AN=1-Math.sqrt(1-(AN*AN));break;case 11:{AN=1-AN;
AN=Math.sqrt(1-(AN*AN));}break;case 12:{AN=AN*2;if(AN<1){AN=1-Math.sqrt(1-(AN*AN
));AN=AN*0.5;}else{AN=2-AN;AN=1-Math.sqrt(1-(AN*AN));AN=(2-AN)*0.5;}}break;case 13:
AN=((AN*AN)*AN)-((AN*this.Avk)*Math.sin((AN*180)*A.k$));break;case 14:{AN=1-AN;AN=((
AN*AN)*AN)-((AN*this.Avk)*Math.sin((AN*180)*A.k$));AN=1-AN;}break;case 15:{AN=AN
*2;if(AN<1){AN=((AN*AN)*AN)-((AN*this.Avk)*Math.sin((AN*180)*A.k$));AN=AN*0.5;}else{
AN=2-AN;AN=((AN*AN)*AN)-((AN*this.Avk)*Math.sin((AN*180)*A.k$));AN=(2-AN)*0.5;}}
break;case 16:AN=((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.Ax2)))*A.k$);break;case
17:{AN=1-AN;AN=1-(((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.Ax2)))*A.k$));}break;
case 18:{AN=AN*2;if(AN<1){AN=((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.Ax2)))*A.
k$);AN=AN*0.5;}else{AN=2-AN;AN=((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.Ax2)))*
A.k$);AN=(2-AN)*0.5;}}break;case 19:{var BD=this.Ni;var O=0;var GJ=0;var Lg=BD.PF.
Get(0);var D$=1-AN;while(D$>Lg){O=O+1;GJ=Lg;Lg=Lg+BD.PF.Get(O);}AN=(D$-GJ)/(Lg-GJ
);if(!O)AN=1-(AN*AN);else{AN=(2*AN)-1;AN=BD.AlT.Get(O)*(1-(AN*AN));}}break;case 20:{
var BD=this.Ni;var O=0;var GJ=0;var Lg=BD.PF.Get(0);while(AN>Lg){O=O+1;GJ=Lg;Lg=
Lg+BD.PF.Get(O);}AN=(AN-GJ)/(Lg-GJ);if(!O)AN=AN*AN;else{AN=(2*AN)-1;AN=1-(BD.AlT.
Get(O)*(1-(AN*AN)));}}break;case 21:{var BD=this.Ni;var O=0;var GJ=0;var Lg=BD.PF.
Get(0);var LZ=AN*2;var D$=LZ-1;if(LZ<1)D$=-D$;while(D$>Lg){O=O+1;GJ=Lg;Lg=Lg+BD.
PF.Get(O);}D$=(D$-GJ)/(Lg-GJ);if(!O)D$=D$*D$;else{D$=(2*D$)-1;D$=1-(BD.AlT.Get(O
)*(1-(D$*D$)));}if(LZ<1)AN=0.5*(1-D$);else AN=0.5*(1+D$);}break;default:if(this.
AqN){var LZ=AN;var AAW=1-LZ;AN=((AAW*LZ)*(this.Pw+1))+(LZ*LZ);}else if(this.AL9){
var LZ=AN;var AAW=1-LZ;var Bef=LZ*LZ;var BBI=AAW*AAW;AN=(((BBI*LZ)*(this.Pw+1))+((
AAW*Bef)*(this.Vw+2)))+(Bef*LZ);}}this.Avp(AN);(B=this.AhL)?B[1].call(B[0],this):
null;},BDf:function(){var Av=(this.timer.Bp-this.Dy)|0;if(Av<0)Av=-Av;var LV=this.
Wn;var OJ=this.Wn+this.PQ;var Hj=this.P0+this.PQ;var KR=false;var Ef=this.QK;if(
!this.Ee&&(Av>=OJ)){this.Ee=1;Av=Av-OJ;this.Dy=this.Dy+OJ;}if((this.Ee>0)&&(Av>=
Hj)){var In=(Av/Hj)|0;this.Ee=this.Ee+In;Av=Av-(In*Hj);this.Dy=this.Dy+(In*Hj);}
if((this.Ee>2)&&!this.J4)this.Ee=1;if(this.Ee>0)LV=this.P0;if((this.Ee>=this.J4)&&(
this.J4>0)){KR=true;Ef=0;}else if(Av>=LV)Ef=1-((Av-LV)*this.AAw);else if(Ef>=0)Ef=
0;if(Ef!==this.QK){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.QK){this.QK=Ef;this.ALE(
Ef);}return KR;},BDe:function(){var Av=(this.Dy-this.timer.Bp)|0;var LV=this.Wn;
var OJ=this.Wn+this.PQ;var Hj=this.P0+this.PQ;var KR=false;var Ef=this.QK;if((this.
Ee>1)&&(Av<0)){var In=(((-Av+Hj)-1)/Hj)|0;if((this.Ee-In)<=0)In=this.Ee-1;this.Ee=
this.Ee-In;Av=Av+(In*Hj);this.Dy=this.Dy+(In*Hj);}if(((this.Ee===1)&&(Av<0))&&(this.
J4>0)){this.Ee=0;Av=Av+OJ;this.Dy=this.Dy+OJ;}if(((this.Ee===1)&&(Av<0))&&!this.
J4){var In=(((-Av+Hj)-1)/Hj)|0;Av=Av+(In*Hj);this.Dy=this.Dy+(In*Hj);}if(this.Ee>
0)LV=this.P0;if(Av<0){KR=true;Ef=1;}else if(Av>=LV)Ef=1-((Av-LV)*this.AAw);else if(
Ef>=0)Ef=1;if(Ef!==this.QK){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.QK){this.QK=
Ef;this.ALE(Ef);}return KR;},BDd:function(){var Av=(this.Dy-this.timer.Bp)|0;var
LV=this.Wn;var OJ=this.Wn+this.PQ;var Hj=this.P0+this.PQ;var KR=false;var Ef=this.
QK;if((this.Ee>1)&&(Av<0)){var In=(((-Av+Hj)-1)/Hj)|0;if((this.Ee-In)<=0)In=this.
Ee-1;this.Ee=this.Ee-In;Av=Av+(In*Hj);this.Dy=this.Dy+(In*Hj);}if(((this.Ee===1)&&(
Av<0))&&(this.J4>0)){this.Ee=0;Av=Av+OJ;this.Dy=this.Dy+OJ;}if(((this.Ee===1)&&(
Av<0))&&!this.J4){var In=(((-Av+Hj)-1)/Hj)|0;Av=Av+(In*Hj);this.Dy=this.Dy+(In*Hj
);}if(this.Ee>0)LV=this.P0;if(Av<0){KR=true;Ef=0;}else if(Av>=LV)Ef=(Av-LV)*this.
AAw;else if(Ef>=0)Ef=0;if(Ef!==this.QK){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.
QK){this.QK=Ef;this.ALE(Ef);}return KR;},BDc:function(){var Av=(this.timer.Bp-this.
Dy)|0;if(Av<0)Av=-Av;var LV=this.Wn;var OJ=this.Wn+this.PQ;var Hj=this.P0+this.PQ;
var KR=false;var Ef=this.QK;if(!this.Ee&&(Av>=OJ)){this.Ee=1;Av=Av-OJ;this.Dy=this.
Dy+OJ;}if((this.Ee>0)&&(Av>=Hj)){var In=(Av/Hj)|0;this.Ee=this.Ee+In;Av=Av-(In*Hj
);this.Dy=this.Dy+(In*Hj);}if((this.Ee>2)&&!this.J4)this.Ee=1;if(this.Ee>0)LV=this.
P0;if((this.Ee>=this.J4)&&(this.J4>0)){KR=true;Ef=1;}else if(Av>=LV)Ef=(Av-LV)*this.
AAw;else if(Ef>=0)Ef=1;if(Ef!==this.QK){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.
QK){this.QK=Ef;this.ALE(Ef);}return KR;},Afv:function(E){if(this.AVm===E)return;
this.AVm=E;if(!this.Bw||!this.Ajy)return;if(E)this.TD=-1;else this.TD=1;this.Dy=(
this.timer.Av2()*2)-this.Dy;},AFK:function(E){if(E<0)E=0;if(E>1)E=1;this.AOM=E;}
,AFB:function(E){if(E<1)E=1;if(E>10)E=10;this.A6F=E;this.Ni=null;},AGa:function(
E){if(E<1)E=1;if(E>10)E=10;this.Ax2=E;},AFu:function(E){if(E<0)E=0;if(E>10)E=10;
this.Avk=E;},Axi:function(E){if(E<1)E=1;if(E>100)E=100;this.Wf=E;},AGr:function(
E){if(this.AWc===E)return;this.AWc=E;if(this.Aia===26){this.Vw=E;this.AqN=(this.
Pw===this.Vw)&&!!this.Pw;this.AL9=!this.AqN&&(this.Pw!==this.Vw);}},AGq:function(
E){if(this.AWb===E)return;this.AWb=E;if(this.Aia===26){this.Pw=E;this.AqN=(this.
Pw===this.Vw)&&!!this.Pw;this.AL9=!this.AqN&&(this.Pw!==this.Vw);}},W5:function(
E){if(this.Aia===E)return;this.Aia=E;this.Ni=null;switch(E){case 24:{this.Pw=-1.1;
this.Vw=1.1;}break;case 22:{this.Pw=-1;this.Vw=-2;}break;case 23:{this.Pw=2;this.
Vw=1;}break;case 25:{this.Pw=1.1;this.Vw=-1.1;}break;case 0:{this.Pw=0;this.Vw=0;
}break;default:{this.Pw=this.AWb;this.Vw=this.AWc;}}this.AqN=(this.Pw===this.Vw)&&
!!this.Pw;this.AL9=!this.AqN&&(this.Pw!==this.Vw);},HT:function(E){if(E<0)E=0;this.
J4=E;},Fu:function(E){if(E<15)E=15;this.PQ=E;this.AAw=1/E;},UM:function(E){if(E<
0)E=0;this.P0=E;},AkZ:function(E){if(E<0)E=0;this.Wn=E;},Aq:function(E){if(this.
Bw===E)return;this.Bw=E;if(!E&&!!this.timer){A.z9([this,this.My],this.timer,0);this.
timer=null;}if(E){this.timer=A._GetAutoObject(C.AeE);A.zV([this,this.My],this.timer
,0);this.Ajy=0;A.pe([this,this.My],this);}},Avp:function(AaM){},Aoq:function(G){
this.Aq(false);},Aoo:function(G){if(this.Bw)this.Aq(false);this.Aq(true);},_Init:
function(aArg){this.__proto__=C.E4;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ni)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.QO)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.SY)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AhL)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Effects::Effect"};C.Gp={Q:null,A4:0,B5:255,Cy:0,Avp:function(AaM
){var F;this.A4=this.Cy+(Math.round((this.B5-this.Cy)*AaM)|0);if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.A4));},_Init:function(aArg){C.E4._Init.call(this,aArg);this.
__proto__=C.Gp;},_Mark:function(D){var B;C.E4._Mark.call(this,D);if((B=this.Q)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Effects::Int32Effect"};C.AGM={
Q:null,A4:A.wf,B5:Cg,Cy:A.wf,Avp:function(AaM){var F;var Et=this.Cy[0];var Dj=this.
Cy[1];Et=Et+(Math.round((this.B5[0]-Et)*AaM)|0);Dj=Dj+(Math.round((this.B5[1]-Dj
)*AaM)|0);this.A4=[Et,Dj];if(!!this.Q)(F=this.Q,F[2].call(F[0],this.A4));},_Init:
function(aArg){C.E4._Init.call(this,aArg);this.__proto__=C.AGM;},_Mark:function(
D){var B;C.E4._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);},_className:"Effects::PointEffect"};C.AN5={Q:null,A4:0,B5:0xFFFFFFFF,Cy:0,Avp:
function(AaM){var F;var PD=this.Cy&0xFF;var AaX=(this.Cy>>8)&0xFF;var AlZ=(this.
Cy>>16)&0xFF;var AlS=(this.Cy>>24)&0xFF;PD=PD+((((this.B5&0xFF)-PD)*AaM)|0);AaX=
AaX+(((((this.B5>>8)&0xFF)-AaX)*AaM)|0);AlZ=AlZ+(((((this.B5>>16)&0xFF)-AlZ)*AaM
)|0);AlS=AlS+(((((this.B5>>24)&0xFF)-AlS)*AaM)|0);if(PD<0)PD=0;if(PD>255)PD=255;
if(AaX<0)AaX=0;if(AaX>255)AaX=255;if(AlZ<0)AlZ=0;if(AlZ>255)AlZ=255;if(AlS<0)AlS=
0;if(AlS>255)AlS=255;this.A4=(PD&0xFF)|((AaX&0xFF)<<8)|((AlZ&0xFF)<<16)|((AlS&0xFF
)<<24);if(!!this.Q)(F=this.Q,F[2].call(F[0],this.A4));},_Init:function(aArg){C.E4.
_Init.call(this,aArg);this.__proto__=C.AN5;},_Mark:function(D){var B;C.E4._Mark.
call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:
"Effects::ColorEffect"};C.Nr={A4:0,B5:1,Cy:0,Avp:function(AaM){this.A4=this.Cy+((
this.B5-this.Cy)*AaM);},_Init:function(aArg){C.E4._Init.call(this,aArg);this.__proto__=
C.Nr;},_className:"Effects::FloatEffect"};C.T6={timer:null,Q:null,Ee:0,Dy:0,J4:0
,PQ:1000,P0:1000,Wn:0,Bw:false,Cy:false,B5:true,My:function(G){var F;if(!this.timer
)return;if(this.Ee<0){this.Dy=this.timer.Bp;this.Ee=0;}var Av=(this.timer.Bp-this.
Dy)|0;var OJ=this.Wn+this.PQ;var Hj=this.P0+this.PQ;var LV=this.Wn;var Jv=this.Ee;
if(!Jv&&(Av>=OJ)){Jv=1;Av=Av-OJ;}if((Jv>0)&&(Av>=Hj)){var In=(Av/Hj)|0;Av=Av-(In
*Hj);Jv=Jv+In;}if((Jv>2)&&!this.J4)Jv=1;if(Jv!==this.Ee){this.Dy=this.timer.Bp-(((
B=Av)<0)?B+0x100000000:B);this.Ee=Jv;}if(Jv>0)LV=this.P0;var KR=(Jv>=this.J4)&&(
this.J4>0);if(!!this.Q){if(!KR&&(Av>=LV))(F=this.Q,F[2].call(F[0],this.Cy));if(KR||((
Av<LV)&&(Jv>0)))(F=this.Q,F[2].call(F[0],this.B5));}if(KR)this.Aq(false);},HT:function(
E){if(E<0)E=0;this.J4=E;},Fu:function(E){if(E<100)E=100;this.PQ=E;},UM:function(
E){if(E<0)E=0;this.P0=E;},AkZ:function(E){if(E<0)E=0;this.Wn=E;},Aq:function(E){
if(this.Bw===E)return;this.Bw=E;if(!E&&!!this.timer){A.z9([this,this.My],this.timer
,0);this.timer=null;}if(E){this.timer=A._GetAutoObject(C.AeE);A.zV([this,this.My
],this.timer,0);this.Ee=-1;}},Aoq:function(G){this.Aq(false);},Aoo:function(G){if(
this.Bw)this.Aq(false);this.Aq(true);},_Init:function(aArg){this.__proto__=C.T6;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Effects::BoolEffect"};
C.ML={PG:null,AJ:null,Ai:null,Ab:null,P:null,ALg:null,A4h:null,AkO:null,Dw:true,
Bw:true,Ac8:true,AjK:false,AjU:true,ZZ:true,Ro:true,MI:function(){if(!!this.PG)this.
PG.MI();},Awq:function(){return true;},ZG:function(){},S6:function(){this.MI();}
,_Init:function(aArg){this.__proto__=C.ML;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.PG)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ab)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.P)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ALg)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A4h)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AkO)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Effects::Fader"};C.Atx={AsZ:A.wf,Nb:false,Awq:function(){return this.Nb;},ZG:function(
){if(!this.Dw&&!!this.P.Ab)this.P.Y(false);if((!this.Dw&&this.Ro)&&!!this.P.Ab)this.
P.Ab.HU(this.P);if(!this.Bw)this.P.Aq(false);},S6:function(){if(this.Bw)this.P.Aq(
true);if((this.Dw||this.AjK)&&!this.P.Ab){this.P.Y(false);this.Ab.J(this.P,0);}if(
this.Dw&&this.ZZ)this.P.Ab.ZY(this.P);if(this.Dw&&this.AjU)this.P.Ab.Bb(this.P);
if(this.Dw&&!this.Ac8)this.P.H(A.abJ(this.P.M,this.AsZ));if(this.Dw){this.P.C1(255
);this.P.Y(true);}if(!this.Dw&&(this.Ab.AW===this.P))this.Ab.Bb(null);this.Nb=true;
this.MI();},_Init:function(aArg){C.ML._Init.call(this,aArg);this.__proto__=C.Atx;
},_className:"Effects::VisibilityFader"};C.AxY={E4:null,Nb:false,AqQ:false,Awq:function(
){return this.Nb;},ZG:function(){if(this.Dw)this.P.C1(this.E4.B5);if(!this.Dw&&!
this.P.G$)this.P.Y(false);if((!this.Dw&&this.Ro)&&!!this.P.Ab)this.P.Ab.HU(this.
P);if(!this.Bw)this.P.Aq(false);},S6:function(){var B;if(this.Ac8){if(this.P.Ft(
)&&!!this.P.Ab)this.E4.Cy=this.P.G$;else this.E4.Cy=0;}var AAz=((!this.P.Ab||!this.
P.G$)||!this.P.Ft())||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[
0]>=B[2])||(B[1]>=B[3]));var AAA=((!this.Dw&&((!this.P.Ab||!this.P.Ft())||this.Ro
))||!this.E4.B5)||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=
B[2])||(B[1]>=B[3]));if(AAz&&AAA){this.E4.Cy=0;this.E4.B5=0;}this.AqQ=this.P.ATh(
);if(this.Bw)this.P.Aq(true);if((this.Dw||this.AjK)&&!this.P.Ab){this.P.Y(false);
this.Ab.J(this.P,0);}if(this.Dw&&this.ZZ)this.P.Ab.ZY(this.P);if(this.Dw&&this.AjU
)this.P.Ab.Bb(this.P);if(!this.Dw&&(this.Ab.AW===this.P))this.Ab.Bb(null);if(this.
Dw&&!this.P.Ft()){this.P.C1(this.E4.Cy);this.P.Y(true);}if(!this.Dw&&((!this.P.Ab||
!this.P.Ft())||!this.P.G$)){this.Nb=true;this.MI();return;}if(!this.Dw&&(this.E4.
Cy===this.E4.B5))this.P.C1(this.E4.Cy);if(this.P.G$===this.E4.B5){this.Nb=true;this.
MI();return;}if(this.E4.Cy===this.E4.B5){this.Nb=true;this.MI();return;}if(!this.
E4.J4)this.E4.HT(1);this.E4.Q=[B=this.P,B.AwW,B.A1l];this.E4.Afv(false);this.E4.
All=false;this.E4.SY=[this,this.Ajc];this.E4.AhL=null;this.E4.Aq(true);},Ajc:function(
G){this.Nb=true;this.MI();},_Init:function(aArg){C.ML._Init.call(this,aArg);C.Gp.
_Init.call(this.E4={I:this},0);this.__proto__=C.AxY;},_Done:function(){this.__proto__=
C.ML;this.E4._Done();C.ML._Done.call(this);},_ReInit:function(){C.ML._ReInit.call(
this);this.E4._ReInit();},_Mark:function(D){var B;C.ML._Mark.call(this,D);if((B=
this.E4)._cycle!=D)B._Mark(B._cycle=D);},_className:"Effects::OpacityFader"};C.Afy={
Cr:null,Eb:null,Aes:false,Nb:false,AqQ:false,Awq:function(){return this.Nb;},ZG:
function(){if(this.Dw){this.P.C1(this.Cr.B5);this.P.H(A.abJ(this.P.M,this.Eb.B5)
);}if(!this.Dw&&!this.P.G$)this.P.Y(false);if((!this.Dw&&this.Ro)&&!!this.P.Ab)this.
P.Ab.HU(this.P);if(this.Aes)this.P.Asr(this.AqQ);if(!this.Bw)this.P.Aq(false);},
S6:function(){var B;if(this.Ac8){if(this.P.Ft()&&!!this.P.Ab)this.Cr.Cy=this.P.G$;
else this.Cr.Cy=0;this.Eb.Cy=this.P.M.slice(0,2);}var AAz=((!this.P.Ab||!this.P.
G$)||!this.P.Ft())||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0
]>=B[2])||(B[1]>=B[3]));var AAA=((!this.Dw&&((!this.P.Ab||!this.P.Ft())||this.Ro
))||!this.Cr.B5)||(((B=A.lb(A.abh([0,0,(B=this.P.M)[2]-B[0],B[3]-B[1]],this.Eb.B5
),[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]));if(AAz&&AAA){
this.Cr.Cy=0;this.Cr.B5=0;this.Eb.Cy=this.Eb.B5;}this.AqQ=this.P.ATh();if(this.Bw
)this.P.Aq(true);if((this.Dw||this.AjK)&&!this.P.Ab){this.P.Y(false);this.Ab.J(this.
P,0);}if(this.Dw&&this.ZZ)this.P.Ab.ZY(this.P);if(this.Dw&&this.AjU)this.P.Ab.Bb(
this.P);if(!this.Dw&&(this.Ab.AW===this.P))this.Ab.Bb(null);if(this.Dw&&!this.P.
Ft()){this.P.H(A.abJ(this.P.M,this.Eb.Cy));this.P.C1(this.Cr.Cy);this.P.Y(true);
}if(!this.Dw&&((!this.P.Ab||!this.P.Ft())||!this.P.G$)){this.Nb=true;this.MI();return;
}if(!this.Dw&&A.aaX(this.Eb.Cy,this.Eb.B5))this.P.H(A.abJ(this.P.M,this.Eb.Cy));
if(!this.Dw&&(this.Cr.Cy===this.Cr.B5))this.P.C1(this.Cr.Cy);if((this.P.G$===this.
Cr.B5)&&A.aaX(this.P.M.slice(0,2),this.Eb.B5)){this.Nb=true;this.MI();return;}if((
this.Cr.Cy===this.Cr.B5)&&A.aaX(this.Eb.Cy,this.Eb.B5)){this.Nb=true;this.MI();return;
}if(!this.Cr.J4)this.Cr.HT(1);if(!this.Eb.J4)this.Eb.HT(1);if(this.Aes)this.P.Asr(
true);this.Eb.Q=null;this.Eb.Afv(false);this.Eb.All=false;this.Eb.SY=[this,this.
Ajc];this.Eb.AhL=[this,this.AA3];this.Cr.Q=[B=this.P,B.AwW,B.A1l];this.Cr.Afv(false
);this.Cr.All=false;this.Cr.SY=[this,this.Ajc];this.Cr.AhL=null;this.Eb.Aq(!A.aaX(
this.Eb.Cy,this.Eb.B5));this.Cr.Aq(this.Cr.Cy!==this.Cr.B5);},Ajc:function(G){this.
Nb=!this.Cr.Bw&&!this.Eb.Bw;this.MI();},AA3:function(G){this.P.H(A.abJ(this.P.M,
this.Eb.A4));},_Init:function(aArg){C.ML._Init.call(this,aArg);C.Gp._Init.call(this.
Cr={I:this},0);C.AGM._Init.call(this.Eb={I:this},0);this.__proto__=C.Afy;},_Done:
function(){this.__proto__=C.ML;this.Cr._Done();this.Eb._Done();C.ML._Done.call(this
);},_ReInit:function(){C.ML._ReInit.call(this);this.Cr._ReInit();this.Eb._ReInit(
);},_Mark:function(D){var B;C.ML._Mark.call(this,D);if((B=this.Cr)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Eb)._cycle!=D)B._Mark(B._cycle=D);},_className:"Effects::PositionFader"
};C.Aty={Ad8:null,Cr:null,Hb:null,WJ:null,FW:null,US:A.wf,Ak9:A.wf,Nb:false,AqQ:
false,Awq:function(){return this.Nb;},ZG:function(){if(this.Dw){this.P.C1(this.Cr.
B5);this.P.H(A.abh(A.abg(this.P.M,A.aaI(this.P.M)),this.US));this.P.Y(true);}if(
!this.Dw&&!this.Cr.B5){this.P.C1(0);this.P.Y(false);}if(((!this.Dw&&(this.Cr.B5>
0))&&!!this.P.Ab)&&!this.Ro){this.P.C1(this.Cr.B5);this.P.H(A.abh(A.abg(this.P.M
,A.aaI(this.P.M)),this.US));this.P.Y(true);}if((!this.Dw&&this.Ro)&&!!this.P.Ab)
this.P.Ab.HU(this.P);this.P.Asr(this.AqQ);if(!!this.Ad8)this.Ab.HU(this.Ad8);if(
!this.Bw)this.P.Aq(false);},S6:function(){var B;if(this.Ac8){if(this.P.Ft()&&!!this.
P.Ab)this.Cr.Cy=this.P.G$;else this.Cr.Cy=0;this.Ak9=A.aaI(this.P.M);}var AAz=((
!this.P.Ab||!this.P.G$)||!this.P.Ft())||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-
B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]));var AAA=((!this.Dw&&((!this.P.Ab||!this.
P.Ft())||this.Ro))||!this.Cr.B5)||(((B=A.lb(A.abh(A.abg(this.P.M,A.aaI(this.P.M)
),this.US),[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]));if(AAz&&
AAA){this.Cr.Cy=0;this.Cr.B5=0;this.Ak9=this.US;this.WJ.A8J();}this.AqQ=this.P.ATh(
);if(this.Bw)this.P.Aq(true);if((this.Dw||this.AjK)&&!this.P.Ab){this.P.Y(false);
this.Ab.J(this.P,0);}if(this.Dw&&this.ZZ)this.P.Ab.ZY(this.P);if(this.Dw&&this.AjU
)this.P.Ab.Bb(this.P);if(!this.Dw&&(this.Ab.AW===this.P))this.Ab.Bb(null);if(this.
Dw&&!this.P.Ft())this.P.C1(this.Cr.Cy);if((!this.Dw&&A.aaX(this.Ak9,this.US))&&this.
WJ.AEw())this.P.H(A.abh(A.abg(this.P.M,A.aaI(this.P.M)),this.Ak9));if(!this.Dw&&(
this.Cr.Cy===this.Cr.B5))this.P.C1(this.Cr.Cy);if(!this.Dw&&((!this.P.Ab||!this.
P.Ft())||!this.P.G$)){this.Nb=true;this.MI();return;}if(((this.Dw&&(this.P.G$===
this.Cr.B5))&&A.aaX(A.aaI(this.P.M),this.US))&&this.P.Ft()){this.Nb=true;this.MI(
);return;}if(((!this.Dw&&(this.P.G$===this.Cr.B5))&&A.aaX(A.aaI(this.P.M),this.US
))&&this.WJ.AEw()){this.Nb=true;this.MI();return;}if(((this.Cr.Cy===this.Cr.B5)&&
A.aaX(this.Ak9,this.US))&&this.WJ.AEw()){this.Nb=true;this.MI();return;}this.P.Asr(
true);this.P.Y(false);this.Ad8=A._NewObject(A.acg.AWD,0);this.Ad8.Bn1(this.P);this.
Ad8.C1(this.Cr.Cy);this.Ad8.BoW(A.aaI([0,0,(B=this.P.M)[2]-B[0],B[3]-B[1]]));this.
P.Ab.AMQ(this.Ad8,this.P);if(!this.Cr.J4)this.Cr.HT(1);if(!this.Hb.J4)this.Hb.HT(
1);this.Hb.Afv(false);this.Hb.All=false;this.Hb.SY=[this,this.Ajc];this.Hb.AhL=[
this,this.AA3];if(this.Dw){this.Hb.Cy=0;this.Hb.B5=1;}else{this.Hb.Cy=1;this.Hb.
B5=0;}this.Cr.Q=[B=this.Ad8,B.AwW,B.C1];this.Cr.Afv(false);this.Cr.All=false;this.
Cr.SY=[this,this.Ajc];this.Cr.AhL=null;this.Hb.Aq(!A.aaX(this.Ak9,this.US)||!this.
WJ.AEw());this.Cr.Aq(this.Cr.Cy!==this.Cr.B5);},Ajc:function(G){this.Nb=!this.Cr.
Bw&&!this.Hb.Bw;this.MI();},AA3:function(G){var B;var ABV=A.abe(this.US,this.Ak9
);if(!this.Dw)ABV=[-ABV[0],-ABV[1]];this.FW.A8J();this.FW.Ahi=this.WJ.Ahi;this.FW.
Brp(ABV[0],ABV[1],0);this.FW.BkU(this.WJ,this.FW,this.Hb.A4);if(this.Dw)this.Ad8.
Bbb(this.Ak9,this.FW);else this.Ad8.Bbb(this.US,this.FW);},_Init:function(aArg){
C.ML._Init.call(this,aArg);C.Gp._Init.call(this.Cr={I:this},0);C.Nr._Init.call(this.
Hb={I:this},0);A.Graphics.AyD._Init.call(this.WJ={I:this},0);A.Graphics.AyD._Init.
call(this.FW={I:this},0);this.__proto__=C.Aty;},_Done:function(){this.__proto__=
C.ML;this.Cr._Done();this.Hb._Done();this.WJ._Done();this.FW._Done();C.ML._Done.
call(this);},_ReInit:function(){C.ML._ReInit.call(this);this.Cr._ReInit();this.Hb.
_ReInit();this.WJ._ReInit();this.FW._ReInit();},_Mark:function(D){var B;C.ML._Mark.
call(this,D);if((B=this.Ad8)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cr)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Hb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
WJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.FW)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Effects::WarpFader"};C.Ry={Su:function(){return null;},St:function(
){return null;},Aey:function(){return this.Su();},Aex:function(){return this.St(
);},_Init:function(aArg){this.__proto__=C.Ry;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Effects::Transition"
};C.AVO={Su:function(){var Ao=A._NewObject(C.Atx,0);Ao.Dw=true;Ao.Bw=true;Ao.AjU=
false;Ao.ZZ=true;Ao.Ac8=false;Ao.AkO=[this,this.Aqo];return Ao;},St:function(){var
Ao=A._NewObject(C.Atx,0);Ao.Dw=false;Ao.Bw=false;Ao.Ro=true;return Ao;},Aey:function(
){var Ao=C.Ry.Aey.call(this);Ao.ZZ=false;Ao.Bw=true;return Ao;},Aex:function(){var
Ao=A._NewObject(C.Atx,0);Ao.Dw=false;Ao.Bw=true;Ao.AjK=true;Ao.Ro=false;return Ao;
},Aqo:function(G){var B;var Ao=(C.Atx.isPrototypeOf(G)?G:null);var Bf=[0,0,(B=Ao.
Ab.M)[2]-B[0],B[3]-B[1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(
0,2);pos=[(Bf[0]+(((Bf[2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];pos=[pos[0],(Bf[1]+(((
Bf[3]-Bf[1])/2)|0))-((C8[1]/2)|0)];Ao.AsZ=pos;},_Init:function(aArg){C.Ry._Init.
call(this,aArg);this.__proto__=C.AVO;},_className:"Effects::ShowHideTransition"};
C.AeI={ADd:500,Su:function(){var Ao=A._NewObject(C.Afy,0);Ao.Dw=true;Ao.Bw=true;
Ao.AjU=false;Ao.ZZ=true;Ao.Ac8=true;Ao.Aes=false;Ao.AkO=[this,this.Aqo];Ao.Cr.Fu(
this.ADd);Ao.Cr.Cy=0;Ao.Cr.B5=255;Ao.Eb.Fu(this.ADd);Ao.Eb.W5(23);return Ao;},St:
function(){var Ao=A._NewObject(C.AxY,0);Ao.Dw=false;Ao.Bw=false;Ao.Ro=true;Ao.Ac8=
true;Ao.E4.Cy=255;Ao.E4.B5=0;Ao.E4.Fu(this.ADd);return Ao;},Aey:function(){var Ao=
C.Ry.Aey.call(this);Ao.ZZ=false;Ao.Bw=true;return Ao;},Aex:function(){var Ao=C.Ry.
Aex.call(this);Ao.AjK=true;Ao.Ro=false;Ao.Bw=true;return Ao;},Aqo:function(G){var
B;var Ao=(C.Afy.isPrototypeOf(G)?G:null);var Bf=[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[
1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(0,2);pos=[(Bf[0]+(((Bf[
2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];pos=[pos[0],(Bf[1]+(((Bf[3]-Bf[1])/2)|0))-((
C8[1]/2)|0)];Ao.Eb.B5=pos;if(((!Ao.P.Ab||!Ao.P.Ft())||!Ao.P.G$)||(((B=A.lb(Ao.P.
M,[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3])))Ao.P.H(A.abJ(Ao.
P.M,pos));},_Init:function(aArg){C.Ry._Init.call(this,aArg);this.__proto__=C.AeI;
},_className:"Effects::FadeInOutTransition"};C.AHl={Ks:0x12,AvD:0,Aes:false,Su:function(
){var Ao=A._NewObject(C.Afy,0);Ao.Dw=true;Ao.Bw=true;Ao.AjU=false;Ao.ZZ=true;Ao.
Ac8=true;Ao.Aes=this.Aes;Ao.AkO=[this,this.Aqo];Ao.Cr.Fu(500);Ao.Cr.AkZ(0);Ao.Cr.
Cy=0;Ao.Cr.B5=255;Ao.Eb.Fu(500);Ao.Eb.W5(23);Ao.Eb.AGq(0);Ao.Eb.AGr(0);Ao.Eb.Axi(
3);Ao.Eb.AFu(0.5);Ao.Eb.AGa(3);Ao.Eb.AFB(3);Ao.Eb.AFK(0.5);return Ao;},St:function(
){var Ao=A._NewObject(C.Afy,0);Ao.Dw=false;Ao.Bw=false;Ao.Ro=true;Ao.Ac8=true;Ao.
Aes=this.Aes;Ao.AkO=[this,this.A4r];Ao.Cr.Cy=255;Ao.Cr.B5=0;Ao.Cr.Fu(500);Ao.Cr.
AkZ(0);Ao.Eb.Fu(500);Ao.Eb.W5(23);Ao.Eb.AGq(0);Ao.Eb.AGr(0);Ao.Eb.Axi(3);Ao.Eb.AFu(
0.5);Ao.Eb.AGa(3);Ao.Eb.AFB(3);Ao.Eb.AFK(0.5);return Ao;},Aey:function(){var Ao=
C.Ry.Aey.call(this);Ao.ZZ=false;Ao.Bw=true;return Ao;},Aex:function(){var Ao=C.Ry.
Aex.call(this);Ao.AjK=true;Ao.Ro=false;Ao.Bw=true;return Ao;},Aqo:function(G){var
B;var Ao=(C.Afy.isPrototypeOf(G)?G:null);var Bu=this.Ks;var Bf=[0,0,(B=Ao.Ab.M)[
2]-B[0],B[3]-B[1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(0,2);if(((
Bu&0x4)===0x4))pos=[Bf[2]-C8[0],pos[1]];else if(((Bu&0x2)===0x2))pos=[(Bf[0]+(((
Bf[2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];if(((Bu&0x20)===0x20))pos=[pos[0],Bf[3
]-C8[1]];else if(((Bu&0x10)===0x10))pos=[pos[0],(Bf[1]+(((Bf[3]-Bf[1])/2)|0))-((
C8[1]/2)|0)];Ao.Eb.B5=pos;if(((!Ao.P.Ab||!Ao.P.Ft())||!Ao.P.G$)||(((B=A.lb(Ao.P.
M,[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]))){var HI=[(B=Ao.
Ab.M)[2]-B[0],B[3]-B[1]];switch(this.AvD){case 5:pos=[pos[0],-C8[1]];break;case 3:{
pos=[pos[0],-C8[1]];pos=[HI[0],pos[1]];}break;case 8:pos=[-C8[0],-C8[1]];break;case
2:pos=[HI[0],pos[1]];break;case 7:pos=[-C8[0],pos[1]];break;case 4:pos=[pos[0],HI[
1]];break;case 1:{pos=[pos[0],HI[1]];pos=[HI[0],pos[1]];}break;case 6:{pos=[pos[
0],HI[1]];pos=[-C8[0],pos[1]];}break;default:;}Ao.P.H(A.abJ(Ao.P.M,pos));}},A4r:
function(G){var B;var Ao=(C.Afy.isPrototypeOf(G)?G:null);var pos=Ao.P.M.slice(0,
2);var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var HI=[(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]];
switch(this.AvD){case 5:pos=[pos[0],HI[1]];break;case 3:{pos=[pos[0],HI[1]];pos=[-
C8[0],pos[1]];}break;case 8:{pos=[pos[0],HI[1]];pos=[HI[0],pos[1]];}break;case 2:
pos=[-C8[0],pos[1]];break;case 7:pos=[HI[0],pos[1]];break;case 4:pos=[pos[0],-C8[
1]];break;case 1:pos=[-C8[0],-C8[1]];break;case 6:{pos=[pos[0],-C8[1]];pos=[HI[0
],pos[1]];}break;default:;}Ao.Eb.B5=pos;},_Init:function(aArg){C.Ry._Init.call(this
,aArg);this.__proto__=C.AHl;},_className:"Effects::SlideTransition"};C.AfF={Su:function(
){var Ao=A._NewObject(C.Aty,0);Ao.Dw=true;Ao.Bw=true;Ao.AjU=false;Ao.ZZ=true;Ao.
Ac8=true;Ao.AkO=[this,this.Aqo];Ao.Cr.Fu(500);Ao.Cr.AkZ(0);Ao.Cr.Cy=0;Ao.Cr.B5=255;
Ao.Hb.Fu(500);Ao.Hb.W5(23);Ao.Hb.AGq(0);Ao.Hb.AGr(0);Ao.Hb.Axi(3);Ao.Hb.AFu(0.5);
Ao.Hb.AGa(3);Ao.Hb.AFB(3);Ao.Hb.AFK(0.5);Ao.WJ.AfE(0.5,0.5,1);return Ao;},St:function(
){var Ao=A._NewObject(C.Aty,0);Ao.Dw=false;Ao.Bw=false;Ao.Ro=true;Ao.Ac8=true;Ao.
AkO=[this,this.A4r];Ao.Cr.Cy=255;Ao.Cr.B5=0;Ao.Cr.Fu(500);Ao.Cr.AkZ(0);Ao.Hb.Fu(
500);Ao.Hb.W5(23);Ao.Hb.AGq(0);Ao.Hb.AGr(0);Ao.Hb.Axi(3);Ao.Hb.AFu(0.5);Ao.Hb.AGa(
3);Ao.Hb.AFB(3);Ao.Hb.AFK(0.5);Ao.WJ.AfE(0.5,0.5,1);return Ao;},Aey:function(){var
Ao=C.Ry.Aey.call(this);Ao.ZZ=false;Ao.Bw=true;return Ao;},Aex:function(){var Ao=
C.Ry.Aex.call(this);Ao.AjK=true;Ao.Ro=false;Ao.Bw=true;return Ao;},Aqo:function(
G){var B;var Ao=(C.Aty.isPrototypeOf(G)?G:null);var Bf=[0,0,(B=Ao.Ab.M)[2]-B[0],
B[3]-B[1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(0,2);pos=[(Bf[
0]+(((Bf[2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];pos=[pos[0],(Bf[1]+(((Bf[3]-Bf[1
])/2)|0))-((C8[1]/2)|0)];Ao.US=A.abf(pos,[(C8[0]/2)|0,(C8[1]/2)|0]);if(((!Ao.P.Ab||
!Ao.P.Ft())||!Ao.P.G$)||(((B=A.lb(Ao.P.M,[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]]))[0
]>=B[2])||(B[1]>=B[3])))Ao.P.H(A.abJ(Ao.P.M,A.abe(Ao.US,A.aaI([0,0,(B=Ao.P.M)[2]-
B[0],B[3]-B[1]]))));},A4r:function(G){var Ao=(C.Aty.isPrototypeOf(G)?G:null);Ao.
US=A.aaI(Ao.P.M);},_Init:function(aArg){C.Ry._Init.call(this,aArg);this.__proto__=
C.AfF;},_className:"Effects::ScaleTransition"};C.Aia={BF9:0,BGP:1,BGR:2,BGQ:3,BFy:
4,BFA:5,BFz:6,BHl:7,BHn:8,BHm:9,BE3:10,BE5:11,BE4:12,BEJ:13,BEL:14,BEK:15,BFp:16
,BFr:17,BFq:18,BEU:19,BEW:20,BEV:21,BFo:22,BFC:23,BFn:24,BFD:25,BE$:26};C.BFh={A59:
0x1,A58:0x2,A5_:0x4,A6b:0x8,A6a:0x10,A5$:0x20};C.AOL={Trigger:function(){A.Core.
Timer.Trigger.call(this);A.we(this,0);},_Init:function(aArg){A.Core.Timer._Init.
call(this,aArg);this.__proto__=C.AOL;},_className:"Effects::EffectTimerClass"};C.
AeE={_Init:function(){C.AOL._Init.call(this,0);this.Qe(15);this.Aq(true);},_ReInit:
function(){},_variants:function(){return this;},_this:null};C.AHz={PF:A.abi(12,0
,null),AlT:A.abi(12,0,null),_Init:function(aArg){(this.PF=[]).__proto__=C.AHz.PF;(
this.AlT=[]).__proto__=C.AHz.AlT;this.__proto__=C.AHz;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Effects::TimingList"};C.ADk={Ca:null,B$:null,A9l:function(At6){var Ao=this.B$;while(
!!Ao){Ao.ZG();Ao.P.U=Ao.P.U&~0x40000;Ao=Ao.Ai;}Ao=this.B$;while(!!Ao){A.pe(Ao.A4h
,Ao);Ao=Ao.Ai;}},A9k:function(At6){var Ao=this.B$;while(!!Ao){A.pe(Ao.ALg,Ao);Ao=
Ao.Ai;}this.B$=null;this.Ca=null;},S6:function(At6){var B;if(!this.B$)this.MI();
var Ao=this.B$;while(!!Ao){Ao.P.U=(Ao.P.U|0x40000)&~0x20000;Ao.P.Aqt=null;Ao=Ao.
Ai;}Ao=this.B$;while(!!Ao){(B=Ao.AkO)?B[1].call(B[0],Ao):null;Ao.S6();Ao=Ao.Ai;}
},MI:function(){var Ao=this.B$;while(!!Ao&&Ao.Awq())Ao=Ao.Ai;if(!Ao)A.Core.Alm.MI.
call(this);},BpR:function(FV){if(!FV)return;if(this.AR0())throw new Error(BC);if(
FV.PG!==this)throw new Error(E_);if(!!FV.Ai)FV.Ai.AJ=FV.AJ;else this.Ca=FV.AJ;if(
!!FV.AJ)FV.AJ.Ai=FV.Ai;else this.B$=FV.Ai;FV.PG=null;FV.Ai=null;FV.AJ=null;if(!!
FV.P)FV.P.Aqt=null;A.pe(FV.ALg,FV);if(!this.B$)this.Am5();},A52:function(FV){if(
!FV)return;if(this.AR0())throw new Error(Hu);if(!!FV.PG)throw new Error(I6);FV.AJ=
this.Ca;FV.Ai=null;if(!!this.Ca)this.Ca.Ai=FV;else this.B$=FV;this.Ca=FV;FV.PG=this;
},_Init:function(aArg){A.Core.Alm._Init.call(this,aArg);this.__proto__=C.ADk;},_Mark:
function(D){var B;A.Core.Alm._Mark.call(this,D);if((B=this.Ca)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.B$)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:
"Effects::FaderTask"};C.Atj={_Init:function(){C.AVO._Init.call(this,0);},_ReInit:
function(){},_variants:function(){return this;},_this:null};
C._Init=function(){C.Gp.__proto__=C.E4;C.AGM.__proto__=C.E4;C.AN5.__proto__=C.E4;
C.Nr.__proto__=C.E4;C.Atx.__proto__=C.ML;C.AxY.__proto__=C.ML;C.Afy.__proto__=C.
ML;C.Aty.__proto__=C.ML;C.AVO.__proto__=C.Ry;C.AeI.__proto__=C.Ry;C.AHl.__proto__=
C.Ry;C.AfF.__proto__=C.Ry;C.AOL.__proto__=A.Core.Timer;C.ADk.__proto__=A.Core.Alm;
};C._ReInit=function(){var B;if((B=C.AeE._this))B._ReInit(),C.AeE._ReInit.call(B
);if((B=C.Atj._this))B._ReInit(),C.Atj._ReInit.call(B);};C.DK=function(D){var B;
if((B=C.AeE._this)&&(B._cycle!=D))B._Done(C.AeE._this=null);if((B=C.Atj._this)&&(
B._cycle!=D))B._Done(C.Atj._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
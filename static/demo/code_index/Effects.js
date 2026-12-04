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
var I5="The fader belongs already to a task";
C.E4={Ne:null,timer:null,QM:null,SU:null,AhC:null,Ty:0,Ajl:0,Vq:0,Pr:0,AAp:0.001,
QI:0,Ee:0,Dy:0,AOF:0.5,A6t:3,AxK:3,Au4:0.5,Wa:3,AV5:0,AV4:0,J3:0,PL:1000,PV:0,Wi:
0,Ah3:0,Bw:false,Ak_:false,AVd:false,Aqn:false,AL2:false,Mu:function(G){var B;if(
!this.timer)return;if(!this.Ajl){if(this.AVd)this.Ajl=-1;else this.Ajl=1;this.Ty=
this.Ajl;this.Dy=this.timer.Bq;this.Ee=0;this.QI=-1;}var KP;if((this.Ajl>0)&&(this.
Ty>0))KP=this.BCY();else if((this.Ajl<0)&&(this.Ty<0))KP=this.BC1();else if(this.
Ajl>0)KP=this.BCZ();else KP=this.BC0();if(KP){this.Aq(false);(B=this.QM)?B[1].call(
B[0],this):null;(B=this.SU)?B[1].call(B[0],this):null;}},ALx:function(AN){var B;
if(!this.Ne&&(((this.Ah3===19)||(this.Ah3===20))||(this.Ah3===21))){var AJ8=this.
A6t+1;var BAh=Math.sqrt(this.AOF);var R3=0.5;var O;this.Ne=A._NewObject(C.AHr,0);
this.Ne.PA.Set(0,1);this.Ne.AlF.Set(0,1);for(O=1;O<AJ8;O=O+1){this.Ne.PA.Set(O,this.
Ne.PA.Get(O-1)*BAh);this.Ne.AlF.Set(O,this.Ne.AlF.Get(O-1)*this.AOF);R3=R3+this.
Ne.PA.Get(O);}var BBb=1/R3;this.Ne.PA.Set(0,0.5);R3=0;for(O=0;O<AJ8;O=O+1){this.
Ne.PA.Set(O,this.Ne.PA.Get(O)*BBb);R3=R3+this.Ne.PA.Get(O);}this.Ne.PA.Set(AJ8,this.
Ne.PA.Get(AJ8)+(1-R3));}if(this.Ak_){if(AN<0.5)AN=AN*2;else AN=2-(AN*2);}switch(
this.Ah3){case 1:AN=Math.pow(AN,this.Wa);break;case 2:{AN=1-AN;AN=1-Math.pow(AN,
this.Wa);}break;case 3:{AN=AN*2;if(AN<1)AN=Math.pow(AN,this.Wa)/2;else{AN=2-AN;AN=(
2-Math.pow(AN,this.Wa))*0.5;}}break;case 4:AN=(Math.pow(2.718,this.Wa*AN)-1)/(Math.
pow(2.718,this.Wa)-1);break;case 5:{AN=1-AN;AN=1-((Math.pow(2.718,this.Wa*AN)-1)
/(Math.pow(2.718,this.Wa)-1));}break;case 6:{AN=AN*2;if(AN<1)AN=((Math.pow(2.718
,this.Wa*AN)-1)/(Math.pow(2.718,this.Wa)-1))/2;else{AN=2-AN;AN=(2-((Math.pow(2.718
,this.Wa*AN)-1)/(Math.pow(2.718,this.Wa)-1)))*0.5;}}break;case 7:AN=1-Math.cos((
AN*90)*A.k$);break;case 8:AN=Math.sin((AN*90)*A.k$);break;case 9:{AN=AN*2;if(AN<
1){AN=1-Math.cos((AN*90)*A.k$);AN=AN*0.5;}else{AN=2-AN;AN=1-Math.cos((AN*90)*A.k$
);AN=(2-AN)*0.5;}}break;case 10:AN=1-Math.sqrt(1-(AN*AN));break;case 11:{AN=1-AN;
AN=Math.sqrt(1-(AN*AN));}break;case 12:{AN=AN*2;if(AN<1){AN=1-Math.sqrt(1-(AN*AN
));AN=AN*0.5;}else{AN=2-AN;AN=1-Math.sqrt(1-(AN*AN));AN=(2-AN)*0.5;}}break;case 13:
AN=((AN*AN)*AN)-((AN*this.Au4)*Math.sin((AN*180)*A.k$));break;case 14:{AN=1-AN;AN=((
AN*AN)*AN)-((AN*this.Au4)*Math.sin((AN*180)*A.k$));AN=1-AN;}break;case 15:{AN=AN
*2;if(AN<1){AN=((AN*AN)*AN)-((AN*this.Au4)*Math.sin((AN*180)*A.k$));AN=AN*0.5;}else{
AN=2-AN;AN=((AN*AN)*AN)-((AN*this.Au4)*Math.sin((AN*180)*A.k$));AN=(2-AN)*0.5;}}
break;case 16:AN=((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.AxK)))*A.k$);break;case
17:{AN=1-AN;AN=1-(((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.AxK)))*A.k$));}break;
case 18:{AN=AN*2;if(AN<1){AN=((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.AxK)))*A.
k$);AN=AN*0.5;}else{AN=2-AN;AN=((AN*AN)*AN)*Math.sin(((AN*90)*(1+(4*this.AxK)))*
A.k$);AN=(2-AN)*0.5;}}break;case 19:{var BD=this.Ne;var O=0;var GJ=0;var Le=BD.PA.
Get(0);var D$=1-AN;while(D$>Le){O=O+1;GJ=Le;Le=Le+BD.PA.Get(O);}AN=(D$-GJ)/(Le-GJ
);if(!O)AN=1-(AN*AN);else{AN=(2*AN)-1;AN=BD.AlF.Get(O)*(1-(AN*AN));}}break;case 20:{
var BD=this.Ne;var O=0;var GJ=0;var Le=BD.PA.Get(0);while(AN>Le){O=O+1;GJ=Le;Le=
Le+BD.PA.Get(O);}AN=(AN-GJ)/(Le-GJ);if(!O)AN=AN*AN;else{AN=(2*AN)-1;AN=1-(BD.AlF.
Get(O)*(1-(AN*AN)));}}break;case 21:{var BD=this.Ne;var O=0;var GJ=0;var Le=BD.PA.
Get(0);var LY=AN*2;var D$=LY-1;if(LY<1)D$=-D$;while(D$>Le){O=O+1;GJ=Le;Le=Le+BD.
PA.Get(O);}D$=(D$-GJ)/(Le-GJ);if(!O)D$=D$*D$;else{D$=(2*D$)-1;D$=1-(BD.AlF.Get(O
)*(1-(D$*D$)));}if(LY<1)AN=0.5*(1-D$);else AN=0.5*(1+D$);}break;default:if(this.
Aqn){var LY=AN;var AAQ=1-LY;AN=((AAQ*LY)*(this.Pr+1))+(LY*LY);}else if(this.AL2){
var LY=AN;var AAQ=1-LY;var Bd9=LY*LY;var BBs=AAQ*AAQ;AN=(((BBs*LY)*(this.Pr+1))+((
AAQ*Bd9)*(this.Vq+2)))+(Bd9*LY);}}this.Au9(AN);(B=this.AhC)?B[1].call(B[0],this):
null;},BC1:function(){var Aw=(this.timer.Bq-this.Dy)|0;if(Aw<0)Aw=-Aw;var LU=this.
Wi;var OG=this.Wi+this.PL;var Hi=this.PV+this.PL;var KP=false;var Ef=this.QI;if(
!this.Ee&&(Aw>=OG)){this.Ee=1;Aw=Aw-OG;this.Dy=this.Dy+OG;}if((this.Ee>0)&&(Aw>=
Hi)){var Ij=(Aw/Hi)|0;this.Ee=this.Ee+Ij;Aw=Aw-(Ij*Hi);this.Dy=this.Dy+(Ij*Hi);}
if((this.Ee>2)&&!this.J3)this.Ee=1;if(this.Ee>0)LU=this.PV;if((this.Ee>=this.J3)&&(
this.J3>0)){KP=true;Ef=0;}else if(Aw>=LU)Ef=1-((Aw-LU)*this.AAp);else if(Ef>=0)Ef=
0;if(Ef!==this.QI){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.QI){this.QI=Ef;this.ALx(
Ef);}return KP;},BC0:function(){var Aw=(this.Dy-this.timer.Bq)|0;var LU=this.Wi;
var OG=this.Wi+this.PL;var Hi=this.PV+this.PL;var KP=false;var Ef=this.QI;if((this.
Ee>1)&&(Aw<0)){var Ij=(((-Aw+Hi)-1)/Hi)|0;if((this.Ee-Ij)<=0)Ij=this.Ee-1;this.Ee=
this.Ee-Ij;Aw=Aw+(Ij*Hi);this.Dy=this.Dy+(Ij*Hi);}if(((this.Ee===1)&&(Aw<0))&&(this.
J3>0)){this.Ee=0;Aw=Aw+OG;this.Dy=this.Dy+OG;}if(((this.Ee===1)&&(Aw<0))&&!this.
J3){var Ij=(((-Aw+Hi)-1)/Hi)|0;Aw=Aw+(Ij*Hi);this.Dy=this.Dy+(Ij*Hi);}if(this.Ee>
0)LU=this.PV;if(Aw<0){KP=true;Ef=1;}else if(Aw>=LU)Ef=1-((Aw-LU)*this.AAp);else if(
Ef>=0)Ef=1;if(Ef!==this.QI){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.QI){this.QI=
Ef;this.ALx(Ef);}return KP;},BCZ:function(){var Aw=(this.Dy-this.timer.Bq)|0;var
LU=this.Wi;var OG=this.Wi+this.PL;var Hi=this.PV+this.PL;var KP=false;var Ef=this.
QI;if((this.Ee>1)&&(Aw<0)){var Ij=(((-Aw+Hi)-1)/Hi)|0;if((this.Ee-Ij)<=0)Ij=this.
Ee-1;this.Ee=this.Ee-Ij;Aw=Aw+(Ij*Hi);this.Dy=this.Dy+(Ij*Hi);}if(((this.Ee===1)&&(
Aw<0))&&(this.J3>0)){this.Ee=0;Aw=Aw+OG;this.Dy=this.Dy+OG;}if(((this.Ee===1)&&(
Aw<0))&&!this.J3){var Ij=(((-Aw+Hi)-1)/Hi)|0;Aw=Aw+(Ij*Hi);this.Dy=this.Dy+(Ij*Hi
);}if(this.Ee>0)LU=this.PV;if(Aw<0){KP=true;Ef=0;}else if(Aw>=LU)Ef=(Aw-LU)*this.
AAp;else if(Ef>=0)Ef=0;if(Ef!==this.QI){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.
QI){this.QI=Ef;this.ALx(Ef);}return KP;},BCY:function(){var Aw=(this.timer.Bq-this.
Dy)|0;if(Aw<0)Aw=-Aw;var LU=this.Wi;var OG=this.Wi+this.PL;var Hi=this.PV+this.PL;
var KP=false;var Ef=this.QI;if(!this.Ee&&(Aw>=OG)){this.Ee=1;Aw=Aw-OG;this.Dy=this.
Dy+OG;}if((this.Ee>0)&&(Aw>=Hi)){var Ij=(Aw/Hi)|0;this.Ee=this.Ee+Ij;Aw=Aw-(Ij*Hi
);this.Dy=this.Dy+(Ij*Hi);}if((this.Ee>2)&&!this.J3)this.Ee=1;if(this.Ee>0)LU=this.
PV;if((this.Ee>=this.J3)&&(this.J3>0)){KP=true;Ef=1;}else if(Aw>=LU)Ef=(Aw-LU)*this.
AAp;else if(Ef>=0)Ef=1;if(Ef!==this.QI){if(Ef<0)Ef=0;if(Ef>1)Ef=1;}if(Ef!==this.
QI){this.QI=Ef;this.ALx(Ef);}return KP;},Afp:function(E){if(this.AVd===E)return;
this.AVd=E;if(!this.Bw||!this.Ajl)return;if(E)this.Ty=-1;else this.Ty=1;this.Dy=(
this.timer.AvK()*2)-this.Dy;},AFC:function(E){if(E<0)E=0;if(E>1)E=1;this.AOF=E;}
,AFt:function(E){if(E<1)E=1;if(E>10)E=10;this.A6t=E;this.Ne=null;},AF4:function(
E){if(E<1)E=1;if(E>10)E=10;this.AxK=E;},AFm:function(E){if(E<0)E=0;if(E>10)E=10;
this.Au4=E;},Aw2:function(E){if(E<1)E=1;if(E>100)E=100;this.Wa=E;},AGj:function(
E){if(this.AV5===E)return;this.AV5=E;if(this.Ah3===26){this.Vq=E;this.Aqn=(this.
Pr===this.Vq)&&!!this.Pr;this.AL2=!this.Aqn&&(this.Pr!==this.Vq);}},AGi:function(
E){if(this.AV4===E)return;this.AV4=E;if(this.Ah3===26){this.Pr=E;this.Aqn=(this.
Pr===this.Vq)&&!!this.Pr;this.AL2=!this.Aqn&&(this.Pr!==this.Vq);}},WZ:function(
E){if(this.Ah3===E)return;this.Ah3=E;this.Ne=null;switch(E){case 24:{this.Pr=-1.1;
this.Vq=1.1;}break;case 22:{this.Pr=-1;this.Vq=-2;}break;case 23:{this.Pr=2;this.
Vq=1;}break;case 25:{this.Pr=1.1;this.Vq=-1.1;}break;case 0:{this.Pr=0;this.Vq=0;
}break;default:{this.Pr=this.AV4;this.Vq=this.AV5;}}this.Aqn=(this.Pr===this.Vq)&&
!!this.Pr;this.AL2=!this.Aqn&&(this.Pr!==this.Vq);},HR:function(E){if(E<0)E=0;this.
J3=E;},Fu:function(E){if(E<15)E=15;this.PL=E;this.AAp=1/E;},UF:function(E){if(E<
0)E=0;this.PV=E;},AkM:function(E){if(E<0)E=0;this.Wi=E;},Aq:function(E){if(this.
Bw===E)return;this.Bw=E;if(!E&&!!this.timer){A.z9([this,this.Mu],this.timer,0);this.
timer=null;}if(E){this.timer=A._GetAutoObject(C.Aey);A.zV([this,this.Mu],this.timer
,0);this.Ajl=0;A.pe([this,this.Mu],this);}},Au9:function(AaE){},Aoa:function(G){
this.Aq(false);},An_:function(G){if(this.Bw)this.Aq(false);this.Aq(true);},_Init:
function(aArg){this.__proto__=C.E4;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ne)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.QM)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.SU)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AhC)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Effects::Effect"};C.Gp={Q:null,A4:0,B5:255,Cy:0,Au9:function(AaE
){var F;this.A4=this.Cy+(Math.round((this.B5-this.Cy)*AaE)|0);if(!!this.Q)(F=this.
Q,F[2].call(F[0],this.A4));},_Init:function(aArg){C.E4._Init.call(this,aArg);this.
__proto__=C.Gp;},_Mark:function(D){var B;C.E4._Mark.call(this,D);if((B=this.Q)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:"Effects::Int32Effect"};C.AGE={
Q:null,A4:A.wf,B5:Cg,Cy:A.wf,Au9:function(AaE){var F;var Es=this.Cy[0];var Dj=this.
Cy[1];Es=Es+(Math.round((this.B5[0]-Es)*AaE)|0);Dj=Dj+(Math.round((this.B5[1]-Dj
)*AaE)|0);this.A4=[Es,Dj];if(!!this.Q)(F=this.Q,F[2].call(F[0],this.A4));},_Init:
function(aArg){C.E4._Init.call(this,aArg);this.__proto__=C.AGE;},_Mark:function(
D){var B;C.E4._Mark.call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);},_className:"Effects::PointEffect"};C.ANY={Q:null,A4:0,B5:0xFFFFFFFF,Cy:0,Au9:
function(AaE){var F;var Py=this.Cy&0xFF;var AaP=(this.Cy>>8)&0xFF;var AlL=(this.
Cy>>16)&0xFF;var AlE=(this.Cy>>24)&0xFF;Py=Py+((((this.B5&0xFF)-Py)*AaE)|0);AaP=
AaP+(((((this.B5>>8)&0xFF)-AaP)*AaE)|0);AlL=AlL+(((((this.B5>>16)&0xFF)-AlL)*AaE
)|0);AlE=AlE+(((((this.B5>>24)&0xFF)-AlE)*AaE)|0);if(Py<0)Py=0;if(Py>255)Py=255;
if(AaP<0)AaP=0;if(AaP>255)AaP=255;if(AlL<0)AlL=0;if(AlL>255)AlL=255;if(AlE<0)AlE=
0;if(AlE>255)AlE=255;this.A4=(Py&0xFF)|((AaP&0xFF)<<8)|((AlL&0xFF)<<16)|((AlE&0xFF
)<<24);if(!!this.Q)(F=this.Q,F[2].call(F[0],this.A4));},_Init:function(aArg){C.E4.
_Init.call(this,aArg);this.__proto__=C.ANY;},_Mark:function(D){var B;C.E4._Mark.
call(this,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);},_className:
"Effects::ColorEffect"};C.Nm={A4:0,B5:1,Cy:0,Au9:function(AaE){this.A4=this.Cy+((
this.B5-this.Cy)*AaE);},_Init:function(aArg){C.E4._Init.call(this,aArg);this.__proto__=
C.Nm;},_className:"Effects::FloatEffect"};C.TY={timer:null,Q:null,Ee:0,Dy:0,J3:0
,PL:1000,PV:1000,Wi:0,Bw:false,Cy:false,B5:true,Mu:function(G){var F;if(!this.timer
)return;if(this.Ee<0){this.Dy=this.timer.Bq;this.Ee=0;}var Aw=(this.timer.Bq-this.
Dy)|0;var OG=this.Wi+this.PL;var Hi=this.PV+this.PL;var LU=this.Wi;var Ju=this.Ee;
if(!Ju&&(Aw>=OG)){Ju=1;Aw=Aw-OG;}if((Ju>0)&&(Aw>=Hi)){var Ij=(Aw/Hi)|0;Aw=Aw-(Ij
*Hi);Ju=Ju+Ij;}if((Ju>2)&&!this.J3)Ju=1;if(Ju!==this.Ee){this.Dy=this.timer.Bq-(((
B=Aw)<0)?B+0x100000000:B);this.Ee=Ju;}if(Ju>0)LU=this.PV;var KP=(Ju>=this.J3)&&(
this.J3>0);if(!!this.Q){if(!KP&&(Aw>=LU))(F=this.Q,F[2].call(F[0],this.Cy));if(KP||((
Aw<LU)&&(Ju>0)))(F=this.Q,F[2].call(F[0],this.B5));}if(KP)this.Aq(false);},HR:function(
E){if(E<0)E=0;this.J3=E;},Fu:function(E){if(E<100)E=100;this.PL=E;},UF:function(
E){if(E<0)E=0;this.PV=E;},AkM:function(E){if(E<0)E=0;this.Wi=E;},Aq:function(E){
if(this.Bw===E)return;this.Bw=E;if(!E&&!!this.timer){A.z9([this,this.Mu],this.timer
,0);this.timer=null;}if(E){this.timer=A._GetAutoObject(C.Aey);A.zV([this,this.Mu
],this.timer,0);this.Ee=-1;}},Aoa:function(G){this.Aq(false);},An_:function(G){if(
this.Bw)this.Aq(false);this.Aq(true);},_Init:function(aArg){this.__proto__=C.TY;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Effects::BoolEffect"};
C.MH={PB:null,AJ:null,Ai:null,Ab:null,P:null,AK_:null,A37:null,AkB:null,Dw:true,
Bw:true,Ac1:true,Ajx:false,AjH:true,ZU:true,Rm:true,ME:function(){if(!!this.PB)this.
PB.ME();},Av_:function(){return true;},ZB:function(){},S2:function(){this.ME();}
,_Init:function(aArg){this.__proto__=C.MH;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.PB)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ab)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.P)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AK_)&&((
B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.A37)&&((B=B[0])._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AkB)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Effects::Fader"};C.As_={AsA:A.wf,M9:false,Av_:function(){return this.M9;},ZB:function(
){if(!this.Dw&&!!this.P.Ab)this.P.Y(false);if((!this.Dw&&this.Rm)&&!!this.P.Ab)this.
P.Ab.HS(this.P);if(!this.Bw)this.P.Aq(false);},S2:function(){if(this.Bw)this.P.Aq(
true);if((this.Dw||this.Ajx)&&!this.P.Ab){this.P.Y(false);this.Ab.J(this.P,0);}if(
this.Dw&&this.ZU)this.P.Ab.ZT(this.P);if(this.Dw&&this.AjH)this.P.Ab.Bb(this.P);
if(this.Dw&&!this.Ac1)this.P.H(A.abJ(this.P.M,this.AsA));if(this.Dw){this.P.C0(255
);this.P.Y(true);}if(!this.Dw&&(this.Ab.AV===this.P))this.Ab.Bb(null);this.M9=true;
this.ME();},_Init:function(aArg){C.MH._Init.call(this,aArg);this.__proto__=C.As_;
},_className:"Effects::VisibilityFader"};C.AxG={E4:null,M9:false,Aqq:false,Av_:function(
){return this.M9;},ZB:function(){if(this.Dw)this.P.C0(this.E4.B5);if(!this.Dw&&!
this.P.G_)this.P.Y(false);if((!this.Dw&&this.Rm)&&!!this.P.Ab)this.P.Ab.HS(this.
P);if(!this.Bw)this.P.Aq(false);},S2:function(){var B;if(this.Ac1){if(this.P.Ft(
)&&!!this.P.Ab)this.E4.Cy=this.P.G_;else this.E4.Cy=0;}var AAs=((!this.P.Ab||!this.
P.G_)||!this.P.Ft())||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[
0]>=B[2])||(B[1]>=B[3]));var AAt=((!this.Dw&&((!this.P.Ab||!this.P.Ft())||this.Rm
))||!this.E4.B5)||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=
B[2])||(B[1]>=B[3]));if(AAs&&AAt){this.E4.Cy=0;this.E4.B5=0;}this.Aqq=this.P.AS$(
);if(this.Bw)this.P.Aq(true);if((this.Dw||this.Ajx)&&!this.P.Ab){this.P.Y(false);
this.Ab.J(this.P,0);}if(this.Dw&&this.ZU)this.P.Ab.ZT(this.P);if(this.Dw&&this.AjH
)this.P.Ab.Bb(this.P);if(!this.Dw&&(this.Ab.AV===this.P))this.Ab.Bb(null);if(this.
Dw&&!this.P.Ft()){this.P.C0(this.E4.Cy);this.P.Y(true);}if(!this.Dw&&((!this.P.Ab||
!this.P.Ft())||!this.P.G_)){this.M9=true;this.ME();return;}if(!this.Dw&&(this.E4.
Cy===this.E4.B5))this.P.C0(this.E4.Cy);if(this.P.G_===this.E4.B5){this.M9=true;this.
ME();return;}if(this.E4.Cy===this.E4.B5){this.M9=true;this.ME();return;}if(!this.
E4.J3)this.E4.HR(1);this.E4.Q=[B=this.P,B.AwE,B.A1b];this.E4.Afp(false);this.E4.
Ak_=false;this.E4.SU=[this,this.Ai1];this.E4.AhC=null;this.E4.Aq(true);},Ai1:function(
G){this.M9=true;this.ME();},_Init:function(aArg){C.MH._Init.call(this,aArg);C.Gp.
_Init.call(this.E4={I:this},0);this.__proto__=C.AxG;},_Done:function(){this.__proto__=
C.MH;this.E4._Done();C.MH._Done.call(this);},_ReInit:function(){C.MH._ReInit.call(
this);this.E4._ReInit();},_Mark:function(D){var B;C.MH._Mark.call(this,D);if((B=
this.E4)._cycle!=D)B._Mark(B._cycle=D);},_className:"Effects::OpacityFader"};C.Afs={
Cr:null,Eb:null,Aem:false,M9:false,Aqq:false,Av_:function(){return this.M9;},ZB:
function(){if(this.Dw){this.P.C0(this.Cr.B5);this.P.H(A.abJ(this.P.M,this.Eb.B5)
);}if(!this.Dw&&!this.P.G_)this.P.Y(false);if((!this.Dw&&this.Rm)&&!!this.P.Ab)this.
P.Ab.HS(this.P);if(this.Aem)this.P.Ar4(this.Aqq);if(!this.Bw)this.P.Aq(false);},
S2:function(){var B;if(this.Ac1){if(this.P.Ft()&&!!this.P.Ab)this.Cr.Cy=this.P.G_;
else this.Cr.Cy=0;this.Eb.Cy=this.P.M.slice(0,2);}var AAs=((!this.P.Ab||!this.P.
G_)||!this.P.Ft())||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0
]>=B[2])||(B[1]>=B[3]));var AAt=((!this.Dw&&((!this.P.Ab||!this.P.Ft())||this.Rm
))||!this.Cr.B5)||(((B=A.lb(A.abh([0,0,(B=this.P.M)[2]-B[0],B[3]-B[1]],this.Eb.B5
),[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]));if(AAs&&AAt){
this.Cr.Cy=0;this.Cr.B5=0;this.Eb.Cy=this.Eb.B5;}this.Aqq=this.P.AS$();if(this.Bw
)this.P.Aq(true);if((this.Dw||this.Ajx)&&!this.P.Ab){this.P.Y(false);this.Ab.J(this.
P,0);}if(this.Dw&&this.ZU)this.P.Ab.ZT(this.P);if(this.Dw&&this.AjH)this.P.Ab.Bb(
this.P);if(!this.Dw&&(this.Ab.AV===this.P))this.Ab.Bb(null);if(this.Dw&&!this.P.
Ft()){this.P.H(A.abJ(this.P.M,this.Eb.Cy));this.P.C0(this.Cr.Cy);this.P.Y(true);
}if(!this.Dw&&((!this.P.Ab||!this.P.Ft())||!this.P.G_)){this.M9=true;this.ME();return;
}if(!this.Dw&&A.aaX(this.Eb.Cy,this.Eb.B5))this.P.H(A.abJ(this.P.M,this.Eb.Cy));
if(!this.Dw&&(this.Cr.Cy===this.Cr.B5))this.P.C0(this.Cr.Cy);if((this.P.G_===this.
Cr.B5)&&A.aaX(this.P.M.slice(0,2),this.Eb.B5)){this.M9=true;this.ME();return;}if((
this.Cr.Cy===this.Cr.B5)&&A.aaX(this.Eb.Cy,this.Eb.B5)){this.M9=true;this.ME();return;
}if(!this.Cr.J3)this.Cr.HR(1);if(!this.Eb.J3)this.Eb.HR(1);if(this.Aem)this.P.Ar4(
true);this.Eb.Q=null;this.Eb.Afp(false);this.Eb.Ak_=false;this.Eb.SU=[this,this.
Ai1];this.Eb.AhC=[this,this.AAY];this.Cr.Q=[B=this.P,B.AwE,B.A1b];this.Cr.Afp(false
);this.Cr.Ak_=false;this.Cr.SU=[this,this.Ai1];this.Cr.AhC=null;this.Eb.Aq(!A.aaX(
this.Eb.Cy,this.Eb.B5));this.Cr.Aq(this.Cr.Cy!==this.Cr.B5);},Ai1:function(G){this.
M9=!this.Cr.Bw&&!this.Eb.Bw;this.ME();},AAY:function(G){this.P.H(A.abJ(this.P.M,
this.Eb.A4));},_Init:function(aArg){C.MH._Init.call(this,aArg);C.Gp._Init.call(this.
Cr={I:this},0);C.AGE._Init.call(this.Eb={I:this},0);this.__proto__=C.Afs;},_Done:
function(){this.__proto__=C.MH;this.Cr._Done();this.Eb._Done();C.MH._Done.call(this
);},_ReInit:function(){C.MH._ReInit.call(this);this.Cr._ReInit();this.Eb._ReInit(
);},_Mark:function(D){var B;C.MH._Mark.call(this,D);if((B=this.Cr)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Eb)._cycle!=D)B._Mark(B._cycle=D);},_className:"Effects::PositionFader"
};C.As$={Ad2:null,Cr:null,Ha:null,WD:null,FW:null,UL:A.wf,AkW:A.wf,M9:false,Aqq:
false,Av_:function(){return this.M9;},ZB:function(){if(this.Dw){this.P.C0(this.Cr.
B5);this.P.H(A.abh(A.abg(this.P.M,A.aaI(this.P.M)),this.UL));this.P.Y(true);}if(
!this.Dw&&!this.Cr.B5){this.P.C0(0);this.P.Y(false);}if(((!this.Dw&&(this.Cr.B5>
0))&&!!this.P.Ab)&&!this.Rm){this.P.C0(this.Cr.B5);this.P.H(A.abh(A.abg(this.P.M
,A.aaI(this.P.M)),this.UL));this.P.Y(true);}if((!this.Dw&&this.Rm)&&!!this.P.Ab)
this.P.Ab.HS(this.P);this.P.Ar4(this.Aqq);if(!!this.Ad2)this.Ab.HS(this.Ad2);if(
!this.Bw)this.P.Aq(false);},S2:function(){var B;if(this.Ac1){if(this.P.Ft()&&!!this.
P.Ab)this.Cr.Cy=this.P.G_;else this.Cr.Cy=0;this.AkW=A.aaI(this.P.M);}var AAs=((
!this.P.Ab||!this.P.G_)||!this.P.Ft())||(((B=A.lb(this.P.M,[0,0,(B=this.Ab.M)[2]-
B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]));var AAt=((!this.Dw&&((!this.P.Ab||!this.
P.Ft())||this.Rm))||!this.Cr.B5)||(((B=A.lb(A.abh(A.abg(this.P.M,A.aaI(this.P.M)
),this.UL),[0,0,(B=this.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]));if(AAs&&
AAt){this.Cr.Cy=0;this.Cr.B5=0;this.AkW=this.UL;this.WD.A8A();}this.Aqq=this.P.AS$(
);if(this.Bw)this.P.Aq(true);if((this.Dw||this.Ajx)&&!this.P.Ab){this.P.Y(false);
this.Ab.J(this.P,0);}if(this.Dw&&this.ZU)this.P.Ab.ZT(this.P);if(this.Dw&&this.AjH
)this.P.Ab.Bb(this.P);if(!this.Dw&&(this.Ab.AV===this.P))this.Ab.Bb(null);if(this.
Dw&&!this.P.Ft())this.P.C0(this.Cr.Cy);if((!this.Dw&&A.aaX(this.AkW,this.UL))&&this.
WD.AEo())this.P.H(A.abh(A.abg(this.P.M,A.aaI(this.P.M)),this.AkW));if(!this.Dw&&(
this.Cr.Cy===this.Cr.B5))this.P.C0(this.Cr.Cy);if(!this.Dw&&((!this.P.Ab||!this.
P.Ft())||!this.P.G_)){this.M9=true;this.ME();return;}if(((this.Dw&&(this.P.G_===
this.Cr.B5))&&A.aaX(A.aaI(this.P.M),this.UL))&&this.P.Ft()){this.M9=true;this.ME(
);return;}if(((!this.Dw&&(this.P.G_===this.Cr.B5))&&A.aaX(A.aaI(this.P.M),this.UL
))&&this.WD.AEo()){this.M9=true;this.ME();return;}if(((this.Cr.Cy===this.Cr.B5)&&
A.aaX(this.AkW,this.UL))&&this.WD.AEo()){this.M9=true;this.ME();return;}this.P.Ar4(
true);this.P.Y(false);this.Ad2=A._NewObject(A.acg.AWv,0);this.Ad2.BnP(this.P);this.
Ad2.C0(this.Cr.Cy);this.Ad2.BoK(A.aaI([0,0,(B=this.P.M)[2]-B[0],B[3]-B[1]]));this.
P.Ab.AMJ(this.Ad2,this.P);if(!this.Cr.J3)this.Cr.HR(1);if(!this.Ha.J3)this.Ha.HR(
1);this.Ha.Afp(false);this.Ha.Ak_=false;this.Ha.SU=[this,this.Ai1];this.Ha.AhC=[
this,this.AAY];if(this.Dw){this.Ha.Cy=0;this.Ha.B5=1;}else{this.Ha.Cy=1;this.Ha.
B5=0;}this.Cr.Q=[B=this.Ad2,B.AwE,B.C0];this.Cr.Afp(false);this.Cr.Ak_=false;this.
Cr.SU=[this,this.Ai1];this.Cr.AhC=null;this.Ha.Aq(!A.aaX(this.AkW,this.UL)||!this.
WD.AEo());this.Cr.Aq(this.Cr.Cy!==this.Cr.B5);},Ai1:function(G){this.M9=!this.Cr.
Bw&&!this.Ha.Bw;this.ME();},AAY:function(G){var B;var ABO=A.abe(this.UL,this.AkW
);if(!this.Dw)ABO=[-ABO[0],-ABO[1]];this.FW.A8A();this.FW.Ag$=this.WD.Ag$;this.FW.
Brb(ABO[0],ABO[1],0);this.FW.BkI(this.WD,this.FW,this.Ha.A4);if(this.Dw)this.Ad2.
Ba5(this.AkW,this.FW);else this.Ad2.Ba5(this.UL,this.FW);},_Init:function(aArg){
C.MH._Init.call(this,aArg);C.Gp._Init.call(this.Cr={I:this},0);C.Nm._Init.call(this.
Ha={I:this},0);A.Graphics.Aym._Init.call(this.WD={I:this},0);A.Graphics.Aym._Init.
call(this.FW={I:this},0);this.__proto__=C.As$;},_Done:function(){this.__proto__=
C.MH;this.Cr._Done();this.Ha._Done();this.WD._Done();this.FW._Done();C.MH._Done.
call(this);},_ReInit:function(){C.MH._ReInit.call(this);this.Cr._ReInit();this.Ha.
_ReInit();this.WD._ReInit();this.FW._ReInit();},_Mark:function(D){var B;C.MH._Mark.
call(this,D);if((B=this.Ad2)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Cr)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ha)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
WD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.FW)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Effects::WarpFader"};C.Rw={Ss:function(){return null;},Sr:function(
){return null;},Aes:function(){return this.Ss();},Aer:function(){return this.Sr(
);},_Init:function(aArg){this.__proto__=C.Rw;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Effects::Transition"
};C.AVF={Ss:function(){var Ao=A._NewObject(C.As_,0);Ao.Dw=true;Ao.Bw=true;Ao.AjH=
false;Ao.ZU=true;Ao.Ac1=false;Ao.AkB=[this,this.Ap0];return Ao;},Sr:function(){var
Ao=A._NewObject(C.As_,0);Ao.Dw=false;Ao.Bw=false;Ao.Rm=true;return Ao;},Aes:function(
){var Ao=C.Rw.Aes.call(this);Ao.ZU=false;Ao.Bw=true;return Ao;},Aer:function(){var
Ao=A._NewObject(C.As_,0);Ao.Dw=false;Ao.Bw=true;Ao.Ajx=true;Ao.Rm=false;return Ao;
},Ap0:function(G){var B;var Ao=(C.As_.isPrototypeOf(G)?G:null);var Bf=[0,0,(B=Ao.
Ab.M)[2]-B[0],B[3]-B[1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(
0,2);pos=[(Bf[0]+(((Bf[2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];pos=[pos[0],(Bf[1]+(((
Bf[3]-Bf[1])/2)|0))-((C8[1]/2)|0)];Ao.AsA=pos;},_Init:function(aArg){C.Rw._Init.
call(this,aArg);this.__proto__=C.AVF;},_className:"Effects::ShowHideTransition"};
C.AeC={AC7:500,Ss:function(){var Ao=A._NewObject(C.Afs,0);Ao.Dw=true;Ao.Bw=true;
Ao.AjH=false;Ao.ZU=true;Ao.Ac1=true;Ao.Aem=false;Ao.AkB=[this,this.Ap0];Ao.Cr.Fu(
this.AC7);Ao.Cr.Cy=0;Ao.Cr.B5=255;Ao.Eb.Fu(this.AC7);Ao.Eb.WZ(23);return Ao;},Sr:
function(){var Ao=A._NewObject(C.AxG,0);Ao.Dw=false;Ao.Bw=false;Ao.Rm=true;Ao.Ac1=
true;Ao.E4.Cy=255;Ao.E4.B5=0;Ao.E4.Fu(this.AC7);return Ao;},Aes:function(){var Ao=
C.Rw.Aes.call(this);Ao.ZU=false;Ao.Bw=true;return Ao;},Aer:function(){var Ao=C.Rw.
Aer.call(this);Ao.Ajx=true;Ao.Rm=false;Ao.Bw=true;return Ao;},Ap0:function(G){var
B;var Ao=(C.Afs.isPrototypeOf(G)?G:null);var Bf=[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[
1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(0,2);pos=[(Bf[0]+(((Bf[
2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];pos=[pos[0],(Bf[1]+(((Bf[3]-Bf[1])/2)|0))-((
C8[1]/2)|0)];Ao.Eb.B5=pos;if(((!Ao.P.Ab||!Ao.P.Ft())||!Ao.P.G_)||(((B=A.lb(Ao.P.
M,[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3])))Ao.P.H(A.abJ(Ao.
P.M,pos));},_Init:function(aArg){C.Rw._Init.call(this,aArg);this.__proto__=C.AeC;
},_className:"Effects::FadeInOutTransition"};C.AHd={Kq:0x12,Avl:0,Aem:false,Ss:function(
){var Ao=A._NewObject(C.Afs,0);Ao.Dw=true;Ao.Bw=true;Ao.AjH=false;Ao.ZU=true;Ao.
Ac1=true;Ao.Aem=this.Aem;Ao.AkB=[this,this.Ap0];Ao.Cr.Fu(500);Ao.Cr.AkM(0);Ao.Cr.
Cy=0;Ao.Cr.B5=255;Ao.Eb.Fu(500);Ao.Eb.WZ(23);Ao.Eb.AGi(0);Ao.Eb.AGj(0);Ao.Eb.Aw2(
3);Ao.Eb.AFm(0.5);Ao.Eb.AF4(3);Ao.Eb.AFt(3);Ao.Eb.AFC(0.5);return Ao;},Sr:function(
){var Ao=A._NewObject(C.Afs,0);Ao.Dw=false;Ao.Bw=false;Ao.Rm=true;Ao.Ac1=true;Ao.
Aem=this.Aem;Ao.AkB=[this,this.A4f];Ao.Cr.Cy=255;Ao.Cr.B5=0;Ao.Cr.Fu(500);Ao.Cr.
AkM(0);Ao.Eb.Fu(500);Ao.Eb.WZ(23);Ao.Eb.AGi(0);Ao.Eb.AGj(0);Ao.Eb.Aw2(3);Ao.Eb.AFm(
0.5);Ao.Eb.AF4(3);Ao.Eb.AFt(3);Ao.Eb.AFC(0.5);return Ao;},Aes:function(){var Ao=
C.Rw.Aes.call(this);Ao.ZU=false;Ao.Bw=true;return Ao;},Aer:function(){var Ao=C.Rw.
Aer.call(this);Ao.Ajx=true;Ao.Rm=false;Ao.Bw=true;return Ao;},Ap0:function(G){var
B;var Ao=(C.Afs.isPrototypeOf(G)?G:null);var Bu=this.Kq;var Bf=[0,0,(B=Ao.Ab.M)[
2]-B[0],B[3]-B[1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(0,2);if(((
Bu&0x4)===0x4))pos=[Bf[2]-C8[0],pos[1]];else if(((Bu&0x2)===0x2))pos=[(Bf[0]+(((
Bf[2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];if(((Bu&0x20)===0x20))pos=[pos[0],Bf[3
]-C8[1]];else if(((Bu&0x10)===0x10))pos=[pos[0],(Bf[1]+(((Bf[3]-Bf[1])/2)|0))-((
C8[1]/2)|0)];Ao.Eb.B5=pos;if(((!Ao.P.Ab||!Ao.P.Ft())||!Ao.P.G_)||(((B=A.lb(Ao.P.
M,[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]]))[0]>=B[2])||(B[1]>=B[3]))){var HG=[(B=Ao.
Ab.M)[2]-B[0],B[3]-B[1]];switch(this.Avl){case 5:pos=[pos[0],-C8[1]];break;case 3:{
pos=[pos[0],-C8[1]];pos=[HG[0],pos[1]];}break;case 8:pos=[-C8[0],-C8[1]];break;case
2:pos=[HG[0],pos[1]];break;case 7:pos=[-C8[0],pos[1]];break;case 4:pos=[pos[0],HG[
1]];break;case 1:{pos=[pos[0],HG[1]];pos=[HG[0],pos[1]];}break;case 6:{pos=[pos[
0],HG[1]];pos=[-C8[0],pos[1]];}break;default:;}Ao.P.H(A.abJ(Ao.P.M,pos));}},A4f:
function(G){var B;var Ao=(C.Afs.isPrototypeOf(G)?G:null);var pos=Ao.P.M.slice(0,
2);var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var HG=[(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]];
switch(this.Avl){case 5:pos=[pos[0],HG[1]];break;case 3:{pos=[pos[0],HG[1]];pos=[-
C8[0],pos[1]];}break;case 8:{pos=[pos[0],HG[1]];pos=[HG[0],pos[1]];}break;case 2:
pos=[-C8[0],pos[1]];break;case 7:pos=[HG[0],pos[1]];break;case 4:pos=[pos[0],-C8[
1]];break;case 1:pos=[-C8[0],-C8[1]];break;case 6:{pos=[pos[0],-C8[1]];pos=[HG[0
],pos[1]];}break;default:;}Ao.Eb.B5=pos;},_Init:function(aArg){C.Rw._Init.call(this
,aArg);this.__proto__=C.AHd;},_className:"Effects::SlideTransition"};C.Afz={Ss:function(
){var Ao=A._NewObject(C.As$,0);Ao.Dw=true;Ao.Bw=true;Ao.AjH=false;Ao.ZU=true;Ao.
Ac1=true;Ao.AkB=[this,this.Ap0];Ao.Cr.Fu(500);Ao.Cr.AkM(0);Ao.Cr.Cy=0;Ao.Cr.B5=255;
Ao.Ha.Fu(500);Ao.Ha.WZ(23);Ao.Ha.AGi(0);Ao.Ha.AGj(0);Ao.Ha.Aw2(3);Ao.Ha.AFm(0.5);
Ao.Ha.AF4(3);Ao.Ha.AFt(3);Ao.Ha.AFC(0.5);Ao.WD.Afy(0.5,0.5,1);return Ao;},Sr:function(
){var Ao=A._NewObject(C.As$,0);Ao.Dw=false;Ao.Bw=false;Ao.Rm=true;Ao.Ac1=true;Ao.
AkB=[this,this.A4f];Ao.Cr.Cy=255;Ao.Cr.B5=0;Ao.Cr.Fu(500);Ao.Cr.AkM(0);Ao.Ha.Fu(
500);Ao.Ha.WZ(23);Ao.Ha.AGi(0);Ao.Ha.AGj(0);Ao.Ha.Aw2(3);Ao.Ha.AFm(0.5);Ao.Ha.AF4(
3);Ao.Ha.AFt(3);Ao.Ha.AFC(0.5);Ao.WD.Afy(0.5,0.5,1);return Ao;},Aes:function(){var
Ao=C.Rw.Aes.call(this);Ao.ZU=false;Ao.Bw=true;return Ao;},Aer:function(){var Ao=
C.Rw.Aer.call(this);Ao.Ajx=true;Ao.Rm=false;Ao.Bw=true;return Ao;},Ap0:function(
G){var B;var Ao=(C.As$.isPrototypeOf(G)?G:null);var Bf=[0,0,(B=Ao.Ab.M)[2]-B[0],
B[3]-B[1]];var C8=[(B=Ao.P.M)[2]-B[0],B[3]-B[1]];var pos=Bf.slice(0,2);pos=[(Bf[
0]+(((Bf[2]-Bf[0])/2)|0))-((C8[0]/2)|0),pos[1]];pos=[pos[0],(Bf[1]+(((Bf[3]-Bf[1
])/2)|0))-((C8[1]/2)|0)];Ao.UL=A.abf(pos,[(C8[0]/2)|0,(C8[1]/2)|0]);if(((!Ao.P.Ab||
!Ao.P.Ft())||!Ao.P.G_)||(((B=A.lb(Ao.P.M,[0,0,(B=Ao.Ab.M)[2]-B[0],B[3]-B[1]]))[0
]>=B[2])||(B[1]>=B[3])))Ao.P.H(A.abJ(Ao.P.M,A.abe(Ao.UL,A.aaI([0,0,(B=Ao.P.M)[2]-
B[0],B[3]-B[1]]))));},A4f:function(G){var Ao=(C.As$.isPrototypeOf(G)?G:null);Ao.
UL=A.aaI(Ao.P.M);},_Init:function(aArg){C.Rw._Init.call(this,aArg);this.__proto__=
C.Afz;},_className:"Effects::ScaleTransition"};C.Ah3={BFS:0,BGx:1,BGz:2,BGy:3,BFh:
4,BFj:5,BFi:6,BG6:7,BG8:8,BG7:9,BEM:10,BEO:11,BEN:12,BEs:13,BEu:14,BEt:15,BE_:16
,BFa:17,BE$:18,BED:19,BEF:20,BEE:21,BE9:22,BFl:23,BE8:24,BFm:25,BEU:26};C.BE2={A5X:
0x1,A5W:0x2,A5Y:0x4,A51:0x8,A50:0x10,A5Z:0x20};C.AOE={Trigger:function(){A.Core.
Timer.Trigger.call(this);A.we(this,0);},_Init:function(aArg){A.Core.Timer._Init.
call(this,aArg);this.__proto__=C.AOE;},_className:"Effects::EffectTimerClass"};C.
Aey={_Init:function(){C.AOE._Init.call(this,0);this.P$(15);this.Aq(true);},_ReInit:
function(){},_variants:function(){return this;},_this:null};C.AHr={PA:A.abi(12,0
,null),AlF:A.abi(12,0,null),_Init:function(aArg){(this.PA=[]).__proto__=C.AHr.PA;(
this.AlF=[]).__proto__=C.AHr.AlF;this.__proto__=C.AHr;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Effects::TimingList"};C.ADc={Ca:null,B$:null,A9c:function(AtP){var Ao=this.B$;while(
!!Ao){Ao.ZB();Ao.P.U=Ao.P.U&~0x40000;Ao=Ao.Ai;}Ao=this.B$;while(!!Ao){A.pe(Ao.A37
,Ao);Ao=Ao.Ai;}},A9b:function(AtP){var Ao=this.B$;while(!!Ao){A.pe(Ao.AK_,Ao);Ao=
Ao.Ai;}this.B$=null;this.Ca=null;},S2:function(AtP){var B;if(!this.B$)this.ME();
var Ao=this.B$;while(!!Ao){Ao.P.U=(Ao.P.U|0x40000)&~0x20000;Ao.P.Ap5=null;Ao=Ao.
Ai;}Ao=this.B$;while(!!Ao){(B=Ao.AkB)?B[1].call(B[0],Ao):null;Ao.S2();Ao=Ao.Ai;}
},ME:function(){var Ao=this.B$;while(!!Ao&&Ao.Av_())Ao=Ao.Ai;if(!Ao)A.Core.Ak$.ME.
call(this);},BpF:function(FV){if(!FV)return;if(this.ARS())throw new Error(BC);if(
FV.PB!==this)throw new Error(E_);if(!!FV.Ai)FV.Ai.AJ=FV.AJ;else this.Ca=FV.AJ;if(
!!FV.AJ)FV.AJ.Ai=FV.Ai;else this.B$=FV.Ai;FV.PB=null;FV.Ai=null;FV.AJ=null;if(!!
FV.P)FV.P.Ap5=null;A.pe(FV.AK_,FV);if(!this.B$)this.AmP();},A5Q:function(FV){if(
!FV)return;if(this.ARS())throw new Error(Ht);if(!!FV.PB)throw new Error(I5);FV.AJ=
this.Ca;FV.Ai=null;if(!!this.Ca)this.Ca.Ai=FV;else this.B$=FV;this.Ca=FV;FV.PB=this;
},_Init:function(aArg){A.Core.Ak$._Init.call(this,aArg);this.__proto__=C.ADc;},_Mark:
function(D){var B;A.Core.Ak$._Mark.call(this,D);if((B=this.Ca)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.B$)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:
"Effects::FaderTask"};C.AsV={_Init:function(){C.AVF._Init.call(this,0);},_ReInit:
function(){},_variants:function(){return this;},_this:null};
C._Init=function(){C.Gp.__proto__=C.E4;C.AGE.__proto__=C.E4;C.ANY.__proto__=C.E4;
C.Nm.__proto__=C.E4;C.As_.__proto__=C.MH;C.AxG.__proto__=C.MH;C.Afs.__proto__=C.
MH;C.As$.__proto__=C.MH;C.AVF.__proto__=C.Rw;C.AeC.__proto__=C.Rw;C.AHd.__proto__=
C.Rw;C.Afz.__proto__=C.Rw;C.AOE.__proto__=A.Core.Timer;C.ADc.__proto__=A.Core.Ak$;
};C._ReInit=function(){var B;if((B=C.Aey._this))B._ReInit(),C.Aey._ReInit.call(B
);if((B=C.AsV._this))B._ReInit(),C.AsV._ReInit.call(B);};C.DJ=function(D){var B;
if((B=C.Aey._this)&&(B._cycle!=D))B._Done(C.Aey._this=null);if((B=C.AsV._this)&&(
B._cycle!=D))B._Done(C.AsV._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
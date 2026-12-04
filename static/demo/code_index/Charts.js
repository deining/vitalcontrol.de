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
);if(index.acv)throw new Error("The unit file 'Charts.js' included twice!");index.
acv=(function(){var A=index;var C={};
var Cg=[10,10];var BC=[80,50];var E_=[0,0,360,240];var Ht=[0,0,370,270];var I5=[0
,0,260,240];
C.A6O={Ai:null,Qk:0,Ql:0,_Init:function(aArg){this.__proto__=C.A6O;A.h7++;},_Done:
function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var
B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D)
)B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Charts::Coord"
};C.DS={E3:null,ArF:null,PN:null,Background:null,ArG:0xFFFFFFFF,ArH:3,Am0:0xFFFFFFFF
,Am1:0,Abu:A.wf,Asz:Cg,A6j:0xFF000000,ADZ:0xFF6E0E0C,AHE:0xFF6E0E0C,OW:BC,AqY:0,
Kv:function(C2,aClip,aOffset,Cl,aBlend){var B;var XV=0;var XW=0;var ABc=0;var ABd=
0;var RU=this.M[0]+aOffset[0];var RW=this.M[1]+aOffset[1];var Apm=this.Am0;var ApL=
this.ArG;var ApH=this.ADZ;var Aqp=this.AHE;var Al8=this.ArH/2;var RT=this.Am1/2;
var Ko=(((Cl+1)*this.G_)>>8)+1;aBlend=aBlend&&((this.U&0x2)===0x2);if(Ko<256){Apm=(
Apm&0x00FFFFFF)|((((((Apm>>24)&0xFF)*Ko)>>8)&0xFF)<<24);ApL=(ApL&0x00FFFFFF)|((((((
ApL>>24)&0xFF)*Ko)>>8)&0xFF)<<24);ApH=(ApH&0x00FFFFFF)|((((((ApH>>24)&0xFF)*Ko)>>
8)&0xFF)<<24);Aqp=(Aqp&0x00FFFFFF)|((((((Aqp>>24)&0xFF)*Ko)>>8)&0xFF)<<24);}A.Core.
P.Kv.call(this,C2,aClip,aOffset,Cl,aBlend);if(((this.ADZ>>24)&0xFF)>0){var Dj;for(
Dj=this.Abu[1]+RW;Dj>=RW;Dj=Dj-this.OW[1])C2.Avo(aClip,[RU,Dj],[RU+((B=this.M)[2
]-B[0]),Dj],ApH,ApH,aBlend);for(Dj=(this.Abu[1]+RW)+this.OW[1];Dj<(RW+((B=this.M
)[3]-B[1]));Dj=Dj+this.OW[1])C2.Avo(aClip,[RU,Dj],[RU+((B=this.M)[2]-B[0]),Dj],ApH
,ApH,aBlend);}if(((this.AHE>>24)&0xFF)>0){var Es;for(Es=this.Abu[0]+RU;Es>=RU;Es=
Es-this.OW[0])C2.Avo(aClip,[Es,RW],[Es,RW+((B=this.M)[3]-B[1])],Aqp,Aqp,aBlend);
for(Es=(this.Abu[0]+RU)+this.OW[0];Es<(RU+((B=this.M)[2]-B[0]));Es=Es+this.OW[0]
)C2.Avo(aClip,[Es,RW],[Es,RW+((B=this.M)[3]-B[1])],Aqp,Aqp,aBlend);}if(!this.E3)
return;var JK=this.E3.AlY;if(!!JK){XV=(RU+this.Abu[0])+(JK.Qk*this.Asz[0]);XW=(RW+
this.Abu[1])+(JK.Ql*this.Asz[1]);JK=JK.Ai;}while(!!JK){ABc=(RU+this.Abu[0])+(JK.
Qk*this.Asz[0]);ABd=(RW+this.Abu[1])+(JK.Ql*this.Asz[1]);var Kg=ABc-XV;var Kh=ABd-
XW;var I9=Math.sqrt((Kg*Kg)+(Kh*Kh));if(!!I9){Kg=Kg/I9;Kh=Kh/I9;}if(!!this.ArF)C2.
Ah6(aClip,this.ArF,0,XV-(Kh*Al8),XW+(Kg*Al8),1,XV+(Kh*Al8),XW-(Kg*Al8),1,ABc+(Kh
*Al8),ABd-(Kg*Al8),1,ABc-(Kh*Al8),ABd+(Kg*Al8),1,[0,0,this.ArF.FrameSize[0],this.
ArF.FrameSize[1]],ApL,ApL,ApL,ApL,aBlend,true);if((this.Am1>0)&&!!this.PN)C2.Ah6(
aClip,this.PN,this.AqY,XV-RT,XW-RT,1,XV+RT,XW-RT,1,XV+RT,XW+RT,1,XV-RT,XW+RT,1,[
0,0,this.PN.FrameSize[0],this.PN.FrameSize[1]],Apm,Apm,Apm,Apm,aBlend,true);XV=ABc;
XW=ABd;JK=JK.Ai;}if((this.Am1>0)&&!!this.PN)C2.Ah6(aClip,this.PN,this.AqY,XV-RT,
XW-RT,1,XV+RT,XW-RT,1,XV+RT,XW+RT,1,XV-RT,XW+RT,1,[0,0,this.PN.FrameSize[0],this.
PN.FrameSize[1]],this.Am0,this.Am0,this.Am0,this.Am0,aBlend,true);},Afe:function(
E){var B;this.E3=E;this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},AT0:function(
E){var B;if(E===this.ArG)return;this.ArG=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-
B[1]]);},AT1:function(E){var B;if(E<0.5)E=0.5;if(E>10)E=10;this.ArH=E;this.Bj([0
,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},Bni:function(E){var B;if(E===this.Am0)return;
this.Am0=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},ATP:function(E){var B;if(
E<1)E=0;if(E>25)E=25;this.Am1=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},Bne:
function(E){var B;if(A.aaX(E,this.Abu))return;this.Abu=E;this.Bj([0,0,(B=this.M)[
2]-B[0],B[3]-B[1]]);},Box:function(E){var B;if(!E[0])E=[1,E[1]];if(!E[1])E=[E[0]
,1];if(A.aaX(E,this.Asz))return;this.Asz=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-
B[1]]);},Bm4:function(E){if(E===this.A6j)return;this.A6j=E;this.Background.L(E);
},BnR:function(E){var B;if(E===this.ADZ)return;this.ADZ=E;this.Bj([0,0,(B=this.M
)[2]-B[0],B[3]-B[1]]);},BoU:function(E){var B;if(E===this.AHE)return;this.AHE=E;
this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},AnO:function(E){var B;if(E[0]<10)E=[
10,E[1]];if(E[1]<10)E=[E[0],10];if(A.aaX(E,this.OW))return;this.OW=E;this.Bj([0,
0,(B=this.M)[2]-B[0],B[3]-B[1]]);},ATN:function(E){var B;if(E===this.PN)return;this.
PN=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},ATO:function(E){var B;if(E<0)
E=0;this.AqY=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);
this.__proto__=C.DS;this.H(E_);this.Background.A1(0x3F);this.Background.H(Ht);this.
Background.L(0xFF000000);this.J(this.Background,0);this.ArF=A.aaL(C.ASc);this.PN=
A.aaL(C.AC6);},_Done:function(){this.__proto__=A.Core.P;this.Background._Done();
A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
Background._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.E3)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ArF)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.PN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Charts::Graph"};C.ACN={AlY:null,AAD:
null,A0:0,AEI:10,Yx:function(){this.AlY=null;this.AAD=null;this.A0=0;},Aqw:function(
aX,aY){var JK=null;if((this.AEI>0)&&(this.A0===this.AEI)){JK=this.AlY;this.AlY=JK.
Ai;JK.Ai=null;this.A0=this.A0-1;}else JK=A._NewObject(C.A6O,0);JK.Qk=aX;JK.Ql=aY;
if(!this.AlY){this.AlY=JK;this.AAD=JK;this.A0=1;}else{this.AAD.Ai=JK;this.AAD=JK;
this.A0=this.A0+1;}},Axb:function(E){if(E<1)E=1;this.AEI=E;},_Init:function(aArg
){this.__proto__=C.ACN;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){var B;if((B=this.AlY)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AAD)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Charts::CoordList"
};C.ASc={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsLine7x100.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[7,100],FrameDelay:0,_this:
null}};C.S3={W7:null,AgH:null,Oi:null,AGD:270,AGX:1,Kv:function(C2,aClip,aOffset
,Cl,aBlend){var VE;var Bd0;VE=0;Bd0=this.AGD;while(VE<0)VE=VE+360;while(VE>=360)
VE=VE-360;var RU=(((this.M[2]+this.M[0])/2)|0)+aOffset[0];var RW=(((this.M[3]+this.
M[1])/2)|0)+aOffset[1];A.Core.P.Kv.call(this,C2,aClip,aOffset,Cl,aBlend);if(!!this.
Oi&&(this.Oi.AHt>0)){var Hj=this.Oi.K_;while(!!Hj){var FH=(Hj.A4/this.Oi.AHt)*Bd0;
this.Bd6(C2,aClip,RU,RW,VE,FH,this.AGX,0,Hj.AR,Cl,aBlend);VE=VE+FH;if(VE>=360)VE=
VE-360;Hj=Hj.Ai;}}else this.Bd6(C2,aClip,RU,RW,VE,this.AGD,this.AGX,0,0xFF800000
,Cl,aBlend);},Bow:function(E){var B;if(E<0)E=0;if(E>360)E=360;if(E===this.AGD)return;
this.AGD=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},BoI:function(E){var B;if(
E===this.W7)return;this.W7=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},BoG:function(
E){var B;if(E<0.01)E=0.01;if(E>1.1)E=1.1;if(E===this.AGX)return;this.AGX=E;this.
Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},Bd6:function(C2,aClip,aX,aY,aStartAngle
,Xy,AlC,A1M,aColor,Cl,aBlend){var B;var JT;var JL;var AgA;var AgB;var AgC;var AgD;
var BgD;var BgE;var Amj;var Amk;var LQ;var B6=aColor;var Ko=(((Cl+1)*this.G_)>>8
)+1;aBlend=aBlend&&((this.U&0x2)===0x2);if(Ko<256)B6=(B6&0x00FFFFFF)|((((((B6>>24
)&0xFF)*Ko)>>8)&0xFF)<<24);if(!this.W7)return;var B0=this.W7.FrameSize[0];var BN=
this.W7.FrameSize[1];var I$=0;if(Xy>=360){aStartAngle=0;Xy=360;}if(A1M>0){var Bd2=
aStartAngle+(Xy/2);JT=Math.sin(Bd2*A.k$);JL=Math.cos(Bd2*A.k$);aX=aX+((A1M*JT)|0
);aY=aY-((A1M*JL)|0);}while(aStartAngle>=90){aStartAngle=aStartAngle-90;I$=I$+90;
}if(!this.AgH||!A.aaX(this.AgH.FrameSize,this.W7.FrameSize)){this.AgH=A._NewObject(
A.Graphics.Canvas,0);this.AgH.Ar8(this.W7.FrameSize);}if((aStartAngle>0)&&((aStartAngle+
Xy)<90)){JT=Math.sin(Xy*A.k$);JL=Math.cos(Xy*A.k$);AgA=(-B0*JL)+(BN*JT);AgB=(-BN
*JL)-(B0*JT);AgC=BN*JT;AgD=-BN*JL;Amj=-B0*JL;Amk=-B0*JT;this.AgH.AvC([0,0,B0,BN]
,[0,0,this.AgH.FrameSize[0],this.AgH.FrameSize[1]],0x00000000,0x00000000,0x00000000
,0x00000000,false);this.AgH.Ah6([0,0,B0,BN],this.W7,0,AgA,AgB+BN,1,AgC,AgD+BN,1,
0,BN,1,Amj,Amk+BN,1,[0,0,B0,BN],B6,B6,B6,B6,true,true);JT=Math.sin((aStartAngle+
I$)*A.k$)*AlC;JL=Math.cos((aStartAngle+I$)*A.k$)*AlC;AgA=BN*JT;AgB=-BN*JL;AgC=(B0
*JL)+(BN*JT);AgD=(-BN*JL)+(B0*JT);BgD=B0*JL;BgE=B0*JT;C2.Ah6(aClip,this.AgH,0,AgA+
aX,AgB+aY,1,AgC+aX,AgD+aY,1,BgD+aX,BgE+aY,1,aX,aY,1,[0,0,B0,BN],0xFFFFFFFF,0xFFFFFFFF
,0xFFFFFFFF,0xFFFFFFFF,aBlend,true);}else{if(aStartAngle>0){JT=Math.sin(((90+I$)+
aStartAngle)*A.k$)*AlC;JL=Math.cos(((90+I$)+aStartAngle)*A.k$)*AlC;AgA=(-B0*JL)+(
BN*JT);AgB=(-BN*JL)-(B0*JT);AgC=BN*JT;AgD=-BN*JL;Amj=-B0*JL;Amk=-B0*JT;if(!I$)LQ=[
aX,-10000,10000,aY];else if(I$===90)LQ=[aX,aY,10000,10000];else if(I$===180)LQ=[-
10000,aY,aX,10000];else LQ=[-10000,-10000,aX,aY];C2.Ah6(A.lb(aClip,LQ),this.W7,0
,AgA+aX,AgB+aY,1,AgC+aX,AgD+aY,1,aX,aY,1,Amj+aX,Amk+aY,1,[0,0,B0,BN],B6,B6,B6,B6
,aBlend,true);I$=I$+90;if(I$>=360)I$=I$-360;Xy=Xy-(90-aStartAngle);}while(Xy>=90
){JT=Math.sin((90+I$)*A.k$)*AlC;JL=Math.cos((90+I$)*A.k$)*AlC;AgA=(-B0*JL)+(BN*JT
);AgB=(-BN*JL)-(B0*JT);AgC=BN*JT;AgD=-BN*JL;Amj=-B0*JL;Amk=-B0*JT;if(!I$)LQ=[aX,-
10000,10000,aY];else if(I$===90)LQ=[aX,aY,10000,10000];else if(I$===180)LQ=[-10000
,aY,aX,10000];else LQ=[-10000,-10000,aX,aY];C2.Ah6(A.lb(aClip,LQ),this.W7,0,AgA+
aX,AgB+aY,1,AgC+aX,AgD+aY,1,aX,aY,1,Amj+aX,Amk+aY,1,[0,0,B0,BN],B6,B6,B6,B6,aBlend
,true);I$=I$+90;if(I$>=360)I$=I$-360;Xy=Xy-90;}JT=Math.sin((Xy+I$)*A.k$)*AlC;JL=
Math.cos((Xy+I$)*A.k$)*AlC;AgA=(-B0*JL)+(BN*JT);AgB=(-BN*JL)-(B0*JT);AgC=BN*JT;AgD=-
BN*JL;Amj=-B0*JL;Amk=-B0*JT;if(!I$)LQ=[aX,-10000,10000,aY];else if(I$===90)LQ=[aX
,aY,10000,10000];else if(I$===180)LQ=[-10000,aY,aX,10000];else LQ=[-10000,-10000
,aX,aY];C2.Ah6(A.lb(aClip,LQ),this.W7,0,AgA+aX,AgB+aY,1,AgC+aX,AgD+aY,1,aX,aY,1,
Amj+aX,Amk+aY,1,[0,0,B0,BN],B6,B6,B6,B6,aBlend,true);}},Acp:function(E){var B;this.
Oi=E;this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);this.__proto__=C.S3;this.H(I5);this.W7=A.aaL(C.
AUF);},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.W7)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AgH)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Oi)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Charts::PieChart"};C.
AUF={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsPie100_1.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[8,8],FrameDelay:0,_this:null
}};C.Record={Ai:null,A4:0,AR:0xFFFFFFFF,_Init:function(aArg){this.__proto__=C.Record;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I
)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Charts::Record"};C.AU8={K_:null,M$:null,A0:10,AHt:0,OJ:function(A8,aColor){var Hj;
Hj=A._NewObject(C.Record,0);Hj.A4=A8;Hj.AR=aColor;if(!this.K_){this.K_=Hj;this.M$=
Hj;this.A0=1;}else{this.M$.Ai=Hj;this.M$=Hj;this.A0=this.A0+1;}this.AHt=this.AHt+
A8;},_Init:function(aArg){this.__proto__=C.AU8;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.K_)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.M$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Charts::RecordList"};C.AUG={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsPie100_3.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[100,100],FrameDelay:0,_this:
null}};C.AC6={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsDots8x8.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:10,FrameSize:[8,8],FrameDelay:0,_this:
null}};
C._Init=function(){C.DS.__proto__=A.Core.P;C.S3.__proto__=A.Core.P;};C._ReInit=function(
){};C.DJ=function(D){var B;if((B=C.ASc[0]._this)&&(B._cycle!=D))B._Done(C.ASc[0].
_this=null);if((B=C.AUF[0]._this)&&(B._cycle!=D))B._Done(C.AUF[0]._this=null);if((
B=C.AUG[0]._this)&&(B._cycle!=D))B._Done(C.AUG[0]._this=null);if((B=C.AC6[0]._this
)&&(B._cycle!=D))B._Done(C.AC6[0]._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
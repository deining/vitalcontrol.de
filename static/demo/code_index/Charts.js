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
var Cg=[10,10];var BC=[80,50];var E_=[0,0,360,240];var Ht=[0,0,370,270];var I6=[0
,0,260,240];
C.A6U={Ai:null,Qo:0,Qp:0,_Init:function(aArg){this.__proto__=C.A6U;A.h7++;},_Done:
function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var
B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D)
)B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Charts::Coord"
};C.DS={E3:null,Ar2:null,PT:null,Background:null,Ar3:0xFFFFFFFF,Ar4:3,Anb:0xFFFFFFFF
,Anc:0,Abz:A.wf,AsW:Cg,A6q:0xFF000000,AD6:0xFF6E0E0C,AHM:0xFF6E0E0C,OZ:BC,Ark:0,
Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;var XX=0;var XY=0;var ABi=0;var ABj=
0;var RZ=this.M[0]+aOffset[0];var R0=this.M[1]+aOffset[1];var ApK=this.Anb;var Ap9=
this.Ar3;var Ap5=this.AD6;var AqN=this.AHM;var Amk=this.Ar4/2;var RY=this.Anc/2;
var Kq=(((Cl+1)*this.G_)>>8)+1;aBlend=aBlend&&((this.U&0x2)===0x2);if(Kq<256){ApK=(
ApK&0x00FFFFFF)|((((((ApK>>24)&0xFF)*Kq)>>8)&0xFF)<<24);Ap9=(Ap9&0x00FFFFFF)|((((((
Ap9>>24)&0xFF)*Kq)>>8)&0xFF)<<24);Ap5=(Ap5&0x00FFFFFF)|((((((Ap5>>24)&0xFF)*Kq)>>
8)&0xFF)<<24);AqN=(AqN&0x00FFFFFF)|((((((AqN>>24)&0xFF)*Kq)>>8)&0xFF)<<24);}A.Core.
P.Kx.call(this,C2,aClip,aOffset,Cl,aBlend);if(((this.AD6>>24)&0xFF)>0){var Dj;for(
Dj=this.Abz[1]+R0;Dj>=R0;Dj=Dj-this.OZ[1])C2.AvE(aClip,[RZ,Dj],[RZ+((B=this.M)[2
]-B[0]),Dj],Ap5,Ap5,aBlend);for(Dj=(this.Abz[1]+R0)+this.OZ[1];Dj<(R0+((B=this.M
)[3]-B[1]));Dj=Dj+this.OZ[1])C2.AvE(aClip,[RZ,Dj],[RZ+((B=this.M)[2]-B[0]),Dj],Ap5
,Ap5,aBlend);}if(((this.AHM>>24)&0xFF)>0){var Es;for(Es=this.Abz[0]+RZ;Es>=RZ;Es=
Es-this.OZ[0])C2.AvE(aClip,[Es,R0],[Es,R0+((B=this.M)[3]-B[1])],AqN,AqN,aBlend);
for(Es=(this.Abz[0]+RZ)+this.OZ[0];Es<(RZ+((B=this.M)[2]-B[0]));Es=Es+this.OZ[0]
)C2.AvE(aClip,[Es,R0],[Es,R0+((B=this.M)[3]-B[1])],AqN,AqN,aBlend);}if(!this.E3)
return;var JL=this.E3.Ama;if(!!JL){XX=(RZ+this.Abz[0])+(JL.Qo*this.AsW[0]);XY=(R0+
this.Abz[1])+(JL.Qp*this.AsW[1]);JL=JL.Ai;}while(!!JL){ABi=(RZ+this.Abz[0])+(JL.
Qo*this.AsW[0]);ABj=(R0+this.Abz[1])+(JL.Qp*this.AsW[1]);var Ki=ABi-XX;var Kj=ABj-
XY;var I_=Math.sqrt((Ki*Ki)+(Kj*Kj));if(!!I_){Ki=Ki/I_;Kj=Kj/I_;}if(!!this.Ar2)C2.
Aid(aClip,this.Ar2,0,XX-(Kj*Amk),XY+(Ki*Amk),1,XX+(Kj*Amk),XY-(Ki*Amk),1,ABi+(Kj
*Amk),ABj-(Ki*Amk),1,ABi-(Kj*Amk),ABj+(Ki*Amk),1,[0,0,this.Ar2.FrameSize[0],this.
Ar2.FrameSize[1]],Ap9,Ap9,Ap9,Ap9,aBlend,true);if((this.Anc>0)&&!!this.PT)C2.Aid(
aClip,this.PT,this.Ark,XX-RY,XY-RY,1,XX+RY,XY-RY,1,XX+RY,XY+RY,1,XX-RY,XY+RY,1,[
0,0,this.PT.FrameSize[0],this.PT.FrameSize[1]],ApK,ApK,ApK,ApK,aBlend,true);XX=ABi;
XY=ABj;JL=JL.Ai;}if((this.Anc>0)&&!!this.PT)C2.Aid(aClip,this.PT,this.Ark,XX-RY,
XY-RY,1,XX+RY,XY-RY,1,XX+RY,XY+RY,1,XX-RY,XY+RY,1,[0,0,this.PT.FrameSize[0],this.
PT.FrameSize[1]],this.Anb,this.Anb,this.Anb,this.Anb,aBlend,true);},Afi:function(
E){var B;this.E3=E;this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},AT6:function(
E){var B;if(E===this.Ar3)return;this.Ar3=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-
B[1]]);},AT7:function(E){var B;if(E<0.5)E=0.5;if(E>10)E=10;this.Ar4=E;this.Bj([0
,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},Bnr:function(E){var B;if(E===this.Anb)return;
this.Anb=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},ATV:function(E){var B;if(
E<1)E=0;if(E>25)E=25;this.Anc=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},Bnn:
function(E){var B;if(A.aaX(E,this.Abz))return;this.Abz=E;this.Bj([0,0,(B=this.M)[
2]-B[0],B[3]-B[1]]);},BoG:function(E){var B;if(!E[0])E=[1,E[1]];if(!E[1])E=[E[0]
,1];if(A.aaX(E,this.AsW))return;this.AsW=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-
B[1]]);},Bnb:function(E){if(E===this.A6q)return;this.A6q=E;this.Background.L(E);
},Bn0:function(E){var B;if(E===this.AD6)return;this.AD6=E;this.Bj([0,0,(B=this.M
)[2]-B[0],B[3]-B[1]]);},Bo3:function(E){var B;if(E===this.AHM)return;this.AHM=E;
this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},An2:function(E){var B;if(E[0]<10)E=[
10,E[1]];if(E[1]<10)E=[E[0],10];if(A.aaX(E,this.OZ))return;this.OZ=E;this.Bj([0,
0,(B=this.M)[2]-B[0],B[3]-B[1]]);},ATT:function(E){var B;if(E===this.PT)return;this.
PT=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},ATU:function(E){var B;if(E<0)
E=0;this.Ark=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);
this.__proto__=C.DS;this.H(E_);this.Background.A1(0x3F);this.Background.H(Ht);this.
Background.L(0xFF000000);this.J(this.Background,0);this.Ar2=A.aaL(C.ASi);this.PT=
A.aaL(C.ADb);},_Done:function(){this.__proto__=A.Core.P;this.Background._Done();
A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
Background._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.E3)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ar2)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.PT)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Charts::Graph"};C.ACT={Ama:null,AAI:
null,A0:0,AEP:10,Yz:function(){this.Ama=null;this.AAI=null;this.A0=0;},AqU:function(
aX,aY){var JL=null;if((this.AEP>0)&&(this.A0===this.AEP)){JL=this.Ama;this.Ama=JL.
Ai;JL.Ai=null;this.A0=this.A0-1;}else JL=A._NewObject(C.A6U,0);JL.Qo=aX;JL.Qp=aY;
if(!this.Ama){this.Ama=JL;this.AAI=JL;this.A0=1;}else{this.AAI.Ai=JL;this.AAI=JL;
this.A0=this.A0+1;}},Axr:function(E){if(E<1)E=1;this.AEP=E;},_Init:function(aArg
){this.__proto__=C.ACT;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){var B;if((B=this.Ama)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AAI)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Charts::CoordList"
};C.ASi={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsLine7x100.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[7,100],FrameDelay:0,_this:
null}};C.S8={W_:null,AgP:null,Om:null,AGK:270,AG4:1,Kx:function(C2,aClip,aOffset
,Cl,aBlend){var VI;var Bd6;VI=0;Bd6=this.AGK;while(VI<0)VI=VI+360;while(VI>=360)
VI=VI-360;var RZ=(((this.M[2]+this.M[0])/2)|0)+aOffset[0];var R0=(((this.M[3]+this.
M[1])/2)|0)+aOffset[1];A.Core.P.Kx.call(this,C2,aClip,aOffset,Cl,aBlend);if(!!this.
Om&&(this.Om.AHA>0)){var Hj=this.Om.La;while(!!Hj){var FH=(Hj.A4/this.Om.AHA)*Bd6;
this.Bea(C2,aClip,RZ,R0,VI,FH,this.AG4,0,Hj.AR,Cl,aBlend);VI=VI+FH;if(VI>=360)VI=
VI-360;Hj=Hj.Ai;}}else this.Bea(C2,aClip,RZ,R0,VI,this.AGK,this.AG4,0,0xFF800000
,Cl,aBlend);},BoF:function(E){var B;if(E<0)E=0;if(E>360)E=360;if(E===this.AGK)return;
this.AGK=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},BoR:function(E){var B;if(
E===this.W_)return;this.W_=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},BoP:function(
E){var B;if(E<0.01)E=0.01;if(E>1.1)E=1.1;if(E===this.AG4)return;this.AG4=E;this.
Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},Bea:function(C2,aClip,aX,aY,aStartAngle
,XA,AlQ,A1T,aColor,Cl,aBlend){var B;var JU;var JM;var AgI;var AgJ;var AgK;var AgL;
var BgJ;var BgK;var Amx;var Amy;var LS;var B6=aColor;var Kq=(((Cl+1)*this.G_)>>8
)+1;aBlend=aBlend&&((this.U&0x2)===0x2);if(Kq<256)B6=(B6&0x00FFFFFF)|((((((B6>>24
)&0xFF)*Kq)>>8)&0xFF)<<24);if(!this.W_)return;var B0=this.W_.FrameSize[0];var BO=
this.W_.FrameSize[1];var Ja=0;if(XA>=360){aStartAngle=0;XA=360;}if(A1T>0){var Bd8=
aStartAngle+(XA/2);JU=Math.sin(Bd8*A.k$);JM=Math.cos(Bd8*A.k$);aX=aX+((A1T*JU)|0
);aY=aY-((A1T*JM)|0);}while(aStartAngle>=90){aStartAngle=aStartAngle-90;Ja=Ja+90;
}if(!this.AgP||!A.aaX(this.AgP.FrameSize,this.W_.FrameSize)){this.AgP=A._NewObject(
A.Graphics.Canvas,0);this.AgP.Ast(this.W_.FrameSize);}if((aStartAngle>0)&&((aStartAngle+
XA)<90)){JU=Math.sin(XA*A.k$);JM=Math.cos(XA*A.k$);AgI=(-B0*JM)+(BO*JU);AgJ=(-BO
*JM)-(B0*JU);AgK=BO*JU;AgL=-BO*JM;Amx=-B0*JM;Amy=-B0*JU;this.AgP.AvS([0,0,B0,BO]
,[0,0,this.AgP.FrameSize[0],this.AgP.FrameSize[1]],0x00000000,0x00000000,0x00000000
,0x00000000,false);this.AgP.Aid([0,0,B0,BO],this.W_,0,AgI,AgJ+BO,1,AgK,AgL+BO,1,
0,BO,1,Amx,Amy+BO,1,[0,0,B0,BO],B6,B6,B6,B6,true,true);JU=Math.sin((aStartAngle+
Ja)*A.k$)*AlQ;JM=Math.cos((aStartAngle+Ja)*A.k$)*AlQ;AgI=BO*JU;AgJ=-BO*JM;AgK=(B0
*JM)+(BO*JU);AgL=(-BO*JM)+(B0*JU);BgJ=B0*JM;BgK=B0*JU;C2.Aid(aClip,this.AgP,0,AgI+
aX,AgJ+aY,1,AgK+aX,AgL+aY,1,BgJ+aX,BgK+aY,1,aX,aY,1,[0,0,B0,BO],0xFFFFFFFF,0xFFFFFFFF
,0xFFFFFFFF,0xFFFFFFFF,aBlend,true);}else{if(aStartAngle>0){JU=Math.sin(((90+Ja)+
aStartAngle)*A.k$)*AlQ;JM=Math.cos(((90+Ja)+aStartAngle)*A.k$)*AlQ;AgI=(-B0*JM)+(
BO*JU);AgJ=(-BO*JM)-(B0*JU);AgK=BO*JU;AgL=-BO*JM;Amx=-B0*JM;Amy=-B0*JU;if(!Ja)LS=[
aX,-10000,10000,aY];else if(Ja===90)LS=[aX,aY,10000,10000];else if(Ja===180)LS=[-
10000,aY,aX,10000];else LS=[-10000,-10000,aX,aY];C2.Aid(A.lb(aClip,LS),this.W_,0
,AgI+aX,AgJ+aY,1,AgK+aX,AgL+aY,1,aX,aY,1,Amx+aX,Amy+aY,1,[0,0,B0,BO],B6,B6,B6,B6
,aBlend,true);Ja=Ja+90;if(Ja>=360)Ja=Ja-360;XA=XA-(90-aStartAngle);}while(XA>=90
){JU=Math.sin((90+Ja)*A.k$)*AlQ;JM=Math.cos((90+Ja)*A.k$)*AlQ;AgI=(-B0*JM)+(BO*JU
);AgJ=(-BO*JM)-(B0*JU);AgK=BO*JU;AgL=-BO*JM;Amx=-B0*JM;Amy=-B0*JU;if(!Ja)LS=[aX,-
10000,10000,aY];else if(Ja===90)LS=[aX,aY,10000,10000];else if(Ja===180)LS=[-10000
,aY,aX,10000];else LS=[-10000,-10000,aX,aY];C2.Aid(A.lb(aClip,LS),this.W_,0,AgI+
aX,AgJ+aY,1,AgK+aX,AgL+aY,1,aX,aY,1,Amx+aX,Amy+aY,1,[0,0,B0,BO],B6,B6,B6,B6,aBlend
,true);Ja=Ja+90;if(Ja>=360)Ja=Ja-360;XA=XA-90;}JU=Math.sin((XA+Ja)*A.k$)*AlQ;JM=
Math.cos((XA+Ja)*A.k$)*AlQ;AgI=(-B0*JM)+(BO*JU);AgJ=(-BO*JM)-(B0*JU);AgK=BO*JU;AgL=-
BO*JM;Amx=-B0*JM;Amy=-B0*JU;if(!Ja)LS=[aX,-10000,10000,aY];else if(Ja===90)LS=[aX
,aY,10000,10000];else if(Ja===180)LS=[-10000,aY,aX,10000];else LS=[-10000,-10000
,aX,aY];C2.Aid(A.lb(aClip,LS),this.W_,0,AgI+aX,AgJ+aY,1,AgK+aX,AgL+aY,1,aX,aY,1,
Amx+aX,Amy+aY,1,[0,0,B0,BO],B6,B6,B6,B6,aBlend,true);}},Acu:function(E){var B;this.
Om=E;this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);this.__proto__=C.S8;this.H(I6);this.W_=A.aaL(C.
AUL);},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.W_)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AgP)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Om)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Charts::PieChart"};C.
AUL={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsPie100_1.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[8,8],FrameDelay:0,_this:null
}};C.Record={Ai:null,A4:0,AR:0xFFFFFFFF,_Init:function(aArg){this.__proto__=C.Record;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I
)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Charts::Record"};C.AVc={La:null,Na:null,A0:10,AHA:0,OM:function(A8,aColor){var Hj;
Hj=A._NewObject(C.Record,0);Hj.A4=A8;Hj.AR=aColor;if(!this.La){this.La=Hj;this.Na=
Hj;this.A0=1;}else{this.Na.Ai=Hj;this.Na=Hj;this.A0=this.A0+1;}this.AHA=this.AHA+
A8;},_Init:function(aArg){this.__proto__=C.AVc;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.La)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Na)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Charts::RecordList"};C.AUM={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsPie100_3.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[100,100],FrameDelay:0,_this:
null}};C.ADb={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsDots8x8.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:10,FrameSize:[8,8],FrameDelay:0,_this:
null}};
C._Init=function(){C.DS.__proto__=A.Core.P;C.S8.__proto__=A.Core.P;};C._ReInit=function(
){};C.DJ=function(D){var B;if((B=C.ASi[0]._this)&&(B._cycle!=D))B._Done(C.ASi[0].
_this=null);if((B=C.AUL[0]._this)&&(B._cycle!=D))B._Done(C.AUL[0]._this=null);if((
B=C.AUM[0]._this)&&(B._cycle!=D))B._Done(C.AUM[0]._this=null);if((B=C.ADb[0]._this
)&&(B._cycle!=D))B._Done(C.ADb[0]._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
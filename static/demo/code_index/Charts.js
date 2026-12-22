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
var Cg=[10,10];var BC=[80,50];var E_=[0,0,360,240];var Hu=[0,0,370,270];var I6=[0
,0,260,240];
C.A6Z={Ai:null,Qo:0,Qp:0,_Init:function(aArg){this.__proto__=C.A6Z;A.h7++;},_Done:
function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var
B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D)
)B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Charts::Coord"
};C.DS={E3:null,Ar4:null,PT:null,Background:null,Ar5:0xFFFFFFFF,Ar6:3,And:0xFFFFFFFF
,Ane:0,AbC:A.wf,AsY:Cg,A6v:0xFF000000,AD7:0xFF6E0E0C,AHN:0xFF6E0E0C,OZ:BC,Arm:0,
Kx:function(C2,aClip,aOffset,Cl,aBlend){var B;var X1=0;var X2=0;var ABi=0;var ABj=
0;var RX=this.M[0]+aOffset[0];var RY=this.M[1]+aOffset[1];var ApM=this.And;var Ap$=
this.Ar5;var Ap7=this.AD7;var AqP=this.AHN;var Amk=this.Ar6/2;var RW=this.Ane/2;
var Kq=(((Cl+1)*this.G$)>>8)+1;aBlend=aBlend&&((this.U&0x2)===0x2);if(Kq<256){ApM=(
ApM&0x00FFFFFF)|((((((ApM>>24)&0xFF)*Kq)>>8)&0xFF)<<24);Ap$=(Ap$&0x00FFFFFF)|((((((
Ap$>>24)&0xFF)*Kq)>>8)&0xFF)<<24);Ap7=(Ap7&0x00FFFFFF)|((((((Ap7>>24)&0xFF)*Kq)>>
8)&0xFF)<<24);AqP=(AqP&0x00FFFFFF)|((((((AqP>>24)&0xFF)*Kq)>>8)&0xFF)<<24);}A.Core.
P.Kx.call(this,C2,aClip,aOffset,Cl,aBlend);if(((this.AD7>>24)&0xFF)>0){var Dj;for(
Dj=this.AbC[1]+RY;Dj>=RY;Dj=Dj-this.OZ[1])C2.AvG(aClip,[RX,Dj],[RX+((B=this.M)[2
]-B[0]),Dj],Ap7,Ap7,aBlend);for(Dj=(this.AbC[1]+RY)+this.OZ[1];Dj<(RY+((B=this.M
)[3]-B[1]));Dj=Dj+this.OZ[1])C2.AvG(aClip,[RX,Dj],[RX+((B=this.M)[2]-B[0]),Dj],Ap7
,Ap7,aBlend);}if(((this.AHN>>24)&0xFF)>0){var Et;for(Et=this.AbC[0]+RX;Et>=RX;Et=
Et-this.OZ[0])C2.AvG(aClip,[Et,RY],[Et,RY+((B=this.M)[3]-B[1])],AqP,AqP,aBlend);
for(Et=(this.AbC[0]+RX)+this.OZ[0];Et<(RX+((B=this.M)[2]-B[0]));Et=Et+this.OZ[0]
)C2.AvG(aClip,[Et,RY],[Et,RY+((B=this.M)[3]-B[1])],AqP,AqP,aBlend);}if(!this.E3)
return;var JL=this.E3.Ama;if(!!JL){X1=(RX+this.AbC[0])+(JL.Qo*this.AsY[0]);X2=(RY+
this.AbC[1])+(JL.Qp*this.AsY[1]);JL=JL.Ai;}while(!!JL){ABi=(RX+this.AbC[0])+(JL.
Qo*this.AsY[0]);ABj=(RY+this.AbC[1])+(JL.Qp*this.AsY[1]);var Ki=ABi-X1;var Kj=ABj-
X2;var I_=Math.sqrt((Ki*Ki)+(Kj*Kj));if(!!I_){Ki=Ki/I_;Kj=Kj/I_;}if(!!this.Ar4)C2.
Aid(aClip,this.Ar4,0,X1-(Kj*Amk),X2+(Ki*Amk),1,X1+(Kj*Amk),X2-(Ki*Amk),1,ABi+(Kj
*Amk),ABj-(Ki*Amk),1,ABi-(Kj*Amk),ABj+(Ki*Amk),1,[0,0,this.Ar4.FrameSize[0],this.
Ar4.FrameSize[1]],Ap$,Ap$,Ap$,Ap$,aBlend,true);if((this.Ane>0)&&!!this.PT)C2.Aid(
aClip,this.PT,this.Arm,X1-RW,X2-RW,1,X1+RW,X2-RW,1,X1+RW,X2+RW,1,X1-RW,X2+RW,1,[
0,0,this.PT.FrameSize[0],this.PT.FrameSize[1]],ApM,ApM,ApM,ApM,aBlend,true);X1=ABi;
X2=ABj;JL=JL.Ai;}if((this.Ane>0)&&!!this.PT)C2.Aid(aClip,this.PT,this.Arm,X1-RW,
X2-RW,1,X1+RW,X2-RW,1,X1+RW,X2+RW,1,X1-RW,X2+RW,1,[0,0,this.PT.FrameSize[0],this.
PT.FrameSize[1]],this.And,this.And,this.And,this.And,aBlend,true);},Afk:function(
E){var B;this.E3=E;this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},AT9:function(
E){var B;if(E===this.Ar5)return;this.Ar5=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-
B[1]]);},AT_:function(E){var B;if(E<0.5)E=0.5;if(E>10)E=10;this.Ar6=E;this.Bj([0
,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},Bnu:function(E){var B;if(E===this.And)return;
this.And=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},ATY:function(E){var B;if(
E<1)E=0;if(E>25)E=25;this.Ane=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},Bnq:
function(E){var B;if(A.aaX(E,this.AbC))return;this.AbC=E;this.Bj([0,0,(B=this.M)[
2]-B[0],B[3]-B[1]]);},BoJ:function(E){var B;if(!E[0])E=[1,E[1]];if(!E[1])E=[E[0]
,1];if(A.aaX(E,this.AsY))return;this.AsY=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-
B[1]]);},Bne:function(E){if(E===this.A6v)return;this.A6v=E;this.Background.L(E);
},Bn3:function(E){var B;if(E===this.AD7)return;this.AD7=E;this.Bj([0,0,(B=this.M
)[2]-B[0],B[3]-B[1]]);},Bo6:function(E){var B;if(E===this.AHN)return;this.AHN=E;
this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},An4:function(E){var B;if(E[0]<10)E=[
10,E[1]];if(E[1]<10)E=[E[0],10];if(A.aaX(E,this.OZ))return;this.OZ=E;this.Bj([0,
0,(B=this.M)[2]-B[0],B[3]-B[1]]);},ATW:function(E){var B;if(E===this.PT)return;this.
PT=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},ATX:function(E){var B;if(E<0)
E=0;this.Arm=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);
this.__proto__=C.DS;this.H(E_);this.Background.A1(0x3F);this.Background.H(Hu);this.
Background.L(0xFF000000);this.J(this.Background,0);this.Ar4=A.aaL(C.ASk);this.PT=
A.aaL(C.ADc);},_Done:function(){this.__proto__=A.Core.P;this.Background._Done();
A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.
Background._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=
this.E3)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ar4)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.PT)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Background
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Charts::Graph"};C.ACU={Ama:null,AAK:
null,A0:0,AEQ:10,YD:function(){this.Ama=null;this.AAK=null;this.A0=0;},AqW:function(
aX,aY){var JL=null;if((this.AEQ>0)&&(this.A0===this.AEQ)){JL=this.Ama;this.Ama=JL.
Ai;JL.Ai=null;this.A0=this.A0-1;}else JL=A._NewObject(C.A6Z,0);JL.Qo=aX;JL.Qp=aY;
if(!this.Ama){this.Ama=JL;this.AAK=JL;this.A0=1;}else{this.AAK.Ai=JL;this.AAK=JL;
this.A0=this.A0+1;}},Axt:function(E){if(E<1)E=1;this.AEQ=E;},_Init:function(aArg
){this.__proto__=C.ACU;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){var B;if((B=this.Ama)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AAK)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Charts::CoordList"
};C.ASk={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsLine7x100.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[7,100],FrameDelay:0,_this:
null}};C.S7={Xb:null,AgP:null,On:null,AGL:270,AG5:1,Kx:function(C2,aClip,aOffset
,Cl,aBlend){var VJ;var Bd8;VJ=0;Bd8=this.AGL;while(VJ<0)VJ=VJ+360;while(VJ>=360)
VJ=VJ-360;var RX=(((this.M[2]+this.M[0])/2)|0)+aOffset[0];var RY=(((this.M[3]+this.
M[1])/2)|0)+aOffset[1];A.Core.P.Kx.call(this,C2,aClip,aOffset,Cl,aBlend);if(!!this.
On&&(this.On.AHB>0)){var Hk=this.On.La;while(!!Hk){var FH=(Hk.A4/this.On.AHB)*Bd8;
this.Bec(C2,aClip,RX,RY,VJ,FH,this.AG5,0,Hk.AR,Cl,aBlend);VJ=VJ+FH;if(VJ>=360)VJ=
VJ-360;Hk=Hk.Ai;}}else this.Bec(C2,aClip,RX,RY,VJ,this.AGL,this.AG5,0,0xFF800000
,Cl,aBlend);},BoI:function(E){var B;if(E<0)E=0;if(E>360)E=360;if(E===this.AGL)return;
this.AGL=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},BoU:function(E){var B;if(
E===this.Xb)return;this.Xb=E;this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},BoS:function(
E){var B;if(E<0.01)E=0.01;if(E>1.1)E=1.1;if(E===this.AG5)return;this.AG5=E;this.
Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},Bec:function(C2,aClip,aX,aY,aStartAngle
,XD,AlQ,A1W,aColor,Cl,aBlend){var B;var JU;var JM;var AgI;var AgJ;var AgK;var AgL;
var BgN;var BgO;var Amz;var AmA;var LS;var B6=aColor;var Kq=(((Cl+1)*this.G$)>>8
)+1;aBlend=aBlend&&((this.U&0x2)===0x2);if(Kq<256)B6=(B6&0x00FFFFFF)|((((((B6>>24
)&0xFF)*Kq)>>8)&0xFF)<<24);if(!this.Xb)return;var B0=this.Xb.FrameSize[0];var BO=
this.Xb.FrameSize[1];var Ja=0;if(XD>=360){aStartAngle=0;XD=360;}if(A1W>0){var Bd_=
aStartAngle+(XD/2);JU=Math.sin(Bd_*A.k$);JM=Math.cos(Bd_*A.k$);aX=aX+((A1W*JU)|0
);aY=aY-((A1W*JM)|0);}while(aStartAngle>=90){aStartAngle=aStartAngle-90;Ja=Ja+90;
}if(!this.AgP||!A.aaX(this.AgP.FrameSize,this.Xb.FrameSize)){this.AgP=A._NewObject(
A.Graphics.Canvas,0);this.AgP.Asv(this.Xb.FrameSize);}if((aStartAngle>0)&&((aStartAngle+
XD)<90)){JU=Math.sin(XD*A.k$);JM=Math.cos(XD*A.k$);AgI=(-B0*JM)+(BO*JU);AgJ=(-BO
*JM)-(B0*JU);AgK=BO*JU;AgL=-BO*JM;Amz=-B0*JM;AmA=-B0*JU;this.AgP.AvU([0,0,B0,BO]
,[0,0,this.AgP.FrameSize[0],this.AgP.FrameSize[1]],0x00000000,0x00000000,0x00000000
,0x00000000,false);this.AgP.Aid([0,0,B0,BO],this.Xb,0,AgI,AgJ+BO,1,AgK,AgL+BO,1,
0,BO,1,Amz,AmA+BO,1,[0,0,B0,BO],B6,B6,B6,B6,true,true);JU=Math.sin((aStartAngle+
Ja)*A.k$)*AlQ;JM=Math.cos((aStartAngle+Ja)*A.k$)*AlQ;AgI=BO*JU;AgJ=-BO*JM;AgK=(B0
*JM)+(BO*JU);AgL=(-BO*JM)+(B0*JU);BgN=B0*JM;BgO=B0*JU;C2.Aid(aClip,this.AgP,0,AgI+
aX,AgJ+aY,1,AgK+aX,AgL+aY,1,BgN+aX,BgO+aY,1,aX,aY,1,[0,0,B0,BO],0xFFFFFFFF,0xFFFFFFFF
,0xFFFFFFFF,0xFFFFFFFF,aBlend,true);}else{if(aStartAngle>0){JU=Math.sin(((90+Ja)+
aStartAngle)*A.k$)*AlQ;JM=Math.cos(((90+Ja)+aStartAngle)*A.k$)*AlQ;AgI=(-B0*JM)+(
BO*JU);AgJ=(-BO*JM)-(B0*JU);AgK=BO*JU;AgL=-BO*JM;Amz=-B0*JM;AmA=-B0*JU;if(!Ja)LS=[
aX,-10000,10000,aY];else if(Ja===90)LS=[aX,aY,10000,10000];else if(Ja===180)LS=[-
10000,aY,aX,10000];else LS=[-10000,-10000,aX,aY];C2.Aid(A.lb(aClip,LS),this.Xb,0
,AgI+aX,AgJ+aY,1,AgK+aX,AgL+aY,1,aX,aY,1,Amz+aX,AmA+aY,1,[0,0,B0,BO],B6,B6,B6,B6
,aBlend,true);Ja=Ja+90;if(Ja>=360)Ja=Ja-360;XD=XD-(90-aStartAngle);}while(XD>=90
){JU=Math.sin((90+Ja)*A.k$)*AlQ;JM=Math.cos((90+Ja)*A.k$)*AlQ;AgI=(-B0*JM)+(BO*JU
);AgJ=(-BO*JM)-(B0*JU);AgK=BO*JU;AgL=-BO*JM;Amz=-B0*JM;AmA=-B0*JU;if(!Ja)LS=[aX,-
10000,10000,aY];else if(Ja===90)LS=[aX,aY,10000,10000];else if(Ja===180)LS=[-10000
,aY,aX,10000];else LS=[-10000,-10000,aX,aY];C2.Aid(A.lb(aClip,LS),this.Xb,0,AgI+
aX,AgJ+aY,1,AgK+aX,AgL+aY,1,aX,aY,1,Amz+aX,AmA+aY,1,[0,0,B0,BO],B6,B6,B6,B6,aBlend
,true);Ja=Ja+90;if(Ja>=360)Ja=Ja-360;XD=XD-90;}JU=Math.sin((XD+Ja)*A.k$)*AlQ;JM=
Math.cos((XD+Ja)*A.k$)*AlQ;AgI=(-B0*JM)+(BO*JU);AgJ=(-BO*JM)-(B0*JU);AgK=BO*JU;AgL=-
BO*JM;Amz=-B0*JM;AmA=-B0*JU;if(!Ja)LS=[aX,-10000,10000,aY];else if(Ja===90)LS=[aX
,aY,10000,10000];else if(Ja===180)LS=[-10000,aY,aX,10000];else LS=[-10000,-10000
,aX,aY];C2.Aid(A.lb(aClip,LS),this.Xb,0,AgI+aX,AgJ+aY,1,AgK+aX,AgL+aY,1,aX,aY,1,
Amz+aX,AmA+aY,1,[0,0,B0,BO],B6,B6,B6,B6,aBlend,true);}},Acw:function(E){var B;this.
On=E;this.An();this.Bj([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);this.__proto__=C.S7;this.H(I6);this.Xb=A.aaL(C.
AUO);},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Xb)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AgP)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.On)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"Charts::PieChart"};C.
AUO={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsPie100_1.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[8,8],FrameDelay:0,_this:null
}};C.Record={Ai:null,A4:0,AR:0xFFFFFFFF,_Init:function(aArg){this.__proto__=C.Record;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I
)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Charts::Record"};C.AVf={La:null,Nd:null,A0:10,AHB:0,OM:function(A8,aColor){var Hk;
Hk=A._NewObject(C.Record,0);Hk.A4=A8;Hk.AR=aColor;if(!this.La){this.La=Hk;this.Nd=
Hk;this.A0=1;}else{this.Nd.Ai=Hk;this.Nd=Hk;this.A0=this.A0+1;}this.AHB=this.AHB+
A8;},_Init:function(aArg){this.__proto__=C.AVf;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.La)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Nd)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Charts::RecordList"};C.AUP={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsPie100_3.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[100,100],FrameDelay:0,_this:
null}};C.ADc={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ChartsDots8x8.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:10,FrameSize:[8,8],FrameDelay:0,_this:
null}};
C._Init=function(){C.DS.__proto__=A.Core.P;C.S7.__proto__=A.Core.P;};C._ReInit=function(
){};C.DK=function(D){var B;if((B=C.ASk[0]._this)&&(B._cycle!=D))B._Done(C.ASk[0].
_this=null);if((B=C.AUO[0]._this)&&(B._cycle!=D))B._Done(C.AUO[0]._this=null);if((
B=C.AUP[0]._this)&&(B._cycle!=D))B._Done(C.AUP[0]._this=null);if((B=C.ADc[0]._this
)&&(B._cycle!=D))B._Done(C.ADc[0]._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
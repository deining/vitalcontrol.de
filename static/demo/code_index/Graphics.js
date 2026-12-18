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
);if(index.Graphics)throw new Error("The unit file 'Graphics.js' included twice!"
);index.Graphics=(function(){var A=index;var C={};
var Cg=[0,0];var BC="Can not resize explicitly attached graphics engine bitmaps";
var E_=[0,0,0,0];var Ht="No graphics engine bitmap attached to this canvas";var I6=
"The canvas is already initialized with a graphics engine bitmap";var IB="WarpBitmap() operation has been omitted due to the resulting area "+
"being wider or higher than 4069 pixel.";var Po="ScaleBitmap() operation has been omitted due to the resulting area "+
"being wider or higher than 4069 pixel.";var Qr="DrawThickLine() operation has been omitted due to the resulting area "+
"being wider or higher than 4069 pixel.";var Qs=[1,1];var CK=[2,2];var Fi="Missing matrices to interpolate";
C.Canvas={C4:null,AE7:null,Q6:A.wg,PU:0,AzB:false,Ln:function(){if(this.AzB)this.
DetachBitmap();},Init:function(aArg){this.Of=true;},Ast:function(E){if((E[0]<=0)||(
E[1]<=0))E=Cg;if(A.aaX(E,this.FrameSize))return;if(this.AzB)throw new Error(BC);
this.FrameSize=E;this.VY=(((this.FrameSize[0]>0)&&(this.FrameSize[1]>0))&&(this.
FrameDelay>0))&&(this.NoOfFrames>1);if(!this.bitmap)return;var handle=this.bitmap;
A._FreeBitmap(handle);this.bitmap=null;},Update:function(){var B;if((!this.bitmap&&(
this.FrameSize[0]>0))&&(this.FrameSize[1]>0)){var frameSize=this.FrameSize;var noOfFrames=
this.NoOfFrames;var frameDelay=this.FrameDelay;var handle=null;{handle=A._CreateBitmap(
A._PIXEL_FORMAT_NATIVE,frameSize,frameDelay,noOfFrames);}this.bitmap=handle;if(!
this.bitmap){this.FrameSize=Cg;this.FrameDelay=0;this.NoOfFrames=1;}this.Q6=[].concat(
Cg,this.FrameSize);if(!!this.bitmap){var dstFrameNr=this.PU;for(this.PU=this.NoOfFrames-
1;this.PU>=0;this.PU--)this.AvS(this.Q6,this.Q6,0x00000000,0x00000000,0x00000000
,0x00000000,false);this.PU=dstFrameNr;}}if(!(((B=this.Q6)[0]>=B[2])||(B[1]>=B[3]
))){if((this.FrameSize[0]>0)&&(this.FrameSize[1]>0))(B=this.AE7)?B[1].call(B[0],
this):null;this.Q6=E_;}},DetachBitmap:function(){if(!this.AzB)throw new Error(Ht
);this.bitmap=null;this.AzB=false;this.FrameSize=Cg;this.FrameDelay=0;this.NoOfFrames=
1;this.VY=false;return this;},AttachBitmap:function(aBitmap){if(!!this.bitmap)throw new
Error(I6);if(!aBitmap)return this;this.bitmap=aBitmap;this.AzB=true;var noOfFrames=
1;var frameSize=Cg;var frameDelay=0;{noOfFrames=aBitmap.NoOfFrames;frameSize=aBitmap.
FrameSize;frameDelay=aBitmap.FrameDelay;}this.NoOfFrames=noOfFrames;this.FrameSize=
frameSize;this.FrameDelay=frameDelay;this.VY=(this.FrameDelay>0)&&(this.NoOfFrames>
1);return this;},Bjz:function(aClip,Apc,BcW,aDstRect,aSrcPos,aOpacityTL,aOpacityTR
,aOpacityBR,aOpacityBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap)return;
var attrSet=null;var attrString=null;if(!!Apc){Apc.AjA();attrSet=Apc.attrSet;}if(
!!BcW)attrString=BcW.attrString;if(!attrSet||!attrString)return;var dstBitmap=this.
bitmap;var dstFrameNo=this.PU;{A.aaa(dstBitmap,attrSet,attrString,dstFrameNo,aClip
,aDstRect,aSrcPos,aOpacityTL,aOpacityTR,aOpacityBR,aOpacityBL,aBlend);}},A7k:function(
aClip,Af9,aString,aOffset,aCount,aDstRect,aSrcPos,aMinWidth,A15,aColorTL,aColorTR
,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap)return;
if(aOffset<0)aOffset=0;if((!Af9||!Af9.font)||((aOffset>0)&&(aOffset>=aString.length
)))return;var orient=0;if(A15===1)orient=90;else if(A15===2)orient=180;else if(A15===
3)orient=270;var dstFrameNo=this.PU;var dstBitmap=this.bitmap;var srcFont=Af9.font;{
A.rz(dstBitmap,srcFont,aString,aOffset,aCount,dstFrameNo,aClip,aDstRect,aSrcPos,
aMinWidth,orient,aColorTL,aColorTR,aColorBR,aColorBL,aBlend);}},BjB:function(aClip
,aBitmap,aFrameNr,aDstRect,AtZ,aColorTL,aColorTR,aColorBR,aColorBL,aBlend){var B;
if(!this.bitmap)this.Update();if(!this.bitmap)return;if((((!aBitmap||!aBitmap.bitmap
)||!AtZ)||(aFrameNr<0))||(aFrameNr>=aBitmap.NoOfFrames))return;var dstBitmap=this.
bitmap;var srcBitmap=aBitmap.bitmap;var dstFrameNo=this.PU;var srcRect=[].concat(
Cg,aBitmap.FrameSize);var left=((AtZ&0x1)===0x1);var top=((AtZ&0x2)===0x2);var right=((
AtZ&0x4)===0x4);var bottom=((AtZ&0x8)===0x8);var interior=((AtZ&0x10)===0x10);{A.
aab(dstBitmap,srcBitmap,dstFrameNo,aFrameNr,aClip,aDstRect,srcRect,left,top,right
,bottom,interior,aColorTL,aColorTR,aColorBR,aColorBL,aBlend);}},Hr:function(aClip
,Apl,aDstRect,aFlipY,aOffset,aWidth,Bzh,Bys,ByO,aMiterLimit,aColorTL,aColorTR,aColorBR
,aColorBL,aBlend,aAntialiased){if(!this.bitmap)this.Update();if(!this.bitmap)return;
if(!Apl||!Apl.path)return;var style=0;switch(Bzh){case 1:style=1;break;case 3:style=
2;break;case 2:style=3;break;default:;}switch(Bys){case 1:style=style|256;break;
case 3:style=style|512;break;case 2:style=style|768;break;default:;}switch(ByO){
case 1:style=style|65536;break;case 2:style=style|131072;break;default:;}var dstBitmap=
this.bitmap;var dstFrameNo=this.PU;var path=Apl.path;{A.ab3(dstBitmap,path,dstFrameNo
,aClip,aDstRect,aFlipY,aOffset,aWidth,style,aMiterLimit,aColorTL,aColorTR,aColorBR
,aColorBL,aBlend,aAntialiased);}},Aid:function(aClip,aBitmap,aFrameNr,aDstX1,aDstY1
,aDstW1,aDstX2,aDstY2,aDstW2,aDstX3,aDstY3,aDstW3,aDstX4,aDstY4,aDstW4,aSrcRect,
aColor1,aColor2,aColor3,aColor4,aBlend,aFilter){if(!this.bitmap)this.Update();if(
!this.bitmap)return;if(((!aBitmap||!aBitmap.bitmap)||(aFrameNr<0))||(aFrameNr>=aBitmap.
NoOfFrames))return;var x1=aDstX1;var x2=aDstX2;var y1=aDstY1;var y2=aDstY2;if(aDstX2<
x1)x1=aDstX2;if(aDstX3<x1)x1=aDstX3;if(aDstX4<x1)x1=aDstX4;if(aDstX2>x2)x2=aDstX2;
if(aDstX3>x2)x2=aDstX3;if(aDstX4>x2)x2=aDstX4;if(aDstY2<y1)y1=aDstY2;if(aDstY3<y1
)y1=aDstY3;if(aDstY4<y1)y1=aDstY4;if(aDstY2>y2)y2=aDstY2;if(aDstY3>y2)y2=aDstY3;
if(aDstY4>y2)y2=aDstY4;if(((((x2-x1)>4096)||((x2-x1)<-4096))||((y2-y1)>4096))||((
y2-y1)<-4096)){A.ab5("%s",IB);return;}var dstBitmap=this.bitmap;var srcBitmap=aBitmap.
bitmap;var dstFrameNr=this.PU;{A.ab6(dstBitmap,srcBitmap,dstFrameNr,aFrameNr,aClip
,aDstX1,aDstY1,aDstW1,aDstX2,aDstY2,aDstW2,aDstX3,aDstY3,aDstW3,aDstX4,aDstY4,aDstW4
,aSrcRect,aColor1,aColor2,aColor3,aColor4,aBlend,aFilter);}},Bp2:function(aClip,
aBitmap,aFrameNr,aDstRect,aSrcRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend,aFilter
){if(!this.bitmap)this.Update();if(!this.bitmap)return;if(((!aBitmap||!aBitmap.bitmap
)||(aFrameNr<0))||(aFrameNr>=aBitmap.NoOfFrames))return;var top=aDstRect[1];var left=
aDstRect[0];var right=aDstRect[2];var bottom=aDstRect[3];if(((((right-left)>4096
)||((right-left)<-4096))||((bottom-top)>4096))||((bottom-top)<-4096)){A.ab5("%s"
,Po);return;}var dstBitmap=this.bitmap;var srcBitmap=aBitmap.bitmap;var dstFrameNo=
this.PU;{A.ab6(dstBitmap,srcBitmap,dstFrameNo,aFrameNr,aClip,left,top,1,right,top
,1,right,bottom,1,left,bottom,1,aSrcRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend
,aFilter);}},A6V:function(aClip,aBitmap,aFrameNr,aDstRect,aSrcPos,aColorTL,aColorTR
,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap)return;
if(((!aBitmap||!aBitmap.bitmap)||(aFrameNr<0))||(aFrameNr>=aBitmap.NoOfFrames))return;
var dstBitmap=this.bitmap;var srcBitmap=aBitmap.bitmap;var dstFrameNr=this.PU;{A.
db(dstBitmap,srcBitmap,dstFrameNr,aFrameNr,aClip,aDstRect,aSrcPos,aColorTL,aColorTR
,aColorBR,aColorBL,aBlend);}},AeJ:function(aClip,Apl,aDstRect,aFlipY,aOffset,aColorTL
,aColorTR,aColorBR,aColorBL,aBlend,aAntialiased,Byx){if(!this.bitmap)this.Update(
);if(!this.bitmap)return;if(!Apl||!Apl.path)return;var nonZeroWinding=Byx===1;var
dstBitmap=this.bitmap;var dstFrameNo=this.PU;var path=Apl.path;{A.aaf(dstBitmap,
path,dstFrameNo,aClip,aDstRect,aFlipY,aOffset,aColorTL,aColorTR,aColorBR,aColorBL
,aBlend,aAntialiased,nonZeroWinding);}},BjC:function(aClip,aDstRect,aEdgeWidth,aColorTL
,aColorTR,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap
)return;var dstBitmap=this.bitmap;var dstFrameNo=this.PU;{A.m6(dstBitmap,dstFrameNo
,aClip,aDstRect,aEdgeWidth,aColorTL,aColorTR,aColorBR,aColorBL,aBlend);}},AvS:function(
aClip,aDstRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.
Update();if(!this.bitmap)return;var dstBitmap=this.bitmap;var dstFrameNo=this.PU;{
A.fR(dstBitmap,dstFrameNo,aClip,aDstRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend
);}},BjE:function(aClip,aDstPos1,aDstPos2,Bzn,Bzo,aColor1,aColor2,aBlend){if(!this.
bitmap)this.Update();if(!this.bitmap)return;var AgQ=Bzn;var AgR=Bzo;var AdU=aDstPos1;
var AdV=aDstPos2;if(A.aaX(AdU,AdV))return;if(AgQ<=1)AgQ=1;if(AgR<=1)AgR=1;var AiZ=
AgQ/2;var Ai0=AgR/2;var ApY=AdU[0];var ApZ=AdU[1];var Ap0=AdV[0];var Ap1=AdV[1];
var Ki=Ap0-ApY;var Kj=Ap1-ApZ;var I_=Math.sqrt((Ki*Ki)+(Kj*Kj));if(((AgQ>4096)||(
AgR>4096))||(I_>4096)){A.ab5("%s",Qr);return;}Ki=Ki/I_;Kj=Kj/I_;var x1=ApY+(Kj*AiZ
);var y1=ApZ-(Ki*AiZ);var x2=Ap0+(Kj*Ai0);var y2=Ap1-(Ki*Ai0);var x3=Ap0-(Kj*Ai0
);var y3=Ap1+(Ki*Ai0);var x4=ApY-(Kj*AiZ);var y4=ApZ+(Ki*AiZ);var BgF=A.aaL(A.aci.
Atz);var srcRect=[].concat(Qs,A.abe(BgF.FrameSize,CK));var dstBitmap=this.bitmap;
var dstFrameNo=this.PU;var srcBitmap=BgF.bitmap;{A.ab6(dstBitmap,srcBitmap,dstFrameNo
,0,aClip,x1,y1,1.0,x2,y2,1.0,x3,y3,1.0,x4,y4,1.0,srcRect,aColor1,aColor2,aColor2
,aColor1,aBlend,false);}},AvE:function(aClip,aDstPos1,aDstPos2,aColor1,aColor2,aBlend
){if(!this.bitmap)this.Update();if(!this.bitmap)return;var dstBitmap=this.bitmap;
var dstFrameNo=this.PU;{A.aac(dstBitmap,dstFrameNo,aClip,aDstPos1,aDstPos2,aColor1
,aColor2,aBlend);}},_Init:function(aArg){A.aci.Al._Init.call(this,aArg);this.__proto__=
C.Canvas;this.Init(aArg);},_Done:function(){this.Ln();this.__proto__=A.aci.Al;A.
aci.Al._Done.call(this);},_Mark:function(D){var B;A.aci.Al._Mark.call(this,D);if((
B=this.C4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AE7)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);},_className:"Graphics::Canvas"};C.AyB={Wy:1,Wz:0,Zi:0,Zj:
0,WA:0,WC:1,Zk:0,Zl:0,Rf:0,Rg:0,Zm:1,WD:0,Uv:0,Uw:0,Zn:0,WE:1,Vb:0,Qp:0,Qo:0,Ahi:
0,Amh:true,ACD:function(aX,aY){var VM=((aX*this.Rf)+(aY*this.Rg))+this.WD;var B0=((
aX*this.Uv)+(aY*this.Uw))+this.WE;if(!!B0&&(B0!==1))VM=VM/B0;this.Vb=VM;return true;
},Afx:function(aX,aY){var Aun=this.Ahi;if(Aun<0)return false;var Es=((aX*this.Wy
)+(aY*this.Wz))+this.Zj;var Dj=((aX*this.WA)+(aY*this.WC))+this.Zl;var VM=((aX*this.
Rf)+(aY*this.Rg))+this.WD;var B0=((aX*this.Uv)+(aY*this.Uw))+this.WE;var ABs=1;if(
!!B0&&(B0!==1)){Es=Es/B0;Dj=Dj/B0;VM=VM/B0;}if(Aun!==-VM)ABs=1/(VM+Aun);if(!!Aun
)ABs=ABs*Aun;this.Qo=Es*ABs;this.Qp=Dj*ABs;this.Vb=VM+Aun;return true;},BkR:function(
Hc,Pt,Qy){if(!Hc||!Pt)throw new Error(Fi);this.Wy=Hc.Wy+((Pt.Wy-Hc.Wy)*Qy);this.
Wz=Hc.Wz+((Pt.Wz-Hc.Wz)*Qy);this.Zi=Hc.Zi+((Pt.Zi-Hc.Zi)*Qy);this.Zj=Hc.Zj+((Pt.
Zj-Hc.Zj)*Qy);this.WA=Hc.WA+((Pt.WA-Hc.WA)*Qy);this.WC=Hc.WC+((Pt.WC-Hc.WC)*Qy);
this.Zk=Hc.Zk+((Pt.Zk-Hc.Zk)*Qy);this.Zl=Hc.Zl+((Pt.Zl-Hc.Zl)*Qy);this.Rf=Hc.Rf+((
Pt.Rf-Hc.Rf)*Qy);this.Rg=Hc.Rg+((Pt.Rg-Hc.Rg)*Qy);this.Zm=Hc.Zm+((Pt.Zm-Hc.Zm)*Qy
);this.WD=Hc.WD+((Pt.WD-Hc.WD)*Qy);this.Uv=Hc.Uv+((Pt.Uv-Hc.Uv)*Qy);this.Uw=Hc.Uw+((
Pt.Uw-Hc.Uw)*Qy);this.Zn=Hc.Zn+((Pt.Zn-Hc.Zn)*Qy);this.WE=Hc.WE+((Pt.WE-Hc.WE)*Qy
);this.Ahi=Hc.Ahi+((Pt.Ahi-Hc.Ahi)*Qy);this.Amh=false;return this;},AfC:function(
AJR,AJS,AJT){this.Wy=this.Wy*AJR;this.Wz=this.Wz*AJS;this.Zi=this.Zi*AJT;this.WA=
this.WA*AJR;this.WC=this.WC*AJS;this.Zk=this.Zk*AJT;this.Rf=this.Rf*AJR;this.Rg=
this.Rg*AJS;this.Zm=this.Zm*AJT;this.Uv=this.Uv*AJR;this.Uw=this.Uw*AJS;this.Zn=
this.Zn*AJT;this.Amh=false;return this;},Brm:function(AJI,AJJ,AJK){this.Zj=((this.
Zj+(this.Wy*AJI))+(this.Wz*AJJ))+(this.Zi*AJK);this.Zl=((this.Zl+(this.WA*AJI))+(
this.WC*AJJ))+(this.Zk*AJK);this.WD=((this.WD+(this.Rf*AJI))+(this.Rg*AJJ))+(this.
Zm*AJK);this.WE=((this.WE+(this.Uv*AJI))+(this.Uw*AJJ))+(this.Zn*AJK);this.Amh=false;
return this;},AEv:function(){return this.Amh||((((((((((((((((this.Wy===1)&&!this.
Wz)&&!this.Zi)&&!this.Zj)&&!this.WA)&&(this.WC===1))&&!this.Zk)&&!this.Zl)&&!this.
Rf)&&!this.Rg)&&(this.Zm===1))&&!this.WD)&&!this.Uv)&&!this.Uw)&&!this.Zn)&&(this.
WE===1));},AOu:function(Aiw,Aiz,Aix,AiA,Apt,Apu,Aiy,AiB){var Az4=Aix-Apt;var Az6=
AiA-Apu;var Az5=Aiy-Apt;var Az7=AiB-Apu;var ABM=((Aiw-Aix)+Apt)-Aiy;var ABN=((Aiz-
AiA)+Apu)-AiB;var ApI=(Az4*Az7)-(Az6*Az5);if(!ApI)return null;this.Rf=((ABM*Az7)-(
ABN*Az5))/ApI;this.Rg=((Az4*ABN)-(Az6*ABM))/ApI;this.Zm=0;this.WD=1;this.Wy=(Aix-
Aiw)+(this.Rf*Aix);this.Wz=(Aiy-Aiw)+(this.Rg*Aiy);this.Zi=0;this.Zj=Aiw;this.WA=(
AiA-Aiz)+(this.Rf*AiA);this.WC=(AiB-Aiz)+(this.Rg*AiB);this.Zk=0;this.Zl=Aiz;this.
Uv=0;this.Uw=0;this.Zn=0;this.WE=1;this.Amh=false;return this;},Biv:function(Mk){
if(!Mk)return this;this.Wy=Mk.Wy;this.Wz=Mk.Wz;this.Zi=Mk.Zi;this.Zj=Mk.Zj;this.
WA=Mk.WA;this.WC=Mk.WC;this.Zk=Mk.Zk;this.Zl=Mk.Zl;this.Rf=Mk.Rf;this.Rg=Mk.Rg;this.
Zm=Mk.Zm;this.WD=Mk.WD;this.Uv=Mk.Uv;this.Uw=Mk.Uw;this.Zn=Mk.Zn;this.WE=Mk.WE;this.
Amh=Mk.Amh;this.Ahi=Mk.Ahi;return this;},A8G:function(){this.Wy=1;this.Wz=0;this.
Zi=0;this.Zj=0;this.WA=0;this.WC=1;this.Zk=0;this.Zl=0;this.Rf=0;this.Rg=0;this.
Zm=1;this.WD=0;this.Uv=0;this.Uw=0;this.Zn=0;this.WE=1;this.Amh=true;return this;
},_Init:function(aArg){this.__proto__=C.AyB;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Graphics::WarpMatrix"
};C.A8o={BeJ:1,BeK:0,BeL:0,BeM:0,BeN:1,BeO:0,BeP:0,BeQ:0,BeR:1,Qp:0,Qo:0,A3w:false
,Afx:function(Fl){if(!this.A3w)return false;var A5L=Fl[0];var A5N=Fl[1];var BEj=((
A5L*this.BeJ)+(A5N*this.BeK))+this.BeL;var BEk=((A5L*this.BeM)+(A5N*this.BeN))+this.
BeO;var A4W=((A5L*this.BeP)+(A5N*this.BeQ))+this.BeR;if(!!A4W){this.Qo=BEj/A4W;this.
Qp=BEk/A4W;return true;}return false;},AOu:function(Aiw,Aiz,Aix,AiA,Apt,Apu,Aiy,
AiB){var Az4=Aix-Apt;var Az6=AiA-Apu;var Az5=Aiy-Apt;var Az7=AiB-Apu;var ABM=((Aiw-
Aix)+Apt)-Aiy;var ABN=((Aiz-AiA)+Apu)-AiB;var ApI=(Az4*Az7)-(Az6*Az5);this.A3w=false;
if(!ApI)return;var Ai1=((ABM*Az7)-(ABN*Az5))/ApI;var BO=((Az4*ABN)-(Az6*ABM))/ApI;
var a=(Aix-Aiw)+(Ai1*Aix);var RS=(Aiy-Aiw)+(BO*Aiy);var B6=Aiw;var d=(AiA-Aiz)+(
Ai1*AiA);var AKE=(AiB-Aiz)+(BO*AiB);var LZ=Aiz;this.BeJ=AKE-(LZ*BO);this.BeK=(B6
*BO)-RS;this.BeL=(RS*LZ)-(B6*AKE);this.BeM=(LZ*Ai1)-d;this.BeN=a-(B6*Ai1);this.BeO=(
B6*d)-(a*LZ);this.BeP=(d*BO)-(AKE*Ai1);this.BeQ=(RS*Ai1)-(a*BO);this.BeR=(a*AKE)-(
RS*d);this.A3w=true;},_Init:function(aArg){this.__proto__=C.A8o;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Graphics::InverseMatrix"};C.A6l={C8:A.wf,attrString:null,Ln:function(){this.A7c(
);},A7c:function(){var handle=this.attrString;if(!handle)return;A.aak(handle);this.
attrString=null;this.C8=Cg;},Akq:function(){var handle=this.attrString;var result=
false;if(!handle)return false;result=A.aaW(handle);return result;},BkA:function(
){return this.C8;},Bpm:function(Apc,aString,aWidth,aEnableBidiText){this.A7c();var
attrSet=null;var handle=null;var s=Cg;if(!!Apc){Apc.AjA();attrSet=Apc.attrSet;}if((
aString===A.jV)||!attrSet)return;handle=A.abu(attrSet,aString,aWidth,aEnableBidiText
);if(!handle)return;s=A.aaq(handle);this.attrString=handle;this.C8=s;},_Init:function(
aArg){this.__proto__=C.A6l;A.h7++;},_Done:function(){this.Ln();this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Graphics::AttrString"
};C.AttrSet={AiF:null,Agi:null,AiE:null,ApV:A.abi(4,null,null),RU:A.abi(10,null,
null),A7E:null,A6y:null,attrSet:null,AzN:A.abi(10,0,{0:0xFF000000}),Ln:function(
){this.AKC();},Init:function(aArg){if(!!this.RU.Get(0)&&this.RU.Get(0).Of)A.zV([
this,this.ABf],this.RU.Get(0),0);},AKC:function(){var handle=this.attrSet;if(!handle
)return;A.aaj(handle);this.attrSet=null;},AjA:function(){if(!!this.attrSet)return;
var handle=null;var noOfColors=this.Bkr();var noOfBitmaps=this.Bkq();var noOfFonts=
this.Bks();handle=A.z6(noOfFonts,noOfBitmaps,noOfColors);this.attrSet=handle;if(
!handle)return;var AK8=this.AiE;var AdL=this.Agi;var AK9=this.AiF;var inx;var lnx;
for(inx=0;inx<10;inx=inx+1){var entry=this.AzN.Get(inx);if(entry!==0x00000000)A.
abF(handle,inx,entry);}while(!!AK8){for(lnx=0;lnx<20;lnx=lnx+1){var entry=AK8.KS.
Get(lnx);if(entry!==0x00000000)A.abF(handle,inx+lnx,entry);}inx=inx+20;AK8=AK8.Ai;
}for(inx=0;inx<10;inx=inx+1){var entry=this.RU.Get(inx);if(!!entry){entry.Update(
);var bitmap=entry.bitmap;A.abE(handle,inx,bitmap);}}while(!!AdL){for(lnx=0;lnx<
20;lnx=lnx+1){var entry=AdL.KS.Get(lnx);if(!!entry){entry.Update();var bitmap=entry.
bitmap;A.abE(handle,inx+lnx,bitmap);}}inx=inx+20;AdL=AdL.Ai;}for(inx=0;inx<4;inx=
inx+1){var entry=this.ApV.Get(inx);if(!!entry){var font=entry.font;A.abG(handle,
inx,font);}}while(!!AK9){for(lnx=0;lnx<20;lnx=lnx+1){var entry=AK9.KS.Get(lnx);if(
!!entry){var font=entry.font;A.abG(handle,inx+lnx,font);}}inx=inx+20;AK9=AK9.Ai;
}},ABf:function(G){var handle=this.attrSet;var AdL=this.Agi;var inx;var lnx;for(
inx=0;inx<10;inx=inx+1)if(!!this.RU.Get(inx)&&this.RU.Get(inx).Of){var bitmap=this.
RU.Get(inx).bitmap;A.abE(handle,inx,bitmap);}while(!!AdL){for(lnx=0;lnx<20;lnx=lnx+
1)if(!!AdL.KS.Get(lnx)&&AdL.KS.Get(lnx).Of){var bitmap=AdL.KS.Get(lnx).bitmap;A.
abE(handle,inx+lnx,bitmap);}inx=inx+20;AdL=AdL.Ai;}A.we(this,1);},BnU:function(E
){this.AVv(3,E);},A$a:function(E){this.AVv(1,E);},AhP:function(E){this.AVv(0,E);
},A_K:function(E){this.Bqb(0,E);},Bnj:function(E){this.AG$(3,E);},A_O:function(E
){this.AG$(2,E);},A_N:function(E){this.AG$(1,E);},AhM:function(E){this.AG$(0,E);
},AVv:function(aFontNo,Af9){var AdG=aFontNo;var H2=false;if(AdG<0)return;if(AdG<
4){H2=this.ApV.Get(AdG)!==Af9;this.ApV.Set(AdG,Af9);}else{var BD=this.AiF;AdG=AdG-
4;while(!!BD&&(AdG>=20)){BD=BD.Ai;AdG=AdG-20;}if(!!BD){H2=BD.KS.Get(AdG)!==Af9;BD.
KS.Set(AdG,Af9);}}if(H2&&!!this.attrSet){var handle=this.attrSet;var font=null;if(
!!Af9)font=Af9.font;A.abG(handle,aFontNo,font);}if(H2)A.we(this,1);},Bqh:function(
XF){var H2=false;if(XF<4)XF=4;if(XF>256)XF=256;XF=XF-4;if((XF>0)&&!this.AiF){this.
AiF=A._NewObject(C.ACr,0);H2=true;}if(!XF&&!!this.AiF){this.AiF=null;H2=true;}var
BD=this.AiF;while(XF>0){if((XF>20)&&!BD.Ai){BD.Ai=A._NewObject(C.ACr,0);H2=true;
}XF=XF-20;if(XF>0)BD=BD.Ai;}if(!!BD&&!!BD.Ai){BD.Ai=null;H2=true;}if(H2){this.AKC(
);A.we(this,1);}},Bks:function(){var CC=4;var BD=this.AiF;while(!!BD){CC=CC+20;BD=
BD.Ai;}return CC;},Bqb:function(aBitmapNo,aBitmap){var QC=aBitmapNo;var H2=false;
if(QC<0)return;if(QC<10){H2=this.RU.Get(QC)!==aBitmap;if(!!this.RU.Get(QC)&&this.
RU.Get(QC).Of)A.z9([this,this.ABf],this.RU.Get(QC),0);this.RU.Set(QC,aBitmap);if(
!!aBitmap&&aBitmap.Of)A.zV([this,this.ABf],aBitmap,0);}else{var BD=this.Agi;QC=QC-
10;while(!!BD&&(QC>=20)){BD=BD.Ai;QC=QC-20;}if(!!BD){H2=BD.KS.Get(QC)!==aBitmap;
if(!!BD.KS.Get(QC)&&BD.KS.Get(QC).Of)A.z9([this,this.ABf],BD.KS.Get(QC),0);BD.KS.
Set(QC,aBitmap);if(!!aBitmap&&aBitmap.Of)A.zV([this,this.ABf],aBitmap,0);}}if(H2&&
!!this.attrSet){var handle=this.attrSet;var bitmap=null;if(!!aBitmap){aBitmap.Update(
);bitmap=aBitmap.bitmap;}A.abE(handle,aBitmapNo,bitmap);}if(H2)A.we(this,1);},Bqf:
function(XD){var H2=false;if(XD<10)XD=10;if(XD>256)XD=256;XD=XD-10;if((XD>0)&&!this.
Agi){this.Agi=A._NewObject(C.ACp,0);H2=true;}if(!XD&&!!this.Agi){this.Agi=null;H2=
true;}var BD=this.Agi;while(XD>0){if((XD>20)&&!BD.Ai){BD.Ai=A._NewObject(C.ACp,0
);H2=true;}XD=XD-20;if(XD>0)BD=BD.Ai;}if(!!BD&&!!BD.Ai){BD.Ai=null;H2=true;}if(H2
){this.AKC();A.we(this,1);}},Bkq:function(){var CC=10;var BD=this.Agi;while(!!BD
){CC=CC+20;BD=BD.Ai;}return CC;},AG$:function(aColorNo,aColor){var Adw=aColorNo;
var H2=false;if(Adw<0)return;if(Adw<10){H2=this.AzN.Get(Adw)!==aColor;this.AzN.Set(
Adw,aColor);}else{var BD=this.AiE;Adw=Adw-10;while(!!BD&&(Adw>=20)){BD=BD.Ai;Adw=
Adw-20;}if(!!BD){H2=BD.KS.Get(Adw)!==aColor;BD.KS.Set(Adw,aColor);}}if(H2&&!!this.
attrSet){var handle=this.attrSet;A.abF(handle,aColorNo,aColor);}if(H2)A.we(this,
0);},Bqg:function(XE){var H2=false;if(XE<10)XE=10;if(XE>256)XE=256;XE=XE-10;if((
XE>0)&&!this.AiE){this.AiE=A._NewObject(C.ACq,0);H2=true;}if(!XE&&!!this.AiE){this.
AiE=null;H2=true;}var BD=this.AiE;while(XE>0){if((XE>20)&&!BD.Ai){BD.Ai=A._NewObject(
C.ACq,0);H2=true;}XE=XE-20;if(XE>0)BD=BD.Ai;}if(!!BD&&!!BD.Ai){BD.Ai=null;H2=true;
}if(H2){this.AKC();A.we(this,1);}},Bkr:function(){var CC=10;var BD=this.AiE;while(
!!BD){CC=CC+20;BD=BD.Ai;}return CC;},_Init:function(aArg){(this.ApV=[]).__proto__=
C.AttrSet.ApV;(this.RU=[]).__proto__=C.AttrSet.RU;(this.AzN=[]).__proto__=C.AttrSet.
AzN;this.__proto__=C.AttrSet;this.ApV.Set(0,A.aaL(A.aci.AC_));this.RU.Set(0,A.aaL(
A.aci.T$));this.A7E=A.aaL(A.aci.AC_);this.A6y=A.aaL(A.aci.T$);this.Init(aArg);A.
h7++;},_Done:function(){this.Ln();this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.AiF)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Agi)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AiE)&&(B._cycle!=D))B.
_Mark(B._cycle=D);A.aa6(this.ApV,D);A.aa6(this.RU,D);if((B=this.A7E)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.A6y)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Graphics::AttrSet"};C.ACr={Ai:null,KS:A.abi(20,null,null),_Init:function(aArg){(
this.KS=[]).__proto__=C.ACr.KS;this.__proto__=C.ACr;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);A.aa6(this.KS,D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Graphics::AttrSetFonts"
};C.ACp={Ai:null,KS:A.abi(20,null,null),_Init:function(aArg){(this.KS=[]).__proto__=
C.ACp.KS;this.__proto__=C.ACp;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(
B._cycle=D);A.aa6(this.KS,D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},
I:null,_cycle:0,_observers:null,_className:"Graphics::AttrSetBitmaps"};C.ACq={Ai:
null,KS:A.abi(20,0,null),_Init:function(aArg){(this.KS=[]).__proto__=C.ACq.KS;this.
__proto__=C.ACq;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Graphics::AttrSetColors"};C.HB={path:null,Ln:function(){if(!this.path)return;var
handle=this.path;A.e6(handle);this.path=null;},AdS:function(G){A.we(this,0);},Fp:
function(aSubPathNo,aCenterX,aCenterY,aRadiusX,aRadiusY,aStartAngle,aEndAngle,aNoOfEdges
){A.pe([this,this.AdS],this);var handle=this.path;var result=0;{result=A.dU(handle
,aSubPathNo,aCenterX,aCenterY,aRadiusX,aRadiusY,aStartAngle,aEndAngle,aNoOfEdges
);}return result;},A5Z:function(aSubPathNo,aX,aY){A.pe([this,this.AdS],this);var
handle=this.path;var result=0;result=A.m5(handle,aSubPathNo,aX,aY);return result;
},V_:function(aSubPathNo){A.pe([this,this.AdS],this);var handle=this.path;A.jU(handle
,aSubPathNo);},V2:function(aSubPathNo,aX,aY){A.pe([this,this.AdS],this);var handle=
this.path;A.rt(handle,aSubPathNo,aX,aY);},JD:function(aSubPathNo,aMaxNoOfEdges){
if(!this.path&&!aSubPathNo)this.Ax9(1);A.pe([this,this.AdS],this);var handle=this.
path;var result=false;result=A.gM(handle,aSubPathNo,aMaxNoOfEdges);return result;
},Bkt:function(){if(!this.path)return 1;var handle=this.path;var result=0;result=
A.aax(handle);return result;},Ax9:function(aMaxNoOfSubPaths){if(aMaxNoOfSubPaths<
1)aMaxNoOfSubPaths=1;if(!!this.path&&(this.Bkt()===aMaxNoOfSubPaths))return true;
var handle=this.path;{A.e6(handle);handle=A.k_(aMaxNoOfSubPaths);}this.path=handle;
A.pe([this,this.AdS],this);return!!this.path;},_Init:function(aArg){this.__proto__=
C.HB;A.h7++;},_Done:function(){this.Ln();this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Graphics::Path"};C.AvF={Left:0x1,Z$:0x2
,Right:0x4,A6z:0x8,BFW:0x10};C.BFC={BFq:0,BGv:1};C.BGE={BEK:0,BGh:1,BpX:2};C.BGD={
BFE:0,BHm:1,BpX:2,Ayu:3};C.BEC={BEB:0,BHh:1,BGI:2,BGJ:3,BGL:4,BGK:5};C.ANo={N7:360
,J$:0,Iy:0,Rv:0,AjB:function(G){var B;var FH=this.N7;var FZ;if((FH>=360)||(FH<=-
360))FH=360;this.Ax9(2);{var Az=Math.max(this.Iy,this.J$);FZ=1+((90/((Math.acos(
1-(0.5/(Az+1)))*A.rE)|0))|0);FZ*=4;if(FH<360)FZ=((FH*FZ)/360)|0;FZ=Math.max(FZ,-
FZ,1);}if(((!FH||!this.Iy)||!this.J$)||(((((this.Rv===2)||(this.Rv===3))||(this.
Rv===4))||(this.Rv===5))&&((0>=this.Iy)||(0>=this.J$)))){this.JD(0,0);this.JD(1,
0);return;}if(FH===360){this.JD(0,FZ+1);this.JD(1,0);this.Fp(0,0,0,this.Iy,this.
J$,0,360,FZ);this.V_(0);return;}if(!this.Rv){this.JD(0,FZ+1);this.JD(1,0);this.Fp(
0,0,0,this.Iy,this.J$,0,FH,FZ);return;}if(this.Rv===1){this.JD(0,FZ+1);this.JD(1
,0);this.Fp(0,0,0,this.Iy,this.J$,0,FH,FZ);this.V_(0);return;}if(this.Rv===2){this.
JD(0,FZ+1);this.JD(1,0);this.V2(0,0,0);this.Fp(0,0,0,this.Iy,this.J$,0,FH,FZ);this.
V_(0);return;}if(this.Rv===4){var OI=this.Iy;var LW=Math.sqrt(OI*OI);var TH=((LW
*0.25)|0)+3;this.JD(0,(FZ+TH)+2);this.JD(1,0);this.V2(0,0,0);if(FH>=0)this.Fp(0,
OI/2,0,LW/2,LW/2,180,360,TH);else this.Fp(0,OI/2,0,LW/2,LW/2,180,0,TH);this.Fp(0
,0,0,this.Iy,this.J$,0,FH,FZ);this.V_(0);return;}if(this.Rv===5){var JP=FH;var OI=
this.Iy*Math.cos(JP*A.k$);var Ajd=this.J$*Math.sin(JP*A.k$);var LW=Math.sqrt((OI
*OI)+(Ajd*Ajd));var TH=((LW*0.25)|0)+3;this.JD(0,(FZ+TH)+2);this.JD(1,0);this.V2(
0,0,0);this.Fp(0,0,0,this.Iy,this.J$,0,FH,FZ);if(FH>=0)this.Fp(0,OI/2,Ajd/2,LW/2
,LW/2,JP,JP+180,TH);else this.Fp(0,OI/2,Ajd/2,LW/2,LW/2,JP,JP-180,TH);this.V_(0);
return;}if(this.Rv===3){var Ajw=this.Iy;var Ad1=Math.sqrt(Ajw*Ajw);var JP=FH;var
AiS=this.Iy*Math.cos(JP*A.k$);var AiT=this.J$*Math.sin(JP*A.k$);var AdB=Math.sqrt((
AiS*AiS)+(AiT*AiT));var Aqe=((Ad1*0.25)|0)+3;var Aqd=((AdB*0.25)|0)+3;this.JD(0,((
FZ+Aqe)+Aqd)+10);this.JD(1,0);this.V2(0,0,0);if(FH>=0){this.Fp(0,Ajw/2,0,Ad1/2,Ad1
/2,180,360,Aqe);this.Fp(0,0,0,this.Iy,this.J$,0,FH,FZ);this.Fp(0,AiS/2,AiT/2,AdB
/2,AdB/2,JP,JP+180,Aqd);}else{this.Fp(0,Ajw/2,0,Ad1/2,Ad1/2,180,0,Aqe);this.Fp(0
,0,0,this.Iy,this.J$,0,FH,FZ);this.Fp(0,AiS/2,AiT/2,AdB/2,AdB/2,JP,JP-180,Aqd);}
this.V_(0);return;}if(this.Rv===2){this.JD(0,(FZ*2)+1);this.JD(1,0);this.Fp(0,0,
0,this.Iy,this.J$,0,FH,FZ);this.Fp(0,0,0,0,0,this.N7,this.N7-FH,FZ);this.V_(0);return;
}if(this.Rv===4){var OI=this.Iy;var LW=Math.sqrt(OI*OI);var TH=((LW*0.25)|0)+3;this.
JD(0,((FZ*2)+TH)+2);this.JD(1,0);if(FH>=0){this.Fp(0,0,0,this.Iy,this.J$,0,FH,FZ
);this.Fp(0,0,0,0,0,this.N7,this.N7-FH,FZ);this.Fp(0,OI/2,0,LW/2,LW/2,180,360,TH
);}else{this.Fp(0,0,0,this.Iy,this.J$,0,FH,FZ);this.Fp(0,0,0,0,0,this.N7,this.N7-
FH,FZ);this.Fp(0,OI/2,0,LW/2,LW/2,180,0,TH);}this.V_(0);return;}if(this.Rv===5){
var JP=FH;var sin=Math.sin(JP*A.k$);var cos=Math.cos(JP*A.k$);var OI=this.Iy*cos;
var Ajd=this.J$*sin;var LW=Math.sqrt((OI*OI)+(Ajd*Ajd));var TH=((LW*0.25)|0)+3;this.
JD(0,((FZ*2)+TH)+2);this.JD(1,0);if(FH>=0){this.Fp(0,0,0,this.Iy,this.J$,0,FH,FZ
);this.Fp(0,OI/2,Ajd/2,LW/2,LW/2,JP,JP+180,TH);this.Fp(0,0,0,0,0,this.N7,this.N7-
FH,FZ);}else{this.Fp(0,0,0,this.Iy,this.J$,0,FH,FZ);this.Fp(0,OI/2,Ajd/2,LW/2,LW
/2,JP,JP-180,TH);this.Fp(0,0,0,0,0,this.N7,this.N7-FH,FZ);}this.V_(0);return;}if(
this.Rv===3){var JP=FH;var BAx=Math.sin(JP*A.k$);var BAs=Math.cos(JP*A.k$);var Ajw=
this.Iy;var AiS=this.Iy*BAs;var AiT=this.J$*BAx;var Ad1=Math.sqrt(Ajw*Ajw);var AdB=
Math.sqrt((AiS*AiS)+(AiT*AiT));var Aqe=((Ad1*0.25)|0)+3;var Aqd=((AdB*0.25)|0)+3;
this.JD(0,(((FZ*2)+Aqe)+Aqd)+4);this.JD(1,0);if(FH>=0){this.Fp(0,0,0,this.Iy,this.
J$,0,FH,FZ);this.Fp(0,AiS/2,AiT/2,AdB/2,AdB/2,JP,JP+180,Aqd);this.Fp(0,0,0,0,0,this.
N7,this.N7-FH,FZ);this.Fp(0,Ajw/2,0,Ad1/2,Ad1/2,180,360,Aqe);}else{this.Fp(0,0,0
,this.Iy,this.J$,0,FH,FZ);this.Fp(0,AiS/2,AiT/2,AdB/2,AdB/2,JP,JP-180,Aqd);this.
Fp(0,0,0,0,0,this.N7,this.N7-FH,FZ);this.Fp(0,Ajw/2,0,Ad1/2,Ad1/2,180,0,Aqe);}this.
V_(0);return;}},Bnw:function(E){if(E===this.N7)return;this.N7=E;if((this.Iy>0)&&(
this.J$>0))A.pe([this,this.AjB],this);},BoL:function(E){if((E===this.Iy)&&(E===this.
J$))return;this.Iy=E;this.J$=E;if(!!this.N7)A.pe([this,this.AjB],this);},BoW:function(
E){if(E===this.Rv)return;this.Rv=E;if((!!this.N7&&(this.Iy>0))&&(this.J$>0))A.pe([
this,this.AjB],this);},_Init:function(aArg){C.HB._Init.call(this,aArg);this.__proto__=
C.ANo;},_className:"Graphics::ArcPath"};
C._Init=function(){C.Canvas.__proto__=A.aci.Al;C.ANo.__proto__=C.HB;};C._ReInit=function(
){};C.DJ=function(D){};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
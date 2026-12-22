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
var E_=[0,0,0,0];var Hu="No graphics engine bitmap attached to this canvas";var I6=
"The canvas is already initialized with a graphics engine bitmap";var IC="WarpBitmap() operation has been omitted due to the resulting area "+
"being wider or higher than 4069 pixel.";var Po="ScaleBitmap() operation has been omitted due to the resulting area "+
"being wider or higher than 4069 pixel.";var Qr="DrawThickLine() operation has been omitted due to the resulting area "+
"being wider or higher than 4069 pixel.";var Qs=[1,1];var CK=[2,2];var Fi="Missing matrices to interpolate";
C.Canvas={C4:null,AE8:null,Q5:A.wg,PU:0,AzE:false,Ln:function(){if(this.AzE)this.
DetachBitmap();},Init:function(aArg){this.Og=true;},Asv:function(E){if((E[0]<=0)||(
E[1]<=0))E=Cg;if(A.aaX(E,this.FrameSize))return;if(this.AzE)throw new Error(BC);
this.FrameSize=E;this.VZ=(((this.FrameSize[0]>0)&&(this.FrameSize[1]>0))&&(this.
FrameDelay>0))&&(this.NoOfFrames>1);if(!this.bitmap)return;var handle=this.bitmap;
A._FreeBitmap(handle);this.bitmap=null;},Update:function(){var B;if((!this.bitmap&&(
this.FrameSize[0]>0))&&(this.FrameSize[1]>0)){var frameSize=this.FrameSize;var noOfFrames=
this.NoOfFrames;var frameDelay=this.FrameDelay;var handle=null;{handle=A._CreateBitmap(
A._PIXEL_FORMAT_NATIVE,frameSize,frameDelay,noOfFrames);}this.bitmap=handle;if(!
this.bitmap){this.FrameSize=Cg;this.FrameDelay=0;this.NoOfFrames=1;}this.Q5=[].concat(
Cg,this.FrameSize);if(!!this.bitmap){var dstFrameNr=this.PU;for(this.PU=this.NoOfFrames-
1;this.PU>=0;this.PU--)this.AvU(this.Q5,this.Q5,0x00000000,0x00000000,0x00000000
,0x00000000,false);this.PU=dstFrameNr;}}if(!(((B=this.Q5)[0]>=B[2])||(B[1]>=B[3]
))){if((this.FrameSize[0]>0)&&(this.FrameSize[1]>0))(B=this.AE8)?B[1].call(B[0],
this):null;this.Q5=E_;}},DetachBitmap:function(){if(!this.AzE)throw new Error(Hu
);this.bitmap=null;this.AzE=false;this.FrameSize=Cg;this.FrameDelay=0;this.NoOfFrames=
1;this.VZ=false;return this;},AttachBitmap:function(aBitmap){if(!!this.bitmap)throw new
Error(I6);if(!aBitmap)return this;this.bitmap=aBitmap;this.AzE=true;var noOfFrames=
1;var frameSize=Cg;var frameDelay=0;{noOfFrames=aBitmap.NoOfFrames;frameSize=aBitmap.
FrameSize;frameDelay=aBitmap.FrameDelay;}this.NoOfFrames=noOfFrames;this.FrameSize=
frameSize;this.FrameDelay=frameDelay;this.VZ=(this.FrameDelay>0)&&(this.NoOfFrames>
1);return this;},BjC:function(aClip,Ape,BcX,aDstRect,aSrcPos,aOpacityTL,aOpacityTR
,aOpacityBR,aOpacityBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap)return;
var attrSet=null;var attrString=null;if(!!Ape){Ape.AjB();attrSet=Ape.attrSet;}if(
!!BcX)attrString=BcX.attrString;if(!attrSet||!attrString)return;var dstBitmap=this.
bitmap;var dstFrameNo=this.PU;{A.aaa(dstBitmap,attrSet,attrString,dstFrameNo,aClip
,aDstRect,aSrcPos,aOpacityTL,aOpacityTR,aOpacityBR,aOpacityBL,aBlend);}},A7p:function(
aClip,Af_,aString,aOffset,aCount,aDstRect,aSrcPos,aMinWidth,A18,aColorTL,aColorTR
,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap)return;
if(aOffset<0)aOffset=0;if((!Af_||!Af_.font)||((aOffset>0)&&(aOffset>=aString.length
)))return;var orient=0;if(A18===1)orient=90;else if(A18===2)orient=180;else if(A18===
3)orient=270;var dstFrameNo=this.PU;var dstBitmap=this.bitmap;var srcFont=Af_.font;{
A.rz(dstBitmap,srcFont,aString,aOffset,aCount,dstFrameNo,aClip,aDstRect,aSrcPos,
aMinWidth,orient,aColorTL,aColorTR,aColorBR,aColorBL,aBlend);}},BjE:function(aClip
,aBitmap,aFrameNr,aDstRect,At1,aColorTL,aColorTR,aColorBR,aColorBL,aBlend){var B;
if(!this.bitmap)this.Update();if(!this.bitmap)return;if((((!aBitmap||!aBitmap.bitmap
)||!At1)||(aFrameNr<0))||(aFrameNr>=aBitmap.NoOfFrames))return;var dstBitmap=this.
bitmap;var srcBitmap=aBitmap.bitmap;var dstFrameNo=this.PU;var srcRect=[].concat(
Cg,aBitmap.FrameSize);var left=((At1&0x1)===0x1);var top=((At1&0x2)===0x2);var right=((
At1&0x4)===0x4);var bottom=((At1&0x8)===0x8);var interior=((At1&0x10)===0x10);{A.
aab(dstBitmap,srcBitmap,dstFrameNo,aFrameNr,aClip,aDstRect,srcRect,left,top,right
,bottom,interior,aColorTL,aColorTR,aColorBR,aColorBL,aBlend);}},Hs:function(aClip
,Apn,aDstRect,aFlipY,aOffset,aWidth,Bzk,Byv,ByR,aMiterLimit,aColorTL,aColorTR,aColorBR
,aColorBL,aBlend,aAntialiased){if(!this.bitmap)this.Update();if(!this.bitmap)return;
if(!Apn||!Apn.path)return;var style=0;switch(Bzk){case 1:style=1;break;case 3:style=
2;break;case 2:style=3;break;default:;}switch(Byv){case 1:style=style|256;break;
case 3:style=style|512;break;case 2:style=style|768;break;default:;}switch(ByR){
case 1:style=style|65536;break;case 2:style=style|131072;break;default:;}var dstBitmap=
this.bitmap;var dstFrameNo=this.PU;var path=Apn.path;{A.ab3(dstBitmap,path,dstFrameNo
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
y2-y1)<-4096)){A.ab5("%s",IC);return;}var dstBitmap=this.bitmap;var srcBitmap=aBitmap.
bitmap;var dstFrameNr=this.PU;{A.ab6(dstBitmap,srcBitmap,dstFrameNr,aFrameNr,aClip
,aDstX1,aDstY1,aDstW1,aDstX2,aDstY2,aDstW2,aDstX3,aDstY3,aDstW3,aDstX4,aDstY4,aDstW4
,aSrcRect,aColor1,aColor2,aColor3,aColor4,aBlend,aFilter);}},Bp5:function(aClip,
aBitmap,aFrameNr,aDstRect,aSrcRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend,aFilter
){if(!this.bitmap)this.Update();if(!this.bitmap)return;if(((!aBitmap||!aBitmap.bitmap
)||(aFrameNr<0))||(aFrameNr>=aBitmap.NoOfFrames))return;var top=aDstRect[1];var left=
aDstRect[0];var right=aDstRect[2];var bottom=aDstRect[3];if(((((right-left)>4096
)||((right-left)<-4096))||((bottom-top)>4096))||((bottom-top)<-4096)){A.ab5("%s"
,Po);return;}var dstBitmap=this.bitmap;var srcBitmap=aBitmap.bitmap;var dstFrameNo=
this.PU;{A.ab6(dstBitmap,srcBitmap,dstFrameNo,aFrameNr,aClip,left,top,1,right,top
,1,right,bottom,1,left,bottom,1,aSrcRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend
,aFilter);}},A60:function(aClip,aBitmap,aFrameNr,aDstRect,aSrcPos,aColorTL,aColorTR
,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap)return;
if(((!aBitmap||!aBitmap.bitmap)||(aFrameNr<0))||(aFrameNr>=aBitmap.NoOfFrames))return;
var dstBitmap=this.bitmap;var srcBitmap=aBitmap.bitmap;var dstFrameNr=this.PU;{A.
db(dstBitmap,srcBitmap,dstFrameNr,aFrameNr,aClip,aDstRect,aSrcPos,aColorTL,aColorTR
,aColorBR,aColorBL,aBlend);}},AeL:function(aClip,Apn,aDstRect,aFlipY,aOffset,aColorTL
,aColorTR,aColorBR,aColorBL,aBlend,aAntialiased,ByA){if(!this.bitmap)this.Update(
);if(!this.bitmap)return;if(!Apn||!Apn.path)return;var nonZeroWinding=ByA===1;var
dstBitmap=this.bitmap;var dstFrameNo=this.PU;var path=Apn.path;{A.aaf(dstBitmap,
path,dstFrameNo,aClip,aDstRect,aFlipY,aOffset,aColorTL,aColorTR,aColorBR,aColorBL
,aBlend,aAntialiased,nonZeroWinding);}},BjF:function(aClip,aDstRect,aEdgeWidth,aColorTL
,aColorTR,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap
)return;var dstBitmap=this.bitmap;var dstFrameNo=this.PU;{A.m6(dstBitmap,dstFrameNo
,aClip,aDstRect,aEdgeWidth,aColorTL,aColorTR,aColorBR,aColorBL,aBlend);}},AvU:function(
aClip,aDstRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.
Update();if(!this.bitmap)return;var dstBitmap=this.bitmap;var dstFrameNo=this.PU;{
A.fR(dstBitmap,dstFrameNo,aClip,aDstRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend
);}},BjH:function(aClip,aDstPos1,aDstPos2,Bzq,Bzr,aColor1,aColor2,aBlend){if(!this.
bitmap)this.Update();if(!this.bitmap)return;var AgQ=Bzq;var AgR=Bzr;var AdW=aDstPos1;
var AdX=aDstPos2;if(A.aaX(AdW,AdX))return;if(AgQ<=1)AgQ=1;if(AgR<=1)AgR=1;var Ai0=
AgQ/2;var Ai1=AgR/2;var Ap0=AdW[0];var Ap1=AdW[1];var Ap2=AdX[0];var Ap3=AdX[1];
var Ki=Ap2-Ap0;var Kj=Ap3-Ap1;var I_=Math.sqrt((Ki*Ki)+(Kj*Kj));if(((AgQ>4096)||(
AgR>4096))||(I_>4096)){A.ab5("%s",Qr);return;}Ki=Ki/I_;Kj=Kj/I_;var x1=Ap0+(Kj*Ai0
);var y1=Ap1-(Ki*Ai0);var x2=Ap2+(Kj*Ai1);var y2=Ap3-(Ki*Ai1);var x3=Ap2-(Kj*Ai1
);var y3=Ap3+(Ki*Ai1);var x4=Ap0-(Kj*Ai0);var y4=Ap1+(Ki*Ai0);var BgJ=A.aaL(A.aci.
AtB);var srcRect=[].concat(Qs,A.abe(BgJ.FrameSize,CK));var dstBitmap=this.bitmap;
var dstFrameNo=this.PU;var srcBitmap=BgJ.bitmap;{A.ab6(dstBitmap,srcBitmap,dstFrameNo
,0,aClip,x1,y1,1.0,x2,y2,1.0,x3,y3,1.0,x4,y4,1.0,srcRect,aColor1,aColor2,aColor2
,aColor1,aBlend,false);}},AvG:function(aClip,aDstPos1,aDstPos2,aColor1,aColor2,aBlend
){if(!this.bitmap)this.Update();if(!this.bitmap)return;var dstBitmap=this.bitmap;
var dstFrameNo=this.PU;{A.aac(dstBitmap,dstFrameNo,aClip,aDstPos1,aDstPos2,aColor1
,aColor2,aBlend);}},_Init:function(aArg){A.aci.Al._Init.call(this,aArg);this.__proto__=
C.Canvas;this.Init(aArg);},_Done:function(){this.Ln();this.__proto__=A.aci.Al;A.
aci.Al._Done.call(this);},_Mark:function(D){var B;A.aci.Al._Mark.call(this,D);if((
B=this.C4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AE8)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);},_className:"Graphics::Canvas"};C.AyD={WC:1,WD:0,Zk:0,Zl:
0,WE:0,WF:1,Zm:0,Zn:0,Re:0,Rf:0,Zo:1,WG:0,Uv:0,Uw:0,Zp:0,WH:1,Vb:0,Qp:0,Qo:0,Ahi:
0,Amh:true,ACE:function(aX,aY){var VN=((aX*this.Re)+(aY*this.Rf))+this.WG;var B0=((
aX*this.Uv)+(aY*this.Uw))+this.WH;if(!!B0&&(B0!==1))VN=VN/B0;this.Vb=VN;return true;
},Afz:function(aX,aY){var Aup=this.Ahi;if(Aup<0)return false;var Et=((aX*this.WC
)+(aY*this.WD))+this.Zl;var Dj=((aX*this.WE)+(aY*this.WF))+this.Zn;var VN=((aX*this.
Re)+(aY*this.Rf))+this.WG;var B0=((aX*this.Uv)+(aY*this.Uw))+this.WH;var ABt=1;if(
!!B0&&(B0!==1)){Et=Et/B0;Dj=Dj/B0;VN=VN/B0;}if(Aup!==-VN)ABt=1/(VN+Aup);if(!!Aup
)ABt=ABt*Aup;this.Qo=Et*ABt;this.Qp=Dj*ABt;this.Vb=VN+Aup;return true;},BkU:function(
Hd,Pt,Qx){if(!Hd||!Pt)throw new Error(Fi);this.WC=Hd.WC+((Pt.WC-Hd.WC)*Qx);this.
WD=Hd.WD+((Pt.WD-Hd.WD)*Qx);this.Zk=Hd.Zk+((Pt.Zk-Hd.Zk)*Qx);this.Zl=Hd.Zl+((Pt.
Zl-Hd.Zl)*Qx);this.WE=Hd.WE+((Pt.WE-Hd.WE)*Qx);this.WF=Hd.WF+((Pt.WF-Hd.WF)*Qx);
this.Zm=Hd.Zm+((Pt.Zm-Hd.Zm)*Qx);this.Zn=Hd.Zn+((Pt.Zn-Hd.Zn)*Qx);this.Re=Hd.Re+((
Pt.Re-Hd.Re)*Qx);this.Rf=Hd.Rf+((Pt.Rf-Hd.Rf)*Qx);this.Zo=Hd.Zo+((Pt.Zo-Hd.Zo)*Qx
);this.WG=Hd.WG+((Pt.WG-Hd.WG)*Qx);this.Uv=Hd.Uv+((Pt.Uv-Hd.Uv)*Qx);this.Uw=Hd.Uw+((
Pt.Uw-Hd.Uw)*Qx);this.Zp=Hd.Zp+((Pt.Zp-Hd.Zp)*Qx);this.WH=Hd.WH+((Pt.WH-Hd.WH)*Qx
);this.Ahi=Hd.Ahi+((Pt.Ahi-Hd.Ahi)*Qx);this.Amh=false;return this;},AfE:function(
AJS,AJT,AJU){this.WC=this.WC*AJS;this.WD=this.WD*AJT;this.Zk=this.Zk*AJU;this.WE=
this.WE*AJS;this.WF=this.WF*AJT;this.Zm=this.Zm*AJU;this.Re=this.Re*AJS;this.Rf=
this.Rf*AJT;this.Zo=this.Zo*AJU;this.Uv=this.Uv*AJS;this.Uw=this.Uw*AJT;this.Zp=
this.Zp*AJU;this.Amh=false;return this;},Brp:function(AJJ,AJK,AJL){this.Zl=((this.
Zl+(this.WC*AJJ))+(this.WD*AJK))+(this.Zk*AJL);this.Zn=((this.Zn+(this.WE*AJJ))+(
this.WF*AJK))+(this.Zm*AJL);this.WG=((this.WG+(this.Re*AJJ))+(this.Rf*AJK))+(this.
Zo*AJL);this.WH=((this.WH+(this.Uv*AJJ))+(this.Uw*AJK))+(this.Zp*AJL);this.Amh=false;
return this;},AEw:function(){return this.Amh||((((((((((((((((this.WC===1)&&!this.
WD)&&!this.Zk)&&!this.Zl)&&!this.WE)&&(this.WF===1))&&!this.Zm)&&!this.Zn)&&!this.
Re)&&!this.Rf)&&(this.Zo===1))&&!this.WG)&&!this.Uv)&&!this.Uw)&&!this.Zp)&&(this.
WH===1));},AOv:function(Aix,AiA,Aiy,AiB,Apv,Apw,Aiz,AiC){var Az7=Aiy-Apv;var Az9=
AiB-Apw;var Az8=Aiz-Apv;var Az_=AiC-Apw;var ABN=((Aix-Aiy)+Apv)-Aiz;var ABO=((AiA-
AiB)+Apw)-AiC;var ApK=(Az7*Az_)-(Az9*Az8);if(!ApK)return null;this.Re=((ABN*Az_)-(
ABO*Az8))/ApK;this.Rf=((Az7*ABO)-(Az9*ABN))/ApK;this.Zo=0;this.WG=1;this.WC=(Aiy-
Aix)+(this.Re*Aiy);this.WD=(Aiz-Aix)+(this.Rf*Aiz);this.Zk=0;this.Zl=Aix;this.WE=(
AiB-AiA)+(this.Re*AiB);this.WF=(AiC-AiA)+(this.Rf*AiC);this.Zm=0;this.Zn=AiA;this.
Uv=0;this.Uw=0;this.Zp=0;this.WH=1;this.Amh=false;return this;},Biy:function(Mn){
if(!Mn)return this;this.WC=Mn.WC;this.WD=Mn.WD;this.Zk=Mn.Zk;this.Zl=Mn.Zl;this.
WE=Mn.WE;this.WF=Mn.WF;this.Zm=Mn.Zm;this.Zn=Mn.Zn;this.Re=Mn.Re;this.Rf=Mn.Rf;this.
Zo=Mn.Zo;this.WG=Mn.WG;this.Uv=Mn.Uv;this.Uw=Mn.Uw;this.Zp=Mn.Zp;this.WH=Mn.WH;this.
Amh=Mn.Amh;this.Ahi=Mn.Ahi;return this;},A8J:function(){this.WC=1;this.WD=0;this.
Zk=0;this.Zl=0;this.WE=0;this.WF=1;this.Zm=0;this.Zn=0;this.Re=0;this.Rf=0;this.
Zo=1;this.WG=0;this.Uv=0;this.Uw=0;this.Zp=0;this.WH=1;this.Amh=true;return this;
},_Init:function(aArg){this.__proto__=C.AyD;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Graphics::WarpMatrix"
};C.A8r={BeM:1,BeN:0,BeO:0,BeP:0,BeQ:1,BeR:0,BeS:0,BeT:0,BeU:1,Qp:0,Qo:0,A3A:false
,Afz:function(Fl){if(!this.A3A)return false;var A5Q=Fl[0];var A5S=Fl[1];var BEm=((
A5Q*this.BeM)+(A5S*this.BeN))+this.BeO;var BEn=((A5Q*this.BeP)+(A5S*this.BeQ))+this.
BeR;var A41=((A5Q*this.BeS)+(A5S*this.BeT))+this.BeU;if(!!A41){this.Qo=BEm/A41;this.
Qp=BEn/A41;return true;}return false;},AOv:function(Aix,AiA,Aiy,AiB,Apv,Apw,Aiz,
AiC){var Az7=Aiy-Apv;var Az9=AiB-Apw;var Az8=Aiz-Apv;var Az_=AiC-Apw;var ABN=((Aix-
Aiy)+Apv)-Aiz;var ABO=((AiA-AiB)+Apw)-AiC;var ApK=(Az7*Az_)-(Az9*Az8);this.A3A=false;
if(!ApK)return;var Ai2=((ABN*Az_)-(ABO*Az8))/ApK;var BO=((Az7*ABO)-(Az9*ABN))/ApK;
var a=(Aiy-Aix)+(Ai2*Aiy);var RQ=(Aiz-Aix)+(BO*Aiz);var B6=Aix;var d=(AiB-AiA)+(
Ai2*AiB);var AKF=(AiC-AiA)+(BO*AiC);var LZ=AiA;this.BeM=AKF-(LZ*BO);this.BeN=(B6
*BO)-RQ;this.BeO=(RQ*LZ)-(B6*AKF);this.BeP=(LZ*Ai2)-d;this.BeQ=a-(B6*Ai2);this.BeR=(
B6*d)-(a*LZ);this.BeS=(d*BO)-(AKF*Ai2);this.BeT=(RQ*Ai2)-(a*BO);this.BeU=(a*AKF)-(
RQ*d);this.A3A=true;},_Init:function(aArg){this.__proto__=C.A8r;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Graphics::InverseMatrix"};C.A6q={C8:A.wf,attrString:null,Ln:function(){this.A7h(
);},A7h:function(){var handle=this.attrString;if(!handle)return;A.aak(handle);this.
attrString=null;this.C8=Cg;},Akr:function(){var handle=this.attrString;var result=
false;if(!handle)return false;result=A.aaW(handle);return result;},BkD:function(
){return this.C8;},Bpp:function(Ape,aString,aWidth,aEnableBidiText){this.A7h();var
attrSet=null;var handle=null;var s=Cg;if(!!Ape){Ape.AjB();attrSet=Ape.attrSet;}if((
aString===A.jV)||!attrSet)return;handle=A.abu(attrSet,aString,aWidth,aEnableBidiText
);if(!handle)return;s=A.aaq(handle);this.attrString=handle;this.C8=s;},_Init:function(
aArg){this.__proto__=C.A6q;A.h7++;},_Done:function(){this.Ln();this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Graphics::AttrString"
};C.AttrSet={AiG:null,Agi:null,AiF:null,ApX:A.abi(4,null,null),RS:A.abi(10,null,
null),A7J:null,A6D:null,attrSet:null,AzQ:A.abi(10,0,{0:0xFF000000}),Ln:function(
){this.AKD();},Init:function(aArg){if(!!this.RS.Get(0)&&this.RS.Get(0).Og)A.zV([
this,this.ABf],this.RS.Get(0),0);},AKD:function(){var handle=this.attrSet;if(!handle
)return;A.aaj(handle);this.attrSet=null;},AjB:function(){if(!!this.attrSet)return;
var handle=null;var noOfColors=this.Bku();var noOfBitmaps=this.Bkt();var noOfFonts=
this.Bkv();handle=A.z6(noOfFonts,noOfBitmaps,noOfColors);this.attrSet=handle;if(
!handle)return;var AK9=this.AiF;var AdN=this.Agi;var AK_=this.AiG;var inx;var lnx;
for(inx=0;inx<10;inx=inx+1){var entry=this.AzQ.Get(inx);if(entry!==0x00000000)A.
abF(handle,inx,entry);}while(!!AK9){for(lnx=0;lnx<20;lnx=lnx+1){var entry=AK9.KS.
Get(lnx);if(entry!==0x00000000)A.abF(handle,inx+lnx,entry);}inx=inx+20;AK9=AK9.Ai;
}for(inx=0;inx<10;inx=inx+1){var entry=this.RS.Get(inx);if(!!entry){entry.Update(
);var bitmap=entry.bitmap;A.abE(handle,inx,bitmap);}}while(!!AdN){for(lnx=0;lnx<
20;lnx=lnx+1){var entry=AdN.KS.Get(lnx);if(!!entry){entry.Update();var bitmap=entry.
bitmap;A.abE(handle,inx+lnx,bitmap);}}inx=inx+20;AdN=AdN.Ai;}for(inx=0;inx<4;inx=
inx+1){var entry=this.ApX.Get(inx);if(!!entry){var font=entry.font;A.abG(handle,
inx,font);}}while(!!AK_){for(lnx=0;lnx<20;lnx=lnx+1){var entry=AK_.KS.Get(lnx);if(
!!entry){var font=entry.font;A.abG(handle,inx+lnx,font);}}inx=inx+20;AK_=AK_.Ai;
}},ABf:function(G){var handle=this.attrSet;var AdN=this.Agi;var inx;var lnx;for(
inx=0;inx<10;inx=inx+1)if(!!this.RS.Get(inx)&&this.RS.Get(inx).Og){var bitmap=this.
RS.Get(inx).bitmap;A.abE(handle,inx,bitmap);}while(!!AdN){for(lnx=0;lnx<20;lnx=lnx+
1)if(!!AdN.KS.Get(lnx)&&AdN.KS.Get(lnx).Og){var bitmap=AdN.KS.Get(lnx).bitmap;A.
abE(handle,inx+lnx,bitmap);}inx=inx+20;AdN=AdN.Ai;}A.we(this,1);},BnX:function(E
){this.AVy(3,E);},A$c:function(E){this.AVy(1,E);},AhP:function(E){this.AVy(0,E);
},A_M:function(E){this.Bqe(0,E);},Bnm:function(E){this.AHa(3,E);},A_Q:function(E
){this.AHa(2,E);},A_P:function(E){this.AHa(1,E);},AhM:function(E){this.AHa(0,E);
},AVy:function(aFontNo,Af_){var AdI=aFontNo;var H3=false;if(AdI<0)return;if(AdI<
4){H3=this.ApX.Get(AdI)!==Af_;this.ApX.Set(AdI,Af_);}else{var BD=this.AiG;AdI=AdI-
4;while(!!BD&&(AdI>=20)){BD=BD.Ai;AdI=AdI-20;}if(!!BD){H3=BD.KS.Get(AdI)!==Af_;BD.
KS.Set(AdI,Af_);}}if(H3&&!!this.attrSet){var handle=this.attrSet;var font=null;if(
!!Af_)font=Af_.font;A.abG(handle,aFontNo,font);}if(H3)A.we(this,1);},Bqk:function(
XI){var H3=false;if(XI<4)XI=4;if(XI>256)XI=256;XI=XI-4;if((XI>0)&&!this.AiG){this.
AiG=A._NewObject(C.ACs,0);H3=true;}if(!XI&&!!this.AiG){this.AiG=null;H3=true;}var
BD=this.AiG;while(XI>0){if((XI>20)&&!BD.Ai){BD.Ai=A._NewObject(C.ACs,0);H3=true;
}XI=XI-20;if(XI>0)BD=BD.Ai;}if(!!BD&&!!BD.Ai){BD.Ai=null;H3=true;}if(H3){this.AKD(
);A.we(this,1);}},Bkv:function(){var CC=4;var BD=this.AiG;while(!!BD){CC=CC+20;BD=
BD.Ai;}return CC;},Bqe:function(aBitmapNo,aBitmap){var QB=aBitmapNo;var H3=false;
if(QB<0)return;if(QB<10){H3=this.RS.Get(QB)!==aBitmap;if(!!this.RS.Get(QB)&&this.
RS.Get(QB).Og)A.z9([this,this.ABf],this.RS.Get(QB),0);this.RS.Set(QB,aBitmap);if(
!!aBitmap&&aBitmap.Og)A.zV([this,this.ABf],aBitmap,0);}else{var BD=this.Agi;QB=QB-
10;while(!!BD&&(QB>=20)){BD=BD.Ai;QB=QB-20;}if(!!BD){H3=BD.KS.Get(QB)!==aBitmap;
if(!!BD.KS.Get(QB)&&BD.KS.Get(QB).Og)A.z9([this,this.ABf],BD.KS.Get(QB),0);BD.KS.
Set(QB,aBitmap);if(!!aBitmap&&aBitmap.Og)A.zV([this,this.ABf],aBitmap,0);}}if(H3&&
!!this.attrSet){var handle=this.attrSet;var bitmap=null;if(!!aBitmap){aBitmap.Update(
);bitmap=aBitmap.bitmap;}A.abE(handle,aBitmapNo,bitmap);}if(H3)A.we(this,1);},Bqi:
function(XG){var H3=false;if(XG<10)XG=10;if(XG>256)XG=256;XG=XG-10;if((XG>0)&&!this.
Agi){this.Agi=A._NewObject(C.ACq,0);H3=true;}if(!XG&&!!this.Agi){this.Agi=null;H3=
true;}var BD=this.Agi;while(XG>0){if((XG>20)&&!BD.Ai){BD.Ai=A._NewObject(C.ACq,0
);H3=true;}XG=XG-20;if(XG>0)BD=BD.Ai;}if(!!BD&&!!BD.Ai){BD.Ai=null;H3=true;}if(H3
){this.AKD();A.we(this,1);}},Bkt:function(){var CC=10;var BD=this.Agi;while(!!BD
){CC=CC+20;BD=BD.Ai;}return CC;},AHa:function(aColorNo,aColor){var Ady=aColorNo;
var H3=false;if(Ady<0)return;if(Ady<10){H3=this.AzQ.Get(Ady)!==aColor;this.AzQ.Set(
Ady,aColor);}else{var BD=this.AiF;Ady=Ady-10;while(!!BD&&(Ady>=20)){BD=BD.Ai;Ady=
Ady-20;}if(!!BD){H3=BD.KS.Get(Ady)!==aColor;BD.KS.Set(Ady,aColor);}}if(H3&&!!this.
attrSet){var handle=this.attrSet;A.abF(handle,aColorNo,aColor);}if(H3)A.we(this,
0);},Bqj:function(XH){var H3=false;if(XH<10)XH=10;if(XH>256)XH=256;XH=XH-10;if((
XH>0)&&!this.AiF){this.AiF=A._NewObject(C.ACr,0);H3=true;}if(!XH&&!!this.AiF){this.
AiF=null;H3=true;}var BD=this.AiF;while(XH>0){if((XH>20)&&!BD.Ai){BD.Ai=A._NewObject(
C.ACr,0);H3=true;}XH=XH-20;if(XH>0)BD=BD.Ai;}if(!!BD&&!!BD.Ai){BD.Ai=null;H3=true;
}if(H3){this.AKD();A.we(this,1);}},Bku:function(){var CC=10;var BD=this.AiF;while(
!!BD){CC=CC+20;BD=BD.Ai;}return CC;},_Init:function(aArg){(this.ApX=[]).__proto__=
C.AttrSet.ApX;(this.RS=[]).__proto__=C.AttrSet.RS;(this.AzQ=[]).__proto__=C.AttrSet.
AzQ;this.__proto__=C.AttrSet;this.ApX.Set(0,A.aaL(A.aci.AC$));this.RS.Set(0,A.aaL(
A.aci.T$));this.A7J=A.aaL(A.aci.AC$);this.A6D=A.aaL(A.aci.T$);this.Init(aArg);A.
h7++;},_Done:function(){this.Ln();this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.AiG)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Agi)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AiF)&&(B._cycle!=D))B.
_Mark(B._cycle=D);A.aa6(this.ApX,D);A.aa6(this.RS,D);if((B=this.A7J)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.A6D)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Graphics::AttrSet"};C.ACs={Ai:null,KS:A.abi(20,null,null),_Init:function(aArg){(
this.KS=[]).__proto__=C.ACs.KS;this.__proto__=C.ACs;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);A.aa6(this.KS,D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Graphics::AttrSetFonts"
};C.ACq={Ai:null,KS:A.abi(20,null,null),_Init:function(aArg){(this.KS=[]).__proto__=
C.ACq.KS;this.__proto__=C.ACq;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(
B._cycle=D);A.aa6(this.KS,D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},
I:null,_cycle:0,_observers:null,_className:"Graphics::AttrSetBitmaps"};C.ACr={Ai:
null,KS:A.abi(20,0,null),_Init:function(aArg){(this.KS=[]).__proto__=C.ACr.KS;this.
__proto__=C.ACr;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Graphics::AttrSetColors"};C.HC={path:null,Ln:function(){if(!this.path)return;var
handle=this.path;A.e6(handle);this.path=null;},AdU:function(G){A.we(this,0);},Fp:
function(aSubPathNo,aCenterX,aCenterY,aRadiusX,aRadiusY,aStartAngle,aEndAngle,aNoOfEdges
){A.pe([this,this.AdU],this);var handle=this.path;var result=0;{result=A.dU(handle
,aSubPathNo,aCenterX,aCenterY,aRadiusX,aRadiusY,aStartAngle,aEndAngle,aNoOfEdges
);}return result;},A54:function(aSubPathNo,aX,aY){A.pe([this,this.AdU],this);var
handle=this.path;var result=0;result=A.m5(handle,aSubPathNo,aX,aY);return result;
},V$:function(aSubPathNo){A.pe([this,this.AdU],this);var handle=this.path;A.jU(handle
,aSubPathNo);},V3:function(aSubPathNo,aX,aY){A.pe([this,this.AdU],this);var handle=
this.path;A.rt(handle,aSubPathNo,aX,aY);},JD:function(aSubPathNo,aMaxNoOfEdges){
if(!this.path&&!aSubPathNo)this.Ax$(1);A.pe([this,this.AdU],this);var handle=this.
path;var result=false;result=A.gM(handle,aSubPathNo,aMaxNoOfEdges);return result;
},Bkw:function(){if(!this.path)return 1;var handle=this.path;var result=0;result=
A.aax(handle);return result;},Ax$:function(aMaxNoOfSubPaths){if(aMaxNoOfSubPaths<
1)aMaxNoOfSubPaths=1;if(!!this.path&&(this.Bkw()===aMaxNoOfSubPaths))return true;
var handle=this.path;{A.e6(handle);handle=A.k_(aMaxNoOfSubPaths);}this.path=handle;
A.pe([this,this.AdU],this);return!!this.path;},_Init:function(aArg){this.__proto__=
C.HC;A.h7++;},_Done:function(){this.Ln();this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Graphics::Path"};C.AvH={Left:0x1,Aab:0x2
,Right:0x4,A6E:0x8,BFZ:0x10};C.BFF={BFt:0,BGy:1};C.BGH={BEN:0,BGk:1,Bp0:2};C.BGG={
BFH:0,BHp:1,Bp0:2,Ayw:3};C.BEF={BEE:0,BHk:1,BGL:2,BGM:3,BGO:4,BGN:5};C.ANp={N8:360
,J$:0,Iz:0,Ru:0,AjC:function(G){var B;var FH=this.N8;var FZ;if((FH>=360)||(FH<=-
360))FH=360;this.Ax$(2);{var Az=Math.max(this.Iz,this.J$);FZ=1+((90/((Math.acos(
1-(0.5/(Az+1)))*A.rE)|0))|0);FZ*=4;if(FH<360)FZ=((FH*FZ)/360)|0;FZ=Math.max(FZ,-
FZ,1);}if(((!FH||!this.Iz)||!this.J$)||(((((this.Ru===2)||(this.Ru===3))||(this.
Ru===4))||(this.Ru===5))&&((0>=this.Iz)||(0>=this.J$)))){this.JD(0,0);this.JD(1,
0);return;}if(FH===360){this.JD(0,FZ+1);this.JD(1,0);this.Fp(0,0,0,this.Iz,this.
J$,0,360,FZ);this.V$(0);return;}if(!this.Ru){this.JD(0,FZ+1);this.JD(1,0);this.Fp(
0,0,0,this.Iz,this.J$,0,FH,FZ);return;}if(this.Ru===1){this.JD(0,FZ+1);this.JD(1
,0);this.Fp(0,0,0,this.Iz,this.J$,0,FH,FZ);this.V$(0);return;}if(this.Ru===2){this.
JD(0,FZ+1);this.JD(1,0);this.V3(0,0,0);this.Fp(0,0,0,this.Iz,this.J$,0,FH,FZ);this.
V$(0);return;}if(this.Ru===4){var OI=this.Iz;var LW=Math.sqrt(OI*OI);var TH=((LW
*0.25)|0)+3;this.JD(0,(FZ+TH)+2);this.JD(1,0);this.V3(0,0,0);if(FH>=0)this.Fp(0,
OI/2,0,LW/2,LW/2,180,360,TH);else this.Fp(0,OI/2,0,LW/2,LW/2,180,0,TH);this.Fp(0
,0,0,this.Iz,this.J$,0,FH,FZ);this.V$(0);return;}if(this.Ru===5){var JP=FH;var OI=
this.Iz*Math.cos(JP*A.k$);var Aje=this.J$*Math.sin(JP*A.k$);var LW=Math.sqrt((OI
*OI)+(Aje*Aje));var TH=((LW*0.25)|0)+3;this.JD(0,(FZ+TH)+2);this.JD(1,0);this.V3(
0,0,0);this.Fp(0,0,0,this.Iz,this.J$,0,FH,FZ);if(FH>=0)this.Fp(0,OI/2,Aje/2,LW/2
,LW/2,JP,JP+180,TH);else this.Fp(0,OI/2,Aje/2,LW/2,LW/2,JP,JP-180,TH);this.V$(0);
return;}if(this.Ru===3){var Ajx=this.Iz;var Ad3=Math.sqrt(Ajx*Ajx);var JP=FH;var
AiT=this.Iz*Math.cos(JP*A.k$);var AiU=this.J$*Math.sin(JP*A.k$);var AdD=Math.sqrt((
AiT*AiT)+(AiU*AiU));var Aqg=((Ad3*0.25)|0)+3;var Aqf=((AdD*0.25)|0)+3;this.JD(0,((
FZ+Aqg)+Aqf)+10);this.JD(1,0);this.V3(0,0,0);if(FH>=0){this.Fp(0,Ajx/2,0,Ad3/2,Ad3
/2,180,360,Aqg);this.Fp(0,0,0,this.Iz,this.J$,0,FH,FZ);this.Fp(0,AiT/2,AiU/2,AdD
/2,AdD/2,JP,JP+180,Aqf);}else{this.Fp(0,Ajx/2,0,Ad3/2,Ad3/2,180,0,Aqg);this.Fp(0
,0,0,this.Iz,this.J$,0,FH,FZ);this.Fp(0,AiT/2,AiU/2,AdD/2,AdD/2,JP,JP-180,Aqf);}
this.V$(0);return;}if(this.Ru===2){this.JD(0,(FZ*2)+1);this.JD(1,0);this.Fp(0,0,
0,this.Iz,this.J$,0,FH,FZ);this.Fp(0,0,0,0,0,this.N8,this.N8-FH,FZ);this.V$(0);return;
}if(this.Ru===4){var OI=this.Iz;var LW=Math.sqrt(OI*OI);var TH=((LW*0.25)|0)+3;this.
JD(0,((FZ*2)+TH)+2);this.JD(1,0);if(FH>=0){this.Fp(0,0,0,this.Iz,this.J$,0,FH,FZ
);this.Fp(0,0,0,0,0,this.N8,this.N8-FH,FZ);this.Fp(0,OI/2,0,LW/2,LW/2,180,360,TH
);}else{this.Fp(0,0,0,this.Iz,this.J$,0,FH,FZ);this.Fp(0,0,0,0,0,this.N8,this.N8-
FH,FZ);this.Fp(0,OI/2,0,LW/2,LW/2,180,0,TH);}this.V$(0);return;}if(this.Ru===5){
var JP=FH;var sin=Math.sin(JP*A.k$);var cos=Math.cos(JP*A.k$);var OI=this.Iz*cos;
var Aje=this.J$*sin;var LW=Math.sqrt((OI*OI)+(Aje*Aje));var TH=((LW*0.25)|0)+3;this.
JD(0,((FZ*2)+TH)+2);this.JD(1,0);if(FH>=0){this.Fp(0,0,0,this.Iz,this.J$,0,FH,FZ
);this.Fp(0,OI/2,Aje/2,LW/2,LW/2,JP,JP+180,TH);this.Fp(0,0,0,0,0,this.N8,this.N8-
FH,FZ);}else{this.Fp(0,0,0,this.Iz,this.J$,0,FH,FZ);this.Fp(0,OI/2,Aje/2,LW/2,LW
/2,JP,JP-180,TH);this.Fp(0,0,0,0,0,this.N8,this.N8-FH,FZ);}this.V$(0);return;}if(
this.Ru===3){var JP=FH;var BAA=Math.sin(JP*A.k$);var BAv=Math.cos(JP*A.k$);var Ajx=
this.Iz;var AiT=this.Iz*BAv;var AiU=this.J$*BAA;var Ad3=Math.sqrt(Ajx*Ajx);var AdD=
Math.sqrt((AiT*AiT)+(AiU*AiU));var Aqg=((Ad3*0.25)|0)+3;var Aqf=((AdD*0.25)|0)+3;
this.JD(0,(((FZ*2)+Aqg)+Aqf)+4);this.JD(1,0);if(FH>=0){this.Fp(0,0,0,this.Iz,this.
J$,0,FH,FZ);this.Fp(0,AiT/2,AiU/2,AdD/2,AdD/2,JP,JP+180,Aqf);this.Fp(0,0,0,0,0,this.
N8,this.N8-FH,FZ);this.Fp(0,Ajx/2,0,Ad3/2,Ad3/2,180,360,Aqg);}else{this.Fp(0,0,0
,this.Iz,this.J$,0,FH,FZ);this.Fp(0,AiT/2,AiU/2,AdD/2,AdD/2,JP,JP-180,Aqf);this.
Fp(0,0,0,0,0,this.N8,this.N8-FH,FZ);this.Fp(0,Ajx/2,0,Ad3/2,Ad3/2,180,0,Aqg);}this.
V$(0);return;}},Bnz:function(E){if(E===this.N8)return;this.N8=E;if((this.Iz>0)&&(
this.J$>0))A.pe([this,this.AjC],this);},BoO:function(E){if((E===this.Iz)&&(E===this.
J$))return;this.Iz=E;this.J$=E;if(!!this.N8)A.pe([this,this.AjC],this);},BoZ:function(
E){if(E===this.Ru)return;this.Ru=E;if((!!this.N8&&(this.Iz>0))&&(this.J$>0))A.pe([
this,this.AjC],this);},_Init:function(aArg){C.HC._Init.call(this,aArg);this.__proto__=
C.ANp;},_className:"Graphics::ArcPath"};
C._Init=function(){C.Canvas.__proto__=A.aci.Al;C.ANp.__proto__=C.HC;};C._ReInit=function(
){};C.DK=function(D){};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
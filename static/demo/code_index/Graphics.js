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
var E_=[0,0,0,0];var Ht="No graphics engine bitmap attached to this canvas";var I5=
"The canvas is already initialized with a graphics engine bitmap";var Iy="WarpBitmap() operation has been omitted due to the resulting area "+
"being wider or higher than 4069 pixel.";var Pk="ScaleBitmap() operation has been omitted due to the resulting area "+
"being wider or higher than 4069 pixel.";var Qn="DrawThickLine() operation has been omitted due to the resulting area "+
"being wider or higher than 4069 pixel.";var Qo=[1,1];var CK=[2,2];var Fi="Missing matrices to interpolate";
C.Canvas={C4:null,AE0:null,Q3:A.wg,PO:0,Azx:false,Lm:function(){if(this.Azx)this.
DetachBitmap();},Init:function(aArg){this.Oc=true;},Ar8:function(E){if((E[0]<=0)||(
E[1]<=0))E=Cg;if(A.aaX(E,this.FrameSize))return;if(this.Azx)throw new Error(BC);
this.FrameSize=E;this.VT=(((this.FrameSize[0]>0)&&(this.FrameSize[1]>0))&&(this.
FrameDelay>0))&&(this.NoOfFrames>1);if(!this.bitmap)return;var handle=this.bitmap;
A._FreeBitmap(handle);this.bitmap=null;},Update:function(){var B;if((!this.bitmap&&(
this.FrameSize[0]>0))&&(this.FrameSize[1]>0)){var frameSize=this.FrameSize;var noOfFrames=
this.NoOfFrames;var frameDelay=this.FrameDelay;var handle=null;{handle=A._CreateBitmap(
A._PIXEL_FORMAT_NATIVE,frameSize,frameDelay,noOfFrames);}this.bitmap=handle;if(!
this.bitmap){this.FrameSize=Cg;this.FrameDelay=0;this.NoOfFrames=1;}this.Q3=[].concat(
Cg,this.FrameSize);if(!!this.bitmap){var dstFrameNr=this.PO;for(this.PO=this.NoOfFrames-
1;this.PO>=0;this.PO--)this.AvC(this.Q3,this.Q3,0x00000000,0x00000000,0x00000000
,0x00000000,false);this.PO=dstFrameNr;}}if(!(((B=this.Q3)[0]>=B[2])||(B[1]>=B[3]
))){if((this.FrameSize[0]>0)&&(this.FrameSize[1]>0))(B=this.AE0)?B[1].call(B[0],
this):null;this.Q3=E_;}},DetachBitmap:function(){if(!this.Azx)throw new Error(Ht
);this.bitmap=null;this.Azx=false;this.FrameSize=Cg;this.FrameDelay=0;this.NoOfFrames=
1;this.VT=false;return this;},AttachBitmap:function(aBitmap){if(!!this.bitmap)throw new
Error(I5);if(!aBitmap)return this;this.bitmap=aBitmap;this.Azx=true;var noOfFrames=
1;var frameSize=Cg;var frameDelay=0;{noOfFrames=aBitmap.NoOfFrames;frameSize=aBitmap.
FrameSize;frameDelay=aBitmap.FrameDelay;}this.NoOfFrames=noOfFrames;this.FrameSize=
frameSize;this.FrameDelay=frameDelay;this.VT=(this.FrameDelay>0)&&(this.NoOfFrames>
1);return this;},Bjt:function(aClip,AoQ,BcR,aDstRect,aSrcPos,aOpacityTL,aOpacityTR
,aOpacityBR,aOpacityBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap)return;
var attrSet=null;var attrString=null;if(!!AoQ){AoQ.Ajo();attrSet=AoQ.attrSet;}if(
!!BcR)attrString=BcR.attrString;if(!attrSet||!attrString)return;var dstBitmap=this.
bitmap;var dstFrameNo=this.PO;{A.aaa(dstBitmap,attrSet,attrString,dstFrameNo,aClip
,aDstRect,aSrcPos,aOpacityTL,aOpacityTR,aOpacityBR,aOpacityBL,aBlend);}},A7e:function(
aClip,Af1,aString,aOffset,aCount,aDstRect,aSrcPos,aMinWidth,A1Y,aColorTL,aColorTR
,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap)return;
if(aOffset<0)aOffset=0;if((!Af1||!Af1.font)||((aOffset>0)&&(aOffset>=aString.length
)))return;var orient=0;if(A1Y===1)orient=90;else if(A1Y===2)orient=180;else if(A1Y===
3)orient=270;var dstFrameNo=this.PO;var dstBitmap=this.bitmap;var srcFont=Af1.font;{
A.rz(dstBitmap,srcFont,aString,aOffset,aCount,dstFrameNo,aClip,aDstRect,aSrcPos,
aMinWidth,orient,aColorTL,aColorTR,aColorBR,aColorBL,aBlend);}},Bjv:function(aClip
,aBitmap,aFrameNr,aDstRect,AtK,aColorTL,aColorTR,aColorBR,aColorBL,aBlend){var B;
if(!this.bitmap)this.Update();if(!this.bitmap)return;if((((!aBitmap||!aBitmap.bitmap
)||!AtK)||(aFrameNr<0))||(aFrameNr>=aBitmap.NoOfFrames))return;var dstBitmap=this.
bitmap;var srcBitmap=aBitmap.bitmap;var dstFrameNo=this.PO;var srcRect=[].concat(
Cg,aBitmap.FrameSize);var left=((AtK&0x1)===0x1);var top=((AtK&0x2)===0x2);var right=((
AtK&0x4)===0x4);var bottom=((AtK&0x8)===0x8);var interior=((AtK&0x10)===0x10);{A.
aab(dstBitmap,srcBitmap,dstFrameNo,aFrameNr,aClip,aDstRect,srcRect,left,top,right
,bottom,interior,aColorTL,aColorTR,aColorBR,aColorBL,aBlend);}},Hr:function(aClip
,Ao0,aDstRect,aFlipY,aOffset,aWidth,By8,Byh,ByD,aMiterLimit,aColorTL,aColorTR,aColorBR
,aColorBL,aBlend,aAntialiased){if(!this.bitmap)this.Update();if(!this.bitmap)return;
if(!Ao0||!Ao0.path)return;var style=0;switch(By8){case 1:style=1;break;case 3:style=
2;break;case 2:style=3;break;default:;}switch(Byh){case 1:style=style|256;break;
case 3:style=style|512;break;case 2:style=style|768;break;default:;}switch(ByD){
case 1:style=style|65536;break;case 2:style=style|131072;break;default:;}var dstBitmap=
this.bitmap;var dstFrameNo=this.PO;var path=Ao0.path;{A.ab3(dstBitmap,path,dstFrameNo
,aClip,aDstRect,aFlipY,aOffset,aWidth,style,aMiterLimit,aColorTL,aColorTR,aColorBR
,aColorBL,aBlend,aAntialiased);}},Ah6:function(aClip,aBitmap,aFrameNr,aDstX1,aDstY1
,aDstW1,aDstX2,aDstY2,aDstW2,aDstX3,aDstY3,aDstW3,aDstX4,aDstY4,aDstW4,aSrcRect,
aColor1,aColor2,aColor3,aColor4,aBlend,aFilter){if(!this.bitmap)this.Update();if(
!this.bitmap)return;if(((!aBitmap||!aBitmap.bitmap)||(aFrameNr<0))||(aFrameNr>=aBitmap.
NoOfFrames))return;var x1=aDstX1;var x2=aDstX2;var y1=aDstY1;var y2=aDstY2;if(aDstX2<
x1)x1=aDstX2;if(aDstX3<x1)x1=aDstX3;if(aDstX4<x1)x1=aDstX4;if(aDstX2>x2)x2=aDstX2;
if(aDstX3>x2)x2=aDstX3;if(aDstX4>x2)x2=aDstX4;if(aDstY2<y1)y1=aDstY2;if(aDstY3<y1
)y1=aDstY3;if(aDstY4<y1)y1=aDstY4;if(aDstY2>y2)y2=aDstY2;if(aDstY3>y2)y2=aDstY3;
if(aDstY4>y2)y2=aDstY4;if(((((x2-x1)>4096)||((x2-x1)<-4096))||((y2-y1)>4096))||((
y2-y1)<-4096)){A.ab5("%s",Iy);return;}var dstBitmap=this.bitmap;var srcBitmap=aBitmap.
bitmap;var dstFrameNr=this.PO;{A.ab6(dstBitmap,srcBitmap,dstFrameNr,aFrameNr,aClip
,aDstX1,aDstY1,aDstW1,aDstX2,aDstY2,aDstW2,aDstX3,aDstY3,aDstW3,aDstX4,aDstY4,aDstW4
,aSrcRect,aColor1,aColor2,aColor3,aColor4,aBlend,aFilter);}},BpT:function(aClip,
aBitmap,aFrameNr,aDstRect,aSrcRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend,aFilter
){if(!this.bitmap)this.Update();if(!this.bitmap)return;if(((!aBitmap||!aBitmap.bitmap
)||(aFrameNr<0))||(aFrameNr>=aBitmap.NoOfFrames))return;var top=aDstRect[1];var left=
aDstRect[0];var right=aDstRect[2];var bottom=aDstRect[3];if(((((right-left)>4096
)||((right-left)<-4096))||((bottom-top)>4096))||((bottom-top)<-4096)){A.ab5("%s"
,Pk);return;}var dstBitmap=this.bitmap;var srcBitmap=aBitmap.bitmap;var dstFrameNo=
this.PO;{A.ab6(dstBitmap,srcBitmap,dstFrameNo,aFrameNr,aClip,left,top,1,right,top
,1,right,bottom,1,left,bottom,1,aSrcRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend
,aFilter);}},A6P:function(aClip,aBitmap,aFrameNr,aDstRect,aSrcPos,aColorTL,aColorTR
,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap)return;
if(((!aBitmap||!aBitmap.bitmap)||(aFrameNr<0))||(aFrameNr>=aBitmap.NoOfFrames))return;
var dstBitmap=this.bitmap;var srcBitmap=aBitmap.bitmap;var dstFrameNr=this.PO;{A.
db(dstBitmap,srcBitmap,dstFrameNr,aFrameNr,aClip,aDstRect,aSrcPos,aColorTL,aColorTR
,aColorBR,aColorBL,aBlend);}},AeF:function(aClip,Ao0,aDstRect,aFlipY,aOffset,aColorTL
,aColorTR,aColorBR,aColorBL,aBlend,aAntialiased,Bym){if(!this.bitmap)this.Update(
);if(!this.bitmap)return;if(!Ao0||!Ao0.path)return;var nonZeroWinding=Bym===1;var
dstBitmap=this.bitmap;var dstFrameNo=this.PO;var path=Ao0.path;{A.aaf(dstBitmap,
path,dstFrameNo,aClip,aDstRect,aFlipY,aOffset,aColorTL,aColorTR,aColorBR,aColorBL
,aBlend,aAntialiased,nonZeroWinding);}},Bjw:function(aClip,aDstRect,aEdgeWidth,aColorTL
,aColorTR,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.Update();if(!this.bitmap
)return;var dstBitmap=this.bitmap;var dstFrameNo=this.PO;{A.m6(dstBitmap,dstFrameNo
,aClip,aDstRect,aEdgeWidth,aColorTL,aColorTR,aColorBR,aColorBL,aBlend);}},AvC:function(
aClip,aDstRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend){if(!this.bitmap)this.
Update();if(!this.bitmap)return;var dstBitmap=this.bitmap;var dstFrameNo=this.PO;{
A.fR(dstBitmap,dstFrameNo,aClip,aDstRect,aColorTL,aColorTR,aColorBR,aColorBL,aBlend
);}},Bjy:function(aClip,aDstPos1,aDstPos2,Bzc,Bzd,aColor1,aColor2,aBlend){if(!this.
bitmap)this.Update();if(!this.bitmap)return;var AgI=Bzc;var AgJ=Bzd;var AdP=aDstPos1;
var AdQ=aDstPos2;if(A.aaX(AdP,AdQ))return;if(AgI<=1)AgI=1;if(AgJ<=1)AgJ=1;var AiN=
AgI/2;var AiO=AgJ/2;var ApA=AdP[0];var ApB=AdP[1];var ApC=AdQ[0];var ApD=AdQ[1];
var Kg=ApC-ApA;var Kh=ApD-ApB;var I9=Math.sqrt((Kg*Kg)+(Kh*Kh));if(((AgI>4096)||(
AgJ>4096))||(I9>4096)){A.ab5("%s",Qn);return;}Kg=Kg/I9;Kh=Kh/I9;var x1=ApA+(Kh*AiN
);var y1=ApB-(Kg*AiN);var x2=ApC+(Kh*AiO);var y2=ApD-(Kg*AiO);var x3=ApC-(Kh*AiO
);var y3=ApD+(Kg*AiO);var x4=ApA-(Kh*AiN);var y4=ApB+(Kg*AiN);var Bgz=A.aaL(A.aci.
Atc);var srcRect=[].concat(Qo,A.abe(Bgz.FrameSize,CK));var dstBitmap=this.bitmap;
var dstFrameNo=this.PO;var srcBitmap=Bgz.bitmap;{A.ab6(dstBitmap,srcBitmap,dstFrameNo
,0,aClip,x1,y1,1.0,x2,y2,1.0,x3,y3,1.0,x4,y4,1.0,srcRect,aColor1,aColor2,aColor2
,aColor1,aBlend,false);}},Avo:function(aClip,aDstPos1,aDstPos2,aColor1,aColor2,aBlend
){if(!this.bitmap)this.Update();if(!this.bitmap)return;var dstBitmap=this.bitmap;
var dstFrameNo=this.PO;{A.aac(dstBitmap,dstFrameNo,aClip,aDstPos1,aDstPos2,aColor1
,aColor2,aBlend);}},_Init:function(aArg){A.aci.Al._Init.call(this,aArg);this.__proto__=
C.Canvas;this.Init(aArg);},_Done:function(){this.Lm();this.__proto__=A.aci.Al;A.
aci.Al._Done.call(this);},_Mark:function(D){var B;A.aci.Al._Mark.call(this,D);if((
B=this.C4)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AE0)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);},_className:"Graphics::Canvas"};C.Aym={Wv:1,Ww:0,Zf:0,Zg:
0,Wx:0,Wy:1,Zh:0,Zi:0,Rc:0,Rd:0,Zj:1,Wz:0,Un:0,Uo:0,Zk:0,WA:1,U6:0,Ql:0,Qk:0,Ag$:
0,Al5:true,ACx:function(aX,aY){var VI=((aX*this.Rc)+(aY*this.Rd))+this.Wz;var B0=((
aX*this.Un)+(aY*this.Uo))+this.WA;if(!!B0&&(B0!==1))VI=VI/B0;this.U6=VI;return true;
},Aft:function(aX,aY){var At_=this.Ag$;if(At_<0)return false;var Es=((aX*this.Wv
)+(aY*this.Ww))+this.Zg;var Dj=((aX*this.Wx)+(aY*this.Wy))+this.Zi;var VI=((aX*this.
Rc)+(aY*this.Rd))+this.Wz;var B0=((aX*this.Un)+(aY*this.Uo))+this.WA;var ABm=1;if(
!!B0&&(B0!==1)){Es=Es/B0;Dj=Dj/B0;VI=VI/B0;}if(At_!==-VI)ABm=1/(VI+At_);if(!!At_
)ABm=ABm*At_;this.Qk=Es*ABm;this.Ql=Dj*ABm;this.U6=VI+At_;return true;},BkI:function(
Hc,Pp,Qv){if(!Hc||!Pp)throw new Error(Fi);this.Wv=Hc.Wv+((Pp.Wv-Hc.Wv)*Qv);this.
Ww=Hc.Ww+((Pp.Ww-Hc.Ww)*Qv);this.Zf=Hc.Zf+((Pp.Zf-Hc.Zf)*Qv);this.Zg=Hc.Zg+((Pp.
Zg-Hc.Zg)*Qv);this.Wx=Hc.Wx+((Pp.Wx-Hc.Wx)*Qv);this.Wy=Hc.Wy+((Pp.Wy-Hc.Wy)*Qv);
this.Zh=Hc.Zh+((Pp.Zh-Hc.Zh)*Qv);this.Zi=Hc.Zi+((Pp.Zi-Hc.Zi)*Qv);this.Rc=Hc.Rc+((
Pp.Rc-Hc.Rc)*Qv);this.Rd=Hc.Rd+((Pp.Rd-Hc.Rd)*Qv);this.Zj=Hc.Zj+((Pp.Zj-Hc.Zj)*Qv
);this.Wz=Hc.Wz+((Pp.Wz-Hc.Wz)*Qv);this.Un=Hc.Un+((Pp.Un-Hc.Un)*Qv);this.Uo=Hc.Uo+((
Pp.Uo-Hc.Uo)*Qv);this.Zk=Hc.Zk+((Pp.Zk-Hc.Zk)*Qv);this.WA=Hc.WA+((Pp.WA-Hc.WA)*Qv
);this.Ag$=Hc.Ag$+((Pp.Ag$-Hc.Ag$)*Qv);this.Al5=false;return this;},Afy:function(
AJJ,AJK,AJL){this.Wv=this.Wv*AJJ;this.Ww=this.Ww*AJK;this.Zf=this.Zf*AJL;this.Wx=
this.Wx*AJJ;this.Wy=this.Wy*AJK;this.Zh=this.Zh*AJL;this.Rc=this.Rc*AJJ;this.Rd=
this.Rd*AJK;this.Zj=this.Zj*AJL;this.Un=this.Un*AJJ;this.Uo=this.Uo*AJK;this.Zk=
this.Zk*AJL;this.Al5=false;return this;},Brb:function(AJA,AJB,AJC){this.Zg=((this.
Zg+(this.Wv*AJA))+(this.Ww*AJB))+(this.Zf*AJC);this.Zi=((this.Zi+(this.Wx*AJA))+(
this.Wy*AJB))+(this.Zh*AJC);this.Wz=((this.Wz+(this.Rc*AJA))+(this.Rd*AJB))+(this.
Zj*AJC);this.WA=((this.WA+(this.Un*AJA))+(this.Uo*AJB))+(this.Zk*AJC);this.Al5=false;
return this;},AEo:function(){return this.Al5||((((((((((((((((this.Wv===1)&&!this.
Ww)&&!this.Zf)&&!this.Zg)&&!this.Wx)&&(this.Wy===1))&&!this.Zh)&&!this.Zi)&&!this.
Rc)&&!this.Rd)&&(this.Zj===1))&&!this.Wz)&&!this.Un)&&!this.Uo)&&!this.Zk)&&(this.
WA===1));},AOo:function(Aik,Ain,Ail,Aio,Ao8,Ao9,Aim,Aip){var AzZ=Ail-Ao8;var Az1=
Aio-Ao9;var Az0=Aim-Ao8;var Az2=Aip-Ao9;var ABG=((Aik-Ail)+Ao8)-Aim;var ABH=((Ain-
Aio)+Ao9)-Aip;var Apk=(AzZ*Az2)-(Az1*Az0);if(!Apk)return null;this.Rc=((ABG*Az2)-(
ABH*Az0))/Apk;this.Rd=((AzZ*ABH)-(Az1*ABG))/Apk;this.Zj=0;this.Wz=1;this.Wv=(Ail-
Aik)+(this.Rc*Ail);this.Ww=(Aim-Aik)+(this.Rd*Aim);this.Zf=0;this.Zg=Aik;this.Wx=(
Aio-Ain)+(this.Rc*Aio);this.Wy=(Aip-Ain)+(this.Rd*Aip);this.Zh=0;this.Zi=Ain;this.
Un=0;this.Uo=0;this.Zk=0;this.WA=1;this.Al5=false;return this;},Bip:function(Mj){
if(!Mj)return this;this.Wv=Mj.Wv;this.Ww=Mj.Ww;this.Zf=Mj.Zf;this.Zg=Mj.Zg;this.
Wx=Mj.Wx;this.Wy=Mj.Wy;this.Zh=Mj.Zh;this.Zi=Mj.Zi;this.Rc=Mj.Rc;this.Rd=Mj.Rd;this.
Zj=Mj.Zj;this.Wz=Mj.Wz;this.Un=Mj.Un;this.Uo=Mj.Uo;this.Zk=Mj.Zk;this.WA=Mj.WA;this.
Al5=Mj.Al5;this.Ag$=Mj.Ag$;return this;},A8A:function(){this.Wv=1;this.Ww=0;this.
Zf=0;this.Zg=0;this.Wx=0;this.Wy=1;this.Zh=0;this.Zi=0;this.Rc=0;this.Rd=0;this.
Zj=1;this.Wz=0;this.Un=0;this.Uo=0;this.Zk=0;this.WA=1;this.Al5=true;return this;
},_Init:function(aArg){this.__proto__=C.Aym;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Graphics::WarpMatrix"
};C.A8i={BeD:1,BeE:0,BeF:0,BeG:0,BeH:1,BeI:0,BeJ:0,BeK:0,BeL:1,Ql:0,Qk:0,A3p:false
,Aft:function(Fl){if(!this.A3p)return false;var A5E=Fl[0];var A5G=Fl[1];var BD7=((
A5E*this.BeD)+(A5G*this.BeE))+this.BeF;var BD8=((A5E*this.BeG)+(A5G*this.BeH))+this.
BeI;var A4P=((A5E*this.BeJ)+(A5G*this.BeK))+this.BeL;if(!!A4P){this.Qk=BD7/A4P;this.
Ql=BD8/A4P;return true;}return false;},AOo:function(Aik,Ain,Ail,Aio,Ao8,Ao9,Aim,
Aip){var AzZ=Ail-Ao8;var Az1=Aio-Ao9;var Az0=Aim-Ao8;var Az2=Aip-Ao9;var ABG=((Aik-
Ail)+Ao8)-Aim;var ABH=((Ain-Aio)+Ao9)-Aip;var Apk=(AzZ*Az2)-(Az1*Az0);this.A3p=false;
if(!Apk)return;var AiP=((ABG*Az2)-(ABH*Az0))/Apk;var BN=((AzZ*ABH)-(Az1*ABG))/Apk;
var a=(Ail-Aik)+(AiP*Ail);var RO=(Aim-Aik)+(BN*Aim);var B6=Aik;var d=(Aio-Ain)+(
AiP*Aio);var AKx=(Aip-Ain)+(BN*Aip);var LY=Ain;this.BeD=AKx-(LY*BN);this.BeE=(B6
*BN)-RO;this.BeF=(RO*LY)-(B6*AKx);this.BeG=(LY*AiP)-d;this.BeH=a-(B6*AiP);this.BeI=(
B6*d)-(a*LY);this.BeJ=(d*BN)-(AKx*AiP);this.BeK=(RO*AiP)-(a*BN);this.BeL=(a*AKx)-(
RO*d);this.A3p=true;},_Init:function(aArg){this.__proto__=C.A8i;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Graphics::InverseMatrix"};C.A6e={C8:A.wf,attrString:null,Lm:function(){this.A68(
);},A68:function(){var handle=this.attrString;if(!handle)return;A.aak(handle);this.
attrString=null;this.C8=Cg;},Ake:function(){var handle=this.attrString;var result=
false;if(!handle)return false;result=A.aaW(handle);return result;},Bkr:function(
){return this.C8;},Bpd:function(AoQ,aString,aWidth,aEnableBidiText){this.A68();var
attrSet=null;var handle=null;var s=Cg;if(!!AoQ){AoQ.Ajo();attrSet=AoQ.attrSet;}if((
aString===A.jV)||!attrSet)return;handle=A.abu(attrSet,aString,aWidth,aEnableBidiText
);if(!handle)return;s=A.aaq(handle);this.attrString=handle;this.C8=s;},_Init:function(
aArg){this.__proto__=C.A6e;A.h7++;},_Done:function(){this.Lm();this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Graphics::AttrString"
};C.AttrSet={Ait:null,Aga:null,Ais:null,Apx:A.abi(4,null,null),RQ:A.abi(10,null,
null),A7y:null,A6r:null,attrSet:null,AzJ:A.abi(10,0,{0:0xFF000000}),Lm:function(
){this.AKv();},Init:function(aArg){if(!!this.RQ.Get(0)&&this.RQ.Get(0).Oc)A.zV([
this,this.AA$],this.RQ.Get(0),0);},AKv:function(){var handle=this.attrSet;if(!handle
)return;A.aaj(handle);this.attrSet=null;},Ajo:function(){if(!!this.attrSet)return;
var handle=null;var noOfColors=this.Bki();var noOfBitmaps=this.Bkh();var noOfFonts=
this.Bkj();handle=A.z6(noOfFonts,noOfBitmaps,noOfColors);this.attrSet=handle;if(
!handle)return;var AK1=this.Ais;var AdG=this.Aga;var AK2=this.Ait;var inx;var lnx;
for(inx=0;inx<10;inx=inx+1){var entry=this.AzJ.Get(inx);if(entry!==0x00000000)A.
abF(handle,inx,entry);}while(!!AK1){for(lnx=0;lnx<20;lnx=lnx+1){var entry=AK1.KQ.
Get(lnx);if(entry!==0x00000000)A.abF(handle,inx+lnx,entry);}inx=inx+20;AK1=AK1.Ai;
}for(inx=0;inx<10;inx=inx+1){var entry=this.RQ.Get(inx);if(!!entry){entry.Update(
);var bitmap=entry.bitmap;A.abE(handle,inx,bitmap);}}while(!!AdG){for(lnx=0;lnx<
20;lnx=lnx+1){var entry=AdG.KQ.Get(lnx);if(!!entry){entry.Update();var bitmap=entry.
bitmap;A.abE(handle,inx+lnx,bitmap);}}inx=inx+20;AdG=AdG.Ai;}for(inx=0;inx<4;inx=
inx+1){var entry=this.Apx.Get(inx);if(!!entry){var font=entry.font;A.abG(handle,
inx,font);}}while(!!AK2){for(lnx=0;lnx<20;lnx=lnx+1){var entry=AK2.KQ.Get(lnx);if(
!!entry){var font=entry.font;A.abG(handle,inx+lnx,font);}}inx=inx+20;AK2=AK2.Ai;
}},AA$:function(G){var handle=this.attrSet;var AdG=this.Aga;var inx;var lnx;for(
inx=0;inx<10;inx=inx+1)if(!!this.RQ.Get(inx)&&this.RQ.Get(inx).Oc){var bitmap=this.
RQ.Get(inx).bitmap;A.abE(handle,inx,bitmap);}while(!!AdG){for(lnx=0;lnx<20;lnx=lnx+
1)if(!!AdG.KQ.Get(lnx)&&AdG.KQ.Get(lnx).Oc){var bitmap=AdG.KQ.Get(lnx).bitmap;A.
abE(handle,inx+lnx,bitmap);}inx=inx+20;AdG=AdG.Ai;}A.we(this,1);},BnL:function(E
){this.AVp(3,E);},A_6:function(E){this.AVp(1,E);},AhG:function(E){this.AVp(0,E);
},A_E:function(E){this.Bp4(0,E);},Bna:function(E){this.AG4(3,E);},A_I:function(E
){this.AG4(2,E);},A_H:function(E){this.AG4(1,E);},AhD:function(E){this.AG4(0,E);
},AVp:function(aFontNo,Af1){var AdB=aFontNo;var H0=false;if(AdB<0)return;if(AdB<
4){H0=this.Apx.Get(AdB)!==Af1;this.Apx.Set(AdB,Af1);}else{var BD=this.Ait;AdB=AdB-
4;while(!!BD&&(AdB>=20)){BD=BD.Ai;AdB=AdB-20;}if(!!BD){H0=BD.KQ.Get(AdB)!==Af1;BD.
KQ.Set(AdB,Af1);}}if(H0&&!!this.attrSet){var handle=this.attrSet;var font=null;if(
!!Af1)font=Af1.font;A.abG(handle,aFontNo,font);}if(H0)A.we(this,1);},Bp_:function(
XD){var H0=false;if(XD<4)XD=4;if(XD>256)XD=256;XD=XD-4;if((XD>0)&&!this.Ait){this.
Ait=A._NewObject(C.ACl,0);H0=true;}if(!XD&&!!this.Ait){this.Ait=null;H0=true;}var
BD=this.Ait;while(XD>0){if((XD>20)&&!BD.Ai){BD.Ai=A._NewObject(C.ACl,0);H0=true;
}XD=XD-20;if(XD>0)BD=BD.Ai;}if(!!BD&&!!BD.Ai){BD.Ai=null;H0=true;}if(H0){this.AKv(
);A.we(this,1);}},Bkj:function(){var CB=4;var BD=this.Ait;while(!!BD){CB=CB+20;BD=
BD.Ai;}return CB;},Bp4:function(aBitmapNo,aBitmap){var Qz=aBitmapNo;var H0=false;
if(Qz<0)return;if(Qz<10){H0=this.RQ.Get(Qz)!==aBitmap;if(!!this.RQ.Get(Qz)&&this.
RQ.Get(Qz).Oc)A.z9([this,this.AA$],this.RQ.Get(Qz),0);this.RQ.Set(Qz,aBitmap);if(
!!aBitmap&&aBitmap.Oc)A.zV([this,this.AA$],aBitmap,0);}else{var BD=this.Aga;Qz=Qz-
10;while(!!BD&&(Qz>=20)){BD=BD.Ai;Qz=Qz-20;}if(!!BD){H0=BD.KQ.Get(Qz)!==aBitmap;
if(!!BD.KQ.Get(Qz)&&BD.KQ.Get(Qz).Oc)A.z9([this,this.AA$],BD.KQ.Get(Qz),0);BD.KQ.
Set(Qz,aBitmap);if(!!aBitmap&&aBitmap.Oc)A.zV([this,this.AA$],aBitmap,0);}}if(H0&&
!!this.attrSet){var handle=this.attrSet;var bitmap=null;if(!!aBitmap){aBitmap.Update(
);bitmap=aBitmap.bitmap;}A.abE(handle,aBitmapNo,bitmap);}if(H0)A.we(this,1);},Bp8:
function(XB){var H0=false;if(XB<10)XB=10;if(XB>256)XB=256;XB=XB-10;if((XB>0)&&!this.
Aga){this.Aga=A._NewObject(C.ACj,0);H0=true;}if(!XB&&!!this.Aga){this.Aga=null;H0=
true;}var BD=this.Aga;while(XB>0){if((XB>20)&&!BD.Ai){BD.Ai=A._NewObject(C.ACj,0
);H0=true;}XB=XB-20;if(XB>0)BD=BD.Ai;}if(!!BD&&!!BD.Ai){BD.Ai=null;H0=true;}if(H0
){this.AKv();A.we(this,1);}},Bkh:function(){var CB=10;var BD=this.Aga;while(!!BD
){CB=CB+20;BD=BD.Ai;}return CB;},AG4:function(aColorNo,aColor){var Adr=aColorNo;
var H0=false;if(Adr<0)return;if(Adr<10){H0=this.AzJ.Get(Adr)!==aColor;this.AzJ.Set(
Adr,aColor);}else{var BD=this.Ais;Adr=Adr-10;while(!!BD&&(Adr>=20)){BD=BD.Ai;Adr=
Adr-20;}if(!!BD){H0=BD.KQ.Get(Adr)!==aColor;BD.KQ.Set(Adr,aColor);}}if(H0&&!!this.
attrSet){var handle=this.attrSet;A.abF(handle,aColorNo,aColor);}if(H0)A.we(this,
0);},Bp9:function(XC){var H0=false;if(XC<10)XC=10;if(XC>256)XC=256;XC=XC-10;if((
XC>0)&&!this.Ais){this.Ais=A._NewObject(C.ACk,0);H0=true;}if(!XC&&!!this.Ais){this.
Ais=null;H0=true;}var BD=this.Ais;while(XC>0){if((XC>20)&&!BD.Ai){BD.Ai=A._NewObject(
C.ACk,0);H0=true;}XC=XC-20;if(XC>0)BD=BD.Ai;}if(!!BD&&!!BD.Ai){BD.Ai=null;H0=true;
}if(H0){this.AKv();A.we(this,1);}},Bki:function(){var CB=10;var BD=this.Ais;while(
!!BD){CB=CB+20;BD=BD.Ai;}return CB;},_Init:function(aArg){(this.Apx=[]).__proto__=
C.AttrSet.Apx;(this.RQ=[]).__proto__=C.AttrSet.RQ;(this.AzJ=[]).__proto__=C.AttrSet.
AzJ;this.__proto__=C.AttrSet;this.Apx.Set(0,A.aaL(A.aci.AC3));this.RQ.Set(0,A.aaL(
A.aci.T4));this.A7y=A.aaL(A.aci.AC3);this.A6r=A.aaL(A.aci.T4);this.Init(aArg);A.
h7++;},_Done:function(){this.Lm();this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.Ait)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Aga)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ais)&&(B._cycle!=D))B.
_Mark(B._cycle=D);A.aa6(this.Apx,D);A.aa6(this.RQ,D);if((B=this.A7y)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.A6r)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Graphics::AttrSet"};C.ACl={Ai:null,KQ:A.abi(20,null,null),_Init:function(aArg){(
this.KQ=[]).__proto__=C.ACl.KQ;this.__proto__=C.ACl;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);A.aa6(this.KQ,D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Graphics::AttrSetFonts"
};C.ACj={Ai:null,KQ:A.abi(20,null,null),_Init:function(aArg){(this.KQ=[]).__proto__=
C.ACj.KQ;this.__proto__=C.ACj;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(
B._cycle=D);A.aa6(this.KQ,D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},
I:null,_cycle:0,_observers:null,_className:"Graphics::AttrSetBitmaps"};C.ACk={Ai:
null,KQ:A.abi(20,0,null),_Init:function(aArg){(this.KQ=[]).__proto__=C.ACk.KQ;this.
__proto__=C.ACk;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=D);if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Graphics::AttrSetColors"};C.HB={path:null,Lm:function(){if(!this.path)return;var
handle=this.path;A.e6(handle);this.path=null;},AdN:function(G){A.we(this,0);},Fp:
function(aSubPathNo,aCenterX,aCenterY,aRadiusX,aRadiusY,aStartAngle,aEndAngle,aNoOfEdges
){A.pe([this,this.AdN],this);var handle=this.path;var result=0;{result=A.dU(handle
,aSubPathNo,aCenterX,aCenterY,aRadiusX,aRadiusY,aStartAngle,aEndAngle,aNoOfEdges
);}return result;},A5S:function(aSubPathNo,aX,aY){A.pe([this,this.AdN],this);var
handle=this.path;var result=0;result=A.m5(handle,aSubPathNo,aX,aY);return result;
},V7:function(aSubPathNo){A.pe([this,this.AdN],this);var handle=this.path;A.jU(handle
,aSubPathNo);},VZ:function(aSubPathNo,aX,aY){A.pe([this,this.AdN],this);var handle=
this.path;A.rt(handle,aSubPathNo,aX,aY);},JC:function(aSubPathNo,aMaxNoOfEdges){
if(!this.path&&!aSubPathNo)this.AxU(1);A.pe([this,this.AdN],this);var handle=this.
path;var result=false;result=A.gM(handle,aSubPathNo,aMaxNoOfEdges);return result;
},Bkk:function(){if(!this.path)return 1;var handle=this.path;var result=0;result=
A.aax(handle);return result;},AxU:function(aMaxNoOfSubPaths){if(aMaxNoOfSubPaths<
1)aMaxNoOfSubPaths=1;if(!!this.path&&(this.Bkk()===aMaxNoOfSubPaths))return true;
var handle=this.path;{A.e6(handle);handle=A.k_(aMaxNoOfSubPaths);}this.path=handle;
A.pe([this,this.AdN],this);return!!this.path;},_Init:function(aArg){this.__proto__=
C.HB;A.h7++;},_Done:function(){this.Lm();this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Graphics::Path"};C.Avp={Left:0x1,Z8:0x2
,Right:0x4,A6s:0x8,BFI:0x10};C.BFo={BFc:0,BGh:1};C.BGp={BEw:0,BF5:1,BpO:2};C.BGo={
BFq:0,BG_:1,BpO:2,Ayf:3};C.BEo={BEn:0,BG5:1,BGt:2,BGu:3,BGw:4,BGv:5};C.ANi={N4:360
,J_:0,Iv:0,Rs:0,Ajp:function(G){var B;var FH=this.N4;var FZ;if((FH>=360)||(FH<=-
360))FH=360;this.AxU(2);{var Az=Math.max(this.Iv,this.J_);FZ=1+((90/((Math.acos(
1-(0.5/(Az+1)))*A.rE)|0))|0);FZ*=4;if(FH<360)FZ=((FH*FZ)/360)|0;FZ=Math.max(FZ,-
FZ,1);}if(((!FH||!this.Iv)||!this.J_)||(((((this.Rs===2)||(this.Rs===3))||(this.
Rs===4))||(this.Rs===5))&&((0>=this.Iv)||(0>=this.J_)))){this.JC(0,0);this.JC(1,
0);return;}if(FH===360){this.JC(0,FZ+1);this.JC(1,0);this.Fp(0,0,0,this.Iv,this.
J_,0,360,FZ);this.V7(0);return;}if(!this.Rs){this.JC(0,FZ+1);this.JC(1,0);this.Fp(
0,0,0,this.Iv,this.J_,0,FH,FZ);return;}if(this.Rs===1){this.JC(0,FZ+1);this.JC(1
,0);this.Fp(0,0,0,this.Iv,this.J_,0,FH,FZ);this.V7(0);return;}if(this.Rs===2){this.
JC(0,FZ+1);this.JC(1,0);this.VZ(0,0,0);this.Fp(0,0,0,this.Iv,this.J_,0,FH,FZ);this.
V7(0);return;}if(this.Rs===4){var OF=this.Iv;var LV=Math.sqrt(OF*OF);var TC=((LV
*0.25)|0)+3;this.JC(0,(FZ+TC)+2);this.JC(1,0);this.VZ(0,0,0);if(FH>=0)this.Fp(0,
OF/2,0,LV/2,LV/2,180,360,TC);else this.Fp(0,OF/2,0,LV/2,LV/2,180,0,TC);this.Fp(0
,0,0,this.Iv,this.J_,0,FH,FZ);this.V7(0);return;}if(this.Rs===5){var JO=FH;var OF=
this.Iv*Math.cos(JO*A.k$);var Ai3=this.J_*Math.sin(JO*A.k$);var LV=Math.sqrt((OF
*OF)+(Ai3*Ai3));var TC=((LV*0.25)|0)+3;this.JC(0,(FZ+TC)+2);this.JC(1,0);this.VZ(
0,0,0);this.Fp(0,0,0,this.Iv,this.J_,0,FH,FZ);if(FH>=0)this.Fp(0,OF/2,Ai3/2,LV/2
,LV/2,JO,JO+180,TC);else this.Fp(0,OF/2,Ai3/2,LV/2,LV/2,JO,JO-180,TC);this.V7(0);
return;}if(this.Rs===3){var Ajk=this.Iv;var AdX=Math.sqrt(Ajk*Ajk);var JO=FH;var
AiG=this.Iv*Math.cos(JO*A.k$);var AiH=this.J_*Math.sin(JO*A.k$);var Adw=Math.sqrt((
AiG*AiG)+(AiH*AiH));var ApS=((AdX*0.25)|0)+3;var ApR=((Adw*0.25)|0)+3;this.JC(0,((
FZ+ApS)+ApR)+10);this.JC(1,0);this.VZ(0,0,0);if(FH>=0){this.Fp(0,Ajk/2,0,AdX/2,AdX
/2,180,360,ApS);this.Fp(0,0,0,this.Iv,this.J_,0,FH,FZ);this.Fp(0,AiG/2,AiH/2,Adw
/2,Adw/2,JO,JO+180,ApR);}else{this.Fp(0,Ajk/2,0,AdX/2,AdX/2,180,0,ApS);this.Fp(0
,0,0,this.Iv,this.J_,0,FH,FZ);this.Fp(0,AiG/2,AiH/2,Adw/2,Adw/2,JO,JO-180,ApR);}
this.V7(0);return;}if(this.Rs===2){this.JC(0,(FZ*2)+1);this.JC(1,0);this.Fp(0,0,
0,this.Iv,this.J_,0,FH,FZ);this.Fp(0,0,0,0,0,this.N4,this.N4-FH,FZ);this.V7(0);return;
}if(this.Rs===4){var OF=this.Iv;var LV=Math.sqrt(OF*OF);var TC=((LV*0.25)|0)+3;this.
JC(0,((FZ*2)+TC)+2);this.JC(1,0);if(FH>=0){this.Fp(0,0,0,this.Iv,this.J_,0,FH,FZ
);this.Fp(0,0,0,0,0,this.N4,this.N4-FH,FZ);this.Fp(0,OF/2,0,LV/2,LV/2,180,360,TC
);}else{this.Fp(0,0,0,this.Iv,this.J_,0,FH,FZ);this.Fp(0,0,0,0,0,this.N4,this.N4-
FH,FZ);this.Fp(0,OF/2,0,LV/2,LV/2,180,0,TC);}this.V7(0);return;}if(this.Rs===5){
var JO=FH;var sin=Math.sin(JO*A.k$);var cos=Math.cos(JO*A.k$);var OF=this.Iv*cos;
var Ai3=this.J_*sin;var LV=Math.sqrt((OF*OF)+(Ai3*Ai3));var TC=((LV*0.25)|0)+3;this.
JC(0,((FZ*2)+TC)+2);this.JC(1,0);if(FH>=0){this.Fp(0,0,0,this.Iv,this.J_,0,FH,FZ
);this.Fp(0,OF/2,Ai3/2,LV/2,LV/2,JO,JO+180,TC);this.Fp(0,0,0,0,0,this.N4,this.N4-
FH,FZ);}else{this.Fp(0,0,0,this.Iv,this.J_,0,FH,FZ);this.Fp(0,OF/2,Ai3/2,LV/2,LV
/2,JO,JO-180,TC);this.Fp(0,0,0,0,0,this.N4,this.N4-FH,FZ);}this.V7(0);return;}if(
this.Rs===3){var JO=FH;var BAl=Math.sin(JO*A.k$);var BAg=Math.cos(JO*A.k$);var Ajk=
this.Iv;var AiG=this.Iv*BAg;var AiH=this.J_*BAl;var AdX=Math.sqrt(Ajk*Ajk);var Adw=
Math.sqrt((AiG*AiG)+(AiH*AiH));var ApS=((AdX*0.25)|0)+3;var ApR=((Adw*0.25)|0)+3;
this.JC(0,(((FZ*2)+ApS)+ApR)+4);this.JC(1,0);if(FH>=0){this.Fp(0,0,0,this.Iv,this.
J_,0,FH,FZ);this.Fp(0,AiG/2,AiH/2,Adw/2,Adw/2,JO,JO+180,ApR);this.Fp(0,0,0,0,0,this.
N4,this.N4-FH,FZ);this.Fp(0,Ajk/2,0,AdX/2,AdX/2,180,360,ApS);}else{this.Fp(0,0,0
,this.Iv,this.J_,0,FH,FZ);this.Fp(0,AiG/2,AiH/2,Adw/2,Adw/2,JO,JO-180,ApR);this.
Fp(0,0,0,0,0,this.N4,this.N4-FH,FZ);this.Fp(0,Ajk/2,0,AdX/2,AdX/2,180,0,ApS);}this.
V7(0);return;}},Bnn:function(E){if(E===this.N4)return;this.N4=E;if((this.Iv>0)&&(
this.J_>0))A.pe([this,this.Ajp],this);},BoC:function(E){if((E===this.Iv)&&(E===this.
J_))return;this.Iv=E;this.J_=E;if(!!this.N4)A.pe([this,this.Ajp],this);},BoN:function(
E){if(E===this.Rs)return;this.Rs=E;if((!!this.N4&&(this.Iv>0))&&(this.J_>0))A.pe([
this,this.Ajp],this);},_Init:function(aArg){C.HB._Init.call(this,aArg);this.__proto__=
C.ANi;},_className:"Graphics::ArcPath"};
C._Init=function(){C.Canvas.__proto__=A.aci.Al;C.ANi.__proto__=C.HB;};C._ReInit=function(
){};C.DJ=function(D){};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
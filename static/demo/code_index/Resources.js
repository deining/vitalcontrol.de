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
);if(index.aci)throw new Error("The unit file 'Resources.js' included twice!");index.
aci=(function(){var A=index;var C={};
var Cg=[0,0];var BC="The property \'FrameSize\' is READ ONLY.";var E_=[0,0,0,0];
C.Al={bitmap:null,FrameDelay:0,NoOfFrames:1,FrameSize:A.wf,Of:false,VY:false,Ln:function(
){if(!this.bitmap)return;var handle=this.bitmap;A._FreeBitmap(handle);this.bitmap=
null;this.FrameSize=Cg;this.FrameDelay=0;this.NoOfFrames=1;this.VY=false;},Init:
function(aArg){if(!aArg)return;var handle=null;var noOfFrames=1;var frameSize=Cg;
var frameDelay=0;{var bmp=A.aa3(aArg,this);if(bmp){noOfFrames=bmp.NoOfFrames;frameSize=
bmp.FrameSize;frameDelay=bmp.FrameDelay;}handle=bmp;}this.bitmap=handle;this.NoOfFrames=
noOfFrames;this.FrameSize=frameSize;this.FrameDelay=frameDelay;this.Of=true;this.
VY=(!!this.bitmap&&(this.FrameDelay>0))&&(this.NoOfFrames>1);},Ast:function(E){throw new
Error(BC);},Update:function(){},_Init:function(aArg){A.Core.AhY._Init.call(this,
aArg);this.__proto__=C.Al;this.Init(aArg);},_Done:function(){this.Ln();this.__proto__=
A.Core.AhY;A.Core.AhY._Done.call(this);},_className:"Resources::Bitmap"};C.T$={_class:
function(){return C.Al;},0:{FileName:"./res_index/ResourcesDefaultBitmap.png",Format:
A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[48,48],FrameDelay:0,_this:null}};
C.AC_={_class:function(){return C.B_;},0:{Data:function(){return A.acM;},Cache:[
],_this:null}};C.B_={font:null,Leading:0,Descent:0,Ascent:0,Ln:function(){this.BAO(
);},Init:function(aArg){this.BBz(aArg);},BAO:function(){if(!this.font)return;var
handle=this.font;A.aal(handle);this.font=null;this.Ascent=0;this.Descent=0;this.
Leading=0;},BBz:function(aFontResource){if(!aFontResource)return;var handle=null;
var ascent=0;var descent=0;var leading=0;{var font=A.aa5(aFontResource);if(font){
ascent=font.Ascent;descent=font.Descent;leading=font.Leading;}handle=font;}this.
font=handle;this.Ascent=ascent;this.Descent=descent;this.Leading=leading;},Bkv:function(
aString,aOffset,aCount,aColumn,aMinWidth){if(aOffset<0)aOffset=0;if(!this.font)return 0;
if((aOffset>0)&&(aOffset>aString.length))aOffset=aString.length;var handle=this.
font;var pos=0;pos=A.aaF(handle,aString,aOffset,aCount,aColumn,aMinWidth);return pos;
},Bkz:function(aString,aOffset,aCount,aX,aMinWidth){if(aOffset<0)aOffset=0;if(!this.
font)return 0;if((aOffset>0)&&(aOffset>aString.length))aOffset=aString.length;var
handle=this.font;var col=0;col=A.aaP(handle,aString,aOffset,aCount,aX,aMinWidth);
return col;},A7Q:function(aFlowString){if(!this.font)return 0;var handle=this.font;
var advance=0;advance=A.aav(handle,aFlowString);return advance;},Bpn:function(aString
,aOffset,aWidth,aMaxNoOfRows,aBidi){if(aOffset<0)aOffset=0;if(!this.font||((aOffset>
0)&&(aOffset>=aString.length)))return A.jV;var handle=this.font;var result=A.jV;
result=A.abv(handle,aString,aOffset,aWidth,aMaxNoOfRows,aBidi);return result;},YJ:
function(aString,aOffset,aCount){if(aOffset<0)aOffset=0;if(!this.font||((aOffset>
0)&&(aOffset>=aString.length)))return 0;var handle=this.font;var advance=0;advance=
A.m9(handle,aString,aOffset,aCount);return advance;},A71:function(aString,aOffset
,aCount){if(aOffset<0)aOffset=0;if(!this.font||((aOffset>0)&&(aOffset>=aString.length
)))return E_;var handle=this.font;var extent=E_;extent=A.aaQ(handle,aString,aOffset
,aCount);return extent;},_Init:function(aArg){A.Core.AhY._Init.call(this,aArg);this.
__proto__=C.B_;this.Init(aArg);},_Done:function(){this.Ln();this.__proto__=A.Core.
AhY;A.Core.AhY._Done.call(this);},_className:"Resources::Font"};C.ADr={_class:function(
){return C.B_;},0:{Data:function(){return A.acN;},Cache:[],_this:null}};C.Atz={_class:
function(){return C.Al;},0:{FileName:"./res_index/ResourcesWhiteBitmapStripe.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[256,4],FrameDelay:0,_this:
null}};C.ASM={_class:function(){return C.Al;},0:{FileName:"./res_index/ResourcesNavigationIconsSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:20,FrameSize:[24,24],FrameDelay:0,_this:
null}};C.AUN={_class:function(){return C.Al;},0:{FileName:"./res_index/ResourcesPlayerIconsMedium.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:20,FrameSize:[36,36],FrameDelay:0,_this:
null}};C.Blw="Monday";C.Brs="Tuesday";C.Br$="Wednesday";C.Bre="Thursday";C.Bka="Friday";
C.Bp0="Saturday";C.Bq3="Sunday";C.Bif="AM";C.Bpl="PM";C.AEC="January";C.ADl="February";
C.AEO="March";C.ACl="April";C.AEQ="May";C.AEE="June";C.AED="July";C.ACs="August";
C.AG9="September";C.AE3="October";C.AE1="November";C.AC8="December";C.Blx="Mon";
C.Brt="Tue";C.Bsa="Wed";C.Brf="Thu";C.Bkb="Fri";C.Bp1="Sat";C.Bq4="Sun";C.Bk7="Jan";
C.BjY="Feb";C.Blo="Mar";C.Biu="Apr";C.Bls="May";C.Bk_="Jun";C.Bk9="Jul";C.Biw="Aug";
C.Bp9="Sep";C.BlM="Oct";C.BlL="Nov";C.Bjd="Dec";
C._Init=function(){C.Al.__proto__=A.Core.AhY;C.B_.__proto__=A.Core.AhY;};C._ReInit=
function(){};C.DJ=function(D){var B;if((B=C.T$[0]._this)&&(B._cycle!=D))B._Done(
C.T$[0]._this=null);if((B=C.AC_[0]._this)&&(B._cycle!=D))B._Done(C.AC_[0]._this=
null);if((B=C.ADr[0]._this)&&(B._cycle!=D))B._Done(C.ADr[0]._this=null);if((B=C.
Atz[0]._this)&&(B._cycle!=D))B._Done(C.Atz[0]._this=null);if((B=C.ASM[0]._this)&&(
B._cycle!=D))B._Done(C.ASM[0]._this=null);if((B=C.AUN[0]._this)&&(B._cycle!=D))B.
_Done(C.AUN[0]._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
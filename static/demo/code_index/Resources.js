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
C.Al={bitmap:null,FrameDelay:0,NoOfFrames:1,FrameSize:A.wf,Og:false,VZ:false,Ln:function(
){if(!this.bitmap)return;var handle=this.bitmap;A._FreeBitmap(handle);this.bitmap=
null;this.FrameSize=Cg;this.FrameDelay=0;this.NoOfFrames=1;this.VZ=false;},Init:
function(aArg){if(!aArg)return;var handle=null;var noOfFrames=1;var frameSize=Cg;
var frameDelay=0;{var bmp=A.aa3(aArg,this);if(bmp){noOfFrames=bmp.NoOfFrames;frameSize=
bmp.FrameSize;frameDelay=bmp.FrameDelay;}handle=bmp;}this.bitmap=handle;this.NoOfFrames=
noOfFrames;this.FrameSize=frameSize;this.FrameDelay=frameDelay;this.Og=true;this.
VZ=(!!this.bitmap&&(this.FrameDelay>0))&&(this.NoOfFrames>1);},Asv:function(E){throw new
Error(BC);},Update:function(){},_Init:function(aArg){A.Core.AhY._Init.call(this,
aArg);this.__proto__=C.Al;this.Init(aArg);},_Done:function(){this.Ln();this.__proto__=
A.Core.AhY;A.Core.AhY._Done.call(this);},_className:"Resources::Bitmap"};C.T$={_class:
function(){return C.Al;},0:{FileName:"./res_index/ResourcesDefaultBitmap.png",Format:
A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[48,48],FrameDelay:0,_this:null}};
C.AC$={_class:function(){return C.B_;},0:{Data:function(){return A.acM;},Cache:[
],_this:null}};C.B_={font:null,Leading:0,Descent:0,Ascent:0,Ln:function(){this.BAR(
);},Init:function(aArg){this.BBC(aArg);},BAR:function(){if(!this.font)return;var
handle=this.font;A.aal(handle);this.font=null;this.Ascent=0;this.Descent=0;this.
Leading=0;},BBC:function(aFontResource){if(!aFontResource)return;var handle=null;
var ascent=0;var descent=0;var leading=0;{var font=A.aa5(aFontResource);if(font){
ascent=font.Ascent;descent=font.Descent;leading=font.Leading;}handle=font;}this.
font=handle;this.Ascent=ascent;this.Descent=descent;this.Leading=leading;},Bky:function(
aString,aOffset,aCount,aColumn,aMinWidth){if(aOffset<0)aOffset=0;if(!this.font)return 0;
if((aOffset>0)&&(aOffset>aString.length))aOffset=aString.length;var handle=this.
font;var pos=0;pos=A.aaF(handle,aString,aOffset,aCount,aColumn,aMinWidth);return pos;
},BkC:function(aString,aOffset,aCount,aX,aMinWidth){if(aOffset<0)aOffset=0;if(!this.
font)return 0;if((aOffset>0)&&(aOffset>aString.length))aOffset=aString.length;var
handle=this.font;var col=0;col=A.aaP(handle,aString,aOffset,aCount,aX,aMinWidth);
return col;},A7U:function(aFlowString){if(!this.font)return 0;var handle=this.font;
var advance=0;advance=A.aav(handle,aFlowString);return advance;},Bpq:function(aString
,aOffset,aWidth,aMaxNoOfRows,aBidi){if(aOffset<0)aOffset=0;if(!this.font||((aOffset>
0)&&(aOffset>=aString.length)))return A.jV;var handle=this.font;var result=A.jV;
result=A.abv(handle,aString,aOffset,aWidth,aMaxNoOfRows,aBidi);return result;},YN:
function(aString,aOffset,aCount){if(aOffset<0)aOffset=0;if(!this.font||((aOffset>
0)&&(aOffset>=aString.length)))return 0;var handle=this.font;var advance=0;advance=
A.m9(handle,aString,aOffset,aCount);return advance;},A74:function(aString,aOffset
,aCount){if(aOffset<0)aOffset=0;if(!this.font||((aOffset>0)&&(aOffset>=aString.length
)))return E_;var handle=this.font;var extent=E_;extent=A.aaQ(handle,aString,aOffset
,aCount);return extent;},_Init:function(aArg){A.Core.AhY._Init.call(this,aArg);this.
__proto__=C.B_;this.Init(aArg);},_Done:function(){this.Ln();this.__proto__=A.Core.
AhY;A.Core.AhY._Done.call(this);},_className:"Resources::Font"};C.ADs={_class:function(
){return C.B_;},0:{Data:function(){return A.acN;},Cache:[],_this:null}};C.AtB={_class:
function(){return C.Al;},0:{FileName:"./res_index/ResourcesWhiteBitmapStripe.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[256,4],FrameDelay:0,_this:
null}};C.ASO={_class:function(){return C.Al;},0:{FileName:"./res_index/ResourcesNavigationIconsSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:20,FrameSize:[24,24],FrameDelay:0,_this:
null}};C.AUQ={_class:function(){return C.Al;},0:{FileName:"./res_index/ResourcesPlayerIconsMedium.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:20,FrameSize:[36,36],FrameDelay:0,_this:
null}};C.Blz="Monday";C.Brv="Tuesday";C.Bsc="Wednesday";C.Brh="Thursday";C.Bkd="Friday";
C.Bp3="Saturday";C.Bq6="Sunday";C.Bii="AM";C.Bpo="PM";C.AED="January";C.ADm="February";
C.AEP="March";C.ACm="April";C.AER="May";C.AEF="June";C.AEE="July";C.ACt="August";
C.AG_="September";C.AE4="October";C.AE2="November";C.AC9="December";C.BlA="Mon";
C.Brw="Tue";C.Bsd="Wed";C.Bri="Thu";C.Bke="Fri";C.Bp4="Sat";C.Bq7="Sun";C.Bk_="Jan";
C.Bj1="Feb";C.Blr="Mar";C.Bix="Apr";C.Blv="May";C.Blb="Jun";C.Bla="Jul";C.Biz="Aug";
C.Bqa="Sep";C.BlP="Oct";C.BlO="Nov";C.Bjg="Dec";
C._Init=function(){C.Al.__proto__=A.Core.AhY;C.B_.__proto__=A.Core.AhY;};C._ReInit=
function(){};C.DK=function(D){var B;if((B=C.T$[0]._this)&&(B._cycle!=D))B._Done(
C.T$[0]._this=null);if((B=C.AC$[0]._this)&&(B._cycle!=D))B._Done(C.AC$[0]._this=
null);if((B=C.ADs[0]._this)&&(B._cycle!=D))B._Done(C.ADs[0]._this=null);if((B=C.
AtB[0]._this)&&(B._cycle!=D))B._Done(C.AtB[0]._this=null);if((B=C.ASO[0]._this)&&(
B._cycle!=D))B._Done(C.ASO[0]._this=null);if((B=C.AUQ[0]._this)&&(B._cycle!=D))B.
_Done(C.AUQ[0]._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
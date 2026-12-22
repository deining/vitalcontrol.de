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
);if(index.fl)throw new Error("The unit file 'Fonts.js' included twice!");index.
fl=(function(){var A=index;var C={};

C.Ak={_class:function(){return A.aci.B_;},0:{Data:function(){return A.acG;},Cache:[
],_this:null}};C.Ag={_class:function(){return A.aci.B_;},0:{Data:function(){return A.
acF;},Cache:[],_this:null}};C.EN={_class:function(){return A.aci.B_;},0:{Data:function(
){return A.acE;},Cache:[],_this:null}};C.AeP={_class:function(){return A.aci.B_;
},0:{Data:function(){return A.acK;},Cache:[],_this:null}};C.H9={_class:function(
){return A.aci.B_;},0:{Data:function(){return A.acH;},Cache:[],_this:null}};C.Bi={
_class:function(){return A.aci.B_;},0:{Data:function(){return A.acL;},Cache:[],_this:
null}};C.APg={_class:function(){return A.aci.B_;},0:{Data:function(){return A.acI;
},Cache:[],_this:null}};C.HO={_class:function(){return A.aci.B_;},0:{Data:function(
){return A.acD;},Cache:[],_this:null}};C.Ky={_class:function(){return A.aci.B_;}
,0:{Data:function(){return A.acC;},Cache:[],_this:null}};C.APh={_class:function(
){return A.aci.B_;},0:{Data:function(){return A.acJ;},Cache:[],_this:null}};
C._Init=function(){};C._ReInit=function(){};C.DK=function(D){var B;if((B=C.Ak[0].
_this)&&(B._cycle!=D))B._Done(C.Ak[0]._this=null);if((B=C.Ag[0]._this)&&(B._cycle
!=D))B._Done(C.Ag[0]._this=null);if((B=C.EN[0]._this)&&(B._cycle!=D))B._Done(C.EN[
0]._this=null);if((B=C.AeP[0]._this)&&(B._cycle!=D))B._Done(C.AeP[0]._this=null);
if((B=C.H9[0]._this)&&(B._cycle!=D))B._Done(C.H9[0]._this=null);if((B=C.Bi[0]._this
)&&(B._cycle!=D))B._Done(C.Bi[0]._this=null);if((B=C.APg[0]._this)&&(B._cycle!=D
))B._Done(C.APg[0]._this=null);if((B=C.HO[0]._this)&&(B._cycle!=D))B._Done(C.HO[
0]._this=null);if((B=C.Ky[0]._this)&&(B._cycle!=D))B._Done(C.Ky[0]._this=null);if((
B=C.APh[0]._this)&&(B._cycle!=D))B._Done(C.APh[0]._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
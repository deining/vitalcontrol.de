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
);if(index.acx)throw new Error("The unit file 'Simulation.js' included twice!");
index.acx=(function(){var A=index;var C={};
var Cg=[26,26];
C.AcG={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/SimulationReader.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[354,730],FrameDelay:0,_this:
null}};C.ASh={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/SimulationLightCone.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[120,120],FrameDelay:0,_this:
null}};C.Avv={_Init:function(){A.acs.AWb._Init.call(this,0);this.Bom(0xFF706E6C);
this.Bop(0xFF706E6C);this.Boo(0xFFABABA8);this.Bon(0xFF706E6C);this.Boi(0xFF706E6C
);this.Bol(0xFF706E6C);this.Bok(0xFFABABA8);this.Boj(0xFF706E6C);this.Boh(34);this.
Bn8(0xFF706E6C);this.Bn$(0xFF706E6C);this.Bn_(0xAAABABA8);this.Bn9(0xFF706E6C);this.
Bn4(0xFF706E6C);this.Bn7(0xFF706E6C);this.Bn6(0xAAABABA8);this.Bn5(0xFF706E6C);this.
Bn3(34);this.Bof(0x11);this.A$i(A.aaL(A.fl.Ak));this.A$h(A.aaL(A.fl.Ak));this.Bn1(
0x11);this.BnB(0x4);this.BnO(7);this.BnR(5);this.BnQ(1);this.BnP(3);this.BnK(A.aaL(
A.acs.Aet));this.BnN(A.aaL(A.acs.Aet));this.BnM(A.aaL(A.acs.Aet));this.BnL(A.aaL(
A.acs.Aet));this.BnG(6);this.BnJ(4);this.BnI(0);this.BnH(2);this.BnC(A.aaL(A.acs.
Aet));this.BnF(A.aaL(A.acs.Aet));this.BnE(A.aaL(A.acs.Aet));this.BnD(A.aaL(A.acs.
Aet));this.AGC(Cg);},_ReInit:function(){this.A$i(A.aaL(A.fl.Ak));this.A$h(A.aaL(
A.fl.Ak));},_variants:function(){return this;},_this:null};
C._Init=function(){};C._ReInit=function(){var B;if((B=C.Avv._this))B._ReInit(),C.
Avv._ReInit.call(B);};C.DJ=function(D){var B;if((B=C.AcG[0]._this)&&(B._cycle!=D
))B._Done(C.AcG[0]._this=null);if((B=C.ASh[0]._this)&&(B._cycle!=D))B._Done(C.ASh[
0]._this=null);if((B=C.Avv._this)&&(B._cycle!=D))B._Done(C.Avv._this=null);};return C;
})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
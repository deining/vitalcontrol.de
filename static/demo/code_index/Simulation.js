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
C.AcB={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/SimulationReader.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[354,730],FrameDelay:0,_this:
null}};C.ASb={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/SimulationLightCone.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[120,120],FrameDelay:0,_this:
null}};C.Avf={_Init:function(){A.acs.AV7._Init.call(this,0);this.Bod(0xFF706E6C);
this.Bog(0xFF706E6C);this.Bof(0xFFABABA8);this.Boe(0xFF706E6C);this.Bn$(0xFF706E6C
);this.Boc(0xFF706E6C);this.Bob(0xFFABABA8);this.Boa(0xFF706E6C);this.Bn_(34);this.
BnZ(0xFF706E6C);this.Bn2(0xFF706E6C);this.Bn1(0xAAABABA8);this.Bn0(0xFF706E6C);this.
BnV(0xFF706E6C);this.BnY(0xFF706E6C);this.BnX(0xAAABABA8);this.BnW(0xFF706E6C);this.
BnU(34);this.Bn8(0x11);this.A$c(A.aaL(A.fl.Ak));this.A$b(A.aaL(A.fl.Ak));this.BnS(
0x11);this.Bns(0x4);this.BnF(7);this.BnI(5);this.BnH(1);this.BnG(3);this.BnB(A.aaL(
A.acs.Aep));this.BnE(A.aaL(A.acs.Aep));this.BnD(A.aaL(A.acs.Aep));this.BnC(A.aaL(
A.acs.Aep));this.Bnx(6);this.BnA(4);this.Bnz(0);this.Bny(2);this.Bnt(A.aaL(A.acs.
Aep));this.Bnw(A.aaL(A.acs.Aep));this.Bnv(A.aaL(A.acs.Aep));this.Bnu(A.aaL(A.acs.
Aep));this.AGv(Cg);},_ReInit:function(){this.A$c(A.aaL(A.fl.Ak));this.A$b(A.aaL(
A.fl.Ak));},_variants:function(){return this;},_this:null};
C._Init=function(){};C._ReInit=function(){var B;if((B=C.Avf._this))B._ReInit(),C.
Avf._ReInit.call(B);};C.DJ=function(D){var B;if((B=C.AcB[0]._this)&&(B._cycle!=D
))B._Done(C.AcB[0]._this=null);if((B=C.ASb[0]._this)&&(B._cycle!=D))B._Done(C.ASb[
0]._this=null);if((B=C.Avf._this)&&(B._cycle!=D))B._Done(C.Avf._this=null);};return C;
})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
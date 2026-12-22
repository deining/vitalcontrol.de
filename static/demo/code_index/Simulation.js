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
C.AcI={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/SimulationReader.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[354,730],FrameDelay:0,_this:
null}};C.ASj={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/SimulationLightCone.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[120,120],FrameDelay:0,_this:
null}};C.Avx={_Init:function(){A.acs.AWe._Init.call(this,0);this.Bop(0xFF706E6C);
this.Bos(0xFF706E6C);this.Bor(0xFFABABA8);this.Boq(0xFF706E6C);this.Bol(0xFF706E6C
);this.Boo(0xFF706E6C);this.Bon(0xFFABABA8);this.Bom(0xFF706E6C);this.Bok(34);this.
Bn$(0xFF706E6C);this.Boc(0xFF706E6C);this.Bob(0xAAABABA8);this.Boa(0xFF706E6C);this.
Bn7(0xFF706E6C);this.Bn_(0xFF706E6C);this.Bn9(0xAAABABA8);this.Bn8(0xFF706E6C);this.
Bn6(34);this.Boi(0x11);this.A$k(A.aaL(A.fl.Ak));this.A$j(A.aaL(A.fl.Ak));this.Bn4(
0x11);this.BnE(0x4);this.BnR(7);this.BnU(5);this.BnT(1);this.BnS(3);this.BnN(A.aaL(
A.acs.Aev));this.BnQ(A.aaL(A.acs.Aev));this.BnP(A.aaL(A.acs.Aev));this.BnO(A.aaL(
A.acs.Aev));this.BnJ(6);this.BnM(4);this.BnL(0);this.BnK(2);this.BnF(A.aaL(A.acs.
Aev));this.BnI(A.aaL(A.acs.Aev));this.BnH(A.aaL(A.acs.Aev));this.BnG(A.aaL(A.acs.
Aev));this.AGD(Cg);},_ReInit:function(){this.A$k(A.aaL(A.fl.Ak));this.A$j(A.aaL(
A.fl.Ak));},_variants:function(){return this;},_this:null};
C._Init=function(){};C._ReInit=function(){var B;if((B=C.Avx._this))B._ReInit(),C.
Avx._ReInit.call(B);};C.DK=function(D){var B;if((B=C.AcI[0]._this)&&(B._cycle!=D
))B._Done(C.AcI[0]._this=null);if((B=C.ASj[0]._this)&&(B._cycle!=D))B._Done(C.ASj[
0]._this=null);if((B=C.Avx._this)&&(B._cycle!=D))B._Done(C.Avx._this=null);};return C;
})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
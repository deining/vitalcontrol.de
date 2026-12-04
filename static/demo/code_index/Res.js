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
);if(index.ach)throw new Error("The unit file 'Res.js' included twice!");index.ach=(
function(){var A=index;var C={};

C.ANr={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResBatterySmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[16,28],FrameDelay:0,_this:
null}};C.AQ9={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLists.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARr={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconSettings.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.Art={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRFIDTransponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[82,82],FrameDelay:0,_this:
null}};C.AEe={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRFIDAnim.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:4,FrameSize:[52,82],FrameDelay:0,_this:
null}};C.AQ_={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLocation.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[18,28],FrameDelay:0,_this:
null}};C.AjF={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResArrowsSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:4,FrameSize:[20,20],FrameDelay:0,_this:
null}};C.N9={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBg.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[66,66],FrameDelay:0,_this:
null}};C.Av2={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconMeasureAnim.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[66,66],FrameDelay:0,_this:
null}};C.Av4={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRatingTemp.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[66,66],FrameDelay:0,_this:
null}};C.ANq={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResBatteryBig.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[90,33],FrameDelay:0,_this:
null}};C.AD4={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCheckmarkInCircle.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.AeS={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconFilter.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,28],FrameDelay:0,_this:
null}};C.AQr={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimal.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AD$={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHome.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[19,17],FrameDelay:0,_this:
null}};C.ARx={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconUsb.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[114,52],FrameDelay:0,_this:
null}};C.AQL={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconDevice.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.Aq7={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResFlashlightOnOff.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ASi={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResLogo.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[150,150],FrameDelay:0,_this:
null}};C.N_={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconMenuBackground.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[116,120],FrameDelay:0,_this:
null}};C.ARy={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconVibrateOff.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ARz={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconVibrateOn.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.Sq={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResCheckmark.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[36,39],FrameDelay:0,_this:
null}};C.T1={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResCheckmarkBackground.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[66,65],FrameDelay:0,_this:
null}};C.AeP={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalfSmallBase.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.ARi={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconOverlaySmallAlarm.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.ARj={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconOverlaySmallFever.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.AMm={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA2_Rating.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMl={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA1_Temperature_Measurement.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMn={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA3_Alarm.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMo={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA4_OnWatch.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMp={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA5_History.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMr={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA7_Unregister.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMs={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA8_EditAnimalData.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AD1={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAlarmList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARA={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWatchList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQn={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconActions.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[97,58],FrameDelay:0,_this:
null}};C.E6={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconArrowBack.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[49,29],FrameDelay:0,_this:
null}};C.ANT={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResCircleBackground.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AqV={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResDecoratorPlus.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[18,18],FrameDelay:0,_this:
null}};C.AC2={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResDecoratorMinus.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[18,18],FrameDelay:0,_this:
null}};C.AMu={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA9_WeighingKg.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMt={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA9WeighingLbs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AeT={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconSettingsSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[25,25],FrameDelay:0,_this:
null}};C.AeQ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconClose.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[26,30],FrameDelay:0,_this:
null}};C.AQZ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHerd.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[100,80],FrameDelay:0,_this:
null}};C.ARw={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconTrendCurve.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[78,54],FrameDelay:0,_this:
null}};C.AEc={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNewAnimal.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.Av3={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNewAnimals.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AMq={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA6_AnimalLoss.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AvY={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCowSmallBase.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.AQA={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAutoActions.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AEd={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconOnWatch.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.AD7={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconExclamationMark.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[11,40],FrameDelay:0,_this:
null}};C.AMd={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA10_FirstFeeding.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.Ahi={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconThermometer.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[14,40],FrameDelay:0,_this:
null}};C.AD9={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconFemale.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[17,40],FrameDelay:0,_this:
null}};C.AvX={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalf.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[37,40],FrameDelay:0,_this:
null}};C.AD5={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCow.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[35,40],FrameDelay:0,_this:
null}};C.ARb={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconMale.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[21,40],FrameDelay:0,_this:
null}};C.Aru={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRatingEye.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.Aj6={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalfBasicData.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.AEh={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeightKG.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[26,40],FrameDelay:0,_this:
null}};C.AEi={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeightLBS.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[26,40],FrameDelay:0,_this:
null}};C.AEa={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconMagnifier.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.Ks={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResColoredCircle.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[25,25],FrameDelay:0,_this:
null}};C.AQs={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalListAlarm.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.ANR={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResCharts.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.ANk={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResArrowLeft.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[15,40],FrameDelay:0,_this:
null}};C.AjE={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResArrowRight.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[15,40],FrameDelay:0,_this:
null}};C.AD={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.Options={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResOptions.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.AQ5={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconInfo.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[25,40],FrameDelay:0,_this:
null}};C.ANl={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResArrowUpDown.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.Edit={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResEdit.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,30],FrameDelay:0,_this:
null}};C.Acv={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResRFIDWaves.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[24,34],FrameDelay:0,_this:
null}};C.AQt={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalListControl.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.AQy={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalWatchList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.ACi={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResAttention.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[95,83],FrameDelay:0,_this:
null}};C.ADI={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewCalves.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[48,40],FrameDelay:0,_this:
null}};C.ADH={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewCalf.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.ADJ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconSettings.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[33,40],FrameDelay:0,_this:
null}};C.APP={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconDevice.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[26,40],FrameDelay:0,_this:
null}};C.AQW={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconFreshCowsList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.APQ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconFreshCowsList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.YO={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconSaveAndExitF1.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[85,40],FrameDelay:0,_this:
null}};C.Arw={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconUp.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[23,40],FrameDelay:0,_this:
null}};C.Aro={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconDown.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[23,40],FrameDelay:0,_this:
null}};C.AMe={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA11_LinkTransponderID.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.Aj8={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconTransponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[33,40],FrameDelay:0,_this:
null}};C.ARf={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNoTransponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.ARg={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNoTransponderList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.APX={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNoTranponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.AMf={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA12_AutoActions.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AQ1={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHideTempLast6h.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[41,40],FrameDelay:0,_this:
null}};C.AeR={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconContinue.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[31,24],FrameDelay:0,_this:
null}};C.ARd={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNoAnimalID.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.AvT={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalID.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[26,40],FrameDelay:0,_this:
null}};C.ARe={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNoAnimalIDList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.APW={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNoAnimalID.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.Anf={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconSave.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.AEg={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconSaveAndContinue.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[79,40],FrameDelay:0,_this:
null}};C.Ane={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBack.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[31,24],FrameDelay:0,_this:
null}};C.AQ6={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLamb.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[38,40],FrameDelay:0,_this:
null}};C.Av1={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLambSmallBase.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.AMg={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA13_Calving.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.Av5={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconReset_Retry.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.AD8={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconExitAndSaveF3.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[85,40],FrameDelay:0,_this:
null}};C.ARq={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconResetAddToWatchList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[74,40],FrameDelay:0,_this:
null}};C.AQ4={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconIDRange.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AQO={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluation.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQm={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconActionListKg.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQ0={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHideRatedLast6h.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[45,40],FrameDelay:0,_this:
null}};C.AQ2={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHideWeighedLast6h.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[45,40],FrameDelay:0,_this:
null}};C.ARI={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconsViewSwitching.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:5,FrameSize:[25,40],FrameDelay:0,_this:
null}};C.ARH={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconsMiddleButton.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.AVN={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResSwitchGenerateID.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:7,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.AVP={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResSwitchIncreaseDecrease.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:4,FrameSize:[20,40],FrameDelay:0,_this:
null}};C.AVM={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResSwitchEarTagUpDown.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:8,FrameSize:[25,40],FrameDelay:0,_this:
null}};C.An4={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResResetToDefault.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.ARl={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRFIDEartag.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[120,125],FrameDelay:0,_this:
null}};C.AQT={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationWeight.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQQ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationCalfLoss.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQR={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationTemperature.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQP={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationAssessment.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQS={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationTemperatureFahrenheit.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQU={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationWeightLbs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AD_={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconFilterRemoval.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.AQv={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalNumberBg.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[20,20],FrameDelay:0,_this:
null}};C.Gy={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalHerd.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AQw={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalNumberBorder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[20,20],FrameDelay:0,_this:
null}};C.AD6={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationLists.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.AQY={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHeaderLosses.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.ARa={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLossesPercent.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[35,40],FrameDelay:0,_this:
null}};C.AQ$={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLossesNumber.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[35,40],FrameDelay:0,_this:
null}};C.ARh={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNumberInHerd.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[42,40],FrameDelay:0,_this:
null}};C.AQX={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHeaderHerd.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[51,40],FrameDelay:0,_this:
null}};C.AQM={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconDryCowsList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ADG={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconDryCowsList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.AMh={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA14_DryingOff.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AQE={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalving.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[32,40],FrameDelay:0,_this:
null}};C.APU={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewLamb.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[48,40],FrameDelay:0,_this:
null}};C.APS={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewCow.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.APV={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewLambs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.APT={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewCows.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.ARD={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeighingToday.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARE={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeighingTodayLbs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQC={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBirthWeights.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQD={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBirthWeightsLbs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARF={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeightDevelopment.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARG={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeightDevelopmentLbs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQG={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalvingXL.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQu={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalLoss.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AEf={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRegistrations.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.APY={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconRegistrations.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.AMi={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA15_LinkNAIS_ID_Manual.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AQN={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEartagCow.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.AvZ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEartagCalf.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.AvU={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBirthDate.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AEb={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconMaleOrFemale.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.AD3={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBirthSingle.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.AvV={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBirthMultiples.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[42,40],FrameDelay:0,_this:
null}};C.AQJ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconDamList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[30,36],FrameDelay:0,_this:
null}};C.AQI={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCowsList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.ARm={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRFIDEartagSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[106,110],FrameDelay:0,_this:
null}};C.APR={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewAnimalLoss.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.AMj={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA16_LinkNAIS_ID_Scan.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMk={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA17_RemoveTransponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.ACg={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResArrowsLeftRight.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[28,46],FrameDelay:0,_this:
null}};C.ARs={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconStack.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[32,25],FrameDelay:0,_this:
null}};C.AQH={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalvings.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARk={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconOverlaySmallObservation.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.ARc={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNewNoTransponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQq={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAgeRange.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AQB={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBarcodes.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.Arn={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBarcodeScan.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[36,40],FrameDelay:0,_this:
null}};C.AQx={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalPassport.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.ARt={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconTemperatureOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[46,40],FrameDelay:0,_this:
null}};C.AQ3={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHistoryOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[59,40],FrameDelay:0,_this:
null}};C.ARp={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRemoveWatchOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[65,40],FrameDelay:0,_this:
null}};C.ARn={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRatingOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[76,40],FrameDelay:0,_this:
null}};C.ARo={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRemoveAlarmOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[67,40],FrameDelay:0,_this:
null}};C.AQp={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconActionsOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[57,40],FrameDelay:0,_this:
null}};C.ARC={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeighingOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[54,40],FrameDelay:0,_this:
null}};C.AQl={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconActionChainOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[63,40],FrameDelay:0,_this:
null}};C.AQz={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAssignTransponderOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[62,40],FrameDelay:0,_this:
null}};C.AQF={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalvingOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[58,40],FrameDelay:0,_this:
null}};C.ARB={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeighingLbsOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[54,40],FrameDelay:0,_this:
null}};C.ARv={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconToggleWatchOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[65,40],FrameDelay:0,_this:
null}};C.ARu={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconToggleAlarmOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[66,40],FrameDelay:0,_this:
null}};C.AQ7={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLinkIDOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[63,40],FrameDelay:0,_this:
null}};C.AQ8={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLinkID_ScanOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[70,40],FrameDelay:0,_this:
null}};C.AQo={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconActionsLbsOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[57,40],FrameDelay:0,_this:
null}};
C._Init=function(){};C._ReInit=function(){};C.DJ=function(D){var B;if((B=C.ANr[0].
_this)&&(B._cycle!=D))B._Done(C.ANr[0]._this=null);if((B=C.AQ9[0]._this)&&(B._cycle
!=D))B._Done(C.AQ9[0]._this=null);if((B=C.ARr[0]._this)&&(B._cycle!=D))B._Done(C.
ARr[0]._this=null);if((B=C.Art[0]._this)&&(B._cycle!=D))B._Done(C.Art[0]._this=null
);if((B=C.AEe[0]._this)&&(B._cycle!=D))B._Done(C.AEe[0]._this=null);if((B=C.AQ_[
0]._this)&&(B._cycle!=D))B._Done(C.AQ_[0]._this=null);if((B=C.AjF[0]._this)&&(B.
_cycle!=D))B._Done(C.AjF[0]._this=null);if((B=C.N9[0]._this)&&(B._cycle!=D))B._Done(
C.N9[0]._this=null);if((B=C.Av2[0]._this)&&(B._cycle!=D))B._Done(C.Av2[0]._this=
null);if((B=C.Av4[0]._this)&&(B._cycle!=D))B._Done(C.Av4[0]._this=null);if((B=C.
ANq[0]._this)&&(B._cycle!=D))B._Done(C.ANq[0]._this=null);if((B=C.AD4[0]._this)&&(
B._cycle!=D))B._Done(C.AD4[0]._this=null);if((B=C.AeS[0]._this)&&(B._cycle!=D))B.
_Done(C.AeS[0]._this=null);if((B=C.AQr[0]._this)&&(B._cycle!=D))B._Done(C.AQr[0].
_this=null);if((B=C.AD$[0]._this)&&(B._cycle!=D))B._Done(C.AD$[0]._this=null);if((
B=C.ARx[0]._this)&&(B._cycle!=D))B._Done(C.ARx[0]._this=null);if((B=C.AQL[0]._this
)&&(B._cycle!=D))B._Done(C.AQL[0]._this=null);if((B=C.Aq7[0]._this)&&(B._cycle!=
D))B._Done(C.Aq7[0]._this=null);if((B=C.ASi[0]._this)&&(B._cycle!=D))B._Done(C.ASi[
0]._this=null);if((B=C.N_[0]._this)&&(B._cycle!=D))B._Done(C.N_[0]._this=null);if((
B=C.ARy[0]._this)&&(B._cycle!=D))B._Done(C.ARy[0]._this=null);if((B=C.ARz[0]._this
)&&(B._cycle!=D))B._Done(C.ARz[0]._this=null);if((B=C.Sq[0]._this)&&(B._cycle!=D
))B._Done(C.Sq[0]._this=null);if((B=C.T1[0]._this)&&(B._cycle!=D))B._Done(C.T1[0
]._this=null);if((B=C.AeP[0]._this)&&(B._cycle!=D))B._Done(C.AeP[0]._this=null);
if((B=C.ARi[0]._this)&&(B._cycle!=D))B._Done(C.ARi[0]._this=null);if((B=C.ARj[0].
_this)&&(B._cycle!=D))B._Done(C.ARj[0]._this=null);if((B=C.AMm[0]._this)&&(B._cycle
!=D))B._Done(C.AMm[0]._this=null);if((B=C.AMl[0]._this)&&(B._cycle!=D))B._Done(C.
AMl[0]._this=null);if((B=C.AMn[0]._this)&&(B._cycle!=D))B._Done(C.AMn[0]._this=null
);if((B=C.AMo[0]._this)&&(B._cycle!=D))B._Done(C.AMo[0]._this=null);if((B=C.AMp[
0]._this)&&(B._cycle!=D))B._Done(C.AMp[0]._this=null);if((B=C.AMr[0]._this)&&(B.
_cycle!=D))B._Done(C.AMr[0]._this=null);if((B=C.AMs[0]._this)&&(B._cycle!=D))B._Done(
C.AMs[0]._this=null);if((B=C.AD1[0]._this)&&(B._cycle!=D))B._Done(C.AD1[0]._this=
null);if((B=C.ARA[0]._this)&&(B._cycle!=D))B._Done(C.ARA[0]._this=null);if((B=C.
AQn[0]._this)&&(B._cycle!=D))B._Done(C.AQn[0]._this=null);if((B=C.E6[0]._this)&&(
B._cycle!=D))B._Done(C.E6[0]._this=null);if((B=C.ANT[0]._this)&&(B._cycle!=D))B.
_Done(C.ANT[0]._this=null);if((B=C.AqV[0]._this)&&(B._cycle!=D))B._Done(C.AqV[0].
_this=null);if((B=C.AC2[0]._this)&&(B._cycle!=D))B._Done(C.AC2[0]._this=null);if((
B=C.AMu[0]._this)&&(B._cycle!=D))B._Done(C.AMu[0]._this=null);if((B=C.AMt[0]._this
)&&(B._cycle!=D))B._Done(C.AMt[0]._this=null);if((B=C.AeT[0]._this)&&(B._cycle!=
D))B._Done(C.AeT[0]._this=null);if((B=C.AeQ[0]._this)&&(B._cycle!=D))B._Done(C.AeQ[
0]._this=null);if((B=C.AQZ[0]._this)&&(B._cycle!=D))B._Done(C.AQZ[0]._this=null);
if((B=C.ARw[0]._this)&&(B._cycle!=D))B._Done(C.ARw[0]._this=null);if((B=C.AEc[0].
_this)&&(B._cycle!=D))B._Done(C.AEc[0]._this=null);if((B=C.Av3[0]._this)&&(B._cycle
!=D))B._Done(C.Av3[0]._this=null);if((B=C.AMq[0]._this)&&(B._cycle!=D))B._Done(C.
AMq[0]._this=null);if((B=C.AvY[0]._this)&&(B._cycle!=D))B._Done(C.AvY[0]._this=null
);if((B=C.AQA[0]._this)&&(B._cycle!=D))B._Done(C.AQA[0]._this=null);if((B=C.AEd[
0]._this)&&(B._cycle!=D))B._Done(C.AEd[0]._this=null);if((B=C.AD7[0]._this)&&(B.
_cycle!=D))B._Done(C.AD7[0]._this=null);if((B=C.AMd[0]._this)&&(B._cycle!=D))B._Done(
C.AMd[0]._this=null);if((B=C.Ahi[0]._this)&&(B._cycle!=D))B._Done(C.Ahi[0]._this=
null);if((B=C.AD9[0]._this)&&(B._cycle!=D))B._Done(C.AD9[0]._this=null);if((B=C.
AvX[0]._this)&&(B._cycle!=D))B._Done(C.AvX[0]._this=null);if((B=C.AD5[0]._this)&&(
B._cycle!=D))B._Done(C.AD5[0]._this=null);if((B=C.ARb[0]._this)&&(B._cycle!=D))B.
_Done(C.ARb[0]._this=null);if((B=C.Aru[0]._this)&&(B._cycle!=D))B._Done(C.Aru[0].
_this=null);if((B=C.Aj6[0]._this)&&(B._cycle!=D))B._Done(C.Aj6[0]._this=null);if((
B=C.AEh[0]._this)&&(B._cycle!=D))B._Done(C.AEh[0]._this=null);if((B=C.AEi[0]._this
)&&(B._cycle!=D))B._Done(C.AEi[0]._this=null);if((B=C.AEa[0]._this)&&(B._cycle!=
D))B._Done(C.AEa[0]._this=null);if((B=C.Ks[0]._this)&&(B._cycle!=D))B._Done(C.Ks[
0]._this=null);if((B=C.AQs[0]._this)&&(B._cycle!=D))B._Done(C.AQs[0]._this=null);
if((B=C.ANR[0]._this)&&(B._cycle!=D))B._Done(C.ANR[0]._this=null);if((B=C.ANk[0].
_this)&&(B._cycle!=D))B._Done(C.ANk[0]._this=null);if((B=C.AjE[0]._this)&&(B._cycle
!=D))B._Done(C.AjE[0]._this=null);if((B=C.AD[0]._this)&&(B._cycle!=D))B._Done(C.
AD[0]._this=null);if((B=C.Options[0]._this)&&(B._cycle!=D))B._Done(C.Options[0].
_this=null);if((B=C.AQ5[0]._this)&&(B._cycle!=D))B._Done(C.AQ5[0]._this=null);if((
B=C.ANl[0]._this)&&(B._cycle!=D))B._Done(C.ANl[0]._this=null);if((B=C.Edit[0]._this
)&&(B._cycle!=D))B._Done(C.Edit[0]._this=null);if((B=C.Acv[0]._this)&&(B._cycle!=
D))B._Done(C.Acv[0]._this=null);if((B=C.AQt[0]._this)&&(B._cycle!=D))B._Done(C.AQt[
0]._this=null);if((B=C.AQy[0]._this)&&(B._cycle!=D))B._Done(C.AQy[0]._this=null);
if((B=C.ACi[0]._this)&&(B._cycle!=D))B._Done(C.ACi[0]._this=null);if((B=C.ADI[0].
_this)&&(B._cycle!=D))B._Done(C.ADI[0]._this=null);if((B=C.ADH[0]._this)&&(B._cycle
!=D))B._Done(C.ADH[0]._this=null);if((B=C.ADJ[0]._this)&&(B._cycle!=D))B._Done(C.
ADJ[0]._this=null);if((B=C.APP[0]._this)&&(B._cycle!=D))B._Done(C.APP[0]._this=null
);if((B=C.AQW[0]._this)&&(B._cycle!=D))B._Done(C.AQW[0]._this=null);if((B=C.APQ[
0]._this)&&(B._cycle!=D))B._Done(C.APQ[0]._this=null);if((B=C.YO[0]._this)&&(B._cycle
!=D))B._Done(C.YO[0]._this=null);if((B=C.Arw[0]._this)&&(B._cycle!=D))B._Done(C.
Arw[0]._this=null);if((B=C.Aro[0]._this)&&(B._cycle!=D))B._Done(C.Aro[0]._this=null
);if((B=C.AMe[0]._this)&&(B._cycle!=D))B._Done(C.AMe[0]._this=null);if((B=C.Aj8[
0]._this)&&(B._cycle!=D))B._Done(C.Aj8[0]._this=null);if((B=C.ARf[0]._this)&&(B.
_cycle!=D))B._Done(C.ARf[0]._this=null);if((B=C.ARg[0]._this)&&(B._cycle!=D))B._Done(
C.ARg[0]._this=null);if((B=C.APX[0]._this)&&(B._cycle!=D))B._Done(C.APX[0]._this=
null);if((B=C.AMf[0]._this)&&(B._cycle!=D))B._Done(C.AMf[0]._this=null);if((B=C.
AQ1[0]._this)&&(B._cycle!=D))B._Done(C.AQ1[0]._this=null);if((B=C.AeR[0]._this)&&(
B._cycle!=D))B._Done(C.AeR[0]._this=null);if((B=C.ARd[0]._this)&&(B._cycle!=D))B.
_Done(C.ARd[0]._this=null);if((B=C.AvT[0]._this)&&(B._cycle!=D))B._Done(C.AvT[0].
_this=null);if((B=C.ARe[0]._this)&&(B._cycle!=D))B._Done(C.ARe[0]._this=null);if((
B=C.APW[0]._this)&&(B._cycle!=D))B._Done(C.APW[0]._this=null);if((B=C.Anf[0]._this
)&&(B._cycle!=D))B._Done(C.Anf[0]._this=null);if((B=C.AEg[0]._this)&&(B._cycle!=
D))B._Done(C.AEg[0]._this=null);if((B=C.Ane[0]._this)&&(B._cycle!=D))B._Done(C.Ane[
0]._this=null);if((B=C.AQ6[0]._this)&&(B._cycle!=D))B._Done(C.AQ6[0]._this=null);
if((B=C.Av1[0]._this)&&(B._cycle!=D))B._Done(C.Av1[0]._this=null);if((B=C.AMg[0].
_this)&&(B._cycle!=D))B._Done(C.AMg[0]._this=null);if((B=C.Av5[0]._this)&&(B._cycle
!=D))B._Done(C.Av5[0]._this=null);if((B=C.AD8[0]._this)&&(B._cycle!=D))B._Done(C.
AD8[0]._this=null);if((B=C.ARq[0]._this)&&(B._cycle!=D))B._Done(C.ARq[0]._this=null
);if((B=C.AQ4[0]._this)&&(B._cycle!=D))B._Done(C.AQ4[0]._this=null);if((B=C.AQO[
0]._this)&&(B._cycle!=D))B._Done(C.AQO[0]._this=null);if((B=C.AQm[0]._this)&&(B.
_cycle!=D))B._Done(C.AQm[0]._this=null);if((B=C.AQ0[0]._this)&&(B._cycle!=D))B._Done(
C.AQ0[0]._this=null);if((B=C.AQ2[0]._this)&&(B._cycle!=D))B._Done(C.AQ2[0]._this=
null);if((B=C.ARI[0]._this)&&(B._cycle!=D))B._Done(C.ARI[0]._this=null);if((B=C.
ARH[0]._this)&&(B._cycle!=D))B._Done(C.ARH[0]._this=null);if((B=C.AVN[0]._this)&&(
B._cycle!=D))B._Done(C.AVN[0]._this=null);if((B=C.AVP[0]._this)&&(B._cycle!=D))B.
_Done(C.AVP[0]._this=null);if((B=C.AVM[0]._this)&&(B._cycle!=D))B._Done(C.AVM[0].
_this=null);if((B=C.An4[0]._this)&&(B._cycle!=D))B._Done(C.An4[0]._this=null);if((
B=C.ARl[0]._this)&&(B._cycle!=D))B._Done(C.ARl[0]._this=null);if((B=C.AQT[0]._this
)&&(B._cycle!=D))B._Done(C.AQT[0]._this=null);if((B=C.AQQ[0]._this)&&(B._cycle!=
D))B._Done(C.AQQ[0]._this=null);if((B=C.AQR[0]._this)&&(B._cycle!=D))B._Done(C.AQR[
0]._this=null);if((B=C.AQP[0]._this)&&(B._cycle!=D))B._Done(C.AQP[0]._this=null);
if((B=C.AQS[0]._this)&&(B._cycle!=D))B._Done(C.AQS[0]._this=null);if((B=C.AQU[0].
_this)&&(B._cycle!=D))B._Done(C.AQU[0]._this=null);if((B=C.AD_[0]._this)&&(B._cycle
!=D))B._Done(C.AD_[0]._this=null);if((B=C.AQv[0]._this)&&(B._cycle!=D))B._Done(C.
AQv[0]._this=null);if((B=C.Gy[0]._this)&&(B._cycle!=D))B._Done(C.Gy[0]._this=null
);if((B=C.AQw[0]._this)&&(B._cycle!=D))B._Done(C.AQw[0]._this=null);if((B=C.AD6[
0]._this)&&(B._cycle!=D))B._Done(C.AD6[0]._this=null);if((B=C.AQY[0]._this)&&(B.
_cycle!=D))B._Done(C.AQY[0]._this=null);if((B=C.ARa[0]._this)&&(B._cycle!=D))B._Done(
C.ARa[0]._this=null);if((B=C.AQ$[0]._this)&&(B._cycle!=D))B._Done(C.AQ$[0]._this=
null);if((B=C.ARh[0]._this)&&(B._cycle!=D))B._Done(C.ARh[0]._this=null);if((B=C.
AQX[0]._this)&&(B._cycle!=D))B._Done(C.AQX[0]._this=null);if((B=C.AQM[0]._this)&&(
B._cycle!=D))B._Done(C.AQM[0]._this=null);if((B=C.ADG[0]._this)&&(B._cycle!=D))B.
_Done(C.ADG[0]._this=null);if((B=C.AMh[0]._this)&&(B._cycle!=D))B._Done(C.AMh[0].
_this=null);if((B=C.AQE[0]._this)&&(B._cycle!=D))B._Done(C.AQE[0]._this=null);if((
B=C.APU[0]._this)&&(B._cycle!=D))B._Done(C.APU[0]._this=null);if((B=C.APS[0]._this
)&&(B._cycle!=D))B._Done(C.APS[0]._this=null);if((B=C.APV[0]._this)&&(B._cycle!=
D))B._Done(C.APV[0]._this=null);if((B=C.APT[0]._this)&&(B._cycle!=D))B._Done(C.APT[
0]._this=null);if((B=C.ARD[0]._this)&&(B._cycle!=D))B._Done(C.ARD[0]._this=null);
if((B=C.ARE[0]._this)&&(B._cycle!=D))B._Done(C.ARE[0]._this=null);if((B=C.AQC[0].
_this)&&(B._cycle!=D))B._Done(C.AQC[0]._this=null);if((B=C.AQD[0]._this)&&(B._cycle
!=D))B._Done(C.AQD[0]._this=null);if((B=C.ARF[0]._this)&&(B._cycle!=D))B._Done(C.
ARF[0]._this=null);if((B=C.ARG[0]._this)&&(B._cycle!=D))B._Done(C.ARG[0]._this=null
);if((B=C.AQG[0]._this)&&(B._cycle!=D))B._Done(C.AQG[0]._this=null);if((B=C.AQu[
0]._this)&&(B._cycle!=D))B._Done(C.AQu[0]._this=null);if((B=C.AEf[0]._this)&&(B.
_cycle!=D))B._Done(C.AEf[0]._this=null);if((B=C.APY[0]._this)&&(B._cycle!=D))B._Done(
C.APY[0]._this=null);if((B=C.AMi[0]._this)&&(B._cycle!=D))B._Done(C.AMi[0]._this=
null);if((B=C.AQN[0]._this)&&(B._cycle!=D))B._Done(C.AQN[0]._this=null);if((B=C.
AvZ[0]._this)&&(B._cycle!=D))B._Done(C.AvZ[0]._this=null);if((B=C.AvU[0]._this)&&(
B._cycle!=D))B._Done(C.AvU[0]._this=null);if((B=C.AEb[0]._this)&&(B._cycle!=D))B.
_Done(C.AEb[0]._this=null);if((B=C.AD3[0]._this)&&(B._cycle!=D))B._Done(C.AD3[0].
_this=null);if((B=C.AvV[0]._this)&&(B._cycle!=D))B._Done(C.AvV[0]._this=null);if((
B=C.AQJ[0]._this)&&(B._cycle!=D))B._Done(C.AQJ[0]._this=null);if((B=C.AQI[0]._this
)&&(B._cycle!=D))B._Done(C.AQI[0]._this=null);if((B=C.ARm[0]._this)&&(B._cycle!=
D))B._Done(C.ARm[0]._this=null);if((B=C.APR[0]._this)&&(B._cycle!=D))B._Done(C.APR[
0]._this=null);if((B=C.AMj[0]._this)&&(B._cycle!=D))B._Done(C.AMj[0]._this=null);
if((B=C.AMk[0]._this)&&(B._cycle!=D))B._Done(C.AMk[0]._this=null);if((B=C.ACg[0].
_this)&&(B._cycle!=D))B._Done(C.ACg[0]._this=null);if((B=C.ARs[0]._this)&&(B._cycle
!=D))B._Done(C.ARs[0]._this=null);if((B=C.AQH[0]._this)&&(B._cycle!=D))B._Done(C.
AQH[0]._this=null);if((B=C.ARk[0]._this)&&(B._cycle!=D))B._Done(C.ARk[0]._this=null
);if((B=C.ARc[0]._this)&&(B._cycle!=D))B._Done(C.ARc[0]._this=null);if((B=C.AQq[
0]._this)&&(B._cycle!=D))B._Done(C.AQq[0]._this=null);if((B=C.AQB[0]._this)&&(B.
_cycle!=D))B._Done(C.AQB[0]._this=null);if((B=C.Arn[0]._this)&&(B._cycle!=D))B._Done(
C.Arn[0]._this=null);if((B=C.AQx[0]._this)&&(B._cycle!=D))B._Done(C.AQx[0]._this=
null);if((B=C.ARt[0]._this)&&(B._cycle!=D))B._Done(C.ARt[0]._this=null);if((B=C.
AQ3[0]._this)&&(B._cycle!=D))B._Done(C.AQ3[0]._this=null);if((B=C.ARp[0]._this)&&(
B._cycle!=D))B._Done(C.ARp[0]._this=null);if((B=C.ARn[0]._this)&&(B._cycle!=D))B.
_Done(C.ARn[0]._this=null);if((B=C.ARo[0]._this)&&(B._cycle!=D))B._Done(C.ARo[0].
_this=null);if((B=C.AQp[0]._this)&&(B._cycle!=D))B._Done(C.AQp[0]._this=null);if((
B=C.ARC[0]._this)&&(B._cycle!=D))B._Done(C.ARC[0]._this=null);if((B=C.AQl[0]._this
)&&(B._cycle!=D))B._Done(C.AQl[0]._this=null);if((B=C.AQz[0]._this)&&(B._cycle!=
D))B._Done(C.AQz[0]._this=null);if((B=C.AQF[0]._this)&&(B._cycle!=D))B._Done(C.AQF[
0]._this=null);if((B=C.ARB[0]._this)&&(B._cycle!=D))B._Done(C.ARB[0]._this=null);
if((B=C.ARv[0]._this)&&(B._cycle!=D))B._Done(C.ARv[0]._this=null);if((B=C.ARu[0].
_this)&&(B._cycle!=D))B._Done(C.ARu[0]._this=null);if((B=C.AQ7[0]._this)&&(B._cycle
!=D))B._Done(C.AQ7[0]._this=null);if((B=C.AQ8[0]._this)&&(B._cycle!=D))B._Done(C.
AQ8[0]._this=null);if((B=C.AQo[0]._this)&&(B._cycle!=D))B._Done(C.AQo[0]._this=null
);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
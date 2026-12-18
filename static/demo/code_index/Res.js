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

C.ANx={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResBatterySmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[16,28],FrameDelay:0,_this:
null}};C.ARd={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLists.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARx={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconSettings.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ArQ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRFIDTransponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[82,82],FrameDelay:0,_this:
null}};C.AEl={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRFIDAnim.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:4,FrameSize:[52,82],FrameDelay:0,_this:
null}};C.ARe={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLocation.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[18,28],FrameDelay:0,_this:
null}};C.AjR={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResArrowsSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:4,FrameSize:[20,20],FrameDelay:0,_this:
null}};C.Oa={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBg.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[66,66],FrameDelay:0,_this:
null}};C.Awg={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconMeasureAnim.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[66,66],FrameDelay:0,_this:
null}};C.Awi={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRatingTemp.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[66,66],FrameDelay:0,_this:
null}};C.ANw={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResBatteryBig.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[90,33],FrameDelay:0,_this:
null}};C.AD$={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCheckmarkInCircle.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.AeW={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconFilter.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,28],FrameDelay:0,_this:
null}};C.AQx={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimal.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AEg={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHome.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[19,17],FrameDelay:0,_this:
null}};C.ARD={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconUsb.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[114,52],FrameDelay:0,_this:
null}};C.AQR={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconDevice.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.Ars={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResFlashlightOnOff.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ASo={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResLogo.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[150,150],FrameDelay:0,_this:
null}};C.Ob={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconMenuBackground.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[116,120],FrameDelay:0,_this:
null}};C.ARE={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconVibrateOff.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ARF={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconVibrateOn.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.Su={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResCheckmark.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[36,39],FrameDelay:0,_this:
null}};C.T9={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResCheckmarkBackground.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[66,65],FrameDelay:0,_this:
null}};C.AeT={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalfSmallBase.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.ARo={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconOverlaySmallAlarm.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.ARp={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconOverlaySmallFever.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.AMs={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA2_Rating.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMr={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA1_Temperature_Measurement.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMt={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA3_Alarm.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMu={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA4_OnWatch.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMv={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA5_History.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMx={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA7_Unregister.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMy={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA8_EditAnimalData.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AD8={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAlarmList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARG={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWatchList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQt={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconActions.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[97,58],FrameDelay:0,_this:
null}};C.E6={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconArrowBack.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[49,29],FrameDelay:0,_this:
null}};C.ANZ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResCircleBackground.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.Arh={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResDecoratorPlus.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[18,18],FrameDelay:0,_this:
null}};C.AC9={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResDecoratorMinus.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[18,18],FrameDelay:0,_this:
null}};C.AMA={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA9_WeighingKg.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMz={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA9WeighingLbs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AeX={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconSettingsSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[25,25],FrameDelay:0,_this:
null}};C.AeU={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconClose.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[26,30],FrameDelay:0,_this:
null}};C.AQ5={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHerd.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[100,80],FrameDelay:0,_this:
null}};C.ARC={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconTrendCurve.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[78,54],FrameDelay:0,_this:
null}};C.AEj={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNewAnimal.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.Awh={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNewAnimals.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AMw={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA6_AnimalLoss.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.Awc={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCowSmallBase.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.AQG={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAutoActions.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AEk={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconOnWatch.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.AEc={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconExclamationMark.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[11,40],FrameDelay:0,_this:
null}};C.AMj={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA10_FirstFeeding.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.Ahr={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconThermometer.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[14,40],FrameDelay:0,_this:
null}};C.AEe={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconFemale.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[17,40],FrameDelay:0,_this:
null}};C.Awb={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalf.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[37,40],FrameDelay:0,_this:
null}};C.AEa={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCow.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[35,40],FrameDelay:0,_this:
null}};C.ARh={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconMale.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[21,40],FrameDelay:0,_this:
null}};C.ArR={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRatingEye.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.Akg={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalfBasicData.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.AEo={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeightKG.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[26,40],FrameDelay:0,_this:
null}};C.AEp={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeightLBS.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[26,40],FrameDelay:0,_this:
null}};C.AEh={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconMagnifier.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.Ku={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResColoredCircle.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[25,25],FrameDelay:0,_this:
null}};C.AQy={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalListAlarm.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.ANX={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResCharts.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.ANq={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResArrowLeft.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[15,40],FrameDelay:0,_this:
null}};C.AjQ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResArrowRight.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[15,40],FrameDelay:0,_this:
null}};C.AD={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.Options={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResOptions.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.AQ$={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconInfo.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[25,40],FrameDelay:0,_this:
null}};C.ANr={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResArrowUpDown.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.Edit={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResEdit.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,30],FrameDelay:0,_this:
null}};C.AcA={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResRFIDWaves.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[24,34],FrameDelay:0,_this:
null}};C.AQz={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalListControl.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.AQE={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalWatchList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.ACo={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResAttention.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[95,83],FrameDelay:0,_this:
null}};C.ADP={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewCalves.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[48,40],FrameDelay:0,_this:
null}};C.ADO={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewCalf.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.ADQ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconSettings.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[33,40],FrameDelay:0,_this:
null}};C.APV={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconDevice.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[26,40],FrameDelay:0,_this:
null}};C.AQ2={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconFreshCowsList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.APW={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconFreshCowsList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.YQ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconSaveAndExitF1.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[85,40],FrameDelay:0,_this:
null}};C.ArT={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconUp.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[23,40],FrameDelay:0,_this:
null}};C.ArL={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconDown.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[23,40],FrameDelay:0,_this:
null}};C.AMk={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA11_LinkTransponderID.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.Aki={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconTransponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[33,40],FrameDelay:0,_this:
null}};C.ARl={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNoTransponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.ARm={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNoTransponderList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AP3={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNoTranponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.AMl={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA12_AutoActions.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AQ7={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHideTempLast6h.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[41,40],FrameDelay:0,_this:
null}};C.AeV={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconContinue.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[31,24],FrameDelay:0,_this:
null}};C.ARj={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNoAnimalID.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.Av9={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalID.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[26,40],FrameDelay:0,_this:
null}};C.ARk={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNoAnimalIDList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AP2={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNoAnimalID.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[27,40],FrameDelay:0,_this:
null}};C.Ant={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconSave.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.AEn={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconSaveAndContinue.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[79,40],FrameDelay:0,_this:
null}};C.Ans={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBack.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[31,24],FrameDelay:0,_this:
null}};C.ARa={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLamb.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[38,40],FrameDelay:0,_this:
null}};C.Awf={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLambSmallBase.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.AMm={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA13_Calving.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.Awj={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconReset_Retry.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.AEd={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconExitAndSaveF3.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[85,40],FrameDelay:0,_this:
null}};C.ARw={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconResetAddToWatchList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[74,40],FrameDelay:0,_this:
null}};C.AQ_={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconIDRange.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AQU={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluation.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQs={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconActionListKg.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQ6={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHideRatedLast6h.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[45,40],FrameDelay:0,_this:
null}};C.AQ8={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHideWeighedLast6h.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[45,40],FrameDelay:0,_this:
null}};C.ARO={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconsViewSwitching.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:5,FrameSize:[25,40],FrameDelay:0,_this:
null}};C.ARN={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconsMiddleButton.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.AVT={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResSwitchGenerateID.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:7,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.AVV={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResSwitchIncreaseDecrease.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:4,FrameSize:[20,40],FrameDelay:0,_this:
null}};C.AVS={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResSwitchEarTagUpDown.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:8,FrameSize:[25,40],FrameDelay:0,_this:
null}};C.Aog={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResResetToDefault.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.ARr={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRFIDEartag.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[120,125],FrameDelay:0,_this:
null}};C.AQZ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationWeight.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQW={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationCalfLoss.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQX={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationTemperature.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQV={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationAssessment.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQY={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationTemperatureFahrenheit.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQ0={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationWeightLbs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AEf={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconFilterRemoval.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.AQB={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalNumberBg.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[20,20],FrameDelay:0,_this:
null}};C.Gy={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalHerd.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AQC={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalNumberBorder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[20,20],FrameDelay:0,_this:
null}};C.AEb={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEvaluationLists.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.AQ4={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHeaderLosses.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.ARg={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLossesPercent.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[35,40],FrameDelay:0,_this:
null}};C.ARf={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLossesNumber.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[35,40],FrameDelay:0,_this:
null}};C.ARn={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNumberInHerd.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[42,40],FrameDelay:0,_this:
null}};C.AQ3={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHeaderHerd.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[51,40],FrameDelay:0,_this:
null}};C.AQS={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconDryCowsList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ADN={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconDryCowsList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.AMn={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA14_DryingOff.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AQK={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalving.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[32,40],FrameDelay:0,_this:
null}};C.AP0={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewLamb.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[48,40],FrameDelay:0,_this:
null}};C.APY={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewCow.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.AP1={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewLambs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.APZ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewCows.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.ARJ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeighingToday.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARK={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeighingTodayLbs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQI={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBirthWeights.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQJ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBirthWeightsLbs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARL={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeightDevelopment.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARM={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeightDevelopmentLbs.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQM={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalvingXL.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQA={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalLoss.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AEm={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRegistrations.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AP4={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconRegistrations.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.AMo={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA15_LinkNAIS_ID_Manual.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AQT={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEartagCow.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.Awd={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconEartagCalf.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.Av_={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBirthDate.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AEi={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconMaleOrFemale.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.AD_={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBirthSingle.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[34,40],FrameDelay:0,_this:
null}};C.Av$={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBirthMultiples.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[42,40],FrameDelay:0,_this:
null}};C.AQP={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconDamList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[30,36],FrameDelay:0,_this:
null}};C.AQO={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCowsList.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[30,40],FrameDelay:0,_this:
null}};C.ARs={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRFIDEartagSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:3,FrameSize:[106,110],FrameDelay:0,_this:
null}};C.APX={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResHeaderIconNewAnimalLoss.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[50,40],FrameDelay:0,_this:
null}};C.AMp={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA16_LinkNAIS_ID_Scan.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.AMq={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResA17_RemoveTransponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[58,58],FrameDelay:0,_this:
null}};C.ACm={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResArrowsLeftRight.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[28,46],FrameDelay:0,_this:
null}};C.ARy={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconStack.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[32,25],FrameDelay:0,_this:
null}};C.AQN={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalvings.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ARq={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconOverlaySmallObservation.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[34,34],FrameDelay:0,_this:
null}};C.ARi={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconNewNoTransponder.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.AQw={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAgeRange.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AQH={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBarcodes.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[96,80],FrameDelay:0,_this:
null}};C.ArK={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconBarcodeScan.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[36,40],FrameDelay:0,_this:
null}};C.AQD={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAnimalPassport.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[28,40],FrameDelay:0,_this:
null}};C.ARz={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconTemperatureOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[46,40],FrameDelay:0,_this:
null}};C.AQ9={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconHistoryOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[59,40],FrameDelay:0,_this:
null}};C.ARv={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRemoveWatchOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[65,40],FrameDelay:0,_this:
null}};C.ARt={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRatingOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[76,40],FrameDelay:0,_this:
null}};C.ARu={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconRemoveAlarmOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[67,40],FrameDelay:0,_this:
null}};C.AQv={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconActionsOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[57,40],FrameDelay:0,_this:
null}};C.ARI={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeighingOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[54,40],FrameDelay:0,_this:
null}};C.AQr={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconActionChainOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[63,40],FrameDelay:0,_this:
null}};C.AQF={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconAssignTransponderOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[62,40],FrameDelay:0,_this:
null}};C.AQL={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconCalvingOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[58,40],FrameDelay:0,_this:
null}};C.ARH={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconWeighingLbsOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[54,40],FrameDelay:0,_this:
null}};C.ARB={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconToggleWatchOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[65,40],FrameDelay:0,_this:
null}};C.ARA={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconToggleAlarmOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[66,40],FrameDelay:0,_this:
null}};C.ARb={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLinkIDOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[63,40],FrameDelay:0,_this:
null}};C.ARc={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconLinkID_ScanOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[70,40],FrameDelay:0,_this:
null}};C.AQu={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/ResIconActionsLbsOnOk.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[57,40],FrameDelay:0,_this:
null}};
C._Init=function(){};C._ReInit=function(){};C.DJ=function(D){var B;if((B=C.ANx[0].
_this)&&(B._cycle!=D))B._Done(C.ANx[0]._this=null);if((B=C.ARd[0]._this)&&(B._cycle
!=D))B._Done(C.ARd[0]._this=null);if((B=C.ARx[0]._this)&&(B._cycle!=D))B._Done(C.
ARx[0]._this=null);if((B=C.ArQ[0]._this)&&(B._cycle!=D))B._Done(C.ArQ[0]._this=null
);if((B=C.AEl[0]._this)&&(B._cycle!=D))B._Done(C.AEl[0]._this=null);if((B=C.ARe[
0]._this)&&(B._cycle!=D))B._Done(C.ARe[0]._this=null);if((B=C.AjR[0]._this)&&(B.
_cycle!=D))B._Done(C.AjR[0]._this=null);if((B=C.Oa[0]._this)&&(B._cycle!=D))B._Done(
C.Oa[0]._this=null);if((B=C.Awg[0]._this)&&(B._cycle!=D))B._Done(C.Awg[0]._this=
null);if((B=C.Awi[0]._this)&&(B._cycle!=D))B._Done(C.Awi[0]._this=null);if((B=C.
ANw[0]._this)&&(B._cycle!=D))B._Done(C.ANw[0]._this=null);if((B=C.AD$[0]._this)&&(
B._cycle!=D))B._Done(C.AD$[0]._this=null);if((B=C.AeW[0]._this)&&(B._cycle!=D))B.
_Done(C.AeW[0]._this=null);if((B=C.AQx[0]._this)&&(B._cycle!=D))B._Done(C.AQx[0].
_this=null);if((B=C.AEg[0]._this)&&(B._cycle!=D))B._Done(C.AEg[0]._this=null);if((
B=C.ARD[0]._this)&&(B._cycle!=D))B._Done(C.ARD[0]._this=null);if((B=C.AQR[0]._this
)&&(B._cycle!=D))B._Done(C.AQR[0]._this=null);if((B=C.Ars[0]._this)&&(B._cycle!=
D))B._Done(C.Ars[0]._this=null);if((B=C.ASo[0]._this)&&(B._cycle!=D))B._Done(C.ASo[
0]._this=null);if((B=C.Ob[0]._this)&&(B._cycle!=D))B._Done(C.Ob[0]._this=null);if((
B=C.ARE[0]._this)&&(B._cycle!=D))B._Done(C.ARE[0]._this=null);if((B=C.ARF[0]._this
)&&(B._cycle!=D))B._Done(C.ARF[0]._this=null);if((B=C.Su[0]._this)&&(B._cycle!=D
))B._Done(C.Su[0]._this=null);if((B=C.T9[0]._this)&&(B._cycle!=D))B._Done(C.T9[0
]._this=null);if((B=C.AeT[0]._this)&&(B._cycle!=D))B._Done(C.AeT[0]._this=null);
if((B=C.ARo[0]._this)&&(B._cycle!=D))B._Done(C.ARo[0]._this=null);if((B=C.ARp[0].
_this)&&(B._cycle!=D))B._Done(C.ARp[0]._this=null);if((B=C.AMs[0]._this)&&(B._cycle
!=D))B._Done(C.AMs[0]._this=null);if((B=C.AMr[0]._this)&&(B._cycle!=D))B._Done(C.
AMr[0]._this=null);if((B=C.AMt[0]._this)&&(B._cycle!=D))B._Done(C.AMt[0]._this=null
);if((B=C.AMu[0]._this)&&(B._cycle!=D))B._Done(C.AMu[0]._this=null);if((B=C.AMv[
0]._this)&&(B._cycle!=D))B._Done(C.AMv[0]._this=null);if((B=C.AMx[0]._this)&&(B.
_cycle!=D))B._Done(C.AMx[0]._this=null);if((B=C.AMy[0]._this)&&(B._cycle!=D))B._Done(
C.AMy[0]._this=null);if((B=C.AD8[0]._this)&&(B._cycle!=D))B._Done(C.AD8[0]._this=
null);if((B=C.ARG[0]._this)&&(B._cycle!=D))B._Done(C.ARG[0]._this=null);if((B=C.
AQt[0]._this)&&(B._cycle!=D))B._Done(C.AQt[0]._this=null);if((B=C.E6[0]._this)&&(
B._cycle!=D))B._Done(C.E6[0]._this=null);if((B=C.ANZ[0]._this)&&(B._cycle!=D))B.
_Done(C.ANZ[0]._this=null);if((B=C.Arh[0]._this)&&(B._cycle!=D))B._Done(C.Arh[0].
_this=null);if((B=C.AC9[0]._this)&&(B._cycle!=D))B._Done(C.AC9[0]._this=null);if((
B=C.AMA[0]._this)&&(B._cycle!=D))B._Done(C.AMA[0]._this=null);if((B=C.AMz[0]._this
)&&(B._cycle!=D))B._Done(C.AMz[0]._this=null);if((B=C.AeX[0]._this)&&(B._cycle!=
D))B._Done(C.AeX[0]._this=null);if((B=C.AeU[0]._this)&&(B._cycle!=D))B._Done(C.AeU[
0]._this=null);if((B=C.AQ5[0]._this)&&(B._cycle!=D))B._Done(C.AQ5[0]._this=null);
if((B=C.ARC[0]._this)&&(B._cycle!=D))B._Done(C.ARC[0]._this=null);if((B=C.AEj[0].
_this)&&(B._cycle!=D))B._Done(C.AEj[0]._this=null);if((B=C.Awh[0]._this)&&(B._cycle
!=D))B._Done(C.Awh[0]._this=null);if((B=C.AMw[0]._this)&&(B._cycle!=D))B._Done(C.
AMw[0]._this=null);if((B=C.Awc[0]._this)&&(B._cycle!=D))B._Done(C.Awc[0]._this=null
);if((B=C.AQG[0]._this)&&(B._cycle!=D))B._Done(C.AQG[0]._this=null);if((B=C.AEk[
0]._this)&&(B._cycle!=D))B._Done(C.AEk[0]._this=null);if((B=C.AEc[0]._this)&&(B.
_cycle!=D))B._Done(C.AEc[0]._this=null);if((B=C.AMj[0]._this)&&(B._cycle!=D))B._Done(
C.AMj[0]._this=null);if((B=C.Ahr[0]._this)&&(B._cycle!=D))B._Done(C.Ahr[0]._this=
null);if((B=C.AEe[0]._this)&&(B._cycle!=D))B._Done(C.AEe[0]._this=null);if((B=C.
Awb[0]._this)&&(B._cycle!=D))B._Done(C.Awb[0]._this=null);if((B=C.AEa[0]._this)&&(
B._cycle!=D))B._Done(C.AEa[0]._this=null);if((B=C.ARh[0]._this)&&(B._cycle!=D))B.
_Done(C.ARh[0]._this=null);if((B=C.ArR[0]._this)&&(B._cycle!=D))B._Done(C.ArR[0].
_this=null);if((B=C.Akg[0]._this)&&(B._cycle!=D))B._Done(C.Akg[0]._this=null);if((
B=C.AEo[0]._this)&&(B._cycle!=D))B._Done(C.AEo[0]._this=null);if((B=C.AEp[0]._this
)&&(B._cycle!=D))B._Done(C.AEp[0]._this=null);if((B=C.AEh[0]._this)&&(B._cycle!=
D))B._Done(C.AEh[0]._this=null);if((B=C.Ku[0]._this)&&(B._cycle!=D))B._Done(C.Ku[
0]._this=null);if((B=C.AQy[0]._this)&&(B._cycle!=D))B._Done(C.AQy[0]._this=null);
if((B=C.ANX[0]._this)&&(B._cycle!=D))B._Done(C.ANX[0]._this=null);if((B=C.ANq[0].
_this)&&(B._cycle!=D))B._Done(C.ANq[0]._this=null);if((B=C.AjQ[0]._this)&&(B._cycle
!=D))B._Done(C.AjQ[0]._this=null);if((B=C.AD[0]._this)&&(B._cycle!=D))B._Done(C.
AD[0]._this=null);if((B=C.Options[0]._this)&&(B._cycle!=D))B._Done(C.Options[0].
_this=null);if((B=C.AQ$[0]._this)&&(B._cycle!=D))B._Done(C.AQ$[0]._this=null);if((
B=C.ANr[0]._this)&&(B._cycle!=D))B._Done(C.ANr[0]._this=null);if((B=C.Edit[0]._this
)&&(B._cycle!=D))B._Done(C.Edit[0]._this=null);if((B=C.AcA[0]._this)&&(B._cycle!=
D))B._Done(C.AcA[0]._this=null);if((B=C.AQz[0]._this)&&(B._cycle!=D))B._Done(C.AQz[
0]._this=null);if((B=C.AQE[0]._this)&&(B._cycle!=D))B._Done(C.AQE[0]._this=null);
if((B=C.ACo[0]._this)&&(B._cycle!=D))B._Done(C.ACo[0]._this=null);if((B=C.ADP[0].
_this)&&(B._cycle!=D))B._Done(C.ADP[0]._this=null);if((B=C.ADO[0]._this)&&(B._cycle
!=D))B._Done(C.ADO[0]._this=null);if((B=C.ADQ[0]._this)&&(B._cycle!=D))B._Done(C.
ADQ[0]._this=null);if((B=C.APV[0]._this)&&(B._cycle!=D))B._Done(C.APV[0]._this=null
);if((B=C.AQ2[0]._this)&&(B._cycle!=D))B._Done(C.AQ2[0]._this=null);if((B=C.APW[
0]._this)&&(B._cycle!=D))B._Done(C.APW[0]._this=null);if((B=C.YQ[0]._this)&&(B._cycle
!=D))B._Done(C.YQ[0]._this=null);if((B=C.ArT[0]._this)&&(B._cycle!=D))B._Done(C.
ArT[0]._this=null);if((B=C.ArL[0]._this)&&(B._cycle!=D))B._Done(C.ArL[0]._this=null
);if((B=C.AMk[0]._this)&&(B._cycle!=D))B._Done(C.AMk[0]._this=null);if((B=C.Aki[
0]._this)&&(B._cycle!=D))B._Done(C.Aki[0]._this=null);if((B=C.ARl[0]._this)&&(B.
_cycle!=D))B._Done(C.ARl[0]._this=null);if((B=C.ARm[0]._this)&&(B._cycle!=D))B._Done(
C.ARm[0]._this=null);if((B=C.AP3[0]._this)&&(B._cycle!=D))B._Done(C.AP3[0]._this=
null);if((B=C.AMl[0]._this)&&(B._cycle!=D))B._Done(C.AMl[0]._this=null);if((B=C.
AQ7[0]._this)&&(B._cycle!=D))B._Done(C.AQ7[0]._this=null);if((B=C.AeV[0]._this)&&(
B._cycle!=D))B._Done(C.AeV[0]._this=null);if((B=C.ARj[0]._this)&&(B._cycle!=D))B.
_Done(C.ARj[0]._this=null);if((B=C.Av9[0]._this)&&(B._cycle!=D))B._Done(C.Av9[0].
_this=null);if((B=C.ARk[0]._this)&&(B._cycle!=D))B._Done(C.ARk[0]._this=null);if((
B=C.AP2[0]._this)&&(B._cycle!=D))B._Done(C.AP2[0]._this=null);if((B=C.Ant[0]._this
)&&(B._cycle!=D))B._Done(C.Ant[0]._this=null);if((B=C.AEn[0]._this)&&(B._cycle!=
D))B._Done(C.AEn[0]._this=null);if((B=C.Ans[0]._this)&&(B._cycle!=D))B._Done(C.Ans[
0]._this=null);if((B=C.ARa[0]._this)&&(B._cycle!=D))B._Done(C.ARa[0]._this=null);
if((B=C.Awf[0]._this)&&(B._cycle!=D))B._Done(C.Awf[0]._this=null);if((B=C.AMm[0].
_this)&&(B._cycle!=D))B._Done(C.AMm[0]._this=null);if((B=C.Awj[0]._this)&&(B._cycle
!=D))B._Done(C.Awj[0]._this=null);if((B=C.AEd[0]._this)&&(B._cycle!=D))B._Done(C.
AEd[0]._this=null);if((B=C.ARw[0]._this)&&(B._cycle!=D))B._Done(C.ARw[0]._this=null
);if((B=C.AQ_[0]._this)&&(B._cycle!=D))B._Done(C.AQ_[0]._this=null);if((B=C.AQU[
0]._this)&&(B._cycle!=D))B._Done(C.AQU[0]._this=null);if((B=C.AQs[0]._this)&&(B.
_cycle!=D))B._Done(C.AQs[0]._this=null);if((B=C.AQ6[0]._this)&&(B._cycle!=D))B._Done(
C.AQ6[0]._this=null);if((B=C.AQ8[0]._this)&&(B._cycle!=D))B._Done(C.AQ8[0]._this=
null);if((B=C.ARO[0]._this)&&(B._cycle!=D))B._Done(C.ARO[0]._this=null);if((B=C.
ARN[0]._this)&&(B._cycle!=D))B._Done(C.ARN[0]._this=null);if((B=C.AVT[0]._this)&&(
B._cycle!=D))B._Done(C.AVT[0]._this=null);if((B=C.AVV[0]._this)&&(B._cycle!=D))B.
_Done(C.AVV[0]._this=null);if((B=C.AVS[0]._this)&&(B._cycle!=D))B._Done(C.AVS[0].
_this=null);if((B=C.Aog[0]._this)&&(B._cycle!=D))B._Done(C.Aog[0]._this=null);if((
B=C.ARr[0]._this)&&(B._cycle!=D))B._Done(C.ARr[0]._this=null);if((B=C.AQZ[0]._this
)&&(B._cycle!=D))B._Done(C.AQZ[0]._this=null);if((B=C.AQW[0]._this)&&(B._cycle!=
D))B._Done(C.AQW[0]._this=null);if((B=C.AQX[0]._this)&&(B._cycle!=D))B._Done(C.AQX[
0]._this=null);if((B=C.AQV[0]._this)&&(B._cycle!=D))B._Done(C.AQV[0]._this=null);
if((B=C.AQY[0]._this)&&(B._cycle!=D))B._Done(C.AQY[0]._this=null);if((B=C.AQ0[0].
_this)&&(B._cycle!=D))B._Done(C.AQ0[0]._this=null);if((B=C.AEf[0]._this)&&(B._cycle
!=D))B._Done(C.AEf[0]._this=null);if((B=C.AQB[0]._this)&&(B._cycle!=D))B._Done(C.
AQB[0]._this=null);if((B=C.Gy[0]._this)&&(B._cycle!=D))B._Done(C.Gy[0]._this=null
);if((B=C.AQC[0]._this)&&(B._cycle!=D))B._Done(C.AQC[0]._this=null);if((B=C.AEb[
0]._this)&&(B._cycle!=D))B._Done(C.AEb[0]._this=null);if((B=C.AQ4[0]._this)&&(B.
_cycle!=D))B._Done(C.AQ4[0]._this=null);if((B=C.ARg[0]._this)&&(B._cycle!=D))B._Done(
C.ARg[0]._this=null);if((B=C.ARf[0]._this)&&(B._cycle!=D))B._Done(C.ARf[0]._this=
null);if((B=C.ARn[0]._this)&&(B._cycle!=D))B._Done(C.ARn[0]._this=null);if((B=C.
AQ3[0]._this)&&(B._cycle!=D))B._Done(C.AQ3[0]._this=null);if((B=C.AQS[0]._this)&&(
B._cycle!=D))B._Done(C.AQS[0]._this=null);if((B=C.ADN[0]._this)&&(B._cycle!=D))B.
_Done(C.ADN[0]._this=null);if((B=C.AMn[0]._this)&&(B._cycle!=D))B._Done(C.AMn[0].
_this=null);if((B=C.AQK[0]._this)&&(B._cycle!=D))B._Done(C.AQK[0]._this=null);if((
B=C.AP0[0]._this)&&(B._cycle!=D))B._Done(C.AP0[0]._this=null);if((B=C.APY[0]._this
)&&(B._cycle!=D))B._Done(C.APY[0]._this=null);if((B=C.AP1[0]._this)&&(B._cycle!=
D))B._Done(C.AP1[0]._this=null);if((B=C.APZ[0]._this)&&(B._cycle!=D))B._Done(C.APZ[
0]._this=null);if((B=C.ARJ[0]._this)&&(B._cycle!=D))B._Done(C.ARJ[0]._this=null);
if((B=C.ARK[0]._this)&&(B._cycle!=D))B._Done(C.ARK[0]._this=null);if((B=C.AQI[0].
_this)&&(B._cycle!=D))B._Done(C.AQI[0]._this=null);if((B=C.AQJ[0]._this)&&(B._cycle
!=D))B._Done(C.AQJ[0]._this=null);if((B=C.ARL[0]._this)&&(B._cycle!=D))B._Done(C.
ARL[0]._this=null);if((B=C.ARM[0]._this)&&(B._cycle!=D))B._Done(C.ARM[0]._this=null
);if((B=C.AQM[0]._this)&&(B._cycle!=D))B._Done(C.AQM[0]._this=null);if((B=C.AQA[
0]._this)&&(B._cycle!=D))B._Done(C.AQA[0]._this=null);if((B=C.AEm[0]._this)&&(B.
_cycle!=D))B._Done(C.AEm[0]._this=null);if((B=C.AP4[0]._this)&&(B._cycle!=D))B._Done(
C.AP4[0]._this=null);if((B=C.AMo[0]._this)&&(B._cycle!=D))B._Done(C.AMo[0]._this=
null);if((B=C.AQT[0]._this)&&(B._cycle!=D))B._Done(C.AQT[0]._this=null);if((B=C.
Awd[0]._this)&&(B._cycle!=D))B._Done(C.Awd[0]._this=null);if((B=C.Av_[0]._this)&&(
B._cycle!=D))B._Done(C.Av_[0]._this=null);if((B=C.AEi[0]._this)&&(B._cycle!=D))B.
_Done(C.AEi[0]._this=null);if((B=C.AD_[0]._this)&&(B._cycle!=D))B._Done(C.AD_[0].
_this=null);if((B=C.Av$[0]._this)&&(B._cycle!=D))B._Done(C.Av$[0]._this=null);if((
B=C.AQP[0]._this)&&(B._cycle!=D))B._Done(C.AQP[0]._this=null);if((B=C.AQO[0]._this
)&&(B._cycle!=D))B._Done(C.AQO[0]._this=null);if((B=C.ARs[0]._this)&&(B._cycle!=
D))B._Done(C.ARs[0]._this=null);if((B=C.APX[0]._this)&&(B._cycle!=D))B._Done(C.APX[
0]._this=null);if((B=C.AMp[0]._this)&&(B._cycle!=D))B._Done(C.AMp[0]._this=null);
if((B=C.AMq[0]._this)&&(B._cycle!=D))B._Done(C.AMq[0]._this=null);if((B=C.ACm[0].
_this)&&(B._cycle!=D))B._Done(C.ACm[0]._this=null);if((B=C.ARy[0]._this)&&(B._cycle
!=D))B._Done(C.ARy[0]._this=null);if((B=C.AQN[0]._this)&&(B._cycle!=D))B._Done(C.
AQN[0]._this=null);if((B=C.ARq[0]._this)&&(B._cycle!=D))B._Done(C.ARq[0]._this=null
);if((B=C.ARi[0]._this)&&(B._cycle!=D))B._Done(C.ARi[0]._this=null);if((B=C.AQw[
0]._this)&&(B._cycle!=D))B._Done(C.AQw[0]._this=null);if((B=C.AQH[0]._this)&&(B.
_cycle!=D))B._Done(C.AQH[0]._this=null);if((B=C.ArK[0]._this)&&(B._cycle!=D))B._Done(
C.ArK[0]._this=null);if((B=C.AQD[0]._this)&&(B._cycle!=D))B._Done(C.AQD[0]._this=
null);if((B=C.ARz[0]._this)&&(B._cycle!=D))B._Done(C.ARz[0]._this=null);if((B=C.
AQ9[0]._this)&&(B._cycle!=D))B._Done(C.AQ9[0]._this=null);if((B=C.ARv[0]._this)&&(
B._cycle!=D))B._Done(C.ARv[0]._this=null);if((B=C.ARt[0]._this)&&(B._cycle!=D))B.
_Done(C.ARt[0]._this=null);if((B=C.ARu[0]._this)&&(B._cycle!=D))B._Done(C.ARu[0].
_this=null);if((B=C.AQv[0]._this)&&(B._cycle!=D))B._Done(C.AQv[0]._this=null);if((
B=C.ARI[0]._this)&&(B._cycle!=D))B._Done(C.ARI[0]._this=null);if((B=C.AQr[0]._this
)&&(B._cycle!=D))B._Done(C.AQr[0]._this=null);if((B=C.AQF[0]._this)&&(B._cycle!=
D))B._Done(C.AQF[0]._this=null);if((B=C.AQL[0]._this)&&(B._cycle!=D))B._Done(C.AQL[
0]._this=null);if((B=C.ARH[0]._this)&&(B._cycle!=D))B._Done(C.ARH[0]._this=null);
if((B=C.ARB[0]._this)&&(B._cycle!=D))B._Done(C.ARB[0]._this=null);if((B=C.ARA[0].
_this)&&(B._cycle!=D))B._Done(C.ARA[0]._this=null);if((B=C.ARb[0]._this)&&(B._cycle
!=D))B._Done(C.ARb[0]._this=null);if((B=C.ARc[0]._this)&&(B._cycle!=D))B._Done(C.
ARc[0]._this=null);if((B=C.AQu[0]._this)&&(B._cycle!=D))B._Done(C.AQu[0]._this=null
);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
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
);if(index.Device)throw new Error("The unit file 'Device.js' included twice!");index.
Device=(function(){var A=index;var C={};
var Cg="ERROR: Cannot add criterion, it is already in the list.";var BC="ERROR: BatteryChargeState is read only";
var E_="ERROR: UpdateChargeActive is read only";var Ht="ERROR: ScanState is read only.";
var I6="ERROR: MeasureState is read only.";var IB="ERROR: Temperature value is read only";
var Po="ERROR: UpdateDataTable called for Undefined data table.";var Qr="ERROR: UpdateDataTable called for unknown data table id=";
var Qs="ERROR: SyncState is read only.";var CK="ERROR: ScanTransponder is read only.";
var Fi="ERROR: Body weight value is read only";var LL="ERROR: Predicted temperature value is read only";
var Qt="ERROR: TransferProgress is read only";var Kc="ERROR: TransferTarget is read only";
var Ot="ERROR: unhandled assessment.";var Qu="Unhandled enum BodyTemperature: ";
var M1="AU";var RE="AT";var Vc="BE";var Aan="BA";var Xq="BG";var IC="CA";var Vd=
"CN";var Aao="TW";var Ve="HR";var Aap="CY";var Xr="CZ";var Aaq="DK";var Aar="EE";
var Vf="FI";var Xs="FR";var Pp="DE";var Aas="GR";var Ou="HU";var RF="IE";var Xt=
"IT";var Xu="JP";var Vg="LV";var Xv="LT";var Aat="LU";var Xw="MT";var Xx="NL";var
Ts="NO";var RG="PL";var Tt="PT";var Aau="RO";var Tu="RU";var Aav="SK";var AfW="SI";
var Aaw="ES";var Xy="SE";var Aax="CH";var Qv="TR";var Aif="UA";var KN="UK";var Ac_=
"US";var LM=".";var Aig="-";var AoH="ERROR: Unhandled mass unit: ";var NH=" ";var
Xz="Unhandled gender";var AoI="Unhandled animal type";var Aay="Unhandled Device::MassUnit.";
var AfX="Unhandled Device::AnimalListContent.";var Ac$="Avid";var Tv="Ordicam / IER SA";
var AoJ="Agrident";var AoK="Datamars";var AoL="Allflex";var AoM="Texas Instruments";
var AfY="Nedap";var Aly="Digital Angel";var AoN="null";var Aih="[ ";var NI=", ";
var Pq=" ]";var AoO="Unhandled language";var RH="Unhandled Device::AnimalListAction.";
var Alz="Temperature unit conversion not supported: ";var AoP="->";var AoQ="=";var
AfZ=">";var AoR="<";var Aaz="!=";var Af0="WARNING: Unhandled operator.";var HC="Unknown birth type";
var Af1="Unhandled country: ";var AlA="Unhandled Device::Action: ";var RI="ERROR: Cannot start transaction";
var Aii="ERROR: Table is null, cannot load row (";var Aij=")";var AlB="Table Id mismatch!";
var Aik="ERROR: Row index (";var AlC=") out of bounds [0,";var Af2="]";var AoS="ERROR: Table is full. Item limit: ";
var AoT="Device::ScanTransponder not set";var AoU="Unhandled TransponderType.";var
AlD="Unhandled ScanState.";var AoV="Could not load animal with transponder";var NJ=
"Birth type";var AoW="Time calving";var AyF="Perished";var AWT="Rating temp.";var
AWU="Location";var AWV=" mother";var AHX="Reason leaving";var AHY="Time alarm";var
Af3="Time first weighing";var AoX="Time control";var AWW="Time temp.";var AHZ="Time watch";
var AlE="Time weighing";var AH0="Assessment";var AH1="Time rating";var AWX="ERROR: Unhandled AnimalTable filter field:";
var AH2="Field ";var AWY="ERROR: Unhandled RatingTable filter field:";var AWZ="ERROR: Unhandled table ";
var AaA=" filter fields.";var AW0=" [";var AW1="WARNING: Unhandled filter criterion type.";
var AH3="0";var AtA="No table specified";var AH4="Invalid animal id generation method: ";
var AH5="Unhandled AnimalIdGenerationMethod: ";var AyG="Invalid gender: ";var AH6=
"Invalid ear tag number assignment mode: ";var AyH=";";var AW2="Invalid animal creation error code: ";
var AW3="Invalid EartagNrAssignmentMode: ";var AW4="Unsupported exponent: ";var AW5=
"Unknown whereabouts type: ";var AH7="Unhandled Gender: ";var AW6="Unhandled AnimalIdAutoGenerationMethod: ";
var M2="\n";var AyI="\n\n";var AW7="Bootloader:\nV\xA0";var AW8="Middleware:\nV\xA0";
var AW9="GUI:\nV\xA0";var AW_="Mainboard: ";var AW$="Torchboard: ";var AXa="Operator not supported.";
var AH8="Unhandled Device::TransponderAssignmentIdChangeMethod: ";var AH9="Unhandled mass deregistration criterion: ";
var AH_="Could not load animal with naisId";var AtB="Unhandled enum value ";var AyJ=
"UNDEFINED";var AXb="Boot";var AXc="Charge";var AH$="ChargeWarning";var AXd="ControlledPowerOff";
var AIa="DeviceMain";var AIb="DeviceService";var AIc="DeviceInfo";var AXe="DeviceDataManagement";
var AId="DeviceAnimalDataMenu";var AXf="DeviceDeviceDataMenu";var AXg="DeviceCheck";
var Qw="Home";var Vh="Settings";var AXh="DateTimeSettings";var AXi="UnitsSettings";
var AXj="DataAcquisitionSettings";var AXk="RegistrationAutomaticSettings";var AXl=
"RegistrationPresettingsSettings";var AXm="TransponderAssignmentSettings";var AXn=
"TransponderUnlinkSettings";var Ail="TemperatureSettings";var AIe="WeightGainSettings";
var AXo="DeviceSettings";var AXp="RegistrationSettings";var AIf="InitializationSettings";
var AIg="PremisesSettings";var AtC="Sleep";var Pr="Sync";var AXq="EditAnimalData";
var AXr="EditAnimalDataNaisId";var AXs="AnimalList";var AtD="AnimalListFilter";var
AXt="AlarmListFilter";var AXu="WatchListFilter";var AXv="AnimalActionActions";var
AXw="AnimalActionTemperature";var AXx="TemperatureMeasurement";var AXy="AnimalActionWeighing";
var AtE="AnimalActionRate";var AXz="AnimalActionUnregister";var AXA="AnimalActionPerished";
var AXB="AnimalActionNewBornCare";var AXC="AlarmList";var AXD="ControlMeasure";var
AXE="ControlList";var AXF="RangeTest";var AXG="ListsMain";var AXH="ListsIdManagement";
var AXI="WatchList";var AIh="EvaluationMenuMain";var AlF="EvaluationMenuWeights";
var AXJ="EvaluationLosses";var AXK="EvaluationRatings";var AXL="EvaluationTemperatures";
var AyK="EvaluationWeights";var AlG="EvaluationWeightsRecent";var AlH="EvaluationBirthWeights";
var AyL="AnimalEvaluationFilter";var AoY="NewMenu";var Aim="NewAnimals";var AXM=
"NewAnimalManualData";var AIi="MassRecording";var AyM="NewAnimalTransponderData";
var AIj="NewAnimalLoss";var Af4="AutoActionScanScreen";var AIk="ManualActionScanScreen";
var AaB="SetTransponderScreen";var AlI="SetSaveTransponderScreen";var AoZ="NewAnimalSetTransponderScreen";
var AXN="NewAnimalsSetTransponderScreen";var AXO="NewAnimalCalvingDataScreen";var
AXP="WeightListScreen";var AXQ="AnimalSingleInfoScreen";var AXR="AnimalMultiInfoScreen";
var Ao0="AnimalRegistrationDetails";var AIl="FreshCowListScreen";var AIm="FreshCowListFilterScreen";
var AXS="DryCowListScreen";var AXT="DryCowListFilterScreen";var AXU="NoTransponderListScreen";
var AXV="NoTransponderListFilterScreen";var AXW="YoungNoTransponderListScreen";var
AXX="YoungNoTransponderListFilterScreen";var AXY="NoNaisIdListScreen";var AXZ="NoNaisIdListFilterScreen";
var AX0="RegistrationsListScreen";var AX1="RegistrationsListFilterScreen";var AX2=
"ActionListScreen";var AyN="ActionListFilterScreen";var AIn="UpdateScreen";var AIo=
"MotherScanScreen";var AIp="SetSaveNaisIdScreen";var AIq="PurchasedAnimalsList";
var AIr="TextInput";var AIs="AnimalActions";var AX3="Unhandled display mode: ";var
AX4="None";var AX5="Actions Settings";var AX6="Auto Action";var AX7="Menu Item Settings";
var AX8="Rating Type";var AX9="Weighing settings";var AyO="Options";var AIt="AnimalSearch";
var AX_="AnimalSearchUnfiltered";var AIu="AnimalSearchDriedOff";var Ain="MeasurementReady";
var Vi="AnimalMultiInfoMenu";var AX$="MassRecordingDefaults";var AaC="MassRecordingFields";
var AYa="MassRecordingMenu";var AYb="BirthRegistrationsListMenu";var AlJ="PurchasedAnimalsListMenu";
var Af5="Unhandled overlay menu: ";var Ada="Error";var Ao1="Idle";var AYc="IdScanned";
var Ps="NotFound";var AIv="Progress";var AIw="Unhandled scan state: ";var AYd="Prediction";
var AIx="Ready";var AIy="Unhandled measure state: ";var AIz="Unhandled temperature unit: ";
var AYe="Unhandled species: ";var AYf="Bosanski";var AYg="\u0411\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438";
var AYh="\u6B63\u9AD4\u5B57/\u7E41\u9AD4\u5B57";var AYi="Hrvatski";var AYj="\u010Ce\u0161tina";
var AYk="Dansk";var AYl="English";var AIA="Nederlands";var AYm="Eesti";var AIB="Suomalainen";
var AIC="Fran\xE7ais";var AyP="Deutsch";var AYn="\u0395\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC";
var AYo="Magyar";var AYp="Italiano";var AYq="\u65E5\u672C\u8A9E";var AYr="Latvie\u0161u";
var AYs="Lietuvi\u0161kas";var AYt="Norsk";var AYu="Polski";var Ao2="Portugu\xEAs";
var AtF="Rom\xE2n\u0103";var AID="\u0420\u0443\u0441\u0441\u043A\u0438\u0439";var
AYv="Sloven\u0161\u010Dina";var AYw="Espa\xF1ol";var AYx="Svenska";var AYy="T\xFCrk\xE7e";
var AYz="\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0438\u0439";var
AIE="Unhandled language: ";var AYA="BS";var AYB="ZH";var AYC="CS";var AYD="DA";var
AYE="EN";var AYF="ET";var AYG="EL";var AYH="JA";var AIF="SL";var AYI="SV";var AYJ=
"Unhandled gender: ";var AYK="Unhandled birth type: ";var AIG="Exporting";var AIH=
"ImportFinish";var AII="ImportStart";var AIJ="Importing";var AyQ="Init";var AyR=
"Unhandled sync state: ";var AyS="Unhandled rating attribute: ";var AYL="Unhandled assessment: ";
var AtG="Illegal boolean value: ";var AIK="Unhandled popup ID:";var AIL="Unknown";
var AYM="Severe Error";var AYN="ErrorsDeviceDriverCheck";var AYO="Enter Sleep";var
AYP="About";var AYQ="InfoSoftwareVersions";var AYR="InfoHardwareVersions";var AYS=
"InfoSerial";var AYT="ShutDown";var AYU="SuccessDataSync";var AYV="SuccessResetFactory";
var AYW="SuccessResetSettings";var AYX="SuccessResetAnimalData";var AyT="SuccessCreateBackup";
var AYY="SuccessRestoreBackup";var AYZ="CreateBackupInProgress";var AyU="RestoreBackupInProgress";
var AtH="FailedCreateBackup";var Vj="FailedRestoreBackup";var AtI="TechnicalDetails";
var AY0="WarningDataSync";var AY1="WarningFactory";var AY2="WarningResetAnimalData";
var AIM="WarningResetDeviceData";var AY3="WarningRestart";var AIN="WarningAutoAction";
var AY4="WarningAutoActionNotApplicable";var AY5="WarningNoMenuItem";var AtJ="WarningEnterDemoMode";
var AY6="NoAnimalsRegistered";var AY7="MaxNumAnimalsReached";var AIO="MaxNumRatingsReached";
var AY8="MaxNumCalfDeregistrationsReached";var AY9="MissingTransponder";var AY_=
"EarTagNumberTooShort";var AY$="NoValidCountryCode";var Adb="WarningOutdatedAnimalWeight";
var AZa="WarningOutdatedAnimalWeights";var AZb="WarningWeightEvaluationSingular";
var AZc="WarningWeightEvaluationPlural";var AZd="ScanError";var AIP="ScanNotFound";
var AZe="ScannedAnimalNotFound";var AZf="ScannedTransponderNotFound";var AZg="ScannedNaisIdNotFound";
var AZh="AnimalNotFound";var AZi="SuccessUnregister";var AZj="SuccessUnregisterPerished";
var AIQ="SuccessCreationNewAnimal";var AZk="SuccessCreationNewAnimals";var AZl="AnimalCreationInProgress";
var AZm="EvaluationInProgress";var AIR="DataSyncInProgress";var AIS="AddedToAlarm";
var AZn="RemovedFromAlarm";var AZo="AddedToWatch";var AZp="RemovedFromWatch";var
AZq="AddedToDryOff";var RJ="RemovedFromDryOff";var AtK="AnimalIdAlreadyExists";var
AIT="AnimalIdAlreadyExistsContinuable";var AIU="MissingAnimalId";var Ao3="MissingAnimalIdMother";
var Ao4="MissingEartagNumber";var AyV="MissingTransponderId";var AZr="TransponderAlreadyRegistered";
var AIV="TransponderAlreadyRegisteredContinuable";var AZs="TransponderAlreadyRegisteredCapturable";
var AZt="HelpAnimalInfoRating";var AZu="WarningReassignTransponder";var AZv="CannotReassignNaisId";
var AZw="WarningResetToDefaultValue";var AZx="WarningResetThresholds";var AZy="WarningResetTempThresholds";
var AZz="UpdateFirmware";var AZA="UpdateFirmwareBatteryLow";var AZB="ConfirmFirmwareUpdated";
var AZC="ConfirmBootloaderUpdated";var AZD="QuestionAddAnotherCalfMultiples";var
AZE="RemovedAllBirthNoticesPending";var AZF="RemovedAllPurchasedNoticePending";var
AZG="RemovedFromBirthNoticePending";var AZH="RemovedFromPurchasedNoticePending";
var AZI="SuccessClearAnimalLoss";var Ao5="RemovedAnimalBirth";var AIW="RemovedAnimalPurchased";
var AZJ="WarningNoActionsForAnimalLoss";var AIX="SuccessLinkTransponder";var AIY=
"SuccessChangeTransponder";var Adc="SuccessUnlinkTransponder";var AIZ="SuccessLinkNaisId";
var AZK="WarningDataExportHitBirthFailed";var AI0="SuccessDataExportHitBirth";var
AZL="SuccessDataExportHitBirthDownload";var AyW="SuccessDataExportHitBirthResetAdvice";
var AZM="WarningDataExportPurchasedFailed";var AZN="SuccessDataExportPurchased";
var AyX="SuccessDataExportPurchasedDownload";var AZO="WarningDataExportLeavingsFailed";
var AZP="SuccessDataExportLeavings";var AZQ="SuccessDataExportLeavingsDownload";
var AI1="WarningDataExportDeliveryNoteFailed";var Ao6="SuccessDataExportDeliveryNote";
var AI2="SuccessDataExportDeliveryNoteDownload";var AZR="SuccessDataExportPurchasedResetAdvice";
var AI3="WarningDataExportAnimalsFailed";var AI4="SuccessDataExportAnimalsRatings";
var AlK="SuccessDataExportAnimalsDownload";var AZS="WarningNoPremisesID";var Ao7=
"WarningNoPremisesCountry";var AZT="WarningNoFlashDrivePresent";var AI5="WarningNoBackupPathPresent";
var AI6="WarningNoBackupFilePresent";var AZU="DemoFunctionNotAvailable";var AZV=
"WarningImpreciseTimeSetting";var AI7="ConfirmationRestoreBackup";var AZW="ConfirmationMassDeregistration";
var AZX="SuccessMassDeregistration";var AZY="WarningParsedDateInFutureInvalid";var
AZZ="WarningParsingDateFailed";var AZ0="WarningParsingNaisIdFailed";var AZ1="WarningParsingShortNaisIdWithoutPremisesId";
var AZ2="DataExportInProgress";var AZ3="BarcodeScannerConnectedSwitchScreen";var
AZ4="BarcodeScannerDisconnectedSwitchScreen";var AZ5="AnimalId";var AZ6="FarmId";
var AZ7="GroupId";var AZ8="PersonId";var AZ9="Unhandled transponder type: ";var AI8=
"FDX";var AaD="HDX";var AZ_="HDX (Urban)";var AyY="Unhandled transponder protocol: ";
var AZ$="Illegal RatingMode: ";var A0a="Unhandled mass unit: ";var A0b="Max array size is 10";
var AI9="Index out of bounds";var A0c="ERROR: Received more integers than expected!";
var AI_="Unhandled double scan action :";var AtL="Illegal WeightRecordingMode: ";
var AtM="Illegal WeightRecordingScope: ";var AtN="AnimalDataGenderType";var AtO=
"AnimalDataShortNaisId";var AyZ="Rating";var Ao8="Temperature";var A0d="Weight";
var A0e="Alarm infos";var A0f="Control infos";var A0g="Watch infos";var A0h="Fresh cow infos";
var A0i="No transponder infos";var A0j="Dry cow info";var A0k="No nais id infos";
var A0l="Birth registrations infos";var A0m="Purchased registrations infos";var A0n=
"Young no transponder infos";var A0o="Unhandled animal list content:";var A0p="Illegal AutoRegistrationMode: ";
var A0q="Illegal FactoryResetScope: ";var AI$="??";var Ay0="Illegal EaseOfDelivery: ";
var A0r="Illegal Whereabouts: ";var Ay1="Illegal breed: ";var Ay2="Unisex";var A0s=
"Illegal animalIdGenerationMethod: ";var A0t="Ascending";var A0u="Descending";var
AJa="Illegal directionOfCountingName: ";var AJb="Unhandled direction of counting: ";
var AtP="Unhandled German state: ";var A0v="SH";var A0w="HH";var A0x="NI";var A0y=
"HB";var A0z="NW";var A0A="HE";var AJc="RP";var A0B="BW";var A0C="BY";var A0D="BB";
var A0E="MV";var A0F="SN";var A0G="ST";var A0H="TH";var AJd="One Range Male Female";
var A0I="Two Ranges Male Female";var Ao9="Illegal EartagAssignmentMode: ";var A0J=
"Unhandled code set value ";var AJe="Implement in derived class";var AtQ="Illegal HIT-Code: ";
var Ay3="Illegal ReasonOfLeaving: ";var AtR="Illegal code: ";var A0K="Undefined";
var A0L="Illegal DeviceComponent: ";var A0M="Unhandled Device::MotherSelectionFilterMode: ";
var AJf="Illegal Device::TimespanDays: ";var AJg="Not connected";var AlL="Host";
var A0N="Device";var A0O="Device CDC";var A0P="Host MSC";var A0Q="Host HID";var Ay4=
"Host CDC";var AtS="Illegal animalIdAutoGenerationMethod: ";var AJh="Unhandled month: ";
var AJi="Illegal transponderAssignmentIdChangeMethod: ";var A0R="Unhandled animal table field: ";
var A0S="Unhandled list view scope: ";var A0T="1 ";var AJj="100 ";var AJk="10 ";
var A0U="Unhandled weight value precision: ";
C.Action={UNDEFINED:0,TempMeasurement:1,Rating:2,Alarm:4,Watch:8,History:16,AnimalLoss:
32,Unregister:64,Edit:128,Weighing:256,FirstFeeding:512,LinkTransponder:1024,AutoActions:
2048,Calving:4096,DryOff:8192,LinkNaisId:16384,ClearBirthNoticePending:32768,DeleteAnimal:
65536,ScanNaisId:131072,UnlinkTransponder:262144,ClearPurchaseNoticePending:524288
};C.AnimalTableFields={Id:0,VisualId:1,GroupId:2,LocationId:3,DateOfBirth:4,LastTemperature:
5,BirthType:6,Gender:7,IsAlarm:8,IsControl:9,IsRegistered:10,IsFever:11,IsWatch:
12,WorstAssessment:13,AnimalType:14,TimestampAlarm:15,TimestampExpirationFeverAlarm:
16,LastRatingTemperature:17,LastBodyWeight:18,TimestampLastWeighing:19,TimestampLastControl:
20,TimestampLastWatch:21,TransponderId:22,FirstBodyWeight:23,TimestampFirstWeighing:
24,FirstBodyWeightId:25,NaisId:26,IsPerished:27,DateOfLastCalving:28,LactationNumber:
29,TimestampLastTemperature:30,TimestampLastAssessment:31,Breed:32,EaseOfDelivery:
33,WhereAbouts:34,NaisIdMother:35,ReasonOfLeaving:36,IsRegistrationNoticePending:
37,IsDry:38};C.Assessment={None:0,Red:1,Yellow:2,Green:3,Blue:4,Gray:5};C.Filter={
B$:null,Ca:null,CY:function(AI){if(!AI)return;var Aw=this.B$;while(!!Aw){if(Aw===
AI)throw new Error(Cg);Aw=Aw.Ai;}AI.AJ=this.Ca;if(!!this.Ca)this.Ca.Ai=AI;this.Ca=
AI;if(!this.B$)this.B$=AI;},APq:function(){return this.B$;},APv:function(BcZ){if(
!!BcZ)return BcZ.Ai;return null;},DN:function(AJN,Ed){var Aw=this.B$;while(!!Aw){
if(Aw.EC===AJN){if(Ed===1)return Aw;else if(Aw.Operator===Ed)return Aw;}Aw=Aw.Ai;
}return null;},NE:function(AI){var Aw=this.B$;while(!!Aw){if(Aw===AI){if(!!Aw.AJ
)Aw.AJ.Ai=Aw.Ai;if(!!Aw.Ai)Aw.Ai.AJ=Aw.AJ;if(this.B$===Aw)this.B$=Aw.Ai;if(this.
Ca===Aw)this.Ca=Aw.AJ;Aw.Ai=null;Aw.AJ=null;return;}Aw=Aw.Ai;}},Fc:function(){var
Be=A._NewObject(C.Filter,0);var Aw=this.B$;while(!!Aw){Be.CY(Aw.AbI());Aw=Aw.Ai;
}return Be;},_Init:function(aArg){this.__proto__=C.Filter;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.B$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ca)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Device::Filter"};C.FilterCriterion={Ai:null,AJ:null,EC:-1,Operator:
1,YZ:false,AbI:function(){return null;},Fc:function(AI){if(!AI)return;this.EC=AI.
EC;this.Operator=AI.Operator;this.YZ=AI.YZ;},_Init:function(aArg){this.__proto__=
C.FilterCriterion;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D
))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::FilterCriterion"
};C.Int32FilterCriterion={A4:0,AbI:function(){var Aw=A._NewObject(C.Int32FilterCriterion
,0);Aw.Fc(this);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Aw=(C.Int32FilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:
function(A5,Ed,A8,Qz){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YZ=Qz;return this;
},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.
Int32FilterCriterion;},_className:"Device::Int32FilterCriterion"};C.DeviceClass={
AEW:0,AEV:0,Awz:0,O$:0,Pa:null,SX:null,Rh:null,Tk:null,Sj:null,Qm:null,EI:null,Am:
null,Bt:null,AgV:null,Aod:null,PN:null,Avd:A.jV,AutoActions:A.jV,ACj:A.jV,AHu:A.
jV,AHv:A.jV,Ah5:A.jV,AHR:A.jV,AHS:A.jV,ACk:A.jV,AHQ:A.jV,AHV:A.jV,ACc:A.jV,ACd:A.
jV,ASW:A.jV,AS1:A.jV,AWQ:A.jV,Abr:100,LI:0,ANH:75,Ac4:3600,AU1:0,A3:5,AF:0,K9:50000
,PH:0,AGM:0,Aea:0,ArJ:0,ArI:0,ASJ:1,ASI:1,Akf:0,ASK:1,Ayq:0,AfM:0,Arv:10,AVN:5,Awv:
60,Awt:0,BK:0,Aow:0,O5:1,WhereAbouts:0,Alr:0,Ayi:3,ADh:0,AgX:1,Acg:0,Aq6:0,AOG:11
,Breed:0,EartagNrAssignmentMode:0,AvD:0,ADa:0,AC$:0,Ir:5,ACb:2,Aq8:0,APi:2,AWB:0
,Ea:0,AMR:0,Kt:0,Gender:2,WeightRecordingScope:1,WeightRecordingMode:1,AnimalType:
0,MassUnit:0,AutoRegistrationMode:0,RatingMode:0,SyncState:0,OverlayMenu:0,TemperatureUnit:
0,Language:0,MeasureState:0,ScanState:0,Iq:3,IsRegistrationNoticePending:false,AU0:
false,ANA:false,Ae9:true,ASv:false,AqS:true,Arw:false,Anh:true,HJ:false,AWe:false
,Ani:false,AWz:false,Atu:false,AEU:false,Am5:false,UpdateActiveScreen:function(AK
){if(this.Iq===AK)return;this.Iq=AK;A.abo([this,this.AE8,this.Bb7],0);},ZG:function(
E){if(this.K&&this.K.ZG)return this.K.ZG.apply(this,arguments);else return C.DeviceClass.
BvX.apply(this,arguments);},BvX:function(E){},Bb7:function(Ar){this.ZG(Ar);},UpdateBatteryChargeState:
function(AK){if(this.Abr===AK)return;this.Abr=AK;A.abo([this,this.AwF,this.Ay$],
0);},Aw4:function(E){if(this.K&&this.K.Aw4)return this.K.Aw4.apply(this,arguments
);else return C.DeviceClass.Bv8.apply(this,arguments);},Bv8:function(E){A.ab5("%s"
,BC);},Ay$:function(Ar){this.Aw4(Ar);},UpdateChargeActive:function(AK){if(this.Am5===
AK)return;this.Am5=AK;A.abo([this,this.AwI,this.Aza],0);},AFD:function(E){if(this.
K&&this.K.AFD)return this.K.AFD.apply(this,arguments);else return C.DeviceClass.
Bwd.apply(this,arguments);},Bwd:function(E){A.ab5("%s",E_);},Aza:function(Ar){this.
AFD(Ar);},UpdateScanState:function(AK){var B;if(this.ScanState===AK)return;this.
ScanState=AK;A.abo([this,this.ATy,this.A1n],0);A._GetAutoObject(C.Helper).BCx(this
);},AsG:function(E){if(this.K&&this.K.AsG)return this.K.AsG.apply(this,arguments
);else return C.DeviceClass.BwW.apply(this,arguments);},BwW:function(E){A.ab5("%s"
,Ht);},A1n:function(Ar){this.AsG(Ar);},UpdateMeasureState:function(AK){if(this.MeasureState===
AK)return;this.MeasureState=AK;A.abo([this,this.AFe,this.AJx],0);},Axt:function(
E){if(this.K&&this.K.Axt)return this.K.Axt.apply(this,arguments);else return C.DeviceClass.
BwD.apply(this,arguments);},BwD:function(E){A.ab5("%s",I6);},AJx:function(Ar){this.
Axt(Ar);},UpdateTempValue:function(AK){if(this.LI===AK)return;this.LI=AK;A.abo([
this,this.AFi,this.AJz],0);},AxH:function(E){if(this.K&&this.K.AxH)return this.K.
AxH.apply(this,arguments);else return C.DeviceClass.Bw2.apply(this,arguments);},
Bw2:function(E){A.ab5("%s",IB);},AJz:function(Ar){this.AxH(Ar);},An4:function(E){
if(this.K&&this.K.An4)return this.K.An4.apply(this,arguments);else return C.DeviceClass.
Bwx.apply(this,arguments);},Bwx:function(E){},Bcn:function(Ar){this.An4(Ar);},AxI:
function(E){if(this.K&&this.K.AxI)return this.K.AxI.apply(this,arguments);else return C.
DeviceClass.Bw3.apply(this,arguments);},Bw3:function(E){},AtV:function(Ar){this.
AxI(Ar);},AFB:function(E){if(this.K&&this.K.AFB)return this.K.AFB.apply(this,arguments
);else return C.DeviceClass.Bwc.apply(this,arguments);},Bwc:function(E){},Bcd:function(
Ar){this.AFB(Ar);},AF8:function(E){if(this.K&&this.K.AF8)return this.K.AF8.apply(
this,arguments);else return C.DeviceClass.BwF.apply(this,arguments);},BwF:function(
E){},A1g:function(Ar){this.AF8(Ar);},UpdateMonitoring:function(AK){if(this.AEU===
AK)return;this.AEU=AK;A.abo([this,this.ATo,this.A1g],0);},UpdateDataTable:function(
Bc1){var B;switch(Bc1){case 0:A.pe([B=this.Am,B.AkJ],this);break;case 1:A.pe([B=
this.Bt,B.AkJ],this);break;case 3:A.pe([B=this.AgV,B.AkJ],this);break;case 4:A.pe([
B=this.PN,B.AkJ],this);break;case 2:A.ab5("%s",Po);break;default:A.ab5("%s%e",Qr
,Bc1);}},Ayh:function(){if(this.K&&this.K.Ayh)return this.K.Ayh.apply(this,arguments
);else return C.DeviceClass.BxB.apply(this,arguments);},BxB:function(){},Ah9:function(
){if(this.K&&this.K.Ah9)return this.K.Ah9.apply(this,arguments);else return C.DeviceClass.
BxE.apply(this,arguments);},BxE:function(){},Ah6:function(){if(this.K&&this.K.Ah6
)return this.K.Ah6.apply(this,arguments);else return C.DeviceClass.BxC.apply(this
,arguments);},BxC:function(){},Aop:function(){if(this.K&&this.K.Aop)return this.
K.Aop.apply(this,arguments);else return C.DeviceClass.BxF.apply(this,arguments);
},BxF:function(){},UpdateLanguage:function(AK){if(this.Language===AK)return;this.
Language=AK;switch(AK){case 14:A._SetLanguage(1);break;case 13:A._SetLanguage(2);
break;case 6:A._SetLanguage(3);break;case 25:A._SetLanguage(25);break;case 11:A.
_SetLanguage(4);break;case 17:A._SetLanguage(5);break;case 10:A._SetLanguage(6);
break;case 12:A._SetLanguage(7);break;case 5:A._SetLanguage(8);break;case 3:A._SetLanguage(
9);break;case 1:A._SetLanguage(10);break;case 8:A._SetLanguage(11);break;case 18:
A._SetLanguage(12);break;case 4:A._SetLanguage(13);break;case 19:A._SetLanguage(
14);break;case 20:A._SetLanguage(15);break;case 26:A._SetLanguage(26);break;case
15:A._SetLanguage(16);break;case 21:A._SetLanguage(17);break;case 22:A._SetLanguage(
18);break;case 23:A._SetLanguage(19);break;case 9:A._SetLanguage(20);break;case 27:
A._SetLanguage(27);break;case 2:A._SetLanguage(21);break;case 24:A._SetLanguage(
22);break;case 7:A._SetLanguage(23);break;case 16:A._SetLanguage(24);break;default:
A._SetLanguage(0);}A.abo([this,this.A9V,this.Bcn],0);},UpdateTemperatureUnit:function(
AK){if(this.TemperatureUnit===AK)return;this.TemperatureUnit=AK;A.abo([this,this.
Asg,this.AtV],0);},UpdateBrightness:function(AK){if(this.ANH===AK)return;this.ANH=
AK;A.abo([this,this.A9E,this.Bcd],0);},SetSystemTime:function(Aiv){if(this.K&&this.
K.SetSystemTime)return this.K.SetSystemTime.apply(this,arguments);else return C.
DeviceClass.Bxz.apply(this,arguments);},Bxz:function(Aiv){},Aya:function(){if(this.
K&&this.K.Aya)return this.K.Aya.apply(this,arguments);else return C.DeviceClass.
BbV.apply(this,arguments);},BbV:function(){},AG0:function(){if(this.K&&this.K.AG0
)return this.K.AG0.apply(this,arguments);else return C.DeviceClass.BbT.apply(this
,arguments);},BbT:function(){},BpU:function(){},UpdateOverlayMenu:function(AK){if(
this.OverlayMenu===AK)return;this.OverlayMenu=AK;A.abo([this,this.AwV,this.Azh],
0);},Dr:function(E){if(this.K&&this.K.Dr)return this.K.Dr.apply(this,arguments);
else return C.DeviceClass.BwQ.apply(this,arguments);},BwQ:function(E){},Azh:function(
Ar){this.Dr(Ar);},AxP:function(E){if(this.K&&this.K.AxP)return this.K.AxP.apply(
this,arguments);else return C.DeviceClass.Bxb.apply(this,arguments);},Bxb:function(
E){},Bcy:function(Ar){this.AxP(Ar);},UpdateUnderTemp:function(AK){if(this.Ac4===
AK)return;this.Ac4=AK;A.abo([this,this.A_n,this.Bcy],0);},UpdateSyncState:function(
AK){if(this.SyncState===AK)return;this.SyncState=AK;A.abo([this,this.ATA,this.A1p
],0);},Acv:function(E){if(this.K&&this.K.Acv)return this.K.Acv.apply(this,arguments
);else return C.DeviceClass.Bw1.apply(this,arguments);},Bw1:function(E){A.ab5("%s"
,Qs);},A1p:function(Ar){this.Acv(Ar);},ADG:function(){if(this.K&&this.K.ADG)return this.
K.ADG.apply(this,arguments);else return C.DeviceClass.BvP.apply(this,arguments);
},BvP:function(){return A.jV;},UpdatePopup:function(IF,A1$,A16,A2c){this.AV(IF,A1$
,A16,A2c,[this,this.BCd]);},PopupStateChanged:function(IF,Ae){if(this.K&&this.K.
PopupStateChanged)return this.K.PopupStateChanged.apply(this,arguments);else return C.
DeviceClass.Bxo.apply(this,arguments);},Bxo:function(IF,Ae){},AGx:function(E){if(
this.K&&this.K.AGx)return this.K.AGx.apply(this,arguments);else return C.DeviceClass.
Bxd.apply(this,arguments);},Bxd:function(E){},Bcz:function(Ar){this.AGx(Ar);},UpdateVibrationOnKeypressEnabled:
function(AK){if(this.Atu===AK)return;this.Atu=AK;A.abo([this,this.A_o,this.Bcz],
0);},Afv:function(E){if(this.K&&this.K.Afv)return this.K.Afv.apply(this,arguments
);else return C.DeviceClass.Bxc.apply(this,arguments);},Bxc:function(E){},AJA:function(
Ar){this.Afv(Ar);},UpdateVibrationOn:function(Bdt){if(this.AWz===Bdt)return;this.
AWz=Bdt;A.abo([this,this.AFj,this.AJA],0);},AV:function(IF,A1$,A16,A2c,A17){var AgM=
A._NewObject(C.PopupContext,0);AgM.Id=IF;AgM.Show=A1$;AgM.Ak5=A16;AgM.Alq=A2c;AgM.
AGF=A17;this.Aod.Trigger(AgM,false);},BCd:function(G){var At=(C.PopupContext.isPrototypeOf(
G)?G:null);if(!!At)this.PopupStateChanged(At.Id,At.PopupState);},AxD:function(E){
if(this.K&&this.K.AxD)return this.K.AxD.apply(this,arguments);else return C.DeviceClass.
BwV.apply(this,arguments);},BwV:function(E){},A1m:function(Ar){this.AxD(Ar);},UpdateRatingMode:
function(AK){if(this.RatingMode===AK)return;this.RatingMode=AK;A.abo([this,this.
ATx,this.A1m],0);},Afk:function(E){if(this.K&&this.K.Afk)return this.K.Afk.apply(
this,arguments);else return C.DeviceClass.Bwo.apply(this,arguments);},Bwo:function(
E){},AtU:function(Ar){this.Afk(Ar);},UpdateFlashLightOn:function(Bc_){if(this.Ani===
Bc_)return;this.Ani=Bc_;A.abo([this,this.Asd,this.AtU],0);},UP:function(E){if(this.
K&&this.K.UP)return this.K.UP.apply(this,arguments);else return C.DeviceClass.Bw6.
apply(this,arguments);},Bw6:function(E){},A1q:function(Ar){this.UP(Ar);},UpdateTopLightOn:
function(Bdo){if(this.AWe===Bdo)return;this.AWe=Bdo;A.abo([this,this.ATC,this.A1q
],0);},W1:function(E){if(this.K&&this.K.W1)return this.K.W1.apply(this,arguments
);else return C.DeviceClass.BwU.apply(this,arguments);},BwU:function(E){},BxS:function(
Ar){this.W1(Ar);},UpdateRGBTopLight:function(Bdj){if(this.AU1===Bdj)return;this.
AU1=Bdj;A.abo([this,this.Bmz,this.BxS],0);},Aw2:function(E){if(this.K&&this.K.Aw2
)return this.K.Aw2.apply(this,arguments);else return C.DeviceClass.Bv7.apply(this
,arguments);},Bv7:function(E){},BxL:function(Ar){this.Aw2(Ar);},UpdateAutoRegistrationMode:
function(BcX){if(this.AutoRegistrationMode===BcX)return;this.AutoRegistrationMode=
BcX;A.abo([this,this.Bl0,this.BxL],0);},AsH:function(E){if(this.K&&this.K.AsH)return this.
K.AsH.apply(this,arguments);else return C.DeviceClass.BwX.apply(this,arguments);
},BwX:function(E){A.ab5("%s",CK);},A1o:function(Ar){this.AsH(Ar);},UpdateScanTransponder:
function(IF,Bdq,Bdp){if(((this.Pa.Id===IF)&&(this.Pa.TransponderType===Bdq))&&(this.
Pa.TransponderProtocol===Bdp))return;this.Pa.OnSetId(IF);this.Pa.AUC(Bdq);this.Pa.
AUB(Bdp);A.abo([this,this.ATz,this.A1o],0);},O6:function(E){if(this.K&&this.K.O6
)return this.K.O6.apply(this,arguments);else return C.DeviceClass.Bwg.apply(this
,arguments);},Bwg:function(E){},Vl:function(Ar){this.O6(Ar);},UpdateDigitsID:function(
Bc5){if(this.A3===Bc5)return;this.A3=Bc5;A.abo([this,this.UG,this.Vl],0);},Qd:function(
E){if(this.K&&this.K.Qd)return this.K.Qd.apply(this,arguments);else return C.DeviceClass.
BwP.apply(this,arguments);},BwP:function(E){},Vm:function(Ar){this.Qd(Ar);},UpdateOffsetID:
function(Bde){if(this.AF===Bde)return;this.AF=Bde;A.abo([this,this.UH,this.Vm],0
);},AGB:function(E){if(this.K&&this.K.AGB)return this.K.AGB.apply(this,arguments
);else return C.DeviceClass.Bxk.apply(this,arguments);},Bxk:function(E){A.ab5("%s"
,Fi);},AJB:function(Ar){this.AGB(Ar);},UpdateWeightValue:function(AK){if(this.K9===
AK)return;this.K9=AK;A.abo([this,this.AFk,this.AJB],0);},Axq:function(E){if(this.
K&&this.K.Axq)return this.K.Axq.apply(this,arguments);else return C.DeviceClass.
BwA.apply(this,arguments);},BwA:function(E){},A1f:function(Ar){this.Axq(Ar);},UpdateMassUnit:
function(AK){if(this.MassUnit===AK)return;this.MassUnit=AK;A.abo([this,this.ATn,
this.A1f],0);},Asj:function(E){if(this.K&&this.K.Asj)return this.K.Asj.apply(this
,arguments);else return C.DeviceClass.BbP.apply(this,arguments);},BbP:function(E
){},Bb4:function(Ar){this.Asj(Ar);},Ask:function(E){if(this.K&&this.K.Ask)return this.
K.Ask.apply(this,arguments);else return C.DeviceClass.BbQ.apply(this,arguments);
},BbQ:function(E){},A1a:function(Ar){this.Ask(Ar);},UpdateActiveActions:function(
AK){if(this.PH===AK)return;this.PH=AK;A.abo([this,this.A9o,this.Bb4],0);},UpdateActiveActionsOrder:
function(AK){if(this.Avd===AK)return;this.Avd=AK;A.abo([this,this.ATa,this.A1a],
0);},AkQ:function(E){if(this.K&&this.K.AkQ)return this.K.AkQ.apply(this,arguments
);else return C.DeviceClass.BbR.apply(this,arguments);},BbR:function(E){},Bca:function(
Ar){this.AkQ(Ar);},UpdateAutoActions:function(AK){if(this.AutoActions===AK)return;
this.AutoActions=AK;A.abo([this,this.A9z,this.Bca],0);},AHn:function(){if(this.K&&
this.K.AHn)return this.K.AHn.apply(this,arguments);else return C.DeviceClass.BxD.
apply(this,arguments);},BxD:function(){},Atk:function(){if(this.K&&this.K.Atk)return this.
K.Atk.apply(this,arguments);else return C.DeviceClass.BxH.apply(this,arguments);
},BxH:function(){},EF:function(E){if(this.K&&this.K.EF)return this.K.EF.apply(this
,arguments);else return C.DeviceClass.Bv4.apply(this,arguments);},Bv4:function(E
){},BxK:function(Ar){this.EF(Ar);},UpdateAnimalType:function(Er){if(this.AnimalType===
Er)return;this.AnimalType=Er;A.abo([this,this.Qc,this.BxK],0);},AxQ:function(E){
if(this.K&&this.K.AxQ)return this.K.AxQ.apply(this,arguments);else return C.DeviceClass.
Bxi.apply(this,arguments);},Bxi:function(E){},BcE:function(Ar){this.AxQ(Ar);},UpdateWeightRecordingMode:
function(Bdv){if(this.WeightRecordingMode===Bdv)return;this.WeightRecordingMode=
Bdv;A.abo([this,this.A_w,this.BcE],0);},AGb:function(E){if(this.K&&this.K.AGb)return this.
K.AGb.apply(this,arguments);else return C.DeviceClass.BwR.apply(this,arguments);
},BwR:function(E){A.ab5("%s",LL);},A1j:function(Ar){this.AGb(Ar);},UpdatePredictedTempValue:
function(AK){if(this.AGM===AK)return;this.AGM=AK;A.abo([this,this.ATt,this.A1j],
0);},Tb:function(Mm){if(this.K&&this.K.Tb)return this.K.Tb.apply(this,arguments);
else return C.DeviceClass.Bxy.apply(this,arguments);},Bxy:function(Mm){},AFH:function(
E){if(this.K&&this.K.AFH)return this.K.AFH.apply(this,arguments);else return C.DeviceClass.
Bwf.apply(this,arguments);},Bwf:function(E){},AJu:function(Ar){this.AFH(Ar);},UpdateDemoMode:
function(AK){if(this.HJ===AK)return;this.HJ=AK;A.abo([this,this.AFb,this.AJu],0);
},AFq:function(E){if(this.K&&this.K.AFq)return this.K.AFq.apply(this,arguments);
else return C.DeviceClass.BvY.apply(this,arguments);},BvY:function(E){},Bb8:function(
Ar){this.AFq(Ar);},UpdateAgeRegistration:function(Bdd){if(this.Aea===Bdd)return;
this.Aea=Bdd;A.abo([this,this.A9t,this.Bb8],0);},AxR:function(E){if(this.K&&this.
K.AxR)return this.K.AxR.apply(this,arguments);else return C.DeviceClass.Bxj.apply(
this,arguments);},Bxj:function(E){},BcF:function(Ar){this.AxR(Ar);},UpdateWeightRecordingScope:
function(Bdk){if(this.WeightRecordingScope===Bdk)return;this.WeightRecordingScope=
Bdk;A.abo([this,this.A_x,this.BcF],0);},J7:function(E){if(this.K&&this.K.J7)return this.
K.J7.apply(this,arguments);else return C.DeviceClass.Bws.apply(this,arguments);}
,Bws:function(E){},A1e:function(Ar){this.J7(Ar);},UpdateGender:function(Mi){if(this.
Gender===Mi)return;this.Gender=Mi;A.abo([this,this.WW,this.A1e],0);},Asw:function(
E){if(this.K&&this.K.Asw)return this.K.Asw.apply(this,arguments);else return C.DeviceClass.
Bwu.apply(this,arguments);},Bwu:function(E){},Azd:function(Ar){this.Asw(Ar);},UpdateIDLastUsedMale:
function(Ov){if(this.ArJ===Ov)return;this.ArJ=Ov;A.abo([this,this.AwN,this.Azd],
0);},Asv:function(E){if(this.K&&this.K.Asv)return this.K.Asv.apply(this,arguments
);else return C.DeviceClass.Bwt.apply(this,arguments);},Bwt:function(E){},Azc:function(
Ar){this.Asv(Ar);},UpdateIDLastUsedFemale:function(Ov){if(this.ArI===Ov)return;this.
ArI=Ov;A.abo([this,this.AwM,this.Azc],0);},ZH:function(E){if(this.K&&this.K.ZH)return this.
K.ZH.apply(this,arguments);else return C.DeviceClass.Bv3.apply(this,arguments);}
,Bv3:function(E){},AJs:function(Ar){this.ZH(Ar);},UpdateAnimalListContent:function(
AK){if(this.Kt===AK)return;this.Kt=AK;A.abo([this,this.AE_,this.AJs],0);},AFs:function(
E){if(this.K&&this.K.AFs)return this.K.AFs.apply(this,arguments);else return C.DeviceClass.
BvZ.apply(this,arguments);},BvZ:function(E){},Bb9:function(Ar){this.AFs(Ar);},UpdateAlarmListAction:
function(AK){if(this.AMR===AK)return;this.AMR=AK;A.abo([this,this.A9v,this.Bb9],
0);},AFK:function(E){if(this.K&&this.K.AFK)return this.K.AFK.apply(this,arguments
);else return C.DeviceClass.Bwn.apply(this,arguments);},Bwn:function(E){},Bch:function(
Ar){this.AFK(Ar);},UpdateFlashLightInMeasureState:function(Bc$){if(this.Anh===Bc$
)return;this.Anh=Bc$;A.abo([this,this.A9J,this.Bch],0);},Aff:function(E){if(this.
K&&this.K.Aff)return this.K.Aff.apply(this,arguments);else return C.DeviceClass.
Bv2.apply(this,arguments);},Bv2:function(E){},AJr:function(Ar){this.Aff(Ar);},UpdateAnimalInfoContent:
function(AK){if(this.Ea===AK)return;this.Ea=AK;A.abo([this,this.AE9,this.AJr],0);
},AGA:function(E){if(this.K&&this.K.AGA)return this.K.AGA.apply(this,arguments);
else return C.DeviceClass.Bxe.apply(this,arguments);},Bxe:function(E){},BcA:function(
Ar){this.AGA(Ar);},UpdateWatchListAction:function(AK){if(this.AWB===AK)return;this.
AWB=AK;A.abo([this,this.A_s,this.BcA],0);},AFM:function(E){if(this.K&&this.K.AFM
)return this.K.AFM.apply(this,arguments);else return C.DeviceClass.Bwp.apply(this
,arguments);},Bwp:function(E){},Bcj:function(Ar){this.AFM(Ar);},UpdateFreshCowListAction:
function(AK){if(this.APi===AK)return;this.APi=AK;A.abo([this,this.A9L,this.Bcj],
0);},ResetActiveActions:function(G){if(this.K&&this.K.ResetActiveActions)return this.
K.ResetActiveActions.apply(this,arguments);else return C.DeviceClass.Bxp.apply(this
,arguments);},Bxp:function(G){},BHX:function(s){this.ResetActiveActions(s);},ResetAutoActions:
function(G){if(this.K&&this.K.ResetAutoActions)return this.K.ResetAutoActions.apply(
this,arguments);else return C.DeviceClass.Bxr.apply(this,arguments);},Bxr:function(
G){},BHZ:function(s){this.ResetAutoActions(s);},Aw0:function(E){if(this.K&&this.
K.Aw0)return this.K.Aw0.apply(this,arguments);else return C.DeviceClass.Bv5.apply(
this,arguments);},Bv5:function(E){},Bb_:function(Ar){this.Aw0(Ar);},AsK:function(
E){if(this.K&&this.K.AsK)return this.K.AsK.apply(this,arguments);else return C.DeviceClass.
Bw4.apply(this,arguments);},Bw4:function(E){},Bcv:function(Ar){this.AsK(Ar);},AsL:
function(E){if(this.K&&this.K.AsL)return this.K.AsL.apply(this,arguments);else return C.
DeviceClass.Bw5.apply(this,arguments);},Bw5:function(E){},Bcw:function(Ar){this.
AsL(Ar);},As6:function(G){if(this.K&&this.K.As6)return this.K.As6.apply(this,arguments
);else return C.DeviceClass.Bxu.apply(this,arguments);},Bxu:function(G){},BH2:function(
s){this.As6(s);},UpdateTemperaturesLowString:function(AK){if(this.AHv===AK)return;
this.AHv=AK;A.abo([this,this.A_j,this.Bcw],0);},UpdateTemperaturesHighString:function(
AK){if(this.AHu===AK)return;this.AHu=AK;A.abo([this,this.A_i,this.Bcv],0);},UpdateAnimalTypesString:
function(AK){if(this.ACj===AK)return;this.ACj=AK;A.abo([this,this.A9x,this.Bb_],
0);},Axk:function(E){if(this.K&&this.K.Axk)return this.K.Axk.apply(this,arguments
);else return C.DeviceClass.Bwr.apply(this,arguments);},Bwr:function(E){},Bcl:function(
Ar){this.Axk(Ar);},UpdateFreshCowsHideMeasured:function(AK){if(this.Arw===AK)return;
this.Arw=AK;A.abo([this,this.A9N,this.Bcl],0);},AsC:function(E){if(this.K&&this.
K.AsC)return this.K.AsC.apply(this,arguments);else return C.DeviceClass.BwL.apply(
this,arguments);},BwL:function(E){},Bcr:function(Ar){this.AsC(Ar);},UpdateNaisIdLastUsedMale:
function(Ml){if(this.AEW===Ml)return;this.AEW=Ml;A.abo([this,this.A93,this.Bcr],
0);},AsB:function(E){if(this.K&&this.K.AsB)return this.K.AsB.apply(this,arguments
);else return C.DeviceClass.BwK.apply(this,arguments);},BwK:function(E){},Bcq:function(
Ar){this.AsB(Ar);},UpdateNaisIdLastUsedFemale:function(Ml){if(this.AEV===Ml)return;
this.AEV=Ml;A.abo([this,this.A92,this.Bcq],0);},Axx:function(E){if(this.K&&this.
K.Axx)return this.K.Axx.apply(this,arguments);else return C.DeviceClass.BwI.apply(
this,arguments);},BwI:function(E){},Azf:function(Ar){this.Axx(Ar);},UpdateNaisIdIncrementMale:
function(AlU){if(this.ASJ===AlU)return;this.ASJ=AlU;A.abo([this,this.AwS,this.Azf
],0);},Axw:function(E){if(this.K&&this.K.Axw)return this.K.Axw.apply(this,arguments
);else return C.DeviceClass.BwH.apply(this,arguments);},BwH:function(E){},Aze:function(
Ar){this.Axw(Ar);},UpdateNaisIdIncrementFemale:function(AlU){if(this.ASI===AlU)return;
this.ASI=AlU;A.abo([this,this.AwR,this.Aze],0);},UpdateFirmware:function(){if(this.
K&&this.K.UpdateFirmware)return this.K.UpdateFirmware.apply(this,arguments);else
return C.DeviceClass.BbW.apply(this,arguments);},BbW:function(){},AnY:function(E
){if(this.K&&this.K.AnY)return this.K.AnY.apply(this,arguments);else return C.DeviceClass.
Bv$.apply(this,arguments);},Bv$:function(E){},Bcc:function(Ar){this.AnY(Ar);},UpdateBootloaderMessage:
function(AK){if(this.Aq8===AK)return;this.Aq8=AK;A.abo([this,this.A9D,this.Bcc],
0);},AFn:function(E){if(this.K&&this.K.AFn)return this.K.AFn.apply(this,arguments
);else return C.DeviceClass.BvT.apply(this,arguments);},BvT:function(E){},Bb2:function(
Ar){this.AFn(Ar);},UpdateActionListAction:function(AK){if(this.ACb===AK)return;this.
ACb=AK;A.abo([this,this.A9m,this.Bb2],0);},AwY:function(E){if(this.K&&this.K.AwY
)return this.K.AwY.apply(this,arguments);else return C.DeviceClass.BvU.apply(this
,arguments);},BvU:function(E){},Bb3:function(Ar){this.AwY(Ar);},UpdateActionListHideMeasured:
function(AK){if(this.AqS===AK)return;this.AqS=AK;A.abo([this,this.A9n,this.Bb3],
0);},UJ:function(E){if(this.K&&this.K.UJ)return this.K.UJ.apply(this,arguments);
else return C.DeviceClass.Bv1.apply(this,arguments);},Bv1:function(E){},Ao$:function(
Ar){this.UJ(Ar);},UpdateAnimalIdGenerationMethod:function(BdA){if(this.Ir===BdA)
return;this.Ir=BdA;A.abo([this,this.AnQ,this.Ao$],0);},Axc:function(E){if(this.K&&
this.K.Axc)return this.K.Axc.apply(this,arguments);else return C.DeviceClass.Bwh.
apply(this,arguments);},Bwh:function(E){},A1c:function(Ar){this.Axc(Ar);},UpdateDirectionOfCountingFemale:
function(AlO){if(this.AC$===AlO)return;this.AC$=AlO;A.abo([this,this.ATg,this.A1c
],0);},Axd:function(E){if(this.K&&this.K.Axd)return this.K.Axd.apply(this,arguments
);else return C.DeviceClass.Bwi.apply(this,arguments);},Bwi:function(E){},A1d:function(
Ar){this.Axd(Ar);},UpdateDirectionOfCountingMale:function(AlO){if(this.ADa===AlO
)return;this.ADa=AlO;A.abo([this,this.ATh,this.A1d],0);},Axe:function(E){if(this.
K&&this.K.Axe)return this.K.Axe.apply(this,arguments);else return C.DeviceClass.
Bwj.apply(this,arguments);},Bwj:function(E){},AJv:function(Ar){this.Axe(Ar);},UpdateDirectionOfCountingUnisex:
function(AlO){if(this.AvD===AlO)return;this.AvD=AlO;A.abo([this,this.AFc,this.AJv
],0);},Asx:function(E){if(this.K&&this.K.Asx)return this.K.Asx.apply(this,arguments
);else return C.DeviceClass.Bwv.apply(this,arguments);},Bwv:function(E){},Apa:function(
Ar){this.Asx(Ar);},UpdateIDLastUsedUnisex:function(Ov){if(this.Akf===Ov)return;this.
Akf=Ov;A.abo([this,this.AnT,this.Apa],0);},AsD:function(E){if(this.K&&this.K.AsD
)return this.K.AsD.apply(this,arguments);else return C.DeviceClass.BwM.apply(this
,arguments);},BwM:function(E){},A1h:function(Ar){this.AsD(Ar);},UpdateNaisIdLastUsedUnisex:
function(Ml){if(this.Awz===Ml)return;this.Awz=Ml;A.abo([this,this.ATp,this.A1h],
0);},Axy:function(E){if(this.K&&this.K.Axy)return this.K.Axy.apply(this,arguments
);else return C.DeviceClass.BwJ.apply(this,arguments);},BwJ:function(E){},Azg:function(
Ar){this.Axy(Ar);},UpdateNaisIdIncrementUnisex:function(AlU){if(this.ASK===AlU)return;
this.ASK=AlU;A.abo([this,this.AwT,this.Azg],0);},AkS:function(E){if(this.K&&this.
K.AkS)return this.K.AkS.apply(this,arguments);else return C.DeviceClass.Bwl.apply(
this,arguments);},Bwl:function(E){},Azb:function(Ar){this.AkS(Ar);},UpdateEartagNrAssignmentMode:
function(AlP){if(this.EartagNrAssignmentMode===AlP)return;this.EartagNrAssignmentMode=
AlP;A.abo([this,this.AwL,this.Azb],0);},Og:function(E){if(this.K&&this.K.Og)return this.
K.Og.apply(this,arguments);else return C.DeviceClass.Bwb.apply(this,arguments);}
,Bwb:function(E){},BxN:function(Ar){this.Og(Ar);},UpdateBreed:function(Adj){if(this.
Breed===Adj)return;this.Breed=Adj;A.abo([this,this.AwH,this.BxN],0);},AF6:function(
E){if(this.K&&this.K.AF6)return this.K.AF6.apply(this,arguments);else return C.DeviceClass.
BwE.apply(this,arguments);},BwE:function(E){},BxQ:function(Ar){this.AF6(Ar);},UpdateMiddlewareVersions:
function(QB,A12,A13,A1_,A1R){this.SX.OnSetTimestamp(QB);this.SX.AF1(A12);this.SX.
AF7(A13);this.SX.AGf(A1_);this.SX.AFG(A1R);A.abo([this,this.Bmt,this.BxQ],0);},AF0:
function(E){if(this.K&&this.K.AF0)return this.K.AF0.apply(this,arguments);else return C.
DeviceClass.Bwy.apply(this,arguments);},Bwy:function(E){},BxP:function(Ar){this.
AF0(Ar);},UpdateMainboardVersions:function(QB,A10,A11,A1Z,A2e,A2f,A2d){this.Rh.OnSetTimestamp(
QB);this.Rh.AFY(A10);this.Rh.AFZ(A11);this.Rh.AFX(A1Z);this.Rh.AGt(A2e);this.Rh.
AGu(A2f);this.Rh.AGs(A2d);A.abo([this,this.Bmr,this.BxP],0);},AGv:function(E){if(
this.K&&this.K.AGv)return this.K.AGv.apply(this,arguments);else return C.DeviceClass.
Bw7.apply(this,arguments);},Bw7:function(E){},BxW:function(Ar){this.AGv(Ar);},UpdateTorchboardVersions:
function(QB,A10,A11,A1Z,A2e,A2f,A2d){this.Tk.OnSetTimestamp(QB);this.Tk.AFY(A10);
this.Tk.AFZ(A11);this.Tk.AFX(A1Z);this.Tk.AGt(A2e);this.Tk.AGu(A2f);this.Tk.AGs(
A2d);A.abo([this,this.BmR,this.BxW],0);},AFx:function(E){if(this.K&&this.K.AFx)return this.
K.AFx.apply(this,arguments);else return C.DeviceClass.Bwa.apply(this,arguments);
},Bwa:function(E){},BxM:function(Ar){this.AFx(Ar);},UpdateBootloaderVersions:function(
QB,A12,A13,A1_,A1R){this.Sj.OnSetTimestamp(QB);this.Sj.AF1(A12);this.Sj.AF7(A13);
this.Sj.AGf(A1_);this.Sj.AFG(A1R);A.abo([this,this.Bl3,this.BxM],0);},AFI:function(
E){if(this.K&&this.K.AFI)return this.K.AFI.apply(this,arguments);else return C.DeviceClass.
Bwk.apply(this,arguments);},Bwk:function(E){},Bcg:function(Ar){this.AFI(Ar);},UpdateDryCowListAction:
function(AK){if(this.AOG===AK)return;this.AOG=AK;A.abo([this,this.A9H,this.Bcg],
0);},AKm:function(A1S){if(this.K&&this.K.AKm)return this.K.AKm.apply(this,arguments
);else return C.DeviceClass.Bx9.apply(this,arguments);},Bx9:function(A1S){return false;
},AFv:function(E){if(this.K&&this.K.AFv)return this.K.AFv.apply(this,arguments);
else return C.DeviceClass.Bv9.apply(this,arguments);},Bv9:function(E){},AJt:function(
Ar){this.AFv(Ar);},UpdateBirthListView:function(AK){if(this.Aq6===AK)return;this.
Aq6=AK;A.abo([this,this.AE$,this.AJt],0);},BatchResetBirthNoticePending:function(
){var O;var Ajj=0;var AdD=A._GetAutoObject(C.Device).Am.Filter;var Be=A._GetAutoObject(
C.Helper).APm();A._GetAutoObject(C.Device).Am.Bk(Be);for(O=0;O<A._GetAutoObject(
C.Device).Am.B8();O++){A._GetAutoObject(C.Helper).GW(O);A._GetAutoObject(C.Helper
).W.O7(false);A._GetAutoObject(C.Helper).W.Cj(A._GetAutoObject(C.Device).Am);Ajj++;
}A._GetAutoObject(C.Device).Am.Bk(AdD);return Ajj;},UpdateTransferProgress:function(
AK){if(this.Ayq===AK)return;this.Ayq=AK;A.abo([this,this.ATD,this.A1r],0);},AGw:
function(E){if(this.K&&this.K.AGw)return this.K.AGw.apply(this,arguments);else return C.
DeviceClass.Bw8.apply(this,arguments);},Bw8:function(E){A.ab5("%s",Qt);},A1r:function(
Ar){this.AGw(Ar);},UpdateTransferTarget:function(AK){if(this.AfM===AK)return;this.
AfM=AK;A.abo([this,this.A_m,this.Bcx],0);},AsM:function(E){if(this.K&&this.K.AsM
)return this.K.AsM.apply(this,arguments);else return C.DeviceClass.Bw9.apply(this
,arguments);},Bw9:function(E){A.ab5("%s",Kc);},Bcx:function(Ar){this.AsM(Ar);},Atj:
function(){if(this.K&&this.K.Atj)return this.K.Atj.apply(this,arguments);else return C.
DeviceClass.BxG.apply(this,arguments);},BxG:function(){},AxC:function(E){if(this.
K&&this.K.AxC)return this.K.AxC.apply(this,arguments);else return C.DeviceClass.
BwS.apply(this,arguments);},BwS:function(E){},A1k:function(Ar){this.AxC(Ar);},UpdatePremisesID:
function(Ov){if(this.O$===Ov)return;this.O$=Ov;A.abo([this,this.ATu,this.A1k],0);
},Axv:function(E){if(this.K&&this.K.Axv)return this.K.Axv.apply(this,arguments);
else return C.DeviceClass.BwG.apply(this,arguments);},BwG:function(E){},AJy:function(
Ar){this.Axv(Ar);},UpdateMotherSelectionDriedOffFilter:function(AK){if(this.Acg===
AK)return;this.Acg=AK;A.abo([this,this.AFg,this.AJy],0);},AFN:function(E){if(this.
K&&this.K.AFN)return this.K.AFN.apply(this,arguments);else return C.DeviceClass.
Bwq.apply(this,arguments);},Bwq:function(E){},Bck:function(Ar){this.AFN(Ar);},UpdateFreshCowSpan:
function(AK){if(this.Arv===AK)return;this.Arv=AK;A.abo([this,this.A9M,this.Bck],
0);},UpdateUSBDevice:function(Bdr,Bds,Bdi){if(((this.Qm.Aai===Bdr)&&(this.Qm.Att===
Bds))&&(this.Qm.AsY===Bdi))return;this.Qm.AUD(Bdr);this.Qm.AUF(Bds);this.Qm.AUf(
Bdi);A.abo([this,this.UI,this.Vo],0);},AxO:function(E){if(this.K&&this.K.AxO)return this.
K.AxO.apply(this,arguments);else return C.DeviceClass.Bxa.apply(this,arguments);
},Bxa:function(E){A.ab5("%s",E_);},Vo:function(Ar){this.AxO(Ar);},Ayg:function(){
if(this.K&&this.K.Ayg)return this.K.Ayg.apply(this,arguments);else return C.DeviceClass.
BxA.apply(this,arguments);},BxA:function(){},ArX:function(){if(this.K&&this.K.ArX
)return this.K.ArX.apply(this,arguments);else return C.DeviceClass.BvS.apply(this
,arguments);},BvS:function(){return false;},Arg:function(){if(this.K&&this.K.Arg
)return this.K.Arg.apply(this,arguments);else return C.DeviceClass.BvN.apply(this
,arguments);},BvN:function(){},AGi:function(E){if(this.K&&this.K.AGi)return this.
K.AGi.apply(this,arguments);else return C.DeviceClass.BwY.apply(this,arguments);
},BwY:function(E){},BxT:function(Ar){this.AGi(Ar);},UpdateSerialNumber:function(
AK){if(this.Ah5===AK)return;this.Ah5=AK;A.abo([this,this.BmG,this.BxT],0);},AwZ:
function(E){if(this.K&&this.K.AwZ)return this.K.AwZ.apply(this,arguments);else return C.
DeviceClass.Bv0.apply(this,arguments);},Bv0:function(E){},A1b:function(Ar){this.
AwZ(Ar);},UpdateAnimalIdAutoGenerationMethod:function(Bdz){if(this.AgX===Bdz)return;
this.AgX=Bdz;A.abo([this,this.ATb,this.A1b],0);},ACZ:function(){return false;},AG1:
function(){return false;},AGk:function(E){if(this.K&&this.K.AGk)return this.K.AGk.
apply(this,arguments);else return C.DeviceClass.BwZ.apply(this,arguments);},BwZ:
function(E){},Bcu:function(Ar){this.AGk(Ar);},UpdateShutdownTimer:function(AK){if(
this.AVN===AK)return;this.AVN=AK;A.abo([this,this.A_f,this.Bcu],0);},As7:function(
G){if(this.K&&this.K.As7)return this.K.As7.apply(this,arguments);else return C.DeviceClass.
Bxv.apply(this,arguments);},Bxv:function(G){},BH3:function(s){this.As7(s);},AsP:
function(E){if(this.K&&this.K.AsP)return this.K.AsP.apply(this,arguments);else return C.
DeviceClass.Bxg.apply(this,arguments);},Bxg:function(E){},BcC:function(Ar){this.
AsP(Ar);},AsQ:function(E){if(this.K&&this.K.AsQ)return this.K.AsQ.apply(this,arguments
);else return C.DeviceClass.Bxh.apply(this,arguments);},Bxh:function(E){},BcD:function(
Ar){this.AsQ(Ar);},UpdateWeightGainsLowString:function(AK){if(this.AHS===AK)return;
this.AHS=AK;A.abo([this,this.A_v,this.BcD],0);},UpdateWeightGainsHighString:function(
AK){if(this.AHR===AK)return;this.AHR=AK;A.abo([this,this.A_u,this.BcC],0);},Aw1:
function(E){if(this.K&&this.K.Aw1)return this.K.Aw1.apply(this,arguments);else return C.
DeviceClass.Bv6.apply(this,arguments);},Bv6:function(E){},Bb$:function(Ar){this.
Aw1(Ar);},UpdateAnimalTypesWeightGainsString:function(AK){if(this.ACk===AK)return;
this.ACk=AK;A.abo([this,this.A9y,this.Bb$],0);},AsO:function(E){if(this.K&&this.
K.AsO)return this.K.AsO.apply(this,arguments);else return C.DeviceClass.Bxf.apply(
this,arguments);},Bxf:function(E){},BcB:function(Ar){this.AsO(Ar);},AsR:function(
E){if(this.K&&this.K.AsR)return this.K.AsR.apply(this,arguments);else return C.DeviceClass.
Bxl.apply(this,arguments);},Bxl:function(E){},BcG:function(Ar){this.AsR(Ar);},UpdateWeightValueBirthString:
function(AK){if(this.AHV===AK)return;this.AHV=AK;A.abo([this,this.A_y,this.BcG],
0);},UpdateWeightGainsAverageString:function(AK){if(this.AHQ===AK)return;this.AHQ=
AK;A.abo([this,this.A_t,this.BcB],0);},Axf:function(E){if(this.K&&this.K.Axf)return this.
K.Axf.apply(this,arguments);else return C.DeviceClass.Bwm.apply(this,arguments);
},Bwm:function(E){},BxO:function(Ar){this.Axf(Ar);},UpdateEvaluationAnimalType:function(
Er){if(this.ADh===Er)return;this.ADh=Er;A.abo([this,this.Bmb,this.BxO],0);},UpdateStartScreen:
function(AK){if(this.Ayi===AK)return;this.Ayi=AK;A.abo([this,this.BmH,this.BxU],
0);},AxG:function(E){if(this.K&&this.K.AxG)return this.K.AxG.apply(this,arguments
);else return C.DeviceClass.Bw0.apply(this,arguments);},Bw0:function(E){},BxU:function(
Ar){this.AxG(Ar);},AEx:function(){if(this.K&&this.K.AEx)return this.K.AEx.apply(
this,arguments);else return C.DeviceClass.BvQ.apply(this,arguments);},BvQ:function(
){return 1;},AEy:function(){if(this.K&&this.K.AEy)return this.K.AEy.apply(this,arguments
);else return C.DeviceClass.BvR.apply(this,arguments);},BvR:function(){return 1;
},GetCommitCount:function(){return-1;},GetCommitEpoch:function(){return 0;},GetCommitHash:
function(){return A.kR.BiX;},GetVersionMajor:function(){return 1;},GetVersionMinor:
function(){return 1;},GetVersionRev:function(){return 1;},AF5:function(E){if(this.
K&&this.K.AF5)return this.K.AF5.apply(this,arguments);else return C.DeviceClass.
BwC.apply(this,arguments);},BwC:function(E){},Bcp:function(Ar){this.AF5(Ar);},UpdateMaximumAgeNewOnFarm:
function(AK){if(this.Awv===AK)return;this.Awv=AK;A.abo([this,this.A91,this.Bcp],
0);},AxM:function(E){if(this.K&&this.K.AxM)return this.K.AxM.apply(this,arguments
);else return C.DeviceClass.Bw_.apply(this,arguments);},Bw_:function(E){},A1s:function(
Ar){this.AxM(Ar);},UpdateTransponderAssignmentIdChangeMethod:function(Azu){if(this.
Alr===Azu)return;this.Alr=Azu;A.abo([this,this.ATE,this.A1s],0);},BatchResetPurchasedNoticePending:
function(){var O;var Ajj=0;var AdD=A._GetAutoObject(C.Device).Am.Filter;var Be=A.
_GetAutoObject(C.Helper).Av2();A._GetAutoObject(C.Device).Am.Bk(Be);for(O=0;O<A.
_GetAutoObject(C.Device).Am.B8();O++){A._GetAutoObject(C.Helper).GW(O);A._GetAutoObject(
C.Helper).W.O7(false);A._GetAutoObject(C.Helper).W.Cj(A._GetAutoObject(C.Device).
Am);Ajj++;}A._GetAutoObject(C.Device).Am.Bk(AdD);return Ajj;},Bot:function(E){},
UpdateMassRecordingAutomatic:function(AK){if(this.ASv===AK)return;this.ASv=AK;A.
abo([this,this.Bms,this.Bot],0);},NB:function(E){if(this.K&&this.K.NB)return this.
K.NB.apply(this,arguments);else return C.DeviceClass.Bxm.apply(this,arguments);}
,Bxm:function(E){},BxX:function(Ar){this.NB(Ar);},UpdateWhereAbouts:function(Aga
){if(this.WhereAbouts===Aga)return;this.WhereAbouts=Aga;A.abo([this,this.AwW,this.
BxX],0);},Asm:function(E){if(this.K&&this.K.Asm)return this.K.Asm.apply(this,arguments
);else return C.DeviceClass.BvV.apply(this,arguments);},BvV:function(E){},Bb5:function(
Ar){this.Asm(Ar);},Asn:function(E){if(this.K&&this.K.Asn)return this.K.Asn.apply(
this,arguments);else return C.DeviceClass.BvW.apply(this,arguments);},BvW:function(
E){},Bb6:function(Ar){this.Asn(Ar);},UpdateActiveMassRecordingFields:function(AK
){if(this.ACc===AK)return;this.ACc=AK;A.abo([this,this.A9p,this.Bb5],0);},UpdateActiveMassRecordingFieldsOrder:
function(AK){if(this.ACd===AK)return;this.ACd=AK;A.abo([this,this.A9q,this.Bb6],
0);},As4:function(G){if(this.K&&this.K.As4)return this.K.As4.apply(this,arguments
);else return C.DeviceClass.Bxq.apply(this,arguments);},Bxq:function(G){},BHY:function(
s){this.As4(s);},AF3:function(E){if(this.K&&this.K.AF3)return this.K.AF3.apply(this
,arguments);else return C.DeviceClass.Bwz.apply(this,arguments);},Bwz:function(E
){},AJw:function(Ar){this.AF3(Ar);},UpdateMassRecordingDateOfBirthMandatory:function(
AK){if(this.Ae9===AK)return;this.Ae9=AK;A.abo([this,this.AFd,this.AJw],0);},AF2:
function(E){this.UpdateMassRecordingCounter(E);},UpdateMassRecordingCounter:function(
AK){if(this.Awt===AK)return;this.Awt=AK;A.abo([this,this.A9Z,this.AF2],0);},Yg:function(
){if(this.K&&this.K.Yg)return this.K.Yg.apply(this,arguments);else return C.DeviceClass.
BvK.apply(this,arguments);},BvK:function(){return false;},Aq3:function(){if(this.
K&&this.K.Aq3)return this.K.Aq3.apply(this,arguments);else return C.DeviceClass.
BvJ.apply(this,arguments);},BvJ:function(){return false;},Aq2:function(){if(this.
K&&this.K.Aq2)return this.K.Aq2.apply(this,arguments);else return C.DeviceClass.
BvI.apply(this,arguments);},BvI:function(){return false;},Aq4:function(){if(this.
K&&this.K.Aq4)return this.K.Aq4.apply(this,arguments);else return C.DeviceClass.
BvL.apply(this,arguments);},BvL:function(){return false;},Axs:function(E){if(this.
K&&this.K.Axs)return this.K.Axs.apply(this,arguments);else return C.DeviceClass.
BwB.apply(this,arguments);},BwB:function(E){},Bco:function(Ar){this.Axs(Ar);},UpdateMaxWeightValuePrecision:
function(AK){if(this.O5===AK)return;this.O5=AK;A.abo([this,this.A90,this.Bco],0);
},Axz:function(E){if(this.K&&this.K.Axz)return this.K.Axz.apply(this,arguments);
else return C.DeviceClass.BwN.apply(this,arguments);},BwN:function(E){},Bcs:function(
Ar){this.Axz(Ar);},UpdateNoNaisIdListActions:function(AK){if(this.ASW===AK)return;
this.ASW=AK;A.abo([this,this.A94,this.Bcs],0);},ResetNoNaisIdListActions:function(
G){if(this.K&&this.K.ResetNoNaisIdListActions)return this.K.ResetNoNaisIdListActions.
apply(this,arguments);else return C.DeviceClass.Bxs.apply(this,arguments);},Bxs:
function(G){},BH0:function(s){this.ResetNoNaisIdListActions(s);},AxA:function(E){
if(this.K&&this.K.AxA)return this.K.AxA.apply(this,arguments);else return C.DeviceClass.
BwO.apply(this,arguments);},BwO:function(E){},Bct:function(Ar){this.AxA(Ar);},UpdateNoTransponderListActions:
function(AK){if(this.AS1===AK)return;this.AS1=AK;A.abo([this,this.A95,this.Bct],
0);},ResetNoTransponderListActions:function(G){if(this.K&&this.K.ResetNoTransponderListActions
)return this.K.ResetNoTransponderListActions.apply(this,arguments);else return C.
DeviceClass.Bxt.apply(this,arguments);},Bxt:function(G){},BH1:function(s){this.ResetNoTransponderListActions(
s);},AxT:function(E){if(this.K&&this.K.AxT)return this.K.AxT.apply(this,arguments
);else return C.DeviceClass.Bxn.apply(this,arguments);},Bxn:function(E){},BcH:function(
Ar){this.AxT(Ar);},UpdateYoungNoTransponderListActions:function(AK){if(this.AWQ===
AK)return;this.AWQ=AK;A.abo([this,this.A_A,this.BcH],0);},ResetYoungNoTransponderListActions:
function(G){if(this.K&&this.K.ResetYoungNoTransponderListActions)return this.K.ResetYoungNoTransponderListActions.
apply(this,arguments);else return C.DeviceClass.Bxw.apply(this,arguments);},Bxw:
function(G){},BH4:function(s){this.ResetYoungNoTransponderListActions(s);},AxN:function(
E){if(this.K&&this.K.AxN)return this.K.AxN.apply(this,arguments);else return C.DeviceClass.
Bw$.apply(this,arguments);},Bw$:function(E){},A1t:function(Ar){this.AxN(Ar);},UpdateTransponderUnlinkIdChangeMethod:
function(Azu){if(this.Aow===Azu)return;this.Aow=Azu;A.abo([this,this.ATF,this.A1t
],0);},Arc:function(Fw,Apf,AJU){if(this.K&&this.K.Arc)return this.K.Arc.apply(this
,arguments);else return C.DeviceClass.BvM.apply(this,arguments);},BvM:function(Fw
,Apf,AJU){this.EI.E9();this.EI.BK=Fw;this.EI.AbB=Apf;this.EI.AVM=AJU;this.EI.EQ(
1);},BBY:function(G){var At=(C.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.
PopupState===9))A.aaS([this,this.BDB],this);},BDB:function(G){this.EI.EQ(2);this.
Ayg();A._GetAutoObject(C.Device).AV(110,false,A.jV,0,null);},AFw:function(E){if(
this.K&&this.K.AFw)return this.K.AFw.apply(this,arguments);else return C.DeviceClass.
Bv_.apply(this,arguments);},Bv_:function(E){},Bcb:function(Ar){this.AFw(Ar);},UpdateBirthRegistrationsListResetOnExport:
function(AK){if(this.ANA===AK)return;this.ANA=AK;A.abo([this,this.A9B,this.Bcb],
0);},AGc:function(E){if(this.K&&this.K.AGc)return this.K.AGc.apply(this,arguments
);else return C.DeviceClass.BwT.apply(this,arguments);},BwT:function(E){},A1l:function(
Ar){this.AGc(Ar);},UpdatePurchasedListResetOnExport:function(AK){if(this.AU0===AK
)return;this.AU0=AK;A.abo([this,this.ATv,this.A1l],0);},BpS:function(){},Aw9:function(
E){if(this.K&&this.K.Aw9)return this.K.Aw9.apply(this,arguments);else return C.DeviceClass.
Bwe.apply(this,arguments);},Bwe:function(E){},Bce:function(Ar){this.Aw9(Ar);},UpdateCountry:
function(Fw){if(this.BK===Fw)return;this.BK=Fw;A.abo([this,this.A9F,this.Bce],0);
},O7:function(E){if(this.K&&this.K.O7)return this.K.O7.apply(this,arguments);else
return C.DeviceClass.Bww.apply(this,arguments);},Bww:function(E){},Bcm:function(
Ar){this.O7(Ar);},UpdateIsRegistrationNoticePending:function(AJO){if(this.IsRegistrationNoticePending===
AJO)return;this.IsRegistrationNoticePending=AJO;A.abo([this,this.AwQ,this.Bcm],0
);},As_:function(){if(this.K&&this.K.As_)return this.K.As_.apply(this,arguments);
else return C.DeviceClass.Bxx.apply(this,arguments);},Bxx:function(){A._GetAutoObject(
C.Device).AV(110,true,A.jV,0,[this,this.BBY]);},AE8:function(){return this.Iq;},
AwF:function(){return this.Abr;},AwI:function(){return this.Am5;},ATy:function(){
return this.ScanState;},AFe:function(){return this.MeasureState;},AFi:function(){
return this.LI;},A9V:function(){return this.Language;},Asg:function(){return this.
TemperatureUnit;},A9E:function(){return this.ANH;},ATo:function(){return this.AEU;
},AwV:function(){return this.OverlayMenu;},A_n:function(){return this.Ac4;},ATA:
function(){return this.SyncState;},A_o:function(){return this.Atu;},AFj:function(
){return this.AWz;},ATx:function(){return this.RatingMode;},Asd:function(){return this.
Ani;},ATC:function(){return this.AWe;},Bmz:function(){return this.AU1;},Bl0:function(
){return this.AutoRegistrationMode;},ATz:function(){return this.Pa;},UG:function(
){return this.A3;},UH:function(){return this.AF;},AFk:function(){return this.K9;
},ATn:function(){return this.MassUnit;},A9o:function(){return this.PH;},ATa:function(
){return this.Avd;},A9z:function(){return this.AutoActions;},Qc:function(){return this.
AnimalType;},A_w:function(){return this.WeightRecordingMode;},ATt:function(){return this.
AGM;},AFb:function(){return this.HJ;},A9t:function(){return this.Aea;},A_x:function(
){return this.WeightRecordingScope;},WW:function(){return this.Gender;},AwN:function(
){return this.ArJ;},AwM:function(){return this.ArI;},AE_:function(){return this.
Kt;},A9v:function(){return this.AMR;},A9J:function(){return this.Anh;},AE9:function(
){return this.Ea;},A_s:function(){return this.AWB;},A9L:function(){return this.APi;
},A9x:function(){return this.ACj;},A_i:function(){return this.AHu;},A_j:function(
){return this.AHv;},A9N:function(){return this.Arw;},A93:function(){return this.
AEW;},A92:function(){return this.AEV;},AwS:function(){return this.ASJ;},AwR:function(
){return this.ASI;},A9D:function(){return this.Aq8;},A9m:function(){return this.
ACb;},A9n:function(){return this.AqS;},AnQ:function(){return this.Ir;},ATg:function(
){return this.AC$;},ATh:function(){return this.ADa;},AFc:function(){return this.
AvD;},AnT:function(){return this.Akf;},ATp:function(){return this.Awz;},AwT:function(
){return this.ASK;},AwL:function(){return this.EartagNrAssignmentMode;},AwH:function(
){return this.Breed;},Bmt:function(){return this.SX;},Bmr:function(){return this.
Rh;},BmR:function(){return this.Tk;},Bl3:function(){return this.Sj;},A9H:function(
){return this.AOG;},AE$:function(){return this.Aq6;},ATD:function(){return this.
Ayq;},A_m:function(){return this.AfM;},ATu:function(){return this.O$;},AFg:function(
){return this.Acg;},A9M:function(){return this.Arv;},UI:function(){return this.Qm;
},BmG:function(){return this.Ah5;},ATb:function(){return this.AgX;},A_f:function(
){return this.AVN;},A_u:function(){return this.AHR;},A_v:function(){return this.
AHS;},A9y:function(){return this.ACk;},A_t:function(){return this.AHQ;},A_y:function(
){return this.AHV;},Bmb:function(){return this.ADh;},BmH:function(){return this.
Ayi;},A91:function(){return this.Awv;},ATE:function(){return this.Alr;},Bms:function(
){return this.ASv;},AwW:function(){return this.WhereAbouts;},A9p:function(){return this.
ACc;},A9q:function(){return this.ACd;},AFd:function(){return this.Ae9;},A9Z:function(
){return this.Awt;},A90:function(){return this.O5;},A94:function(){return this.ASW;
},A95:function(){return this.AS1;},A_A:function(){return this.AWQ;},ATF:function(
){return this.Aow;},A9B:function(){return this.ANA;},ATv:function(){return this.
AU0;},A9F:function(){return this.BK;},AwQ:function(){return this.IsRegistrationNoticePending;
},_Init:function(aArg){C.Table._Init.call(this.Am={I:this},0);C.Table._Init.call(
this.Bt={I:this},0);C.Table._Init.call(this.AgV={I:this},0);A.Core.BaO._Init.call(
this.Aod={I:this},0);C.Table._Init.call(this.PN={I:this},0);this.__proto__=C.DeviceClass;
this.Am.OnSetId(0);this.Bt.OnSetId(1);this.AgV.OnSetId(3);this.PN.OnSetId(4);this.
Pa=A._NewObject(C.Transponder,0);this.SX=A._NewObject(C.Ayf,0);this.Rh=A._NewObject(
C.Av5,0);this.Tk=A._NewObject(C.Av5,0);this.Sj=A._NewObject(C.Ayf,0);this.Qm=A._NewObject(
C.AWv,0);this.EI=A._NewObject(C.Sx,0);var Kd=this._variants();if(Kd){this.K={};Kd.
_Init.call(this,aArg);}A.h7++;},_Done:function(){if(this.K)this.K._Done.call(this
);this.__proto__=null;this.Am._Done();this.Bt._Done();this.AgV._Done();this.Aod.
_Done();this.PN._Done();A.h7--;},_ReInit:function(){this.Am._ReInit();this.Bt._ReInit(
);this.AgV._ReInit();this.Aod._ReInit();this.PN._ReInit();if(this.K)this.K._ReInit.
call(this);},_Mark:function(D){var B;if((B=this.Pa)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.SX)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Rh)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Tk)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Sj)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Qm)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.EI)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Am)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Bt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AgV)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Aod)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
PN)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
D);if(this.K)this.K._Mark(D);},_variants:function(){return A.acq.DeviceClass._variants(
);},K:null,I:null,_cycle:0,_observers:null,_className:"Device::DeviceClass"};C.Device={
_Init:function(){C.DeviceClass._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.ScreenType={UNDEFINED:0,Sleep:1,Boot:2,Home:
3,Charge:4,Sync:5,Settings:6,EditAnimalData:7,AnimalList:8,AnimalListFilter:9,AnimalActionTemperature:
10,AnimalActionRate:11,AlarmList:12,ControlMeasure:13,ControlList:14,RangeTest:15
,DateTimeSettings:16,TemperatureSettings:17,DeviceSettings:18,RegistrationSettings:
19,WatchList:20,AnimalActionWeighing:21,UnitsSettings:22,WeightGainSettings:23,AnimalActionActions:
24,EvaluationMenuMain:25,NewAnimals:26,MassRecordingScreen:27,NewAnimalManualData:
28,AnimalActionUnregister:29,AnimalActionNewbornCare:30,NewAnimalTransponderData:
31,SetTransponderScreen:32,WeightListScreen:33,AutoActionScanScreen:34,ManualActionScanScreen:
35,AnimalSingleInfoScreen:36,InitializationSettings:37,ControlledPowerOff:38,ChargeWarning:
39,AlarmListFilter:40,WatchListFilter:41,DataAcquisitionSettings:42,FreshCowList:
43,FreshCowListFilter:44,SetSaveTransponderScreen:45,NoTransponderList:46,NoTransponderListFilter:
47,AnimalActionPerished:48,NewAnimalSetTransponderScreen:49,AnimalMultiInfoScreen:
50,ActionList:51,ActionListFilter:52,Update:53,NewAnimalCalvingData:54,NewAnimalsSetTransponderScreen:
55,EvaluationTemperatures:56,EvaluationWeights:57,EvaluationRatings:58,EvaluationLosses:
59,TemperatureMeasurement:60,DryCowList:61,DryCowListFilter:62,DeviceMain:63,DeviceService:
64,DeviceCheck:65,EvaluationMenuWeights:66,EvaluationBirthWeights:67,EvaluationWeightsRecent:
68,ListsMain:69,ListsIdManagement:70,NoNaisIdList:71,NoNaisIdListFilter:72,RegistrationsListFilter:
73,BirthRegistrationsList:74,AnimalRegistrationDetails:75,PremisesSettings:76,NewMenu:
77,NewAnimalLoss:78,MotherScanScreen:79,SetSaveNaisIdScreen:80,EditAnimalDataNaisId:
81,DeviceInfo:82,DeviceDatamanagement:83,AnimalEvaluationFilter:84,YoungNoTransponderList:
85,YoungNoTransponderListFilter:86,RegistrationPresettingsSettings:87,RegistrationAutomaticSettings:
88,TransponderAssignmentSettings:89,PurchasedAnimalsList:90,TextInput:91,DeviceAnimalDataMenu:
92,DeviceDeviceDataMenu:93,AnimalActions:94,TransponderUnlinkSettings:95,LAST:96
};C.Operator={Equal:0,None:1,Greater:2,Less:3,Contains:4,Unequal:5};C.MeasureState={
Idle:0,Progress:1,Prediction:2,Ready:3,Error:4,LAST:5};C.StringFilterCriterion={
A4:A.jV,AbI:function(){var Aw=A._NewObject(C.StringFilterCriterion,0);Aw.Fc(this
);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.StringFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},_Init:function(aArg){C.FilterCriterion.
_Init.call(this,aArg);this.__proto__=C.StringFilterCriterion;},_className:"Device::StringFilterCriterion"
};C.Table={CH:function(Ad,A5){if(this.K&&this.K.CH)return this.K.CH.apply(this,arguments
);else return C.ITable.CH.apply(this,arguments);},Wh:function(Ad,A5){if(this.K&&
this.K.Wh)return this.K.Wh.apply(this,arguments);else return C.ITable.Wh.apply(this
,arguments);},H9:function(Ad,A5){if(this.K&&this.K.H9)return this.K.H9.apply(this
,arguments);else return C.ITable.H9.apply(this,arguments);},OnSetId:function(E){
if(this.K&&this.K.OnSetId)return this.K.OnSetId.apply(this,arguments);else return C.
ITable.OnSetId.apply(this,arguments);},B8:function(){if(this.K&&this.K.B8)return this.
K.B8.apply(this,arguments);else return C.ITable.B8.apply(this,arguments);},Bk:function(
E){if(this.K&&this.K.Bk)return this.K.Bk.apply(this,arguments);else return C.ITable.
Bk.apply(this,arguments);},Wi:function(Ad,A5){if(this.K&&this.K.Wi)return this.K.
Wi.apply(this,arguments);else return C.ITable.Wi.apply(this,arguments);},SI:function(
Ad,A5){if(this.K&&this.K.SI)return this.K.SI.apply(this,arguments);else return C.
ITable.SI.apply(this,arguments);},OT:function(){if(this.K&&this.K.OT)return this.
K.OT.apply(this,arguments);else return C.ITable.OT.apply(this,arguments);},OV:function(
Apq){if(this.K&&this.K.OV)return this.K.OV.apply(this,arguments);else return C.ITable.
OV.apply(this,arguments);},YX:function(){if(this.K&&this.K.YX)return this.K.YX.apply(
this,arguments);else return C.ITable.YX.apply(this,arguments);},Z3:function(Ad,A5
,C3){if(this.K&&this.K.Z3)return this.K.Z3.apply(this,arguments);else return C.ITable.
Z3.apply(this,arguments);},Hq:function(Ad,A5,C3){if(this.K&&this.K.Hq)return this.
K.Hq.apply(this,arguments);else return C.ITable.Hq.apply(this,arguments);},Z2:function(
Ad,A5,C3){if(this.K&&this.K.Z2)return this.K.Z2.apply(this,arguments);else return C.
ITable.Z2.apply(this,arguments);},Oo:function(Ad,A5,C3){if(this.K&&this.K.Oo)return this.
K.Oo.apply(this,arguments);else return C.ITable.Oo.apply(this,arguments);},Z1:function(
Ad,A5,C3){if(this.K&&this.K.Z1)return this.K.Z1.apply(this,arguments);else return C.
ITable.Z1.apply(this,arguments);},L9:function(aColumn,A8){if(this.K&&this.K.L9)return this.
K.L9.apply(this,arguments);else return C.ITable.L9.apply(this,arguments);},K2:function(
Ad,A5){if(this.K&&this.K.K2)return this.K.K2.apply(this,arguments);else return C.
ITable.K2.apply(this,arguments);},UW:function(Ad,A5,C3){if(this.K&&this.K.UW)return this.
K.UW.apply(this,arguments);else return C.ITable.UW.apply(this,arguments);},AeM:function(
aColumn,A8){if(this.K&&this.K.AeM)return this.K.AeM.apply(this,arguments);else return C.
ITable.AeM.apply(this,arguments);},E9:function(){if(this.K&&this.K.E9)return this.
K.E9.apply(this,arguments);else return C.ITable.E9.apply(this,arguments);},Aj7:function(
aColumn,A8){if(this.K&&this.K.Aj7)return this.K.Aj7.apply(this,arguments);else return C.
ITable.Aj7.apply(this,arguments);},AeF:function(aColumn,A8){if(this.K&&this.K.AeF
)return this.K.AeF.apply(this,arguments);else return C.ITable.AeF.apply(this,arguments
);},HO:function(){if(this.K&&this.K.HO)return this.K.HO.apply(this,arguments);else
return C.ITable.HO.apply(this,arguments);},AbQ:function(){if(this.K&&this.K.AbQ)
return this.K.AbQ.apply(this,arguments);else return C.ITable.AbQ.apply(this,arguments
);},Q2:function(){if(this.K&&this.K.Q2)return this.K.Q2.apply(this,arguments);else
return C.ITable.Q2.apply(this,arguments);},_Init:function(aArg){C.ITable._Init.call(
this,aArg);this.__proto__=C.Table;var Kd=this._variants();if(Kd){this.K={};Kd._Init.
call(this,aArg);}},_Done:function(){if(this.K)this.K._Done.call(this);this.__proto__=
C.ITable;C.ITable._Done.call(this);},_ReInit:function(){C.ITable._ReInit.call(this
);if(this.K)this.K._ReInit.call(this);},_Mark:function(D){C.ITable._Mark.call(this
,D);if(this.K)this.K._Mark(D);},_variants:function(){return A.acq.Table._variants(
);},K:null,_className:"Device::Table"};C.TableId={Animal:0,Rating:1,Undefined:2,
AnimalGroup:3,CalfDeregistrations:4};C.ScanState={Idle:0,Progress:1,IdScanned:2,
NotFound:3,Error:4,LAST:5};C.RatedAttribute={None:0,Feed:1,Appearance:2,Respiratory:
3,Faeces:4};C.ConverterClass={Ni:null,Alo:function(Apo){var Bd9;var Au1=this.AV6(
Apo/100,0,A._GetAutoObject(C.Device).TemperatureUnit);Bd9=A.abk(Au1,0,1);return Bd9;
},BaY:function(NL){if(NL<=0)return 0;else if(NL<=1)return 5;else if(NL<=2)return 3;
else if(NL<=4)return 2;else if(NL<=6)return 1;else if(NL<=8)return 4;else return 0;
},Aej:function(NL){var a=0;switch(NL){case 3:a=2;break;case 2:a=4;break;case 1:a=
6;break;case 0:a=0;break;case 4:a=8;break;case 5:a=1;break;default:A.ab5("%s",Ot
);}return a;},Atl:function(Er,RN){var NN=A._GetAutoObject(C.Converter).AjK(RN,Er
);switch(NN){case 3:return 1;case 2:return 2;case 1:return 3;case 0:return 4;default:
throw new Error(Qu+NN.toFixed());}},Aib:function(){var B;var D$=A._NewObject(A.Core.
Bp,0).Initialize(A._GetAutoObject(C.Helper).Dq());D$.An3(0);D$.An6(0);D$.An9(0);
return((B=(D$.J5()|0))<0)?B+0x100000000:B;},ACY:function(AtX){var CQ;switch(AtX){
case 36:CQ=M1;break;case 40:CQ=RE;break;case 56:CQ=Vc;break;case 70:CQ=Aan;break;
case 100:CQ=Xq;break;case 124:CQ=IC;break;case 156:CQ=Vd;break;case 158:CQ=Aao;break;
case 191:CQ=Ve;break;case 196:CQ=Aap;break;case 203:CQ=Xr;break;case 208:CQ=Aaq;
break;case 233:CQ=Aar;break;case 246:CQ=Vf;break;case 250:CQ=Xs;break;case 276:CQ=
Pp;break;case 300:CQ=Aas;break;case 348:CQ=Ou;break;case 372:CQ=RF;break;case 380:
CQ=Xt;break;case 392:CQ=Xu;break;case 428:CQ=Vg;break;case 440:CQ=Xv;break;case 442:
CQ=Aat;break;case 470:CQ=Xw;break;case 528:CQ=Xx;break;case 578:CQ=Ts;break;case
616:CQ=RG;break;case 620:CQ=Tt;break;case 642:CQ=Aau;break;case 643:CQ=Tu;break;
case 703:CQ=Aav;break;case 705:CQ=AfW;break;case 724:CQ=Aaw;break;case 752:CQ=Xy;
break;case 756:CQ=Aax;break;case 792:CQ=Qv;break;case 804:CQ=Aif;break;case 826:
CQ=KN;break;case 840:CQ=Ac_;break;default:CQ=AtX.toFixed();}return CQ;},Alv:function(
M6){var AaO;if((M6<10000)&&(A._GetAutoObject(C.Device).O5===2))AaO=2;else if((M6<
100000)&&!!A._GetAutoObject(C.Device).O5)AaO=1;else AaO=0;return this.Tr(M6,AaO,
false);},AyD:function(M6,AaO){return this.Tr(M6,AaO,false);},Tr:function(M6,AaO,
BBr){var B;var Al7=A.jV;switch(A._GetAutoObject(C.Device).MassUnit){case 0:if(BBr
)Al7=A.abl(M6,0,0);else{var BfA=M6<0;if(AaO<3)M6=M6+(((BfA?-1:1)*5)*(Math.pow(10
,2-AaO)|0));Al7=(((((B=M6)>-2147483648)?Math.abs(B):B)/1000)|0).toFixed();if(AaO>
0)Al7=Al7+(LM+A.abV(A.abl((((B=M6)>-2147483648)?Math.abs(B):B)%1000,3,10),AaO));
if(BfA)Al7=Aig+Al7;}break;case 1:Al7=A.abk(M6/453.592,0,AaO);break;default:A.ab5(
"%s%s",AoH,A._GetAutoObject(C.Device).MassUnit.toFixed());}return Al7;},Ayt:function(
HW){var A5y=HW.toFixed();var BhR=A5y.length;if((BhR>=14)&&(BhR<=15)){var AAo=this.
Aov(HW);var AzU=A._GetAutoObject(C.Converter).ACY(AAo);A5y=(AzU+NH)+A.abm(A._GetAutoObject(
C.Helper).Q0(HW,0,12),12,10);}return A5y;},Anl:function(Mi){switch(Mi){case 0:return A.
aaL(A.ach.ARh);case 1:return A.aaL(A.ach.AEe);case 2:return A.aaL(A.ach.AEi);default:{
A.ab5("%s%e",Xz,Mi);return null;}}},A6c:function(BzG){switch(BzG){case 0:return A.
aaL(A.ach.Awb);case 1:return A.aaL(A.ach.AEa);case 2:return A.aaL(A.ach.ARa);default:
throw new Error(AoI);}},Aeh:function(AJ4){switch(AJ4){case 0:case 14:return A.aaL(
A.ach.Akg);case 2:return A.aaL(A.ach.ArR);case 1:return A.aaL(A.ach.Ahr);case 3:
switch(A._GetAutoObject(C.Device).MassUnit){case 0:return A.aaL(A.ach.AEo);case 1:
return A.aaL(A.ach.AEp);default:throw new Error(Aay+A._GetAutoObject(C.Device).MassUnit.
toFixed());}break;case 4:return A.aaL(A.ach.AQy);case 5:return A.aaL(A.ach.AQz);
case 6:return A.aaL(A.ach.AQE);case 7:return A.aaL(A.ach.APW);case 8:case 13:return A.
aaL(A.ach.AP3);case 9:return A.aaL(A.ach.ADN);case 10:return A.aaL(A.ach.AP2);case
12:return A.aaL(A.ach.AP4);case 11:return A.aaL(A.ach.AQK);default:throw new Error(
AfX+AJ4.toFixed());}},Bir:function(Azy){switch(Azy){case 0:return A.aaL(A.ach.AQ$
);case 3:return A.aaL(A.ach.ArR);case 1:return A.aaL(A.ach.Ahr);case 2:return A.
_GetAutoObject(A.acj.DV).Bez();default:throw new Error(AfX+Azy.toFixed());}},Bi0:
function(AtX){switch(AtX){case 977:return Ac$;case 978:return Tv;case 980:return AoJ;
case 981:return AoK;case 982:return AoL;case 983:return AoM;case 984:return AfY;
case 985:return Aly;default:return A.aaR(A.acf.Unknown);}},Bjj:function(Adl){switch(
Adl){case 1:return 0x278A;case 2:return 0x278B;case 3:return 0x278C;case 4:return 0x278D;
case 5:return 0x278E;case 6:return 0x278F;case 7:return 0x2790;case 8:return 0x2791;
case 9:return 0x2792;case 10:return 0x2793;default:return 0x20;}},Bro:function(HW
){if(!HW)return-1;return(HW%100000000)|0;},Bj2:function(Apn,aFilter){var B;if(!aFilter
)return AoN;var ApS=Aih;var Aw=aFilter.APq();while(!!Aw){ApS=ApS+A._GetAutoObject(
C.Helper).A7P(Apn,Aw);Aw=aFilter.APv(Aw);if(!!Aw)ApS=ApS+NI;}ApS=ApS+Pq;return ApS;
},A8v:function(Bda){var Fw=0;switch(Bda){case 14:Fw=2;break;case 13:Fw=4;break;case
6:Fw=36;break;case 25:Fw=17;break;case 11:Fw=9;break;case 17:Fw=11;break;case 0:
Fw=39;break;case 10:Fw=26;break;case 12:Fw=12;break;case 5:Fw=14;break;case 3:Fw=
15;break;case 1:Fw=10;break;case 8:Fw=16;break;case 18:Fw=18;break;case 4:Fw=20;
break;case 19:Fw=21;break;case 20:Fw=24;break;case 26:Fw=22;break;case 15:Fw=27;
break;case 21:Fw=28;break;case 22:Fw=29;break;case 23:Fw=30;break;case 9:Fw=31;break;
case 27:Fw=33;break;case 2:Fw=13;break;case 24:Fw=32;break;case 7:Fw=35;break;case
16:Fw=37;break;default:A.ab5("%s%e",AoO,Bda);}return Fw;},Biq:function(Azy){switch(
Azy){case 0:return 1;case 3:return 0;case 1:return 2;case 2:switch(A._GetAutoObject(
C.Device).MassUnit){case 0:return 3;case 1:return 4;default:throw new Error(Aay+
A._GetAutoObject(C.Device).MassUnit.toFixed());}break;default:throw new Error(AfX+
Azy.toFixed());}},AjO:function(Apy){switch(Apy){case 0:switch(A._GetAutoObject(C.
Device).MassUnit){case 0:return A.aaL(A.ach.AQv);case 1:return A.aaL(A.ach.AQu);
default:throw new Error(Aay+A._GetAutoObject(C.Device).MassUnit.toFixed());}break;
case 1:return A.aaL(A.ach.AQ9);case 9:return A.aaL(A.ach.AQr);case 4:return A.aaL(
A.ach.ARu);case 6:return A.aaL(A.ach.ARv);case 8:return A.aaL(A.ach.AQF);case 2:
return A.aaL(A.ach.ARz);case 3:return A.aaL(A.ach.ARt);case 7:return A.aaL(A.ach.
ARA);case 5:return A.aaL(A.ach.ARB);case 10:switch(A._GetAutoObject(C.Device).MassUnit
){case 0:return A.aaL(A.ach.ARI);case 1:return A.aaL(A.ach.ARH);default:throw new
Error(Aay+A._GetAutoObject(C.Device).MassUnit.toFixed());}break;case 11:return A.
aaL(A.ach.AQL);case 12:return A.aaL(A.ach.ARb);case 16:return A.aaL(A.ach.ARc);case
19:case 13:case 14:case 18:case 15:case 17:return A.aaL(A.aci.T$);default:throw new
Error(RH+Apy.toFixed());}},AOe:function(AtX){switch(AtX){case 40:return 1;case 56:
return 3;case 70:return 2;case 100:return 4;case 124:return 5;case 156:return 7;
case 158:return 36;case 191:return 17;case 196:return 8;case 203:return 9;case 208:
return 11;case 233:return 12;case 246:return 14;case 250:return 15;case 276:return 10;
case 300:return 16;case 348:return 18;case 372:return 19;case 380:return 20;case
392:return 21;case 428:return 24;case 440:return 22;case 442:return 23;case 470:
return 25;case 528:return 26;case 578:return 27;case 616:return 28;case 620:return 29;
case 642:return 30;case 643:return 31;case 703:return 34;case 705:return 33;case
724:return 13;case 752:return 32;case 756:return 6;case 792:return 35;case 804:return 37;
case 826:return 38;case 840:return 39;default:return 0;}},Tn:function(HW){var AAo=
this.Aov(HW);return this.AOe(AAo);},Aov:function(HW){return A._GetAutoObject(C.Helper
).Q0(HW,12,3)|0;},Bbf:function(Aps,Er){if(Aps<A._GetAutoObject(C.Helper).ADJ(Er)
)return 1;else if(Aps<A._GetAutoObject(C.Helper).ADI(Er))return 2;else return 3;
},ADv:function(Bzj){switch(Bzj){case 1:return 1;case 2:return 2;case 3:return 3;
case 4:return 4;case 5:return 5;case 6:return 6;case 7:return 7;case 8:return 8;
case 9:return 9;case 10:return 10;case 11:return 11;case 12:return 12;case 13:return 13;
case 14:return 14;case 15:return 15;case 16:return 16;default:return 0;}},AV6:function(
A8,AJW,AJX){if(AJW===AJX)return A8;if(!AJW&&(AJX===1)){var result=((A8*9)/5)+32;
return result;}if((AJW===1)&&!AJX){var result=((A8-32)*5)/9;return result;}throw new
Error(((Alz+AJW.toFixed())+AoP)+AJX.toFixed());},A7y:function(Ed){switch(Ed){case
0:return AoQ;case 1:return A.jV;case 2:return AfZ;case 3:return AoR;case 4:return A.
aaR(A.acf.Contains);case 5:return Aaz;default:{A.ab5("%s%e",Af0,Ed);return A.jV;
}}},A6B:function(Adj){return this.Ni.AeE(Adj);},BkK:function(Adj){return this.Ni.
Am7(Adj);},BiI:function(AtW){var AAX=0;switch(AtW){case 0:AAX=1;break;case 1:AAX=
2;break;case 2:AAX=3;break;case 3:AAX=4;break;default:A.ab5("%s%e",HC,AtW);}return AAX;
},AjK:function(A1L,Er){if(A1L>=A._GetAutoObject(C.Helper).A7K(Er))return 3;else if(
A1L>=A._GetAutoObject(C.Helper).ADw(Er))return 2;else if(A1L<A._GetAutoObject(C.
Device).Ac4)return 0;else return 1;},Ag_:function(Fw){var BG=-1;switch(Fw){case 0:
BG=0;break;case 1:BG=40;break;case 2:BG=70;break;case 3:BG=56;break;case 4:BG=100;
break;case 5:BG=124;break;case 6:BG=756;break;case 7:BG=156;break;case 8:BG=196;
break;case 9:BG=203;break;case 10:BG=276;break;case 11:BG=208;break;case 12:BG=233;
break;case 13:BG=724;break;case 14:BG=246;break;case 15:BG=250;break;case 16:BG=
300;break;case 17:BG=191;break;case 18:BG=348;break;case 19:BG=372;break;case 20:
BG=380;break;case 21:BG=392;break;case 22:BG=440;break;case 23:BG=442;break;case
24:BG=428;break;case 25:BG=470;break;case 26:BG=528;break;case 27:BG=578;break;case
28:BG=616;break;case 29:BG=620;break;case 30:BG=642;break;case 31:BG=643;break;case
32:BG=752;break;case 33:BG=705;break;case 34:BG=703;break;case 35:BG=792;break;case
36:BG=158;break;case 37:BG=804;break;case 38:BG=826;break;case 39:BG=840;break;default:
throw new Error(Af1+Fw.toFixed());}return BG;},BaW:function(HW){return A._GetAutoObject(
C.Helper).Q0(HW,8,2)|0;},AWk:function(HW){var BBm=this.BaW(HW);return this.ADv(BBm
);},AMJ:function(Ek){var RP=19;switch(Ek){case 0:break;case 4:RP=7;break;case 32:
case 2048:RP=9;break;case 4096:RP=11;break;case 32768:RP=14;break;case 524288:RP=
18;break;case 65536:RP=15;break;case 128:RP=17;break;case 16:RP=1;break;case 16384:
RP=12;break;case 1024:RP=8;break;case 2:RP=3;break;case 131072:RP=16;break;case 1:
RP=2;break;case 8:RP=5;break;case 256:RP=10;break;default:throw new Error(AlA+Ek.
toFixed());}return RP;},BaV:function(HW){return A._GetAutoObject(C.Helper).Q0(HW
,10,2)|0;},Bi1:function(Fw){var BG=this.Ag_(Fw);return this.ACY(BG);},Ach:function(
Ml){var A3V=Ml.toFixed();var Bft=A3V.length;if((Bft>=14)&&(Bft<=15)){var II=this.
Tn(Ml);var Auj;switch(II){case 1:Auj=9;break;case 10:if(!A._GetAutoObject(C.Helper
).Q0(Ml,10,2))Auj=10;else Auj=12;break;default:Auj=12;}var AzU=A._GetAutoObject(
C.Converter).Bi1(II);A3V=(AzU+NH)+A.abm(A._GetAutoObject(C.Helper).Q0(Ml,0,Auj),
Auj,10);}return A3V;},Brr:function(HW){var BG=this.Aov(HW);return this.ACY(BG);}
,_Init:function(aArg){C.Ni._Init.call(this.Ni={I:this},0);this.__proto__=C.ConverterClass;
A.h7++;},_Done:function(){this.__proto__=null;this.Ni._Done();A.h7--;},_ReInit:function(
){this.Ni._ReInit();},_Mark:function(D){var B;if((B=this.Ni)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Device::ConverterClass"};C.Converter={_Init:function(){C.ConverterClass.
_Init.call(this,0);},_ReInit:function(){},_variants:function(){return this;},_this:
null};C.MinLowTemperature=3000;C.MaxHighTemperature=5000;C.TemperatureStep=10;C.
RatingTableFields={Id:0,AnimalId:1,FeedAssessment:2,AppearanceAssessment:3,RespiratoryAssessment:
4,FaecesAssessment:5,Timestamp:6,Temperature:7,BodyWeight:8,RatingTemperature:9};
C.Animal={TransponderId:0,NaisId:0,NaisIdMother:0,Id:0,VisualId:0,GroupId:0,DateOfBirth:
0,LocationId:0,LastTemperature:0,TimestampLastControl:0,TimestampLastWatch:0,TimestampExpirationFeverAlarm:
0,TimestampAlarm:0,LastBodyWeight:0,TimestampLastWeighing:0,FirstBodyWeight:0,TimestampFirstWeighing:
0,FirstBodyWeightId:0,DateOfLastCalving:0,LactationNumber:0,TimestampLastTemperature:
0,TimestampLastAssessment:0,ReasonOfLeaving:0,WhereAbouts:0,EaseOfDelivery:0,Breed:
0,AnimalType:0,LastRatingTemperature:0,WorstAssessment:0,BirthType:0,Gender:2,IsDry:
false,IsRegistrationNoticePending:false,IsPerished:false,IsFever:false,IsWatch:false
,IsRegistered:false,IsControl:false,IsAlarm:false,EP:function(Ad,AH){var HI=C.Row.
EP.call(this,Ad,AH);if(HI&&!!AH){this.OnSetId(AH.CH(Ad,0));this.S6(AH.CH(Ad,1));
this.Acq(AH.CH(Ad,2));this.An5(AH.CH(Ad,3));this.Rm(AH.Hx(Ad,4));this.J7(AH.APs(
Ad,7));this.AkR(AH.Bki(Ad,6));this.EF(AH.Anm(Ad,14));this.NA(AH.K2(Ad,22));this.
Ny(AH.K2(Ad,26));this.AxS(AH.Jf(Ad,13));this.Afl(AH.H9(Ad,8));this.AxJ(AH.Hx(Ad,
15));this.AUw(AH.Hx(Ad,31));this.Afq(AH.A7Z(Ad,5));this.AT5(AH.Jf(Ad,17));this.UN(
AH.H9(Ad,11));this.AUv(AH.Hx(Ad,16));this.AUy(AH.Hx(Ad,30));this.AkZ(AH.H9(Ad,9)
);this.Afo(AH.H9(Ad,12));this.AUx(AH.Hx(Ad,20));this.AxL(AH.Hx(Ad,21));this.Afn(
AH.H9(Ad,10));this.Axn(AH.H9(Ad,27));this.AFW(AH.ADE(Ad,18));this.AGo(AH.Hx(Ad,19
));this.Axi(AH.ADE(Ad,23));this.AxK(AH.Hx(Ad,24));this.ATX(AH.CH(Ad,25));this.Aw$(
AH.Hx(Ad,28));this.Axo(AH.CH(Ad,29));this.Asy(AH.H9(Ad,38));this.Og(AH.Bkj(Ad,32
));this.AkT(AH.Bko(Ad,33));this.An7(AH.K2(Ad,35));this.NB(AH.APA(Ad,34));this.O7(
AH.H9(Ad,37));this.AGd(AH.Bkx(Ad,36));}return HI;},Cj:function(AH){var HI=C.Row.
Cj.call(this,AH);if(HI&&!!AH){var Jy=AH.OT();if(Jy<=0)A.ab5("%s",RI);else{var AAz=
this.Anw();if(AAz)this.CN=AH.YX();else AH.Hq(this.CN,0,this.Id);AH.Hq(this.CN,1,
this.VisualId);AH.Hq(this.CN,2,this.GroupId);AH.Hq(this.CN,3,this.LocationId);AH.
AcL(this.CN,4,this.DateOfBirth);AH.Bqe(this.CN,7,this.Gender);AH.Bqa(this.CN,6,this.
BirthType);AH.Bp_(this.CN,14,this.AnimalType);AH.UW(this.CN,22,this.TransponderId
);AH.UW(this.CN,26,this.NaisId);AH.Alf(this.CN,13,this.WorstAssessment);AH.Oo(this.
CN,8,this.IsAlarm);AH.AcL(this.CN,15,this.TimestampAlarm);AH.Oo(this.CN,11,this.
IsFever);AH.AcL(this.CN,16,this.TimestampExpirationFeverAlarm);AH.Oo(this.CN,9,this.
IsControl);AH.Oo(this.CN,12,this.IsWatch);AH.AcL(this.CN,20,this.TimestampLastControl
);AH.AcL(this.CN,21,this.TimestampLastWatch);AH.Oo(this.CN,10,this.IsRegistered);
AH.Oo(this.CN,27,this.IsPerished);AH.AcL(this.CN,28,this.DateOfLastCalving);AH.Hq(
this.CN,29,this.LactationNumber);AH.Oo(this.CN,38,this.IsDry);AH.Bqc(this.CN,32,
this.Breed);AH.Bqd(this.CN,33,this.EaseOfDelivery);AH.UW(this.CN,35,this.NaisIdMother
);AH.Bqj(this.CN,34,this.WhereAbouts);AH.Oo(this.CN,37,this.IsRegistrationNoticePending
);AH.Bqi(this.CN,36,this.ReasonOfLeaving);HI=AH.OV(Jy);if(AAz)this.OnSetId(AH.AbQ(
));}}return HI;},Gu:function(){C.Row.Gu.call(this);this.OnSetId(-1);this.Afn(true
);},E9:function(){C.Row.E9.call(this);this.OnSetId(0);this.S6(0);this.Acq(0);this.
An5(0);this.Rm(0);this.J7(A._GetAutoObject(C.Device).Gender);this.AkR(0);this.EF(
A._GetAutoObject(C.Device).AnimalType);this.NA(0);this.Ny(0);this.AxS(0);this.Afl(
false);this.AxJ(0);this.AUw(0);this.Afq(0);this.AT5(0);this.UN(false);this.AUy(0
);this.AUv(0);this.AkZ(false);this.Afo(false);this.AUx(0);this.AxL(0);this.Afn(false
);this.Axn(false);this.AFW(0);this.AGo(0);this.Axi(0);this.AxK(0);this.ATX(-1);this.
Aw$(0);this.Axo(0);this.Asy(false);this.Og(0);this.AkT(0);this.An7(0);this.NB(0);
this.O7(false);this.AGd(0);},OnSetId:function(E){if(this.Id===E)return;this.Id=E;
A.abo([this,this.Rk,this.OnSetId],0);},S6:function(E){if(this.VisualId===E)return;
this.VisualId=E;A.abo([this,this.Ash,this.S6],0);},Acq:function(E){if(this.GroupId===
E)return;this.GroupId=E;A.abo([this,this.Bmi,this.Acq],0);},Rm:function(E){if(this.
DateOfBirth===E)return;this.DateOfBirth=E;A.abo([this,this.AwJ,this.Rm],0);},J7:
function(E){if(this.Gender===E)return;this.Gender=E;A.abo([this,this.WW,this.J7]
,0);},AkR:function(E){if(this.BirthType===E)return;this.BirthType=E;A.abo([this,
this.ATe,this.AkR],0);},An5:function(E){if(this.LocationId===E)return;this.LocationId=
E;A.abo([this,this.A9Y,this.An5],0);},Afq:function(E){if(this.LastTemperature===
E)return;this.LastTemperature=E;A.abo([this,this.A9X,this.Afq],0);},Afl:function(
E){if(this.IsAlarm===E)return;this.IsAlarm=E;A.abo([this,this.A9P,this.Afl],0);}
,AkZ:function(E){if(this.IsControl===E)return;this.IsControl=E;A.abo([this,this.
Bml,this.AkZ],0);},Afn:function(E){if(this.IsRegistered===E)return;this.IsRegistered=
E;A.abo([this,this.Bmo,this.Afn],0);},Afo:function(E){if(this.IsWatch===E)return;
this.IsWatch=E;A.abo([this,this.A9T,this.Afo],0);},AxS:function(E){if(this.WorstAssessment===
E)return;this.WorstAssessment=E;A.abo([this,this.A_z,this.AxS],0);},UN:function(
E){if(this.IsFever===E)return;this.IsFever=E;A.abo([this,this.A9Q,this.UN],0);},
AUx:function(E){if(this.TimestampLastControl===E)return;this.TimestampLastControl=
E;A.abo([this,this.BmO,this.AUx],0);},AxL:function(E){if(this.TimestampLastWatch===
E)return;this.TimestampLastWatch=E;A.abo([this,this.BmQ,this.AxL],0);},AT5:function(
E){if(this.LastRatingTemperature===E)return;this.LastRatingTemperature=E;A.abo([
this,this.Bmq,this.AT5],0);},AUv:function(E){if(this.TimestampExpirationFeverAlarm===
E)return;this.TimestampExpirationFeverAlarm=E;A.abo([this,this.BmM,this.AUv],0);
},AxJ:function(E){if(this.TimestampAlarm===E)return;this.TimestampAlarm=E;A.abo([
this,this.BmL,this.AxJ],0);},EF:function(E){if(this.AnimalType===E)return;this.AnimalType=
E;A.abo([this,this.Qc,this.EF],0);},AFW:function(E){if(this.LastBodyWeight===E)return;
this.LastBodyWeight=E;A.abo([this,this.A9W,this.AFW],0);},AGo:function(E){if(this.
TimestampLastWeighing===E)return;this.TimestampLastWeighing=E;A.abo([this,this.A_l
,this.AGo],0);},NA:function(E){if(this.TransponderId===E)return;this.TransponderId=
E;A.abo([this,this.AnW,this.NA],0);},R_:function(){return A._GetAutoObject(C.Helper
).Mo(this.DateOfBirth,A._GetAutoObject(C.Helper).Dq());},Axi:function(E){if(this.
FirstBodyWeight===E)return;this.FirstBodyWeight=E;A.abo([this,this.ATj,this.Axi]
,0);},AxK:function(E){if(this.TimestampFirstWeighing===E)return;this.TimestampFirstWeighing=
E;A.abo([this,this.ATB,this.AxK],0);},ArW:function(){var Px=A._NewObject(A.Core.
Bp,0);Px.Initialize(this.DateOfBirth);var A2_=A._NewObject(A.Core.Bp,0);A2_.Initialize(
this.TimestampFirstWeighing);if(((Px.Year===A2_.Year)&&(Px.Acm()===A2_.Acm()))&&(
this.FirstBodyWeight>0))return true;else return false;},Aie:function(AJP){var AaY;
var Au6;if(this.TimestampLastWeighing>0){Au6=this.TimestampLastWeighing;AaY=this.
LastBodyWeight;}else{Au6=this.DateOfBirth;AaY=A._GetAutoObject(C.Helper).AbP(this.
AnimalType);}return A._GetAutoObject(C.Helper).Aie(AaY,Au6,AJP,this.AnimalType);
},ATX:function(E){if(this.FirstBodyWeightId===E)return;this.FirstBodyWeightId=E;
A.abo([this,this.Bmh,this.ATX],0);},Aok:function(Bdy){this.Afl(Bdy);if(Bdy){if(!
this.TimestampAlarm)this.AxJ(A._GetAutoObject(C.Helper).Dq());}else this.AxJ(0);
},Ny:function(E){if(this.NaisId===E)return;this.NaisId=E;A.abo([this,this.AnU,this.
Ny],0);},AHb:function(Bdu){this.Afo(Bdu);if(Bdu){if(!this.TimestampLastWatch)this.
AxL(A._GetAutoObject(C.Helper).Dq());}else this.AxL(0);},Aw$:function(E){if(this.
DateOfLastCalving===E)return;this.DateOfLastCalving=E;A.abo([this,this.Bl9,this.
Aw$],0);},Axo:function(E){if(this.LactationNumber===E)return;this.LactationNumber=
E;A.abo([this,this.Bmp,this.Axo],0);},Axn:function(E){if(this.IsPerished===E)return;
this.IsPerished=E;A.abo([this,this.Bmn,this.Axn],0);},AUy:function(E){if(this.TimestampLastTemperature===
E)return;this.TimestampLastTemperature=E;A.abo([this,this.BmP,this.AUy],0);},AUw:
function(E){if(this.TimestampLastAssessment===E)return;this.TimestampLastAssessment=
E;A.abo([this,this.BmN,this.AUw],0);},Og:function(E){if(this.Breed===E)return;this.
Breed=E;A.abo([this,this.AwH,this.Og],0);},AkT:function(E){if(this.EaseOfDelivery===
E)return;this.EaseOfDelivery=E;A.abo([this,this.ATi,this.AkT],0);},NB:function(E
){if(this.WhereAbouts===E)return;this.WhereAbouts=E;A.abo([this,this.AwW,this.NB
],0);},An7:function(E){if(this.NaisIdMother===E)return;this.NaisIdMother=E;A.abo([
this,this.ATq,this.An7],0);},AGd:function(E){if(this.ReasonOfLeaving===E)return;
this.ReasonOfLeaving=E;A.abo([this,this.BmB,this.AGd],0);},O7:function(E){if(this.
IsRegistrationNoticePending===E)return;this.IsRegistrationNoticePending=E;A.abo([
this,this.AwQ,this.O7],0);},Asy:function(E){if(this.IsDry===E)return;this.IsDry=
E;A.abo([this,this.Bmm,this.Asy],0);},Rk:function(){return this.Id;},Ash:function(
){return this.VisualId;},Bmi:function(){return this.GroupId;},AwJ:function(){return this.
DateOfBirth;},WW:function(){return this.Gender;},ATe:function(){return this.BirthType;
},A9Y:function(){return this.LocationId;},A9X:function(){return this.LastTemperature;
},A9P:function(){return this.IsAlarm;},Bml:function(){return this.IsControl;},Bmo:
function(){return this.IsRegistered;},A9T:function(){return this.IsWatch;},A_z:function(
){return this.WorstAssessment;},A9Q:function(){return this.IsFever;},BmO:function(
){return this.TimestampLastControl;},BmQ:function(){return this.TimestampLastWatch;
},Bmq:function(){return this.LastRatingTemperature;},BmM:function(){return this.
TimestampExpirationFeverAlarm;},BmL:function(){return this.TimestampAlarm;},Qc:function(
){return this.AnimalType;},A9W:function(){return this.LastBodyWeight;},A_l:function(
){return this.TimestampLastWeighing;},AnW:function(){return this.TransponderId;}
,ATj:function(){return this.FirstBodyWeight;},ATB:function(){return this.TimestampFirstWeighing;
},Bmh:function(){return this.FirstBodyWeightId;},AnU:function(){return this.NaisId;
},Bl9:function(){return this.DateOfLastCalving;},Bmp:function(){return this.LactationNumber;
},Bmn:function(){return this.IsPerished;},BmP:function(){return this.TimestampLastTemperature;
},BmN:function(){return this.TimestampLastAssessment;},AwH:function(){return this.
Breed;},ATi:function(){return this.EaseOfDelivery;},AwW:function(){return this.WhereAbouts;
},ATq:function(){return this.NaisIdMother;},BmB:function(){return this.ReasonOfLeaving;
},AwQ:function(){return this.IsRegistrationNoticePending;},Bmm:function(){return this.
IsDry;},_Init:function(aArg){C.Row._Init.call(this,aArg);this.__proto__=C.Animal;
this.TableId=0;},_className:"Device::Animal"};C.Row={CN:-1,TableId:2,EP:function(
Ad,AH){if(!AH){A.ab5("%s",(Aii+this.CN.toFixed())+Aij);return false;}else if(AH.
Id!==this.TableId)throw new Error(AlB);else if((Ad<0)||(Ad>=AH.B8())){A.ab5("%s"
,(((Aik+this.CN.toFixed())+AlC)+AH.B8().toFixed())+Af2);return false;}this.CN=Ad;
return true;},Cj:function(AH){if(!AH){A.ab5("%s",(Aii+this.CN.toFixed())+Aij);return false;
}else if(AH.Id!==this.TableId)throw new Error(AlB);else if(this.Anw()&&AH.Lr()){
A.ab5("%s",AoS+AH.HO().toFixed());return false;}else if(!this.Anw()&&((this.CN<0
)||(this.CN>=AH.B8()))){A.ab5("%s",(((Aik+this.CN.toFixed())+AlC)+AH.B8().toFixed(
))+Af2);return false;}return true;},Gu:function(){this.E9();this.CN=-1;},Anw:function(
){return this.CN===-1;},E9:function(){this.CN=-2;},ArC:function(){return this.CN
!==-2;},A9$:function(){return this.CN;},A$z:function(E){this.CN=E;},_Init:function(
aArg){this.__proto__=C.Row;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::Row"};C.Rating={
Temperature:0,Id:0,AnimalId:0,Timestamp:0,BodyWeight:0,RatingTemperature:0,Faeces:
0,Respiratory:0,Appearance:0,Feed:0,EP:function(Ad,AH){var HI=C.Row.EP.call(this
,Ad,AH);if(HI&&!!AH){this.OnSetId(AH.CH(Ad,0));this.OnSetAnimalId(AH.CH(Ad,1));this.
OnSetTimestamp(AH.Hx(Ad,6));this.OnSetFeed(AH.Jf(Ad,2));this.OnSetAppearance(AH.
Jf(Ad,3));this.OnSetRespiratory(AH.Jf(Ad,4));this.OnSetFaeces(AH.Jf(Ad,5));this.
OnSetTemperature(AH.A7Z(Ad,7));this.OnSetBodyWeight(AH.ADE(Ad,8));this.OnSetRatingTemperature(
AH.Jf(Ad,9));}return HI;},Cj:function(AH){if(this.K&&this.K.Cj)return this.K.Cj.
apply(this,arguments);else return C.Rating.BbU.apply(this,arguments);},BbU:function(
AH){var HI=C.Row.Cj.call(this,AH);if((HI&&!!AH)&&(AH.Id===1)){var Jy=AH.OT();if(
Jy<=0)A.ab5("%s",RI);else{var AAz=this.Anw();if(AAz)this.CN=AH.YX();else AH.Hq(this.
CN,0,this.Id);AH.Hq(this.CN,1,this.AnimalId);AH.AcL(this.CN,6,this.Timestamp);AH.
Alf(this.CN,2,this.Feed);AH.Alf(this.CN,3,this.Appearance);AH.Alf(this.CN,4,this.
Respiratory);AH.Alf(this.CN,5,this.Faeces);AH.Bav(this.CN,7,this.Temperature);AH.
AVw(this.CN,8,this.BodyWeight);AH.Alf(this.CN,9,this.RatingTemperature);AH.OV(Jy
);if(AAz)this.OnSetId(AH.AbQ());var RR=A._GetAutoObject(C.Device).Am;var Ad=A._GetAutoObject(
C.Device).Am.L9(0,this.AnimalId);if(Ad>=0){var Cz=A._NewObject(C.Animal,0);Cz.EP(
Ad,RR);if(this.Temperature>0)Cz.UN(A._GetAutoObject(C.Helper).A8p(this));if((this.
Temperature>0)&&A._GetAutoObject(C.Helper).AGU(this)){var OD=A._GetAutoObject(C.
Helper).ARW(this);Cz.AkZ(OD);Cz.Aok(OD);}else if(this.Temperature>0){var OD=(A._GetAutoObject(
C.Helper).ARW(this)||(Cz.WorstAssessment===2))||(Cz.WorstAssessment===1);Cz.AkZ(
OD);Cz.Aok(OD);}else{var OD=A._GetAutoObject(C.Helper).ARW(this)||Cz.IsFever;Cz.
AkZ(OD);Cz.Aok(OD);}Cz.Cj(RR);}}}return HI;},Gu:function(){C.Row.Gu.call(this);this.
OnSetTimestamp(A._GetAutoObject(C.Helper).Dq());this.OnSetId(-1);},E9:function(){
C.Row.E9.call(this);this.OnSetTimestamp(0);this.OnSetId(0);this.OnSetAnimalId(0);
this.OnSetFeed(0);this.OnSetAppearance(0);this.OnSetRespiratory(0);this.OnSetFaeces(
0);this.OnSetTemperature(0);this.OnSetBodyWeight(0);this.OnSetRatingTemperature(
0);},OnSetTemperature:function(E){if(this.Temperature===E)return;this.Temperature=
E;A.abo([this,this.BmK,this.OnSetTemperature],0);},OnSetId:function(E){if(this.Id===
E)return;this.Id=E;A.abo([this,this.Rk,this.OnSetId],0);},OnSetAnimalId:function(
E){if(this.AnimalId===E)return;this.AnimalId=E;A.abo([this,this.BlX,this.OnSetAnimalId
],0);},OnSetFeed:function(E){if(this.Feed===E)return;this.Feed=E;A.abo([this,this.
Bme,this.OnSetFeed],0);},OnSetAppearance:function(E){if(this.Appearance===E)return;
this.Appearance=E;A.abo([this,this.BlY,this.OnSetAppearance],0);},OnSetRespiratory:
function(E){if(this.Respiratory===E)return;this.Respiratory=E;A.abo([this,this.BmC
,this.OnSetRespiratory],0);},OnSetFaeces:function(E){if(this.Faeces===E)return;this.
Faeces=E;A.abo([this,this.Bmc,this.OnSetFaeces],0);},OnSetTimestamp:function(E){
if(this.Timestamp===E)return;this.Timestamp=E;A.abo([this,this.A_k,this.OnSetTimestamp
],0);},Bp$:function(NM,A8){switch(NM){case 2:this.OnSetAppearance(A8);break;case
1:this.OnSetFeed(A8);break;case 4:this.OnSetFaeces(A8);break;case 3:this.OnSetRespiratory(
A8);break;default:;}},Bkg:function(NM){switch(NM){case 2:return this.Appearance;
case 1:return this.Feed;case 4:return this.Faeces;case 3:return this.Respiratory;
default:return 0;}},OnSetRatingTemperature:function(E){if(this.RatingTemperature===
E)return;this.RatingTemperature=E;A.abo([this,this.BmA,this.OnSetRatingTemperature
],0);},OnSetBodyWeight:function(E){if(this.BodyWeight===E)return;this.BodyWeight=
E;A.abo([this,this.Bl2,this.OnSetBodyWeight],0);},BmK:function(){return this.Temperature;
},Rk:function(){return this.Id;},BlX:function(){return this.AnimalId;},Bme:function(
){return this.Feed;},BlY:function(){return this.Appearance;},BmC:function(){return this.
Respiratory;},Bmc:function(){return this.Faeces;},A_k:function(){return this.Timestamp;
},BmA:function(){return this.RatingTemperature;},Bl2:function(){return this.BodyWeight;
},_Init:function(aArg){C.Row._Init.call(this,aArg);this.__proto__=C.Rating;this.
TableId=1;var Kd=this._variants();if(Kd){this.K={};Kd._Init.call(this,aArg);}},_Done:
function(){if(this.K)this.K._Done.call(this);this.__proto__=C.Row;C.Row._Done.call(
this);},_ReInit:function(){C.Row._ReInit.call(this);if(this.K)this.K._ReInit.call(
this);},_Mark:function(D){C.Row._Mark.call(this,D);if(this.K)this.K._Mark(D);},_variants:
function(){return A.acq.Rating._variants();},K:null,_className:"Device::Rating"};
C.HelperClass={W8:null,Ah2:null,AVp:null,AVq:null,W:null,Av:null,KV:null,Te:null
,Aei:null,U2:null,U1:null,AeH:null,AfT:null,AfS:null,AfR:null,AfU:null,Ag3:null,
AHq:0,Init:function(aArg){A.pe([this,this.AUS],this);},Ak1:function(E){this.W8=E;
A.abo([this,this.Asf,this.Ak1],0);},AGg:function(E){this.Ah2=E;A.abo([this,this.
A_a,this.AGg],0);},BCx:function(G){switch(A._GetAutoObject(C.Device).ScanState){
case 2:{var Au8=A._GetAutoObject(C.Device).Pa;if(!Au8)throw new Error(AoT);switch(
Au8.TransponderType){case 1:this.Ak1(Au8);break;case 2:this.AUm(Au8);break;case 3:
this.AGg(Au8);break;case 4:this.AUn(Au8);break;case 0:break;default:throw new Error(
AoU);}}break;case 4:A._GetAutoObject(C.Device).AV(11,true,A.jV,2000,null);break;
case 3:A._GetAutoObject(C.Device).AV(12,true,A.jV,2000,null);break;case 0:case 1:
break;default:throw new Error(AlD);}},Alb:function(){this.Ak1(null);this.AUm(null
);this.AGg(null);this.AUn(null);},AGl:function(E){if(this.K&&this.K.AGl)return this.
K.AGl.apply(this,arguments);else return C.HelperClass.BbS.apply(this,arguments);
},BbS:function(E){A.abo([this,this.Vk,this.Vn],0);A._GetAutoObject(C.Device).SetSystemTime(
E);},Vn:function(Ar){this.AGl(Ar);},Dq:function(){if(this.K&&this.K.Dq)return this.
K.Dq.apply(this,arguments);else return C.HelperClass.BbO.apply(this,arguments);}
,BbO:function(){var B;return((B=(this.Av.Bew()|0))<0)?B+0x100000000:B;},Vk:function(
){return this.Dq();},As5:function(){A._GetAutoObject(C.Device).Tb(-1);this.W.E9(
);A.we(this.W,0);},A8F:function(HW){if(!HW){A.ab5("%s%U",AoV,HW);return false;}var
Bd=A._GetAutoObject(C.Device).Am.AeM(22,HW);return this.GW(Bd);},Ann:function(Apn
,AJN){switch(Apn){case 0:{var ApR=AJN;switch(ApR){case 14:return A.aaR(A.acf.AfO
);case 6:return NJ;case 4:return A.aaR(A.acf.Aez);case 28:return AoW;case 7:return A.
aaR(A.acf.AfJ);case 2:return A.aaR(A.acf.P);case 0:return A.aaR(A.acf.GS);case 37:
return A.aaR(A.acf.Bpy);case 8:return A.aaR(A.acf.Alarm);case 9:return A.aaR(A.acf.
ACS);case 38:return A.aaR(A.acf.AOF);case 11:return A.aaR(A.acf.Fever);case 27:return AyF;
case 10:return A.aaR(A.acf.BpM);case 12:return A.aaR(A.acf.AsS);case 29:return A.
aaR(A.acf.ASe);case 18:return A.aaR(A.acf.Weighing);case 17:return AWT;case 5:return A.
aaR(A.acf.Temperature);case 3:return AWU;case 26:return A.aaR(A.acf.UE);case 35:
return A.aaR(A.acf.UE)+AWV;case 36:return AHX;case 15:return AHY;case 24:return Af3;
case 20:return AoX;case 30:return AWW;case 21:return AHZ;case 19:return AlE;case
22:return A.aaR(A.acf.Transponder);case 1:return A.aaR(A.acf.GL);case 34:return A.
aaR(A.acf.Js);case 13:return AH0;case 31:return AH1;default:{A.ab5("%s",AWX+ApR.
toFixed());return AH2+ApR.toFixed();}}}case 1:{var ApR=AJN;switch(ApR){case 1:return A.
aaR(A.acf.Animal);case 3:return A.aaR(A.acf.AGT);case 8:return A.aaR(A.acf.AfQ);
case 5:return A.aaR(A.acf.AGV);case 2:return A.aaR(A.acf.Feed);case 4:return A.aaR(
A.acf.AGW);case 7:return A.aaR(A.acf.Temperature);case 6:return A.aaR(A.acf.Bp);
default:{A.ab5("%s",AWY+ApR.toFixed());return AH2+ApR.toFixed();}}}default:A.ab5(
"%s",(AWZ+Apn.toFixed())+AaA);}return A.jV;},A7P:function(Apn,AI){var result=A.jV;
if(!!AI){result=this.Ann(Apn,AI.EC);result=((result+NH)+A._GetAutoObject(C.Converter
).A7y(AI.Operator))+NH;if(!!(C.Int32FilterCriterion.isPrototypeOf(AI)?AI:null))result=
result+(C.Int32FilterCriterion.isPrototypeOf(AI)?AI:null).A4.toFixed();else if(!
!(C.UInt32FilterCriterion.isPrototypeOf(AI)?AI:null))result=result+(C.UInt32FilterCriterion.
isPrototypeOf(AI)?AI:null).A4.toFixed();else if(!!(C.StringFilterCriterion.isPrototypeOf(
AI)?AI:null))result=result+(C.StringFilterCriterion.isPrototypeOf(AI)?AI:null).A4;
else if(!!(C.BoolFilterCriterion.isPrototypeOf(AI)?AI:null)){if((C.BoolFilterCriterion.
isPrototypeOf(AI)?AI:null).A4)result=this.Ann(Apn,AI.EC);else result=A.jV;}else if(
!!(C.GenderFilterCriterion.isPrototypeOf(AI)?AI:null)){var BAQ=A._NewObject(C.GenderToString
,0);result=result+BAQ.LJ((C.GenderFilterCriterion.isPrototypeOf(AI)?AI:null).A4);
}else if(!!(C.AnimalTypeFilterCriterion.isPrototypeOf(AI)?AI:null)){var BzI=A._NewObject(
C.AnimalTypeToString,0);result=result+BzI.LJ((C.AnimalTypeFilterCriterion.isPrototypeOf(
AI)?AI:null).A4);}else if(!!(C.AssessmentFilterCriterion.isPrototypeOf(AI)?AI:null
)){var BzL=A._NewObject(C.AssesmentToString,0);result=result+BzL.LJ((C.AssessmentFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);}else if(!!(C.UInt64FilterCriterion.isPrototypeOf(
AI)?AI:null))result=result+(C.UInt64FilterCriterion.isPrototypeOf(AI)?AI:null).A4.
toFixed();else if(!!(C.UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null)){
var Aw=(C.UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null);result=(((((result+
Aw.A4)+AW0)+Aw.OW.toFixed())+NI)+Aw.ZD.toFixed())+Af2;}else if(!!(C.WhereAboutsFilterCriterion.
isPrototypeOf(AI)?AI:null)){var BEh=A._NewObject(C.WhereAboutsToString,0);result=
result+BEh.LJ((C.WhereAboutsFilterCriterion.isPrototypeOf(AI)?AI:null).A4);}else
A.ab5("%s",AW1);}return result;},MY:function(aString,Bdf,ByX){var result=A.jV;var
Bg7=false;var index=0;var ByZ=Bdf.length;while(!Bg7){var A4S=aString.indexOf(Bdf
,index);if(A4S!==-1){result=(result+A.abW(aString,index,A4S-index))+ByX;index=A4S+
ByZ;}else{var Bdl=aString.length;if(index<Bdl)result=result+A.ab2(aString,Bdl-index
);Bg7=true;}}return result;},AUm:function(E){this.AVp=E;A.abo([this,this.BmE,this.
AUm],0);},AUn:function(E){this.AVq=E;A.abo([this,this.BmF,this.AUn],0);},BeY:function(
){return((A._GetAutoObject(C.Device).ScanState===2)&&!!A._GetAutoObject(C.Device
).Pa)&&(A._GetAutoObject(C.Device).Pa.TransponderType===1);},Aa2:function(G){if(
!this.W.Anw()&&!!this.W.Id)this.Bli(this.W.Id);},ADw:function(Er){return A._GetAutoObject(
C.Helper).U2.Get(Er);},A7K:function(Er){return A._GetAutoObject(C.Helper).U1.Get(
Er);},A7V:function(){var O=0;var min=32767;while(O<A._GetAutoObject(C.Helper).U2.
MX){if(A._GetAutoObject(C.Helper).U2.Get(O)<min)min=A._GetAutoObject(C.Helper).U2.
Get(O);O=O+1;}return min;},AUS:function(G){A.zV([this,this.Aa2],A._GetAutoObject(
C.Device).Am,0);},ARW:function(D6){if(!D6)return false;var BkV=(((this.AAv(D6.Faeces
)||this.AAv(D6.Feed))||this.AAv(D6.Appearance))||this.AAv(D6.Respiratory))||this.
AAv(D6.RatingTemperature);return BkV||this.A8p(D6);},AAv:function(BcV){return(BcV===
2)||(BcV===1);},A8p:function(D6){return!!D6&&(D6.Temperature>A._GetAutoObject(C.
Helper).ADw(A._GetAutoObject(C.Helper).W.AnimalType));},GW:function(Mm){var A3L=
false;if(Mm>=0){if(Mm!==this.W.CN)A._GetAutoObject(C.Device).Tb(Mm);A3L=this.W.EP(
Mm,A._GetAutoObject(C.Device).Am);if(A3L)A.we(this.W,0);}else{A._GetAutoObject(C.
Device).Tb(-1);this.W.E9();A.we(this.W,0);}return A3L;},Ah$:function(Ais){var B;
return(((B=(this.Av.Bew()|0))<0)?B+0x100000000:B)-this.Am_(Ais);},Atj:function(){
var B;A.pe([B=this.KV,B.Aoo],this);},BDI:function(G){A._GetAutoObject(C.Device).
AV(16,false,AH3,0,null);A._GetAutoObject(C.Device).AV(5,true,A.jV,0,null);},Bpe:
function(G){var At=(C.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===
5))this.Atj();},Bo0:function(E){if(this.AHq===E)return;this.AHq=E;A._GetAutoObject(
C.Device).AV(16,true,this.AHq.toFixed(),0,[this,this.Bpe]);},Mo:function(Byy,Bzb
){var D$;var BhD=A._NewObject(A.Core.Aou,0);var GJ=A._NewObject(A.Core.Bp,0);var
Lg=A._NewObject(A.Core.Bp,0);GJ.Initialize(Byy);Lg.Initialize(Bzb);D$=Lg.Bji(GJ);
BhD.Initialize2(0,D$.AD7,D$.AET,D$.AG6);if(GJ.J(BhD).GO===GJ.GO)return D$.Kv;else
return D$.Kv+1;},BDK:function(G){A._GetAutoObject(C.Device).UpdateMeasureState(3
);},ALM:function(G){var Bis=A._GetAutoObject(C.Helper).ADw(A._GetAutoObject(C.Helper
).W.AnimalType);var Bip=A._GetAutoObject(C.Helper).A7K(A._GetAutoObject(C.Helper
).W.AnimalType);var AgO=A.abz(Bis-100,Bip+100);this.Bd_(AgO);},Am_:function(Ais){
return Ais*86400;},Aox:function(IF){var B;if(!!IF&&(IF<(((B=Math.trunc(Math.pow(
10,A._GetAutoObject(C.Device).AF)))<0)?B+0x10000000000000000:B)))return-1;return A.
_GetAutoObject(C.Helper).Q0(IF,A._GetAutoObject(C.Device).AF&0xFF,A._GetAutoObject(
C.Device).A3&0xFF)|0;},AGU:function(D6){if(!D6)return false;return((!!D6.Faeces||
!!D6.Feed)||!!D6.Appearance)||!!D6.Respiratory;},Aie:function(A1X,Bdn,AJP,Er){var
B;var Aqt;if((A1X<650000)&&(Bdn<this.Dq())){var BdK=this.Ag3.Av1(Er);var BdJ=0;if(
BdK>=0)BdJ=this.AfR.Get(BdK);Aqt=A1X+(this.Mo(Bdn,this.Dq())*BdJ);if(AJP>0){var A2S=
this.Aqs(AJP);Aqt=(Math.trunc(((((B=Aqt)<0)?B+0x10000000000000000:B)+Math.trunc(
A2S/2))/A2S)*A2S)|0;}if(Aqt>650000)Aqt=650000;}else Aqt=A1X;return Aqt;},ADK:function(
D6){var AqR=A._GetAutoObject(C.Converter).Aej(D6.Faeces);if(AqR<A._GetAutoObject(
C.Converter).Aej(D6.Feed))AqR=A._GetAutoObject(C.Converter).Aej(D6.Feed);if(AqR<
A._GetAutoObject(C.Converter).Aej(D6.Appearance))AqR=A._GetAutoObject(C.Converter
).Aej(D6.Appearance);if(AqR<A._GetAutoObject(C.Converter).Aej(D6.Respiratory))AqR=
A._GetAutoObject(C.Converter).Aej(D6.Respiratory);return A._GetAutoObject(C.Converter
).BaY(AqR);},Ax7:function(D6,NL){if(!!D6){D6.OnSetFaeces(NL);D6.OnSetFeed(NL);D6.
OnSetAppearance(NL);D6.OnSetRespiratory(NL);}},Bke:function(AH,AJV,Adr,XG,Af8){if(
!AH)throw new Error(AtA);var Be=A._NewObject(C.Filter,0);var Aqg=AH.Filter;var Oy=
A._NewObject(C.Int32FilterCriterion,0);Oy.Operator=0;Oy.EC=1;Oy.A4=Adr;Be.CY(Oy);
if(XG>0){var OL=A._NewObject(C.UInt32FilterCriterion,0);OL.Operator=2;OL.EC=6;OL.
A4=XG;Be.CY(OL);}if(Af8>0){var OC=A._NewObject(C.UInt32FilterCriterion,0);OC.Operator=
3;OC.EC=6;OC.A4=Af8;Be.CY(OC);}AH.Bk(Be);var Mn=A._NewObject(C.Int32ArrayWrapper
,0);Mn.ZR(6);var O;for(O=0;O<Mn.MX;O=O+1)Mn.Set(O,0);var Vu;for(O=0;O<AH.B8();O=
O+1){Vu=AH.Jf(O,AJV);Mn.Set(Vu,Mn.Get(Vu)+1);}AH.Bk(Aqg);return Mn;},Z_:function(
Ais){var B;var GJ=A._NewObject(A.Core.Bp,0);var BhC=A._NewObject(A.Core.Aou,0);GJ.
Initialize(A._GetAutoObject(C.Converter).Aib());BhC.Initialize2(Ais,0,0,0);GJ=GJ.
BqB(BhC);return((B=(GJ.J5()|0))<0)?B+0x100000000:B;},A7L:function(AH,Adr,Af8,XG){
if(!AH)throw new Error(AtA);var Be=A._NewObject(C.Filter,0);var Aqg=AH.Filter;var
Oy=A._NewObject(C.Int32FilterCriterion,0);Oy.Operator=0;Oy.EC=1;Oy.A4=Adr;Be.CY(
Oy);if(XG>0){var OL=A._NewObject(C.UInt32FilterCriterion,0);OL.Operator=2;OL.EC=
6;OL.A4=XG;Be.CY(OL);}if(Af8>0){var OC=A._NewObject(C.UInt32FilterCriterion,0);OC.
Operator=3;OC.EC=6;OC.A4=Af8;Be.CY(OC);}AH.Bk(Be);var Mn=A._NewObject(C.Int32ArrayWrapper
,0);Mn.ZR(6);var O;for(O=0;O<Mn.MX;O=O+1)Mn.Set(O,0);var ApG=A._NewObject(C.Rating
,0);var A2K;for(O=0;O<AH.B8();O=O+1){ApG.EP(O,AH);if(A._GetAutoObject(C.Helper).
AGU(ApG)){A2K=A._GetAutoObject(C.Helper).ADK(ApG);Mn.Set(A2K,Mn.Get(A2K)+1);}}AH.
Bk(Aqg);return Mn;},A3i:function(AH,Adr,BAi){if(!AH)throw new Error(AtA);var Be=
A._NewObject(C.Filter,0);var Aqg=AH.Filter;var Oy=A._NewObject(C.Int32FilterCriterion
,0);Oy.Operator=0;Oy.EC=1;Oy.A4=Adr;Be.CY(Oy);var XG=A._GetAutoObject(C.Converter
).Aib()+A._GetAutoObject(C.Helper).Am_(BAi);var Af8=XG+A._GetAutoObject(C.Helper
).Am_(1);var OL=A._NewObject(C.UInt32FilterCriterion,0);OL.Operator=2;OL.EC=6;OL.
A4=XG;Be.CY(OL);var OC=A._NewObject(C.UInt32FilterCriterion,0);OC.Operator=3;OC.
EC=6;OC.A4=Af8;Be.CY(OC);AH.Bk(Be);var ApG=A._NewObject(C.Rating,0);var Vu;var L6=
0;var O;for(O=0;O<AH.B8();O=O+1){ApG.EP(O,AH);if(A._GetAutoObject(C.Helper).AGU(
ApG)){Vu=A._GetAutoObject(C.Helper).ADK(ApG);if(A._GetAutoObject(C.Converter).Aej(
Vu)>A._GetAutoObject(C.Converter).Aej(L6))L6=Vu;}}AH.Bk(Aqg);return L6;},Anv:function(
){if((A._GetAutoObject(C.Device).WeightRecordingScope===2)||(A._GetAutoObject(C.
Device).WeightRecordingScope===1))return true;else return false;},A8s:function(){
if((A._GetAutoObject(C.Device).WeightRecordingScope===2)||!A._GetAutoObject(C.Device
).WeightRecordingScope)return true;else return false;},Bkf:function(AH,AJV,Adr,XG
,Af8){if(!AH)throw new Error(AtA);var Be=A._NewObject(C.Filter,0);var Aqg=AH.Filter;
var Oy=A._NewObject(C.Int32FilterCriterion,0);Oy.Operator=0;Oy.EC=1;Oy.A4=Adr;Be.
CY(Oy);if(XG>0){var OL=A._NewObject(C.UInt32FilterCriterion,0);OL.Operator=2;OL.
EC=6;OL.A4=XG;Be.CY(OL);}if(Af8>0){var OC=A._NewObject(C.UInt32FilterCriterion,0
);OC.Operator=3;OC.EC=6;OC.A4=Af8;Be.CY(OC);}AH.Bk(Be);var Mn=A._NewObject(C.Int32ArrayWrapper
,0);Mn.ZR(6);var O;for(O=0;O<Mn.MX;O=O+1)Mn.Set(O,0);if(AH.B8()>0){var Vu=AH.Jf(
0,AJV);var Aqy=AH.Hx(O,6);var Ac=A._NewObject(A.Core.Bp,0);Ac.Initialize(Aqy);var
AqQ=Vu;var AKO=A._NewObject(A.Core.Bp,0);AKO.Initialize(Ac.J5());for(O=1;O<AH.B8(
);O=O+1){Vu=AH.Jf(O,AJV);Aqy=AH.Hx(O,6);Ac.Initialize(Aqy);if((Ac.Acm()!==AKO.Acm(
))||(Ac.Year!==AKO.Year)){Mn.Set(AqQ,Mn.Get(AqQ)+1);AKO.Initialize(Ac.J5());AqQ=
Vu;}else if(!!Vu&&(Vu<AqQ))AqQ=Vu;}Mn.Set(AqQ,Mn.Get(AqQ)+1);}AH.Bk(Aqg);return Mn;
},Aq5:function(Mh){var B;var GJ=A._NewObject(A.Core.Bp,0);GJ.Initialize(Mh);GJ.An3(
0);GJ.An6(0);GJ.An9(0);return((B=(GJ.J5()|0))<0)?B+0x100000000:B;},AOS:function(
Mh){var B;Mh=Mh+86400;var GJ=A._NewObject(A.Core.Bp,0);GJ.Initialize(Mh);GJ.An3(
0);GJ.An6(0);GJ.An9(0);return((B=(GJ.J5()|0))<0)?B+0x100000000:B;},Bkh:function(
BDG,BAu,AmI,Al8){var Bd5=A._GetAutoObject(C.Helper).Mo(BDG,BAu);if(Bd5>0)return((
Al8-AmI)/Bd5)|0;return 0;},Brg:function(Byz,Bzc){var GJ=A._NewObject(A.Core.Bp,0
);var Lg=A._NewObject(A.Core.Bp,0);GJ.Initialize(Byz);Lg.Initialize(Bzc);return(
GJ.Year===Lg.Year)&&(GJ.Acm()===Lg.Acm());},A7R:function(){var Be=A._GetAutoObject(
C.Helper).MK();var Bfb=A._NewObject(C.UInt32FilterCriterion,0);var Bzl=A._GetAutoObject(
C.Helper).Z_(A._GetAutoObject(C.Device).Arv)-1;Bfb.Initialize(28,2,Bzl,true);Be.
CY(Bfb);var Vq=A._NewObject(C.AnimalTypeFilterCriterion,0);Vq.Initialize(14,0,1,
true);Be.CY(Vq);if(A._GetAutoObject(C.Device).Arw){var AAL=A._NewObject(C.UInt32FilterCriterion
,0);var A3F=A._GetAutoObject(C.Helper).Dq()-21600;AAL.Initialize(30,3,A3F,true);
Be.CY(AAL);}return Be;},BpT:function(){var Jy=A._GetAutoObject(C.Device).Am.OT();
if(Jy<=0)A.ab5("%s",RI);else{A._GetAutoObject(C.Device).Am.E9();A._GetAutoObject(
C.Device).Am.OV(Jy);}Jy=A._GetAutoObject(C.Device).AgV.OT();if(Jy<=0)A.ab5("%s",
RI);else{A._GetAutoObject(C.Device).AgV.E9();A._GetAutoObject(C.Device).AgV.OV(Jy
);}Jy=A._GetAutoObject(C.Device).Bt.OT();if(Jy<=0)A.ab5("%s",RI);else{A._GetAutoObject(
C.Device).Bt.E9();A._GetAutoObject(C.Device).Bt.OV(Jy);}Jy=A._GetAutoObject(C.Device
).PN.OT();if(Jy<=0)A.ab5("%s",RI);else{A._GetAutoObject(C.Device).PN.E9();A._GetAutoObject(
C.Device).PN.OV(Jy);}},Bli:function(Adr){var Bd=A._GetAutoObject(C.Device).Am.L9(
0,Adr);return this.GW(Bd);},AR4:function(HW){var AiW=A._GetAutoObject(C.Device).
Am.AeF(22,HW);return AiW;},ADB:function(){var Be=A._GetAutoObject(C.Helper).MK();
var Ajz=A._NewObject(C.UInt64FilterCriterion,0);Ajz.Initialize(22,0,0,true);Be.CY(
Ajz);return Be;},APp:function(Apy,BAr,Qz){var AaK=-1;switch(Apy){case 2:AaK=30;break;
case 3:AaK=31;break;case 10:AaK=19;break;default:A.ab5("%s%e",RH,Apy);}if(AaK<0)
return null;var AdE=A._NewObject(C.UInt32FilterCriterion,0);AdE.Initialize(AaK,3
,A._GetAutoObject(C.Helper).Dq()-BAr,Qz);return AdE;},BpP:function(aFilter){var AI=
aFilter.DN(30,3);if(!!AI)aFilter.NE(AI);AI=aFilter.DN(31,3);if(!!AI)aFilter.NE(AI
);AI=aFilter.DN(19,3);if(!!AI)aFilter.NE(AI);},A2B:function(Agg,Azm,AH){if(AH.Lr(
))return 5;if(Agg.VisualId<=0)switch(Azm){case 0:if(!Agg.NaisId)return 1;break;case
1:if(!Agg.TransponderId)return 1;break;case 3:case 2:case 5:case 4:return 1;default:
throw new Error(AH4+Azm.toFixed());}if((!Agg.NaisId&&!Agg.TransponderId)&&A._GetAutoObject(
C.Device).Am.Aj7(1,Agg.VisualId))return 2;if(!!Agg.NaisId&&A._GetAutoObject(C.Helper
).AR1(Agg.NaisId))return 3;if(!!Agg.TransponderId&&A._GetAutoObject(C.Helper).AR4(
Agg.TransponderId))return 4;return 0;},AqW:function(CV){CV.EF(A._GetAutoObject(C.
Device).AnimalType);CV.Og(A._GetAutoObject(C.Device).Breed);CV.Rm(A._GetAutoObject(
C.Helper).Dq()-A._GetAutoObject(C.Helper).Am_(A._GetAutoObject(C.Device).Aea));CV.
J7(A._GetAutoObject(C.Device).Gender);CV.NB(A._GetAutoObject(C.Device).WhereAbouts
);CV.O7(A._GetAutoObject(C.Device).IsRegistrationNoticePending);},AM1:function(RK
,CV){var FO=0;switch(RK){case 0:FO=A._GetAutoObject(C.Helper).Aox(CV.NaisId);break;
case 1:FO=A._GetAutoObject(C.Helper).Aox(CV.TransponderId);break;case 3:FO=A._GetAutoObject(
C.Device).ArI;break;case 2:FO=A._GetAutoObject(C.Device).ArJ;break;case 4:case 5:
FO=A._GetAutoObject(C.Device).Akf;break;default:throw new Error(AH5+RK.toFixed()
);}return FO;},Ba5:function(AlP,Mi,Bc0,Byj,ByS){var B;var QM=null;var XR=null;switch(
AlP){case 0:{QM=[B=A._GetAutoObject(C.Device),B.ATp,B.A1h];XR=[B=A._GetAutoObject(
C.Device),B.AwT,B.Azg];}break;case 1:switch(Mi){case 1:{QM=[B=A._GetAutoObject(C.
Device),B.A92,B.Bcq];XR=[B=A._GetAutoObject(C.Device),B.AwR,B.Aze];}break;case 0:{
QM=[B=A._GetAutoObject(C.Device),B.A93,B.Bcr];XR=[B=A._GetAutoObject(C.Device),B.
AwS,B.Azf];}break;case 2:{QM=[B=A._GetAutoObject(C.Device),B.ATp,B.A1h];XR=[B=A.
_GetAutoObject(C.Device),B.AwT,B.Azg];}break;default:throw new Error(AyG+Mi.toFixed(
));}break;default:throw new Error(AH6+AlP.toFixed());}if(!!QM&&!!XR){QM[2].call(
QM[0],Bc0);if(Bc0>0){if((XR[1].call(XR[0])>0)&&(Byj<ByS))QM[2].call(QM[0],QM[1].
call(QM[0])+XR[1].call(XR[0]));else if(XR[1].call(XR[0])<0)QM[2].call(QM[0],QM[1
].call(QM[0])+XR[1].call(XR[0]));}return QM[1].call(QM[0]);}return 0;},AWq:function(
CV,AlP,Byr){if(!CV||(Byr===true))return;switch(AlP){case 0:CV.Ny(A._GetAutoObject(
C.Device).Awz);break;case 1:switch(CV.Gender){case 0:CV.Ny(A._GetAutoObject(C.Device
).AEW);break;case 1:CV.Ny(A._GetAutoObject(C.Device).AEV);break;case 2:CV.Ny(A._GetAutoObject(
C.Device).Awz);break;default:throw new Error(AyG+CV.Gender.toFixed());}break;default:
throw new Error(AH6+AlP.toFixed());}},BkW:function(RK,CV){var result=false;switch(
RK){case 0:result=!!CV.NaisId;break;case 1:result=!!CV.TransponderId;break;case 3:
case 2:case 4:case 5:result=false;break;default:throw new Error(AH5+RK.toFixed()
);}return result;},AK1:function(CV,BcT,Azm,At_,Af$){switch(BcT){case 2:if(At_<=0
)A._GetAutoObject(C.Device).AV(21,true,CV.VisualId.toFixed(),0,Af$);else A._GetAutoObject(
C.Device).AV(48,true,(CV.VisualId.toFixed()+AyH)+At_.toFixed(),0,Af$);break;case
3:if(At_<=0)A._GetAutoObject(C.Device).AV(21,true,A._GetAutoObject(C.Converter).
Ach(CV.NaisId),0,Af$);else A._GetAutoObject(C.Device).AV(48,true,(A._GetAutoObject(
C.Converter).Ach(CV.NaisId)+AyH)+At_.toFixed(),0,Af$);break;case 4:if(At_<=0)A._GetAutoObject(
C.Device).AV(25,true,A._GetAutoObject(C.Converter).Ayt(CV.TransponderId),0,Af$);
else A._GetAutoObject(C.Device).AV(47,true,(A._GetAutoObject(C.Converter).Ayt(CV.
TransponderId)+AyH)+At_.toFixed(),0,Af$);break;case 1:switch(Azm){case 1:A._GetAutoObject(
C.Device).AV(42,true,A.jV,0,Af$);break;case 0:A._GetAutoObject(C.Device).AV(43,true
,A.jV,0,Af$);break;case 3:case 2:case 5:case 4:A._GetAutoObject(C.Device).AV(22,
true,A.jV,0,Af$);break;default:throw new Error(AH4+Azm.toFixed());}break;case 5:
A._GetAutoObject(C.Device).AV(41,true,A._GetAutoObject(C.Device).Am.HO().toFixed(
),0,Af$);break;case 0:break;default:throw new Error(AW2+BcT.toFixed());}},BeB:function(
Bc7,Mi){var B;var AAQ=null;switch(Bc7){case 0:AAQ=[B=A._GetAutoObject(C.Device),
B.AwT,B.Azg];break;case 1:switch(Mi){case 1:AAQ=[B=A._GetAutoObject(C.Device),B.
AwR,B.Aze];break;case 0:AAQ=[B=A._GetAutoObject(C.Device),B.AwS,B.Azf];break;case
2:AAQ=[B=A._GetAutoObject(C.Device),B.AwT,B.Azg];break;default:throw new Error(AyG+
Mi.toFixed());}break;default:throw new Error(AW3+Bc7.toFixed());}return AAQ;},A73:
function(QB,By5){var Aba=A._NewObject(A.Core.Bp,0);Aba.Initialize(QB);var AB_=Aba.
Year;var Bd=A._GetAutoObject(C.Device).PN.L9(0,AB_);var Vt=A._NewObject(C.CalfDeregistrations
,0);if(Bd<0){if(A._GetAutoObject(C.Device).PN.Lr())A._GetAutoObject(C.Device).AV(
51,true,A._GetAutoObject(C.Device).PN.HO().toFixed(),0,null);else{Vt.Gu();Vt.Ak3(
AB_);}}else Vt.EP(Bd,A._GetAutoObject(C.Device).PN);Vt.Axb(Vt.Deregistrations+1);
if(By5)Vt.Axa(Vt.Deaths+1);Vt.Cj(A._GetAutoObject(C.Device).PN);},AMZ:function(L6
,Amg,Al9){var ALm=0;if((Amg&&(Al9===1))||(L6===1))ALm=1;else if((Amg&&(Al9===2))||(
L6===2))ALm=2;else if(!!L6&&(L6!==5))ALm=L6;return ALm;},Bd_:function(Bzk){var B;
if(A._GetAutoObject(C.Device).MeasureState===1){this.Te.Cy=A._GetAutoObject(C.Device
).Ac4;this.Te.B5=Bzk;this.Te.Aom(this);}},ADy:function(){var Be=this.APo();var Be2=
A._NewObject(C.BoolFilterCriterion,0);Be2.Initialize(38,0,true,true);Be.CY(Be2);
return Be;},A7I:function(Ek){var Be=A._GetAutoObject(C.Helper).MK();if(A._GetAutoObject(
C.Device).AqS){var A3l=A._GetAutoObject(C.Helper).APp(Ek,21600,true);Be.CY(A3l);
}return Be;},A7X:function(){var Be=A._GetAutoObject(C.Helper).MK();var AAP=A._NewObject(
C.UInt64FilterCriterion,0);AAP.Initialize(26,0,0,true);Be.CY(AAP);return Be;},A70:
function(){var B;var Be=A._GetAutoObject(C.Helper).MK();var AAW=(C.WhereAboutsFilterCriterion.
isPrototypeOf(B=Be.DN(34,3))?B:null);if(!!AAW)Be.NE(AAW);var BgO=A._NewObject(C.
BoolFilterCriterion,0);BgO.Initialize(37,0,true,true);Be.CY(BgO);var AAP=A._NewObject(
C.UInt64FilterCriterion,0);AAP.Initialize(26,5,0,true);Be.CY(AAP);return Be;},Q0:
function(A8,At3,A1Y){var B;A8=Math.trunc(A8/this.Aqs(At3));A8%=this.Aqs(A1Y);return A8;
},Aqs:function(Bc8){switch(Bc8){case 0:return 1;case 1:return 10;case 2:return 100;
case 3:return 1000;case 4:return 10000;case 5:return 100000;case 6:return 1000000;
case 7:return 10000000;case 8:return 100000000;case 9:return 1000000000;case 10:
return 10000000000;case 11:return 100000000000;case 12:return 1000000000000;case
13:return 10000000000000;case 14:return 100000000000000;case 15:return 1000000000000000;
default:throw new Error(AW4+Bc8.toFixed());}},MK:function(){var Be=A._NewObject(
C.Filter,0);var Bg$=A._NewObject(C.BoolFilterCriterion,0);Bg$.Initialize(10,0,true
,true);Be.CY(Bg$);var AAW=A._NewObject(C.WhereAboutsFilterCriterion,0);AAW.Initialize(
34,3,6,true);Be.CY(AAW);return Be;},ArV:function(aFilter){return!this.ADC(aFilter
);},ADC:function(aFilter){var Jv=0;var Aw=aFilter.APq();while(!!Aw){if(Aw.YZ===false
)Jv++;Aw=aFilter.APv(Aw);}return Jv;},APo:function(){var Be=this.MK();var Vq=A._NewObject(
C.AnimalTypeFilterCriterion,0);Vq.Initialize(14,0,1,true);Be.CY(Vq);return Be;},
ADH:function(){var B;var A5p;var II=this.Bky();A5p=(((B=A._GetAutoObject(C.Converter
).Ag_(II))<0)?B+0x10000000000000000:B)*this.Aqs(12);if((II===10)&&(A._GetAutoObject(
C.Device).O$>0)){var BAR=A._GetAutoObject(C.Helper).Q0(A._GetAutoObject(C.Device
).O$,10,2)*this.Aqs(8);A5p+=BAR;}return A5p;},Bky:function(){var II=0;if(!!A._GetAutoObject(
C.Device).BK)II=A._GetAutoObject(C.Device).BK;else if(A._GetAutoObject(C.Device).
O$>0)II=A._GetAutoObject(C.Converter).Tn(A._GetAutoObject(C.Device).O$);if(!II)II=
A._GetAutoObject(C.Converter).A8v(A._GetAutoObject(C.Device).Language);return II;
},AR1:function(Ml){var AiW=A._GetAutoObject(C.Device).Am.AeF(26,Ml);return AiW;}
,Akr:function(Aga){switch(Aga){case 0:case 1:case 2:case 3:case 4:case 5:return false;
case 6:case 7:case 8:case 9:case 10:return true;default:throw new Error(AW5+Aga.
toFixed());}},Bio:function(RK,CV){var FO=0;switch(RK){case 1:FO=A._GetAutoObject(
C.Helper).Aox(CV.TransponderId);break;case 0:if(!A._GetAutoObject(C.Device).EartagNrAssignmentMode
)FO=A._GetAutoObject(C.Device).Akf;else switch(CV.Gender){case 0:FO=A._GetAutoObject(
C.Device).ArJ;break;case 1:FO=A._GetAutoObject(C.Device).ArI;break;case 2:FO=A._GetAutoObject(
C.Device).Akf;break;default:throw new Error(AH7+CV.Gender.toFixed());}break;default:
throw new Error(AW6+RK.toFixed());}return FO;},Bj6:function(){var B;var AAr=(((((((
A.aaR(A.acf.Ah5)+A.aaR(A.acf.Colon))+M2)+A._GetAutoObject(C.Device).Ah5)+AyI)+A.
aaR(A.acf.Bpw))+A.aaR(A.acf.Colon))+M2)+A._GetAutoObject(A.acj.K0).Bj4(((B=A._GetAutoObject(
C.Device).Rh.Timestamp)<0)?B+0x100000000:B);return AAr;},Bj7:function(){var B;var
AAr=((((((((((((((((((((((((((((AW7+A._GetAutoObject(C.Device).Sj.AEN.toFixed())+
LM)+A._GetAutoObject(C.Device).Sj.AES.toFixed())+LM)+A._GetAutoObject(C.Device).
Sj.AG2.toFixed())+NI)+A._GetAutoObject(C.Device).Sj.AC0)+NI)+A._GetAutoObject(A.
acj.K0).Aj9(((B=A._GetAutoObject(C.Device).Sj.Timestamp)<0)?B+0x100000000:B))+M2
)+AW8)+A._GetAutoObject(C.Device).SX.AEN.toFixed())+LM)+A._GetAutoObject(C.Device
).SX.AES.toFixed())+LM)+A._GetAutoObject(C.Device).SX.AG2.toFixed())+NI)+A._GetAutoObject(
C.Device).SX.AC0)+NI)+A._GetAutoObject(A.acj.K0).Aj9(((B=A._GetAutoObject(C.Device
).SX.Timestamp)<0)?B+0x100000000:B))+M2)+AW9)+A._GetAutoObject(C.Helper).BkB())+
NI)+A._GetAutoObject(C.Device).GetCommitHash())+NI)+A._GetAutoObject(C.Device).GetCommitCount(
).toFixed())+NI)+A._GetAutoObject(A.acj.K0).Aj9(A._GetAutoObject(C.Device).GetCommitEpoch(
));return AAr;},Bj5:function(){var B;var AAr=(((((((((((((((((((((AW_+A._GetAutoObject(
C.Device).Rh.ASr.toFixed())+LM)+A._GetAutoObject(C.Device).Rh.ASs.toFixed())+LM)+
A._GetAutoObject(C.Device).Rh.ASq.toFixed())+M2)+A.aaR(A.acf.A7B))+A.aaR(A.acf.Colon
))+NH)+A._GetAutoObject(A.acj.K0).Aj9(((B=A._GetAutoObject(C.Device).Rh.Timestamp
)<0)?B+0x100000000:B))+AyI)+AW$)+A._GetAutoObject(C.Device).Tk.AWg.toFixed())+LM
)+A._GetAutoObject(C.Device).Tk.AWh.toFixed())+LM)+A._GetAutoObject(C.Device).Tk.
AWf.toFixed())+M2)+A.aaR(A.acf.A7B))+A.aaR(A.acf.Colon))+NH)+A._GetAutoObject(A.
acj.K0).Aj9(((B=A._GetAutoObject(C.Device).Tk.Timestamp)<0)?B+0x100000000:B);return AAr;
},A7Y:function(A1Y){var B;var O;var ABt=A.jV;for(O=1;O<=A1Y;O=O+1)if(!!A.abz(0,2
))ABt=ABt+String.fromCharCode(A.abz(97,104)&0xFFFF);else ABt=ABt+String.fromCharCode(
A.abz(48,57)&0xFFFF);return ABt;},AbP:function(Er){var AzF=0;if(Er===1)Er=0;var BdP=
this.Ag3.Av1(Er);if(BdP>=0)AzF=this.AfU.Get(BdP);return AzF;},ADJ:function(Er){var
F_=0;var AB8=this.Ag3.Av1(Er);if(AB8>=0)F_=this.AfT.Get(AB8);return F_;},ADI:function(
Er){var F_=0;var AB8=this.Ag3.Av1(Er);if(AB8>=0)F_=this.AfS.Get(AB8);return F_;}
,A7O:function(){var Be=this.MK();var Vq=A._NewObject(C.AnimalTypeFilterCriterion
,0);Vq.Initialize(14,0,A._GetAutoObject(C.Device).ADh,true);Be.CY(Vq);return Be;
},AR5:function(IF){var BG=Math.trunc(IF/1000000000000)|0;if(!BG)return 0;else if(
BG>=900)return 1;else if(!A._GetAutoObject(C.Converter).AOe(BG))return 2;else return 3;
},A72:function(BBC){var Be=A._GetAutoObject(C.Helper).ADB();var Agf=A._GetAutoObject(
C.Helper).A7J(3,BBC);Agf.YZ=true;Be.CY(Agf);return Be;},A7J:function(Ed,BcS){var
Aw=A._NewObject(C.UInt32FilterCriterion,0);Aw.EC=4;switch(Ed){case 2:{Aw.Operator=
3;Aw.A4=A._GetAutoObject(C.Helper).Z_(BcS);}break;case 3:{Aw.Operator=2;Aw.A4=A.
_GetAutoObject(C.Helper).Z_(BcS-1);}break;default:A.ab5("%s%e",AXa,Ed);}return Aw;
},BkB:function(){return(((A._GetAutoObject(C.Device).GetVersionMajor().toFixed()+
LM)+A._GetAutoObject(C.Device).GetVersionMinor().toFixed())+LM)+A._GetAutoObject(
C.Device).GetVersionRev().toFixed();},A5$:function(RK,CV){var FO=0;switch(RK){case
0:FO=CV.VisualId;break;case 2:FO=A._GetAutoObject(C.Helper).Aox(CV.TransponderId
);break;case 3:if(CV.NaisId>0)FO=A._GetAutoObject(C.Helper).Aox(CV.NaisId);else FO=
CV.VisualId;break;case 1:if(!A._GetAutoObject(C.Device).EartagNrAssignmentMode)FO=
A._GetAutoObject(C.Device).Akf;else switch(CV.Gender){case 0:FO=A._GetAutoObject(
C.Device).ArJ;break;case 1:FO=A._GetAutoObject(C.Device).ArI;break;case 2:FO=A._GetAutoObject(
C.Device).Akf;break;default:throw new Error(AH7+CV.Gender.toFixed());}break;default:
throw new Error(AH8+RK.toFixed());}return FO;},Ba6:function(){var B;var I8=null;
var TD=0;if(!A._GetAutoObject(C.Device).EartagNrAssignmentMode){I8=[B=A._GetAutoObject(
C.Device),B.AnT,B.Apa];TD=A._GetAutoObject(C.Device).AvD;}else switch(A._GetAutoObject(
C.Helper).W.Gender){case 1:{I8=[B=A._GetAutoObject(C.Device),B.AwM,B.Azc];TD=A._GetAutoObject(
C.Device).AC$;}break;case 0:{I8=[B=A._GetAutoObject(C.Device),B.AwN,B.Azd];TD=A.
_GetAutoObject(C.Device).ADa;}break;case 2:{I8=[B=A._GetAutoObject(C.Device),B.AnT
,B.Apa];TD=A._GetAutoObject(C.Device).AvD;}break;default:;}if(!!I8)switch(TD){case
1:I8[2].call(I8[0],A._GetAutoObject(C.Helper).W.VisualId-1);break;case 0:I8[2].call(
I8[0],A._GetAutoObject(C.Helper).W.VisualId+1);break;default:;}},A8t:function(Ml
,CV){return(CV.NaisId!==Ml)&&this.AR1(Ml);},Bk5:function(HW,CV){return(CV.TransponderId
!==HW)&&this.AR4(HW);},APm:function(){var Be=A._GetAutoObject(C.Helper).A70();var
AAN=A._NewObject(C.UInt64FilterCriterion,0);AAN.Initialize(35,5,0,true);Be.CY(AAN
);return Be;},Av2:function(){var Be=A._GetAutoObject(C.Helper).A70();var AAN=A._NewObject(
C.UInt64FilterCriterion,0);AAN.Initialize(35,0,0,true);Be.CY(AAN);return Be;},JI:
function(A1P,Air){A1P.Af(Air);A1P.Aq(Air);A1P.Y(Air);},AN_:function(Ait){var B;var
Aa;var A31=false;var XL=Ait.Ua(null,0x1);while(!!XL&&(((B=XL)?B.__proto__:null)!==
A.Core.Z)){Aa=(A.kR.Cn.isPrototypeOf(XL)?XL:null);if(!!Aa){Aa.Bh(A31);A31=!A31;}
XL=Ait.Ua(XL,0x1);}},BpR:function(HW){var XI=A._GetAutoObject(C.Device).Am.Filter;
A._GetAutoObject(C.Device).Am.Bk(null);var A47=A._GetAutoObject(C.Device).Am.AeM(
22,HW);var Cz=A._NewObject(C.Animal,0);Cz.EP(A47,A._GetAutoObject(C.Device).Am);
Cz.NA(0);Cz.Cj(A._GetAutoObject(C.Device).Am);A._GetAutoObject(C.Device).Am.Bk(XI
);},A7M:function(At2,Ape){var Be=null;switch(At2){case 0:Be=this.Bkm(Ape);break;
case 1:Be=this.ADB();break;default:throw new Error(AH9+At2.toFixed());}return Be;
},Bkm:function(Byd){var Be=A._GetAutoObject(C.Helper).MK();var Agf=this.A7J(2,Byd
);Be.CY(Agf);return Be;},BzK:function(At2,Ape){var XI=A._GetAutoObject(C.Device).
Am.Filter;A._GetAutoObject(C.Device).Am.Bk(this.A7M(At2,Ape));var CC=A._GetAutoObject(
C.Device).Am.B8();var O;for(O=CC-1;O>=0;O--){A._GetAutoObject(C.Helper).GW(O);A.
_GetAutoObject(C.Helper).W.Afn(false);A._GetAutoObject(C.Helper).W.Cj(A._GetAutoObject(
C.Device).Am);}A._GetAutoObject(C.Device).Am.Bk(XI);},Bkn:function(At2,Ape){var XI=
A._GetAutoObject(C.Device).Am.Filter;A._GetAutoObject(C.Device).Am.Bk(this.A7M(At2
,Ape));var Gl=A._GetAutoObject(C.Device).Am.B8();A._GetAutoObject(C.Device).Am.Bk(
XI);return Gl;},A7U:function(AH){var XI=AH.Filter;AH.Bk(this.Av2());var O;var A3Q=
4294967295;for(O=0;O<AH.B8();O++){var Px=AH.Hx(O,4);if(Px<A3Q)A3Q=Px;}AH.Bk(XI);
return A._GetAutoObject(C.Helper).Mo(A3Q,A._GetAutoObject(C.Helper).Dq());},AR3:
function(){if(A._GetAutoObject(C.Device).Qm.Aai!==6)return false;if((A._GetAutoObject(
C.Device).Qm.Att===1529)&&(A._GetAutoObject(C.Device).Qm.AsY===16900))return true;
return false;},Blj:function(Ml){if(!Ml){A.ab5("%s%U",AH_,Ml);return false;}var Bd=
A._GetAutoObject(C.Device).Am.AeM(26,Ml);return this.GW(Bd);},Asf:function(){return this.
W8;},A_a:function(){return this.Ah2;},BmE:function(){return this.AVp;},BmF:function(
){return this.AVq;},BmI:function(){return this.AHq;},_Init:function(aArg){C.And.
_Init.call(this,aArg);C.Animal._Init.call(this.W={I:this},0);A.Core.Bp._Init.call(
this.Av={I:this},0);A.acl.Gp._Init.call(this.KV={I:this},0);A.acl.Gp._Init.call(
this.Te={I:this},0);C.ANj._Init.call(this.Aei={I:this},0);C.AV8._Init.call(this.
U2={I:this},0);C.AV7._Init.call(this.U1={I:this},0);C.T6._Init.call(this.AeH={I:
this},0);C.AWL._Init.call(this.AfT={I:this},0);C.AWK._Init.call(this.AfS={I:this
},0);C.AWJ._Init.call(this.AfR={I:this},0);C.AWN._Init.call(this.AfU={I:this},0);
C.ANk._Init.call(this.Ag3={I:this},0);this.__proto__=C.HelperClass;var B;this.KV.
HS(1);this.KV.Fu(3000);this.KV.B5=100;this.Te.Axg(10);this.Te.W2(5);this.Te.HS(1
);this.Te.Fu(4000);this.AeH.B5=false;this.AeH.Cy=true;this.AeH.HS(1);this.AeH.Fu(
100);this.KV.SZ=[this,this.BDI];this.KV.Q=[this,this.BmI,this.Bo0];this.Te.SZ=[this
,this.BDK];this.Te.Q=[B=A._GetAutoObject(C.Device),B.AFi,B.AJz];this.AeH.Q=[B=A.
_GetAutoObject(C.Device),B.AFj,B.AJA];this.Init(aArg);var Kd=this._variants();if(
Kd){this.K={};Kd._Init.call(this,aArg);}},_Done:function(){if(this.K)this.K._Done.
call(this);this.__proto__=C.And;this.W._Done();this.Av._Done();this.KV._Done();this.
Te._Done();this.Aei._Done();this.U2._Done();this.U1._Done();this.AeH._Done();this.
AfT._Done();this.AfS._Done();this.AfR._Done();this.AfU._Done();this.Ag3._Done();
C.And._Done.call(this);},_ReInit:function(){C.And._ReInit.call(this);this.W._ReInit(
);this.Av._ReInit();this.KV._ReInit();this.Te._ReInit();this.Aei._ReInit();this.
U2._ReInit();this.U1._ReInit();this.AeH._ReInit();this.AfT._ReInit();this.AfS._ReInit(
);this.AfR._ReInit();this.AfU._ReInit();this.Ag3._ReInit();if(this.K)this.K._ReInit.
call(this);},_Mark:function(D){var B;C.And._Mark.call(this,D);if((B=this.W8)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.Ah2)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.AVp)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AVq)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.W)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Av
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KV)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Te)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aei)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.U2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U1)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AeH)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfT)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AfS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AfR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfU)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Ag3)._cycle!=D)B._Mark(B._cycle=D);if(this.K)this.K._Mark(D);},_variants:
function(){return A.acq.HelperClass._variants();},K:null,_className:"Device::HelperClass"
};C.Helper={_Init:function(){C.HelperClass._Init.call(this,0);},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.BoolFilterCriterion={A4:false
,AbI:function(){var Aw=A._NewObject(C.BoolFilterCriterion,0);Aw.Fc(this);return Aw;
},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.BoolFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:function(A5,Ed,A8,
Qz){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YZ=Qz;return this;},_Init:function(
aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.BoolFilterCriterion;
},_className:"Device::BoolFilterCriterion"};C.UInt32FilterCriterion={A4:0,AbI:function(
){var Aw=A._NewObject(C.UInt32FilterCriterion,0);Aw.Fc(this);return Aw;},Fc:function(
AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.UInt32FilterCriterion.isPrototypeOf(
AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:function(A5,Ed,A8,Qz){this.EC=A5;
this.Operator=Ed;this.A4=A8;this.YZ=Qz;return this;},_Init:function(aArg){C.FilterCriterion.
_Init.call(this,aArg);this.__proto__=C.UInt32FilterCriterion;},_className:"Device::UInt32FilterCriterion"
};C.OverlayMenu={None:0,Home:1,AutoAction:2,MenuItemSettings:3,RatingSettings:4,
WeighingSettings:5,Options:6,AnimalSearch:7,ActionSettings:8,MeasurementReady:9,
AnimalMultiInfoMenu:10,AnimalSearchUnfiltered:11,AnimalSearchDriedOff:12,MassRecordingMenu:
13,MassRecordingDefaults:14,MassRecordingFields:15,BirthRegistrationsListMenu:16
,PurchasedAnimalsListMenu:17,LAST:18};C.EnumToString={BU:function(A9){throw new Error(
AtB+A9.toFixed());},LJ:function(A9){return this.BU(A9);},_Init:function(aArg){this.
__proto__=C.EnumToString;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},
_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::EnumToString"};
C.ScreenTypeToString={BU:function(A9){var AKD=A9;var BF;switch(AKD){case 3:BF=A.
aaR(A.acf.Av8);break;case 34:BF=A.aaR(A.acf.TT);break;case 35:BF=A.aaR(A.acf.VQ);
break;case 43:BF=A.aaR(A.acf.APl);break;default:BF=this.Brh(A9);}return BF;},Brh:
function(A9){var AKD=A9;var BF=A.jV;switch(AKD){case 0:BF=AyJ;break;case 2:BF=AXb;
break;case 4:BF=AXc;break;case 39:BF=AH$;break;case 38:BF=AXd;break;case 63:BF=AIa;
break;case 64:BF=AIb;break;case 82:BF=AIc;break;case 83:BF=AXe;break;case 92:BF=
AId;break;case 93:BF=AXf;break;case 65:BF=AXg;break;case 3:BF=Qw;break;case 6:BF=
Vh;break;case 16:BF=AXh;break;case 22:BF=AXi;break;case 42:BF=AXj;break;case 88:
BF=AXk;break;case 87:BF=AXl;break;case 89:BF=AXm;break;case 95:BF=AXn;break;case
17:BF=Ail;break;case 23:BF=AIe;break;case 18:BF=AXo;break;case 19:BF=AXp;break;case
37:BF=AIf;break;case 76:BF=AIg;break;case 1:BF=AtC;break;case 5:BF=Pr;break;case
7:BF=AXq;break;case 81:BF=AXr;break;case 8:BF=AXs;break;case 9:BF=AtD;break;case
40:BF=AXt;break;case 41:BF=AXu;break;case 24:BF=AXv;break;case 10:BF=AXw;break;case
60:BF=AXx;break;case 21:BF=AXy;break;case 11:BF=AtE;break;case 29:BF=AXz;break;case
48:BF=AXA;break;case 30:BF=AXB;break;case 12:BF=AXC;break;case 13:BF=AXD;break;case
14:BF=AXE;break;case 15:BF=AXF;break;case 69:BF=AXG;break;case 70:BF=AXH;break;case
20:BF=AXI;break;case 25:BF=AIh;break;case 66:BF=AlF;break;case 59:BF=AXJ;break;case
58:BF=AXK;break;case 56:BF=AXL;break;case 57:BF=AyK;break;case 68:BF=AlG;break;case
67:BF=AlH;break;case 84:BF=AyL;break;case 77:BF=AoY;break;case 26:BF=Aim;break;case
28:BF=AXM;break;case 27:BF=AIi;break;case 31:BF=AyM;break;case 78:BF=AIj;break;case
34:BF=Af4;break;case 35:BF=AIk;break;case 32:BF=AaB;break;case 45:BF=AlI;break;case
49:BF=AoZ;break;case 55:BF=AXN;break;case 54:BF=AXO;break;case 33:BF=AXP;break;case
36:BF=AXQ;break;case 50:BF=AXR;break;case 75:BF=Ao0;break;case 43:BF=AIl;break;case
44:BF=AIm;break;case 61:BF=AXS;break;case 62:BF=AXT;break;case 46:BF=AXU;break;case
47:BF=AXV;break;case 85:BF=AXW;break;case 86:BF=AXX;break;case 71:BF=AXY;break;case
72:BF=AXZ;break;case 74:BF=AX0;break;case 73:BF=AX1;break;case 51:BF=AX2;break;case
52:BF=AyN;break;case 53:BF=AIn;break;case 79:BF=AIo;break;case 80:BF=AIp;break;case
90:BF=AIq;break;case 91:BF=AIr;break;case 94:BF=AIs;break;default:throw new Error(
AX3+AKD.toFixed());}return BF;},_Init:function(aArg){C.EnumToString._Init.call(this
,aArg);this.__proto__=C.ScreenTypeToString;},_className:"Device::ScreenTypeToString"
};C.OverlayMenuToString={BU:function(A9){var BgI=A9;var OH=A.jV;switch(BgI){case
0:OH=AX4;break;case 1:OH=Qw;break;case 8:OH=AX5;break;case 2:OH=AX6;break;case 3:
OH=AX7;break;case 4:OH=AX8;break;case 5:OH=AX9;break;case 6:OH=AyO;break;case 7:
OH=AIt;break;case 11:OH=AX_;break;case 12:OH=AIu;break;case 9:OH=Ain;break;case 10:
OH=Vi;break;case 14:OH=AX$;break;case 15:OH=AaC;break;case 13:OH=AYa;break;case 16:
OH=AYb;break;case 17:OH=AlJ;break;default:throw new Error(Af5+BgI.toFixed());}return OH;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.OverlayMenuToString;
},_className:"Device::OverlayMenuToString"};C.ScanStateToString={BU:function(A9){
var Bhh=A9;var Bq=A.jV;switch(Bhh){case 4:Bq=Ada;break;case 0:Bq=Ao1;break;case 2:
Bq=AYc;break;case 3:Bq=Ps;break;case 1:Bq=AIv;break;default:throw new Error(AIw+
Bhh.toFixed());}return Bq;},_Init:function(aArg){C.EnumToString._Init.call(this,
aArg);this.__proto__=C.ScanStateToString;},_className:"Device::ScanStateToString"
};C.MeasureStateToString={BU:function(A9){var Bfm=A9;var Bq=A.jV;switch(Bfm){case
4:Bq=Ada;break;case 0:Bq=Ao1;break;case 2:Bq=AYd;break;case 1:Bq=AIv;break;case 3:
Bq=AIx;break;default:throw new Error(AIy+Bfm.toFixed());}return Bq;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.MeasureStateToString;
},_className:"Device::MeasureStateToString"};C.TemperatureUnit={Celsius:0,Fahrenheit:
1,LAST:2};C.TemperatureUnitToString={BU:function(A9){var BhH=A9;var AqJ=A.jV;switch(
BhH){case 0:AqJ=A.aaR(A.acf.Brz);break;case 1:AqJ=A.aaR(A.acf.BrA);break;default:
throw new Error(AIz+BhH.toFixed());}return AqJ;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.TemperatureUnitToString;},_className:"Device::TemperatureUnitToString"
};C.AnimalType={DairyCalf:0,DairyCow:1,SheepLamb:2,LAST:3};C.AnimalTypeToString={
BU:function(A9){var ALN=A9;var type=A.jV;switch(ALN){case 0:type=A.aaR(A.acf.BiO
);break;case 1:type=A.aaR(A.acf.Bi2);break;case 2:type=A.aaR(A.acf.Blb);break;default:
throw new Error(AYe+ALN.toFixed());}return type;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.AnimalTypeToString;},_className:"Device::AnimalTypeToString"
};C.Language={Default:0,German:1,Spanish:2,French:3,Italian:4,Finnish:5,Chinese_TW:
6,Turkish:7,Greek:8,Russian:9,Dutch:10,Czech:11,Estonian:12,Bulgarian:13,Bosnian:
14,Norwegian:15,Ukrainian:16,Danish:17,Hungarian:18,Japanese:19,Latvian:20,Polish:
21,Portuguese:22,Romanian:23,Swedish:24,Croatian:25,Lithuanian:26,Slovenian:27,LAST:
28};C.LanguageToString={BU:function(A9){var AAG=A9;var I9=A.jV;switch(AAG){case 14:
I9=AYf;break;case 13:I9=AYg;break;case 6:I9=AYh;break;case 25:I9=AYi;break;case 11:
I9=AYj;break;case 17:I9=AYk;break;case 0:I9=AYl;break;case 10:I9=AIA;break;case 12:
I9=AYm;break;case 5:I9=AIB;break;case 3:I9=AIC;break;case 1:I9=AyP;break;case 8:
I9=AYn;break;case 18:I9=AYo;break;case 4:I9=AYp;break;case 19:I9=AYq;break;case 20:
I9=AYr;break;case 26:I9=AYs;break;case 15:I9=AYt;break;case 21:I9=AYu;break;case
22:I9=Ao2;break;case 23:I9=AtF;break;case 9:I9=AID;break;case 27:I9=AYv;break;case
2:I9=AYw;break;case 24:I9=AYx;break;case 7:I9=AYy;break;case 16:I9=AYz;break;default:
throw new Error(AIE+AAG.toFixed());}return I9;},LJ:function(A9){var AAG=A9;var CQ=
A.jV;switch(AAG){case 14:CQ=AYA;break;case 13:CQ=Xq;break;case 6:CQ=AYB;break;case
25:CQ=Ve;break;case 11:CQ=AYC;break;case 17:CQ=AYD;break;case 0:CQ=AYE;break;case
10:CQ=Xx;break;case 12:CQ=AYF;break;case 5:CQ=Vf;break;case 3:CQ=Xs;break;case 1:
CQ=Pp;break;case 8:CQ=AYG;break;case 18:CQ=Ou;break;case 4:CQ=Xt;break;case 19:CQ=
AYH;break;case 20:CQ=Vg;break;case 26:CQ=Xv;break;case 15:CQ=Ts;break;case 21:CQ=
RG;break;case 22:CQ=Tt;break;case 23:CQ=Aau;break;case 9:CQ=Tu;break;case 27:CQ=
AIF;break;case 2:CQ=Aaw;break;case 24:CQ=AYI;break;case 7:CQ=Qv;break;case 16:CQ=
KN;break;default:throw new Error(AIE+AAG.toFixed());}return CQ;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.LanguageToString;},_className:
"Device::LanguageToString"};C.Gender={Male:0,Female:1,Unknown:2,LAST:3};C.BirthType={
Single:0,Twins:1,Triplets:2,Quadruplets:3,LAST:4};C.GenderToString={BU:function(
A9){var Aus=A9;var AKU=A.jV;switch(Aus){case 0:AKU=A.aaR(A.acf.Male);break;case 1:
AKU=A.aaR(A.acf.Female);break;case 2:AKU=A.aaR(A.acf.Unknown);break;default:throw new
Error(AYJ+Aus.toFixed());}return AKU;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.GenderToString;},_className:"Device::GenderToString"
};C.BirthTypeToString={BU:function(A9){var type=A9;var Agj=A.jV;switch(type){case
0:Agj=A.aaR(A.acf.Bqs);break;case 1:Agj=A.aaR(A.acf.Brv);break;case 2:Agj=A.aaR(
A.acf.Triplets);break;case 3:Agj=A.aaR(A.acf.Quadruplets);break;default:throw new
Error(AYK+type.toFixed());}return Agj;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.BirthTypeToString;},_className:"Device::BirthTypeToString"
};C.SyncState={Idle:0,Init:1,Exporting:2,ImportStart:3,Importing:4,ImportFinish:
5,Ready:6,Error:7,LAST:8};C.SyncStateToString={BU:function(A9){var BhB=A9;var Bq=
A.jV;switch(BhB){case 7:Bq=Ada;break;case 0:Bq=Ao1;break;case 6:Bq=AIx;break;case
2:Bq=AIG;break;case 5:Bq=AIH;break;case 3:Bq=AII;break;case 4:Bq=AIJ;break;case 1:
Bq=AyQ;break;default:throw new Error(AyR+BhB.toFixed());}return Bq;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.SyncStateToString;},
_className:"Device::SyncStateToString"};C.RatedAttributeToString={BU:function(A9
){var ABu=A9;switch(ABu){case 0:return A.jV;case 1:return A.aaR(A.acf.BpE);case 4:
return A.aaR(A.acf.BpD);case 3:return A.aaR(A.acf.BpF);case 2:return A.aaR(A.acf.
BpC);default:throw new Error(AyS+ABu.toFixed());}},LJ:function(A9){var ABu=A9;switch(
ABu){case 0:return A.jV;case 1:return A.aaR(A.acf.Feed);case 4:return A.aaR(A.acf.
AGV);case 3:return A.aaR(A.acf.AGW);case 2:return A.aaR(A.acf.AGT);default:throw new
Error(AyS+ABu.toFixed());}},_Init:function(aArg){C.EnumToString._Init.call(this,
aArg);this.__proto__=C.RatedAttributeToString;},_className:"Device::RatedAttributeToString"
};C.AssesmentToString={BU:function(A9){var AlY=A9;var AzM=A.jV;switch(AlY){case 0:
case 5:AzM=A.jV;break;case 3:AzM=A.aaR(A.acj.Bqy);break;case 2:AzM=A.aaR(A.acj.BqA
);break;case 1:AzM=A.aaR(A.acj.Bqz);break;default:throw new Error(AYL+AlY.toFixed(
));}return AzM;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.
__proto__=C.AssesmentToString;},_className:"Device::AssesmentToString"};C.PopupId={
Unknown:0,SevereError:1,EnterSleep:2,About:3,WarningDataSync:4,SuccessDataSync:5
,WarningRestart:6,WarningFactorySettings:7,SuccessResetFactorySettings:8,ShutDown:
9,TechnicalDetails:10,ScanError:11,ScanNotFound:12,ScannedAnimalNotFound:13,AnimalNotFound:
14,SuccessUnregister:15,DataSynchInProgress:16,AddedToAlarm:17,RemovedFromAlarm:
18,AddedToWatch:19,RemovedFromWatch:20,AnimalIdAlreadyExists:21,MissingAnimalId:
22,SuccessCreationNewAnimals:23,AnimalCreationInProgress:24,TransponderAlreadyRegistered:
25,SuccessCreationNewAnimal:26,WarningNoActionDefined:27,WarningNoMenuItemVisible:
28,WarningEnterPresentationMode:29,WarningNoAnimalsRegistered:30,HelpAnimalInfoRating:
31,WarningReassignTransponder:32,WarningResetAnimalData:33,SuccessResetAnimalData:
34,SuccessUnregisterPerished:35,ScannedTransponderNotFound:36,WarningResetWeightSettings:
37,WarningResetTempThresholds:38,UpdateFirmware:39,ConfirmFirmwareUpdated:40,WarningMaxNumAnimalsReached:
41,MissingTransponder:42,MissingEartagNumber:43,WarningResetToDefault:44,WarningEartagNumberTooShort:
45,WarningNoValidCountryCode:46,TransponderAlreadyRegisteredContinuable:47,AnimalIdAlreadyExistsContinuable:
48,EvaluationInProgress:49,WarningMaxNumRatingsReached:50,WarningMaxNumCalfDeregistrationsReached:
51,WarningOutdatedAnimalWeights:52,WarningWeightEvaluationSingular:53,AddedToDryOff:
54,RemovedFromDryOff:55,WarningWeightEvaluationPlural:56,WarningOutdatedAnimalWeight:
57,ErrorsDeviceDriverCheck:58,QuestionAddAnotherCalfMultiples:59,RemovedFromBirthNoticePending:
60,RemovedAnimalBirth:61,RemovedAllBirthNoticesPending:62,MissingAnimalIdMother:
63,WarningActionNotApplicable:64,SuccessClearAnimalLoss:65,WarningNoActionsForAnimalLoss:
66,SuccessLinkTransponder:67,SuccessLinkNaisId:68,CannotReassignNaisId:69,WarningDataExportHitBirthFailed:
70,SuccessDataExportHitBirth:71,SuccessDataExportHitBirthDownload:72,WarningNoPremisesID:
73,WarningNoFlashDrivePresent:74,ConfirmBootloaderUpdated:75,UpdateFirmwareBatteryLow:
76,InfoSoftwareVersions:77,InfoHardwareVersions:78,InfoSerial:79,SuccessCreateBackup:
80,SuccessRestoreBackup:81,FailedCreateBackup:82,FailedRestoreBackup:83,DemoFunctionNotAvailable:
84,MissingTransponderId:85,SuccessUnlinkTransponder:86,WarningImpreciseTimeSetting:
87,WarningDataExportAnimalsFailed:88,SuccessDataExportAnimalsRatings:89,SuccessDataExportAnimalsDownload:
90,CreateBackupInProgress:91,RestoreBackupInProgress:92,WarningNoBackupFilePresent:
93,WarningNoBackupPathPresent:94,ConfirmationRestoreBackup:95,RemovedAllPurchasedNoticesPending:
96,WarningDataExportPurchasedFailed:97,RemovedFromPurchasedNoticePending:98,SuccessDataExportPurchasedDownload:
99,SuccessDataExportPurchased:100,WarningParsingDateFailed:101,WarningParsedDateInFutureInvalid:
102,WarningParsingNaisIdFailed:103,RemovedAnimalPurchased:104,WarningParsingShortNaisIdWithoutPremisesId:
105,SuccessChangeTransponder:106,TransponderAlreadyRegisteredCapturable:107,ConfirmationMassDeregistration:
108,SuccessMassDeregistration:109,DataExportInProgress:110,BarcodeScannerConnectedSwitchScreen:
111,BarcodeScannerDisconnectedSwitchScreen:112,SuccessDataExportHitBirthResetAdvice:
113,SuccessDataExportPurchasedResetAdvice:114,WarningResetDeviceData:115,SuccessResetSettings:
116,ScannedNaisIdNotFound:117,WarningNoPremisesCountry:118,SuccessDataExportLeavingsDownload:
119,SuccessDataExportLeavings:120,WarningDataExportLeavingsFailed:121,SuccessDataExportDeliveryNoteDownload:
122,SuccessDataExportDeliveryNote:123,WarningDataExportDeliveryNoteFailed:124,LAST:
125};C.PopupState={Queued:0,Unknown:1,Displayed:2,ClosedAfterTimeOut:3,ClosedWithOk:
4,ClosedWithCancel:5,ClosedByMiddleware:6,ClosedWithYes:7,ClosedWithNo:8,Opened:
9};C.PopupContext={AGF:null,Ak5:A.jV,Alq:0,PopupState:1,Id:0,Show:false,BoI:function(
E){var B;if(this.PopupState===E)return;this.PopupState=E;if(!!this.AGF)(B=this.AGF
)?B[1].call(B[0],this):null;},_Init:function(aArg){this.__proto__=C.PopupContext;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.AGF)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::PopupContext"};C.Boolean={No:0,Yes:1,LAST:2};C.BooleanToYesNo={BU:function(
A9){switch(A9){case 0:return A.aaR(A.acf.No);case 1:return A.aaR(A.acf.Yes);default:
return AtG+A9.toFixed();}},_Init:function(aArg){C.EnumToString._Init.call(this,aArg
);this.__proto__=C.BooleanToYesNo;},_className:"Device::BooleanToYesNo"};C.AnimalGroupTableFields={
Id:0,GroupName:1};C.AnimalGroup={GroupName:AH3,Id:0,EP:function(Ad,AH){var HI=C.
Row.EP.call(this,Ad,AH);if(HI&&!!AH){this.OnSetId(AH.CH(Ad,0));this.AFP(AH.Wh(Ad
,1));}return HI;},Cj:function(AH){var HI=C.Row.Cj.call(this,AH);if(HI&&!!AH){var
Jy=AH.OT();if(Jy<=0)A.ab5("%s",RI);else{if(this.Anw())this.CN=AH.YX();AH.Hq(this.
CN,0,this.Id);AH.Z1(this.CN,1,this.GroupName);AH.OV(Jy);}}return HI;},Gu:function(
){C.Row.Gu.call(this);this.OnSetId(-1);},E9:function(){C.Row.E9.call(this);this.
OnSetId(0);this.AFP(A.jV);},OnSetId:function(E){if(this.Id===E)return;this.Id=E;
A.abo([this,this.Rk,this.OnSetId],0);},AFP:function(E){if(this.GroupName===E)return;
this.GroupName=E;A.abo([this,this.Bmj,this.AFP],0);},Rk:function(){return this.Id;
},Bmj:function(){return this.GroupName;},_Init:function(aArg){C.Row._Init.call(this
,aArg);this.__proto__=C.AnimalGroup;this.TableId=3;},_className:"Device::AnimalGroup"
};C.PopupIdToString={BU:function(A9){var AdX=A9;var As=A.jV;var AKB;AKB=A.aaR(A.
acf.BrT)+M2;switch(AdX){case 0:As=A.aaR(A.acf.Unknown);break;case 1:As=A.aaR(A.acf.
SevereError);break;case 58:As=A.aaR(A.acf.BjP);break;case 2:As=A.aaR(A.acf.BjN);
break;case 3:As=A.aaR(A.acf.BrF);break;case 77:As=A._GetAutoObject(C.Helper).Bj7(
);break;case 78:As=A._GetAutoObject(C.Helper).Bj5();break;case 79:As=A._GetAutoObject(
C.Helper).Bj6();break;case 9:As=A.aaR(A.acf.Br7);break;case 5:As=A.aaR(A.acf.SuccessDataSync
);break;case 8:As=A.aaR(A.acf.SuccessResetFactorySettings);break;case 116:As=A.aaR(
A.acf.BqS);break;case 34:As=A.aaR(A.acf.SuccessResetAnimalData);break;case 10:As=
A._GetAutoObject(C.Device).ADG();break;case 82:As=A.aaR(A.acf.BjR);break;case 83:
As=A.aaR(A.acf.BjS);break;case 80:As=A.aaR(A.acf.BqK);break;case 81:As=A.aaR(A.acf.
SuccessRestoreBackup);break;case 91:As=A.aaR(A.acf.BiB);break;case 92:As=A.aaR(A.
acf.BpV);break;case 4:As=A.aaR(A.acf.WarningDataSync);break;case 7:As=A.aaR(A.acf.
Br5);break;case 33:As=A.aaR(A.acf.WarningResetAnimalData);break;case 115:As=A.aaR(
A.acf.WarningResetDeviceData);break;case 6:As=A.aaR(A.acf.WarningRestart);break;
case 27:As=A.aaR(A.acf.WarningNoActionDefined);break;case 64:As=A.aaR(A.acf.WarningActionNotApplicable
);break;case 28:As=A.aaR(A.acf.WarningNoMenuItemVisible);break;case 29:As=A.aaR(
A.acf.WarningEnterPresentationMode);break;case 30:As=A.aaR(A.acf.WarningNoAnimalsRegistered
);break;case 41:As=((AKB+A.aaR(A.acf.ASz))+M2)+A.aaR(A.acf.Blp);break;case 50:As=((
AKB+A.aaR(A.acf.ASz))+M2)+A.aaR(A.acf.Blr);break;case 51:As=((AKB+A.aaR(A.acf.ASz
))+M2)+A.aaR(A.acf.Blq);break;case 42:As=A.aaR(A.acf.Br3);break;case 45:As=A.aaR(
A.acf.BrX);break;case 46:As=A.aaR(A.acf.WarningNoValidCountryCode);break;case 57:
As=A.aaR(A.acf.WarningOutdatedAnimalWeight);break;case 52:As=A.aaR(A.acf.WarningOutdatedAnimalWeights
);break;case 53:As=A.aaR(A.acf.WarningWeightEvaluationSingular);break;case 56:As=
A.aaR(A.acf.WarningWeightEvaluationPlural);break;case 11:As=A.aaR(A.acf.ScanError
);break;case 12:As=A.aaR(A.acf.ScanNotFound);break;case 13:As=A.aaR(A.acf.Bit);break;
case 36:As=A.aaR(A.acf.Brp);break;case 117:As=A.aaR(A.acf.Br9);break;case 14:As=
A.aaR(A.acf.AnimalNotFound);break;case 15:As=A.aaR(A.acf.SuccessUnregister);break;
case 35:As=A.aaR(A.acf.SuccessUnregisterPerished);break;case 26:As=A.aaR(A.acf.SuccessCreationNewAnimal
);break;case 23:As=A.aaR(A.acf.SuccessCreationNewAnimals);break;case 24:As=A.aaR(
A.acf.Bi5);break;case 49:As=A.aaR(A.acf.EvaluationInProgress);break;case 16:As=A.
aaR(A.acf.Bi_);break;case 17:As=A.aaR(A.acf.BqC);break;case 18:As=A.aaR(A.acf.BqQ
);break;case 19:As=A.aaR(A.acf.BqD);break;case 20:As=A.aaR(A.acf.BqR);break;case
54:As=A.aaR(A.acf.BqL);break;case 55:As=A.aaR(A.acf.BqO);break;case 21:As=A.aaR(
A.acf.Ba_);break;case 48:As=(A.aaR(A.acf.Ba_)+M2)+A.aaR(A.acf.A6S);break;case 22:
As=A.aaR(A.acf.BrZ);break;case 63:As=A.aaR(A.acf.Br0);break;case 85:As=A.aaR(A.acf.
Br2);break;case 43:As=A.aaR(A.acf.Br1);break;case 25:As=A.aaR(A.acf.BaT);break;case
47:As=(A.aaR(A.acf.BaT)+M2)+A.aaR(A.acf.A6S);break;case 107:As=A.aaR(A.acf.BrB);
break;case 31:{var BBl=(((((((((((((((((((A.aaR(A.acf.BiW)+AyI)+A.aaR(A.acf.AOa)
)+A.aaR(A.acf.Colon))+NH)+A.aaR(A.acf.BiY))+M2)+A.aaR(A.acf.APb))+A.aaR(A.acf.Colon
))+NH)+A.aaR(A.acf.BjZ))+M2)+A.aaR(A.acf.AU$))+A.aaR(A.acf.Colon))+NH)+A.aaR(A.acf.
BpH))+M2)+A.aaR(A.acf.AU_))+A.aaR(A.acf.Colon))+NH)+A.aaR(A.acf.BpG);As=BBl;}break;
case 32:As=A.aaR(A.acf.Brq);break;case 69:As=A.aaR(A.acf.BlC);break;case 44:As=A.
aaR(A.acf.Br6);break;case 37:As=A.aaR(A.acf.WarningResetWeightSettings);break;case
38:As=A.aaR(A.acf.WarningResetTempThresholds);break;case 39:As=A.aaR(A.acf.Bpx);
break;case 76:As=(A.aaR(A.acf.A6u)+M2)+A.aaR(A.acf.AVb);break;case 40:As=A.aaR(A.
acf.BqM);break;case 75:As=A.aaR(A.acf.BqE);break;case 59:As=A.aaR(A.acf.QuestionAddAnotherCalfMultiples
);break;case 62:As=A.aaR(A.acf.BqG);break;case 96:As=A.aaR(A.acf.BqH);break;case
60:As=A.aaR(A.acf.BqI);break;case 98:As=A.aaR(A.acf.BqJ);break;case 61:As=A.aaR(
A.acf.BqT);break;case 104:As=A.aaR(A.acf.BqU);break;case 65:As=A.aaR(A.acf.SuccessClearAnimalLoss
);break;case 66:As=A.aaR(A.acf.WarningNoActionsForAnimalLoss);break;case 67:As=A.
aaR(A.acf.SuccessLinkTransponder);break;case 106:As=A.aaR(A.acf.BqF);break;case 86:
As=A.aaR(A.acf.SuccessUnlinkTransponder);break;case 68:As=A.aaR(A.acf.BqN);break;
case 70:As=A.aaR(A.acf.BjT);break;case 71:As=A.aaR(A.acf.BaL);break;case 72:As=A.
aaR(A.acf.BqX);break;case 113:As=(A.aaR(A.acf.BaL)+M2)+A.aaR(A.acf.A8J);break;case
97:As=A.aaR(A.acf.BjW);break;case 100:As=(A.aaR(A.acf.BaM)+M2)+A.aaR(A.acf.A$9);
break;case 114:As=(A.aaR(A.acf.BaM)+M2)+A.aaR(A.acf.A8J);break;case 99:As=A.aaR(
A.acf.Bq0);break;case 121:As=A.aaR(A.acf.BjV);break;case 120:As=A.aaR(A.acf.BqY);
break;case 119:As=A.aaR(A.acf.BqZ);break;case 124:As=A.aaR(A.acf.BjX);break;case
123:As=A.aaR(A.acf.Bq1);break;case 122:As=A.aaR(A.acf.Bq2);break;case 88:As=A.aaR(
A.acf.BjU);break;case 89:As=A.aaR(A.acf.BqV);break;case 90:As=A.aaR(A.acf.BqW);break;
case 73:As=A.aaR(A.acf.WarningNoPremisesID);break;case 118:As=A.aaR(A.acf.WarningNoPremisesCountry
);break;case 74:As=A.aaR(A.acf.WarningNoFlashDrivePresent);break;case 94:As=A.aaR(
A.acf.WarningNoBackupPathPresent);break;case 93:As=A.aaR(A.acf.WarningNoBackupFilePresent
);break;case 84:As=A.aaR(A.acf.Bkc);break;case 87:As=A.aaR(A.acf.Br_);break;case
95:As=A.aaR(A.acf.BrW);break;case 108:As=A.aaR(A.acf.BrY);break;case 109:As=A.aaR(
A.acf.SuccessMassDeregistration);break;case 102:As=A.aaR(A.acf.WarningParsedDateInFutureInvalid
);break;case 101:As=A.aaR(A.acf.WarningParsingDateFailed);break;case 103:As=A.aaR(
A.acf.WarningParsingNaisIdFailed);break;case 105:As=A.aaR(A.acf.Br4);break;case 110:
As=A.aaR(A.acf.Bj1);break;case 111:As=A.aaR(A.acf.Bp6);break;case 112:As=A.aaR(A.
acf.Bp7);break;default:throw new Error(AIK+AdX.toFixed());}return As;},LJ:function(
A9){var AdX=A9;var As=A.jV;switch(AdX){case 0:As=AIL;break;case 1:As=AYM;break;case
58:As=AYN;break;case 2:As=AYO;break;case 3:As=AYP;break;case 77:As=AYQ;break;case
78:As=AYR;break;case 79:As=AYS;break;case 9:As=AYT;break;case 5:As=AYU;break;case
8:As=AYV;break;case 116:As=AYW;break;case 34:As=AYX;break;case 80:As=AyT;break;case
81:As=AYY;break;case 91:As=AYZ;break;case 92:As=AyU;break;case 82:As=AtH;break;case
83:As=Vj;break;case 10:As=AtI;break;case 4:As=AY0;break;case 7:As=AY1;break;case
33:As=AY2;break;case 115:As=AIM;break;case 6:As=AY3;break;case 27:As=AIN;break;case
64:As=AY4;break;case 28:As=AY5;break;case 29:As=AtJ;break;case 30:As=AY6;break;case
41:As=AY7;break;case 50:As=AIO;break;case 51:As=AY8;break;case 42:As=AY9;break;case
45:As=AY_;break;case 46:As=AY$;break;case 57:As=Adb;break;case 52:As=AZa;break;case
53:As=AZb;break;case 56:As=AZc;break;case 11:As=AZd;break;case 12:As=AIP;break;case
13:As=AZe;break;case 36:As=AZf;break;case 117:As=AZg;break;case 14:As=AZh;break;
case 15:As=AZi;break;case 35:As=AZj;break;case 26:As=AIQ;break;case 23:As=AZk;break;
case 24:As=AZl;break;case 49:As=AZm;break;case 16:As=AIR;break;case 17:As=AIS;break;
case 18:As=AZn;break;case 19:As=AZo;break;case 20:As=AZp;break;case 54:As=AZq;break;
case 55:As=RJ;break;case 21:As=AtK;break;case 48:As=AIT;break;case 22:As=AIU;break;
case 63:As=Ao3;break;case 43:As=Ao4;break;case 85:As=AyV;break;case 25:As=AZr;break;
case 47:As=AIV;break;case 107:As=AZs;break;case 31:As=AZt;break;case 32:As=AZu;break;
case 69:As=AZv;break;case 44:As=AZw;break;case 37:As=AZx;break;case 38:As=AZy;break;
case 39:As=AZz;break;case 76:As=AZA;break;case 40:As=AZB;break;case 75:As=AZC;break;
case 59:As=AZD;break;case 62:As=AZE;break;case 96:As=AZF;break;case 60:As=AZG;break;
case 98:As=AZH;break;case 65:As=AZI;break;case 61:As=Ao5;break;case 104:As=AIW;break;
case 66:As=AZJ;break;case 67:As=AIX;break;case 106:As=AIY;break;case 86:As=Adc;break;
case 68:As=AIZ;break;case 70:As=AZK;break;case 71:As=AI0;break;case 72:As=AZL;break;
case 113:As=AyW;break;case 97:As=AZM;break;case 100:As=AZN;break;case 99:As=AyX;
break;case 121:As=AZO;break;case 120:As=AZP;break;case 119:As=AZQ;break;case 124:
As=AI1;break;case 123:As=Ao6;break;case 122:As=AI2;break;case 114:As=AZR;break;case
88:As=AI3;break;case 89:As=AI4;break;case 90:As=AlK;break;case 73:As=AZS;break;case
118:As=Ao7;break;case 74:As=AZT;break;case 94:As=AI5;break;case 93:As=AI6;break;
case 84:As=AZU;break;case 87:As=AZV;break;case 95:As=AI7;break;case 108:As=AZW;break;
case 109:As=AZX;break;case 102:As=AZY;break;case 101:As=AZZ;break;case 103:As=AZ0;
break;case 105:As=AZ1;break;case 110:As=AZ2;break;case 111:As=AZ3;break;case 112:
As=AZ4;break;default:throw new Error(AIK+AdX.toFixed());}return As;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.PopupIdToString;},_className:
"Device::PopupIdToString"};C.PopupParamSeparator=";";C.RatingMode={Basic:0,Extended:
1,LAST:2};C.TransponderType={UNDEFINED:0,AnimalId:1,FarmId:2,GroupId:3,PersonId:
4,LAST:5};C.TransponderProtocol={UNDEFINED:0,FDX:1,HDX:2,HDX_URBAN:3,LAST:4};C.TransponderTypeToString={
BU:function(A9){var BhU=A9;var type=A.jV;switch(BhU){case 1:type=AZ5;break;case 2:
type=AZ6;break;case 3:type=AZ7;break;case 4:type=AZ8;break;case 0:type=AyJ;break;
default:throw new Error(AZ9+BhU.toFixed());}return type;},_Init:function(aArg){C.
EnumToString._Init.call(this,aArg);this.__proto__=C.TransponderTypeToString;},_className:
"Device::TransponderTypeToString"};C.TransponderProtocolToString={BU:function(A9
){var BhS=A9;var ABr=A.jV;switch(BhS){case 1:ABr=AI8;break;case 2:ABr=AaD;break;
case 3:ABr=AZ_;break;case 0:ABr=AyJ;break;default:throw new Error(AyY+BhS.toFixed(
));}return ABr;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.
__proto__=C.TransponderProtocolToString;},_className:"Device::TransponderProtocolToString"
};C.Transponder={Id:0,TransponderProtocol:0,TransponderType:0,AUC:function(E){if(
this.TransponderType===E)return;this.TransponderType=E;A.abo([this,this.BmU,this.
AUC],0);},AUB:function(E){if(this.TransponderProtocol===E)return;this.TransponderProtocol=
E;A.abo([this,this.BmT,this.AUB],0);},OnSetId:function(E){if(this.Id===E)return;
this.Id=E;A.abo([this,this.Rk,this.OnSetId],0);},APy:function(){return A._GetAutoObject(
C.Converter).Bro(this.Id);},Bkk:function(){return A._GetAutoObject(C.Converter).
Aov(this.Id);},BmU:function(){return this.TransponderType;},BmT:function(){return this.
TransponderProtocol;},Rk:function(){return this.Id;},_Init:function(aArg){this.__proto__=
C.Transponder;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Device::Transponder"};C.RatingModeToString={
BU:function(A9){var VB=A9;var NQ=A.jV;switch(VB){case 0:NQ=A.aaR(A.acf.Basic);break;
case 1:NQ=A.aaR(A.acf.Extended);break;default:throw new Error(AZ$+VB.toFixed());
}return NQ;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=
C.RatingModeToString;},_className:"Device::RatingModeToString"};C.TableRowsCount={
_Init:function(aArg){this.__proto__=C.TableRowsCount;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::TableRowsCount"};C.MassUnit={Kilogramm:0,Pound:1,LAST:2};C.MassUnitToString={
BU:function(A9){var Bfi=A9;var AqJ=A.jV;switch(Bfi){case 0:AqJ=A.aaR(A.acf.Bk$);
break;case 1:AqJ=A.aaR(A.acf.Pound);break;default:throw new Error(A0a+Bfi.toFixed(
));}return AqJ;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.
__proto__=C.MassUnitToString;},_className:"Device::MassUnitToString"};C.MinWeightGain=
20;C.MaxWeightGain=2000;C.WeightGainStep=10;C.Int32ArrayWrapper={MX:10,Array:A.abi(
10,0,null),ZR:function(E){if(this.MX===E)return;if(E>10)throw new Error(A0b);this.
MX=E;},Set:function(aIndex,AK){if((aIndex<0)||(aIndex>=this.MX))throw new Error(
AI9);this.Array.Set(aIndex,AK);},Get:function(aIndex){if((aIndex<0)||(aIndex>=this.
MX))throw new Error(AI9);return this.Array.Get(aIndex);},Ano:function(){var QS=0;
var O;for(O=0;O<this.MX;O=O+1)QS=QS+this.Get(O);return QS;},toString:function(){
var A3Z=this.Array.Get(0).toFixed();var O;for(O=1;O<this.MX;O=O+1)A3Z=(A3Z+NI)+this.
Array.Get(O).toFixed();return A3Z;},EP:function(aString){var HD=aString.indexOf(
String.fromCharCode(0x2C),0);var A2J=A.jV;var O=0;while(O<10){if(aString===A.jV)
this.Array.Set(O,0);else{if(HD===-1){A2J=aString;aString=A.jV;}else{A2J=A.abV(aString
,HD);aString=A.ab1(aString,0,HD+1);}this.Array.Set(O,A.wz(A2J,0,10));HD=aString.
indexOf(String.fromCharCode(0x2C),0);}O=O+1;}if(aString!==A.jV)A.ab5("%s",A0c);}
,Cj:function(){},E9:function(){var O;for(O=0;O<this.MX;O=O+1)this.Set(O,0);},Av1:
function(A8){var O=0;while(O<this.MX){if(this.Array.Get(O)===A8)return O;O=O+1;}
return-1;},H_:function(){var O=0;var max=-1;while(O<this.MX){if(this.Array.Get(O
)>max)max=this.Array.Get(O);O=O+1;}return max;},_Init:function(aArg){(this.Array=[
]).__proto__=C.Int32ArrayWrapper.Array;this.__proto__=C.Int32ArrayWrapper;A.h7++;
},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Device::Int32ArrayWrapper"};C.ActionToString={BU:function(A9){var
Az9=A9;var Fa=A.jV;switch(Az9){case 4:Fa=A.aaR(A.acf.Alarm);break;case 256:Fa=A.
aaR(A.acf.Weighing);break;case 128:Fa=A.aaR(A.acf.A7n);break;case 16:Fa=A.aaR(A.
acf.AM2);break;case 1:Fa=A.aaR(A.acf.Temperature);break;case 32:Fa=A.aaR(A.acf.AnimalLoss
);break;case 2:Fa=A.aaR(A.acf.Rating);break;case 8:Fa=A.aaR(A.acf.AsS);break;case
64:Fa=A.aaR(A.acf.Unregister);break;case 512:Fa=A.aaR(A.acf.AST);break;case 1024:
Fa=A.aaR(A.acf.LinkTransponder);break;case 262144:Fa=A.aaR(A.acf.UnlinkTransponder
);break;case 2048:Fa=A.aaR(A.acf.TT);break;case 4096:Fa=A.aaR(A.acf.Calving);break;
case 8192:Fa=A.aaR(A.acf.DryOff);break;case 16384:Fa=A.aaR(A.acf.A8C);break;case
32768:Fa=A.aaR(A.acf.ACK);break;case 524288:Fa=A.aaR(A.acf.ACM);break;case 65536:
Fa=A.aaR(A.acf.Delete);break;case 131072:Fa=A.aaR(A.acf.A8D);break;case 0:Fa=A.aaR(
A.acf.A81);break;default:throw new Error(AI_+Az9.toFixed());}return Fa;},LJ:function(
A9){var Az9=A9;var Fa=A.jV;switch(Az9){case 4:Fa=A.aaR(A.acf.Alarm);break;case 256:
Fa=A.aaR(A.acf.Weighing);break;case 128:Fa=A.aaR(A.acf.A7n);break;case 16:Fa=A.aaR(
A.acf.AM2);break;case 1:Fa=A.aaR(A.acf.Temperature);break;case 32:Fa=A.aaR(A.acf.
AnimalLoss);break;case 2:Fa=A.aaR(A.acf.Rating);break;case 8:Fa=A.aaR(A.acf.AsS);
break;case 64:Fa=A.aaR(A.acf.Unregister);break;case 512:Fa=A.aaR(A.acf.AST);break;
case 1024:Fa=A.aaR(A.acf.LinkTransponder);break;case 262144:Fa=A.aaR(A.acf.UnlinkTransponder
);break;case 2048:Fa=A.aaR(A.acf.TT);break;case 4096:Fa=A.aaR(A.acf.Calving);break;
case 8192:Fa=A.aaR(A.acf.DryOff);break;case 32768:Fa=A.aaR(A.acf.ACK);break;case
524288:Fa=A.aaR(A.acf.ACM);break;case 65536:Fa=A.aaR(A.acf.Delete);break;case 16384:
case 131072:Fa=A.aaR(A.acf.Blg);break;case 0:Fa=A.aaR(A.acf.A81);break;default:throw new
Error(AI_+Az9.toFixed());}return Fa;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.ActionToString;},_className:"Device::ActionToString"
};C.ACTIONS_COUNT=19;C.PopupTimeout=2000;C.ITable={Filter:null,Id:2,CH:function(
Ad,A5){return 0;},Wh:function(Ad,A5){return A.jV;},AkJ:function(G){A.we(this,0);
A.pe([this,this.DY],this);},H9:function(Ad,A5){return false;},Hx:function(Ad,A5){
return this.SI(Ad,A5);},OnSetId:function(E){if(this.Id===E)return;this.Id=E;},B8:
function(){return 0;},Bk:function(E){if(this.Filter===E)return;this.Filter=E;A.abo([
this,this.Ff,this.Fj],0);},Fj:function(Ar){this.Bk(Ar);},Jf:function(Ad,A5){var BCZ=
this.Wi(Ad,A5);return A._GetAutoObject(C.Converter).BaY(BCZ);},Wi:function(Ad,A5
){return 0;},SI:function(Ad,A5){return 0;},A7Z:function(Ad,A5){return this.CH(Ad
,A5);},OT:function(){var Jy=0;var BDJ=this.Id;return Jy;},OV:function(Apq){var HI=
0;var BDJ=this.Id;return HI===1;},YX:function(){return-1;},Z3:function(Ad,A5,C3){
return false;},Hq:function(Ad,A5,C3){return false;},Z2:function(Ad,A5,C3){return false;
},Oo:function(Ad,A5,C3){return false;},Z1:function(Ad,A5,C3){return false;},AcL:
function(Ad,A5,C3){return this.Z2(Ad,A5,C3);},Alf:function(Ad,A5,C3){var BC0=A._GetAutoObject(
C.Converter).Aej(C3);return this.Z3(Ad,A5,BC0);},Bav:function(Ad,A5,C3){return this.
Hq(Ad,A5,C3);},APs:function(Ad,A5){return this.CH(Ad,A5);},Bki:function(Ad,A5){return this.
CH(Ad,A5);},Bqe:function(Ad,A5,C3){return this.Hq(Ad,A5,C3);},Bqa:function(Ad,A5
,C3){return this.Hq(Ad,A5,C3);},L9:function(aColumn,A8){return-1;},Anm:function(
Ad,A5){return this.CH(Ad,A5);},Bp_:function(Ad,A5,C3){return this.Hq(Ad,A5,C3);}
,ADE:function(Ad,A5){return this.CH(Ad,A5);},AVw:function(Ad,A5,M6){return this.
Hq(Ad,A5,M6);},DY:function(G){this.BzT();},BzT:function(){return-1;},K2:function(
Ad,A5){return 0;},UW:function(Ad,A5,C3){return false;},AeM:function(aColumn,A8){
return-1;},E9:function(){return false;},Bkj:function(Ad,A5){var BC1=this.CH(Ad,A5
);return A._GetAutoObject(C.Converter).BkK(BC1);},Bko:function(Ad,A5){return this.
CH(Ad,A5);},APA:function(Ad,A5){return this.CH(Ad,A5);},Bqc:function(Ad,A5,C3){var
BC2=A._GetAutoObject(C.Converter).A6B(C3);return this.Hq(Ad,A5,BC2);},Bqd:function(
Ad,A5,C3){return this.Hq(Ad,A5,C3);},Bqj:function(Ad,A5,C3){return this.Hq(Ad,A5
,C3);},Aj7:function(aColumn,A8){return false;},AeF:function(aColumn,A8){return false;
},Bkx:function(Ad,A5){return this.CH(Ad,A5);},Bqi:function(Ad,A5,C3){return this.
Hq(Ad,A5,C3);},Lr:function(){return this.Q2()>=this.HO();},HO:function(){return 0;
},AbQ:function(){return-1;},Q2:function(){return 0;},Ff:function(){return this.Filter;
},_Init:function(aArg){this.__proto__=C.ITable;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Filter)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D
);},I:null,_cycle:0,_observers:null,_className:"Device::ITable"};C.MaxAutoActionsCount=
4;C.WeightRecordingMode={Automatic:0,Manual:1,LAST:2};C.WeightRecordingModeToString={
BU:function(A9){var VB=A9;var NQ=A.jV;switch(VB){case 0:NQ=A.aaR(A.acf.Automatic
);break;case 1:NQ=A.aaR(A.acf.Manual);break;default:throw new Error(AtL+VB.toFixed(
));}return NQ;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=
C.WeightRecordingModeToString;},_className:"Device::WeightRecordingModeToString"
};C.BooleanToAutoOnOff={BU:function(A9){switch(A9){case 0:return A.aaR(A.acf.Off
);case 1:return A.aaR(A.acf.Abp);default:return AtG+A9.toFixed();}},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.BooleanToAutoOnOff;}
,_className:"Device::BooleanToAutoOnOff"};C.WeightStep=100;C.WeightRecordingScope={
CurrentWeightOnly:0,BirthWeightOnly:1,BirthAndCurrentWeight:2,NoWeightRecording:
3,LAST:4};C.WeightRecordingScopeToString={BU:function(A9){var Bhi=A9;var ABG=A.jV;
switch(Bhi){case 0:ABG=A.aaR(A.acf.Bi7);break;case 1:ABG=A.aaR(A.acf.BiJ);break;
case 2:ABG=A.aaR(A.acf.BiF);break;case 3:ABG=A.aaR(A.acf.BlJ);break;default:throw new
Error(AtM+Bhi.toFixed());}return ABG;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.WeightRecordingScopeToString;},_className:"Device::WeightRecordingScopeToString"
};C.BodyTemperature={Undertemperature:0,Normal:1,Elevated:2,Fever:3,LAST:4};C.Kt={
A5_:0,Temperature:1,Rating:2,AfQ:3,BEn:4,BE5:5,BHQ:6,BFJ:7,BGu:8,BFh:9,BGs:10,BGW:
11,BGX:12,BHV:13,BEy:14,LAST:15};C.AnimalListContentToString={BU:function(A9){var
BdE=A9;var RQ=A.jV;switch(BdE){case 0:RQ=AtN;break;case 14:RQ=AtO;break;case 2:RQ=
AyZ;break;case 1:RQ=Ao8;break;case 3:RQ=A0d;break;case 4:RQ=A0e;break;case 5:RQ=
A0f;break;case 6:RQ=A0g;break;case 7:RQ=A0h;break;case 8:RQ=A0i;break;case 9:RQ=
A0j;break;case 10:RQ=A0k;break;case 11:RQ=A0l;break;case 12:RQ=A0m;break;case 13:
RQ=A0n;break;default:throw new Error(A0o+BdE.toFixed());}return RQ;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.AnimalListContentToString;
},_className:"Device::AnimalListContentToString"};C.GenderFilterCriterion={A4:0,
AbI:function(){var Aw=A._NewObject(C.GenderFilterCriterion,0);Aw.Fc(this);return Aw;
},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.GenderFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},_Init:function(aArg){C.FilterCriterion.
_Init.call(this,aArg);this.__proto__=C.GenderFilterCriterion;},_className:"Device::GenderFilterCriterion"
};C.AnimalTypeFilterCriterion={A4:0,AbI:function(){var Aw=A._NewObject(C.AnimalTypeFilterCriterion
,0);Aw.Fc(this);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Aw=(C.AnimalTypeFilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;
},Initialize:function(A5,Ed,A8,Qz){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YZ=
Qz;return this;},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.
__proto__=C.AnimalTypeFilterCriterion;},_className:"Device::AnimalTypeFilterCriterion"
};C.BEA={Avc:0,BEz:1,BGe:2,Bac:3,A6K:4,BHw:5,BE3:6,BHv:7,LinkTransponder:8,TT:9,
Weighing:10,Calving:11,LinkNaisId:12,BGV:13,ClearBirthNoticePending:14,DeleteAnimal:
15,ScanNaisId:16,Edit:17,ClearPurchaseNoticePending:18,UNDEFINED:19};C.AutoRegistrationModeToString={
BU:function(A9){var VB=A9;var NQ=A.jV;switch(VB){case 0:NQ=A.aaR(A.acf.BiZ);break;
case 1:NQ=A.aaR(A.acf.BkO);break;case 2:NQ=A.aaR(A.acf.Off);break;default:throw new
Error(A0p+VB.toFixed());}return NQ;},_Init:function(aArg){C.EnumToString._Init.call(
this,aArg);this.__proto__=C.AutoRegistrationModeToString;},_className:"Device::AutoRegistrationModeToString"
};C.AutoRegistrationMode={UserConfirmed:0,Background:1,Off:2,LAST:3};C.AssessmentFilterCriterion={
A4:0,AbI:function(){var Aw=A._NewObject(C.AssessmentFilterCriterion,0);Aw.Fc(this
);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.AssessmentFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:function(A5,Ed,A8,
Qz){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YZ=Qz;return this;},_Init:function(
aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.AssessmentFilterCriterion;
},_className:"Device::AssessmentFilterCriterion"};C.Ea={Aec:0,Temperature:1,AfQ:
2,Rating:3,LAST:4};C.FactoryResetScope={DeviceAndAnimalData:0,AnimalDataOnly:1,DeviceDataOnly:
2,LAST:3};C.FactoryResetScopeToString={BU:function(A9){switch(A9){case 0:return A.
aaR(A.acf.DeviceAndAnimalData);case 1:return A.aaR(A.acf.AnimalDataOnly);case 2:
return A.aaR(A.acf.DeviceDataOnly);default:return A0q+A9.toFixed();}},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.FactoryResetScopeToString;
},_className:"Device::FactoryResetScopeToString"};C.AV8={Cj:function(){A._GetAutoObject(
C.Device).AsL(this.toString());},Init:function(aArg){var B;A.zX([this,this.Bgp],[
B=A._GetAutoObject(C.Device),B.A_j,B.Bcw],0);this.Bgp(this);},Bgp:function(G){this.
EP(A._GetAutoObject(C.Device).AHv);A.we(this,0);},_Init:function(aArg){C.Int32ArrayWrapper.
_Init.call(this,aArg);this.__proto__=C.AV8;this.ZR(3);this.Init(aArg);},_className:
"Device::TemperaturesLowClass"};C.AV7={Init:function(aArg){var B;A.zX([this,this.
Bgn],[B=A._GetAutoObject(C.Device),B.A_i,B.Bcv],0);this.Bgn(this);},Cj:function(
){A._GetAutoObject(C.Device).AsK(this.toString());},Bgn:function(G){this.EP(A._GetAutoObject(
C.Device).AHu);A.we(this,0);},_Init:function(aArg){C.Int32ArrayWrapper._Init.call(
this,aArg);this.__proto__=C.AV7;this.ZR(3);this.Init(aArg);},_className:"Device::TemperaturesHighClass"
};C.ANj={Init:function(aArg){var B;A.zX([this,this.BfU],[B=A._GetAutoObject(C.Device
),B.A9x,B.Bb_],0);this.BfU(this);},BfU:function(G){this.EP(A._GetAutoObject(C.Device
).ACj);A.we(this,0);},_Init:function(aArg){C.Int32ArrayWrapper._Init.call(this,aArg
);this.__proto__=C.ANj;this.ZR(3);this.Init(aArg);},_className:"Device::AnimalTypesClass"
};C.UInt64FilterCriterion={A4:0,AbI:function(){var Aw=A._NewObject(C.UInt64FilterCriterion
,0);Aw.Fc(this);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Aw=(C.UInt64FilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:
function(A5,Ed,A8,Qz){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YZ=Qz;return this;
},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.
UInt64FilterCriterion;},_className:"Device::UInt64FilterCriterion"};C.BooleanToAssignedUnassignedString={
BU:function(A9){switch(A9){case 0:return A.aaR(A.acf.Afe);case 1:return A.aaR(A.
acf.Bim);default:return AtG+A9.toFixed();}},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.BooleanToAssignedUnassignedString;},_className:
"Device::BooleanToAssignedUnassignedString"};C.BK={UNDEFINED:0,AT:1,BA:2,BE:3,BEF:
4,BEU:5,BEV:6,BEW:7,BEX:8,BEY:9,BE9:10,BE_:11,BFi:12,BFj:13,BFy:14,FR:15,GR:16,BFK:
17,BFL:18,BFS:19,BFT:20,BFY:21,BFZ:22,BF0:23,BF1:24,BF8:25,BGk:26,BGl:27,BGB:28,
BGC:29,BGT:30,BGU:31,BG$:32,BHa:33,BHb:34,BHp:35,BHq:36,BHJ:37,BaZ:38,BHK:39,LAST:
40};C.CountryToString={BU:function(A9){var II=A9;var FK=A.jV;switch(II){case 1:FK=
A.aaR(A.acm.Bix);break;case 2:FK=A.aaR(A.acm.BiK);break;case 3:FK=A.aaR(A.acm.BiE
);break;case 4:FK=A.aaR(A.acm.BiM);break;case 5:FK=A.aaR(A.acm.BiP);break;case 6:
FK=A.aaR(A.acm.Bq6);break;case 7:FK=A.aaR(A.acm.BiS);break;case 8:FK=A.aaR(A.acm.
Bi8);break;case 9:FK=A.aaR(A.acm.Bi9);break;case 10:FK=A.aaR(A.acm.Bkd);break;case
11:FK=A.aaR(A.acm.Bje);break;case 12:FK=A.aaR(A.acm.BjQ);break;case 13:FK=A.aaR(
A.acm.Bqv);break;case 14:FK=A.aaR(A.acm.Bj3);break;case 15:FK=A.aaR(A.acm.Bj$);break;
case 16:FK=A.aaR(A.acm.BkF);break;case 17:FK=A.aaR(A.acm.Bi6);break;case 18:FK=A.
aaR(A.acm.BkL);break;case 19:FK=A.aaR(A.acm.BkU);break;case 20:FK=A.aaR(A.acm.Bk6
);break;case 21:FK=A.aaR(A.acm.Bk8);break;case 22:FK=A.aaR(A.acm.Blh);break;case
23:FK=A.aaR(A.acm.Bll);break;case 24:FK=A.aaR(A.acm.Ble);break;case 25:FK=A.aaR(
A.acm.Bln);break;case 26:FK=A.aaR(A.acm.BlD);break;case 27:FK=A.aaR(A.acm.BlK);break;
case 28:FK=A.aaR(A.acm.Bpq);break;case 29:FK=A.aaR(A.acm.Bpr);break;case 30:FK=A.
aaR(A.acm.BpW);break;case 31:FK=A.aaR(A.acm.BpY);break;case 32:FK=A.aaR(A.acm.Bq5
);break;case 33:FK=A.aaR(A.acm.Bqu);break;case 34:FK=A.aaR(A.acm.Bqt);break;case
35:FK=A.aaR(A.acm.Bru);break;case 36:FK=A.aaR(A.acm.Brd);break;case 37:FK=A.aaR(
A.acm.Bry);break;case 38:FK=A.aaR(A.acm.BaZ);break;case 39:FK=A.aaR(A.acm.Brx);break;
case 0:FK=A.aaR(A.acf.Unknown);break;default:throw new Error(Af1+II.toFixed());}
return FK;},LJ:function(A9){var II=A9;var BG=A.jV;switch(II){case 1:BG=RE;break;
case 2:BG=Aan;break;case 3:BG=Vc;break;case 4:BG=Xq;break;case 5:BG=IC;break;case
6:BG=Aax;break;case 7:BG=Vd;break;case 8:BG=Aap;break;case 9:BG=Xr;break;case 10:
BG=Pp;break;case 11:BG=Aaq;break;case 12:BG=Aar;break;case 13:BG=Aaw;break;case 14:
BG=Vf;break;case 15:BG=Xs;break;case 16:BG=Aas;break;case 17:BG=Ve;break;case 18:
BG=Ou;break;case 19:BG=RF;break;case 20:BG=Xt;break;case 21:BG=Xu;break;case 22:
BG=Xv;break;case 23:BG=Aat;break;case 24:BG=Vg;break;case 25:BG=Xw;break;case 26:
BG=Xx;break;case 27:BG=Ts;break;case 28:BG=RG;break;case 29:BG=Tt;break;case 30:
BG=Aau;break;case 31:BG=Tu;break;case 32:BG=Xy;break;case 33:BG=AfW;break;case 34:
BG=Aav;break;case 35:BG=Qv;break;case 36:BG=Aao;break;case 37:BG=Aif;break;case 38:
BG=KN;break;case 39:BG=Ac_;break;case 0:BG=AI$;break;default:throw new Error(Af1+
II.toFixed());}return BG;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg
);this.__proto__=C.CountryToString;},_className:"Device::CountryToString"};C.EaseOfDelivery={
Unspecified:0,Easy:1,Moderate:2,Difficult:3,Surgery:4,LAST:5};C.EaseOfDeliveryToString={
BU:function(A9){var Bec=A9;var Aul=A.jV;switch(Bec){case 0:Aul=A.aaR(A.acf.Unspecified
);break;case 1:Aul=A.aaR(A.acf.Easy);break;case 2:Aul=A.aaR(A.acf.Moderate);break;
case 3:Aul=A.aaR(A.acf.Difficult);break;case 4:Aul=A.aaR(A.acf.Surgery);break;default:
throw new Error(Ay0+Bec.toFixed());}return Aul;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.EaseOfDeliveryToString;},_className:"Device::EaseOfDeliveryToString"
};C.WhereAbouts={UNB:0,EZU:1,EMA:2,VZU:3,VMA:4,VIV:5,TOT:6,V48:7,V3T:8,MGE:9,VKB:
10,LAST:11};C.WhereAboutsToString={BU:function(A9){var Bib=A9;var Abd=A.jV;switch(
Bib){case 0:Abd=A.aaR(A.acf.Unknown);break;case 1:Abd=A.aaR(A.acf.BrH);break;case
2:Abd=A.aaR(A.acf.BrG);break;case 3:Abd=A.aaR(A.acf.BrP);break;case 4:Abd=A.aaR(
A.acf.BrO);break;case 5:Abd=A.aaR(A.acf.BrM);break;case 6:Abd=A.aaR(A.acf.BrJ);break;
case 7:Abd=A.aaR(A.acf.BrL);break;case 8:Abd=A.aaR(A.acf.BrK);break;case 9:Abd=A.
aaR(A.acf.BrI);break;case 10:Abd=A.aaR(A.acf.BrN);break;default:throw new Error(
A0r+Bib.toFixed());}return Abd;},_Init:function(aArg){C.EnumToString._Init.call(
this,aArg);this.__proto__=C.WhereAboutsToString;},_className:"Device::WhereAboutsToString"
};C.Breed={UNKNOWN:0,SBT:1,RBT:2,JER:3,BV:4,RVA:5,RV:6,RDN:7,DSN:8,FL:9,GV:10,PIN:
11,HIN:12,MW:13,VW:14,LMP:15,DBV:16,AS:17,VR:18,CHA:19,LIM:20,WBB:21,BA:22,MA:23
,SAL:24,MON:25,AU:26,PIE:27,CHI:28,ROM:29,MAR:30,WP:31,BB:32,DA:33,AA:34,HE:35,SH:
36,HLD:37,WB:38,GAL:39,LR:40,BGA:41,LG:42,BRA:43,NOR:44,UST:45,ZEB:46,GRV:47,DEX:
48,WGA:49,LH:50,SD:51,FR:52,TUX:53,TLM:54,FLF:55,UCK:56,BLA:57,WIT:58,LAK:59,RHV:
60,AT:61,GR:62,PIF:63,PS:64,GVF:65,BVF:66,RBF:67,HWF:68,MWF:69,VWF:70,LPF:71,BRN:
72,BAZ:73,AO:74,BE:75,WL:76,BIS:77,YAK:78,SON:79,TAU:80,IND:81,TIN:82,WAG:83,XFF:
84,XFM:85,XMM:86,EVO:87,BLH:88,TLH:89,MGR:90,WSH:91,MUR:92,EBS:93,ERI:94,PAR:95,
XZF:96,XZM:97,XZZ:98,LAST:99};C.BreedToString={BU:function(A9){var Bv=A9;var BN=
A.jV;switch(Bv){case 0:BN=A.aaR(A.acf.Unknown);break;case 1:BN=A.aaR(A.ack.SBT);
break;case 2:BN=A.aaR(A.ack.RBT);break;case 3:BN=A.aaR(A.ack.JER);break;case 4:BN=
A.aaR(A.ack.BV);break;case 5:BN=A.aaR(A.ack.RVA);break;case 6:BN=A.aaR(A.ack.RV);
break;case 7:BN=A.aaR(A.ack.RDN);break;case 8:BN=A.aaR(A.ack.DSN);break;case 9:BN=
A.aaR(A.ack.FL);break;case 10:BN=A.aaR(A.ack.GV);break;case 11:BN=A.aaR(A.ack.PIN
);break;case 12:BN=A.aaR(A.ack.HIN);break;case 13:BN=A.aaR(A.ack.MW);break;case 14:
BN=A.aaR(A.ack.VW);break;case 15:BN=A.aaR(A.ack.LMP);break;case 16:BN=A.aaR(A.ack.
DBV);break;case 17:BN=A.aaR(A.ack.AS);break;case 18:BN=A.aaR(A.ack.VR);break;case
19:BN=A.aaR(A.ack.CHA);break;case 20:BN=A.aaR(A.ack.LIM);break;case 21:BN=A.aaR(
A.ack.WBB);break;case 22:BN=A.aaR(A.ack.BA);break;case 23:BN=A.aaR(A.ack.MA);break;
case 24:BN=A.aaR(A.ack.SAL);break;case 25:BN=A.aaR(A.ack.MON);break;case 26:BN=A.
aaR(A.ack.AU);break;case 27:BN=A.aaR(A.ack.PIE);break;case 28:BN=A.aaR(A.ack.CHI
);break;case 29:BN=A.aaR(A.ack.ROM);break;case 30:BN=A.aaR(A.ack.MAR);break;case
31:BN=A.aaR(A.ack.WP);break;case 32:BN=A.aaR(A.ack.BB);break;case 33:BN=A.aaR(A.
ack.DA);break;case 34:BN=A.aaR(A.ack.AA);break;case 35:BN=A.aaR(A.ack.HE);break;
case 36:BN=A.aaR(A.ack.SH);break;case 37:BN=A.aaR(A.ack.HLD);break;case 38:BN=A.
aaR(A.ack.WB);break;case 39:BN=A.aaR(A.ack.GAL);break;case 40:BN=A.aaR(A.ack.LR);
break;case 41:BN=A.aaR(A.ack.BGA);break;case 42:BN=A.aaR(A.ack.LG);break;case 43:
BN=A.aaR(A.ack.BRA);break;case 44:BN=A.aaR(A.ack.NOR);break;case 45:BN=A.aaR(A.ack.
UST);break;case 46:BN=A.aaR(A.ack.ZEB);break;case 47:BN=A.aaR(A.ack.GRV);break;case
48:BN=A.aaR(A.ack.DEX);break;case 49:BN=A.aaR(A.ack.WGA);break;case 50:BN=A.aaR(
A.ack.LH);break;case 51:BN=A.aaR(A.ack.SD);break;case 52:BN=A.aaR(A.ack.FR);break;
case 53:BN=A.aaR(A.ack.TUX);break;case 54:BN=A.aaR(A.ack.TLM);break;case 55:BN=A.
aaR(A.ack.FLF);break;case 56:BN=A.aaR(A.ack.UCK);break;case 57:BN=A.aaR(A.ack.BLA
);break;case 58:BN=A.aaR(A.ack.WIT);break;case 59:BN=A.aaR(A.ack.LAK);break;case
60:BN=A.aaR(A.ack.RHV);break;case 61:BN=A.aaR(A.ack.AT);break;case 62:BN=A.aaR(A.
ack.GR);break;case 63:BN=A.aaR(A.ack.PIF);break;case 64:BN=A.aaR(A.ack.PS);break;
case 65:BN=A.aaR(A.ack.GVF);break;case 66:BN=A.aaR(A.ack.BVF);break;case 67:BN=A.
aaR(A.ack.RBF);break;case 68:BN=A.aaR(A.ack.HWF);break;case 69:BN=A.aaR(A.ack.MWF
);break;case 70:BN=A.aaR(A.ack.VWF);break;case 71:BN=A.aaR(A.ack.LPF);break;case
72:BN=A.aaR(A.ack.BRN);break;case 73:BN=A.aaR(A.ack.BAZ);break;case 74:BN=A.aaR(
A.ack.AO);break;case 75:BN=A.aaR(A.ack.BE);break;case 76:BN=A.aaR(A.ack.WL);break;
case 77:BN=A.aaR(A.ack.BIS);break;case 78:BN=A.aaR(A.ack.YAK);break;case 79:BN=A.
aaR(A.ack.SON);break;case 80:BN=A.aaR(A.ack.TAU);break;case 81:BN=A.aaR(A.ack.IND
);break;case 82:BN=A.aaR(A.ack.TIN);break;case 83:BN=A.aaR(A.ack.WAG);break;case
84:BN=A.aaR(A.ack.XFF);break;case 85:BN=A.aaR(A.ack.XFM);break;case 86:BN=A.aaR(
A.ack.XMM);break;case 87:BN=A.aaR(A.ack.EVO);break;case 88:BN=A.aaR(A.ack.BLH);break;
case 89:BN=A.aaR(A.ack.TLH);break;case 90:BN=A.aaR(A.ack.MGR);break;case 91:BN=A.
aaR(A.ack.WSH);break;case 92:BN=A.aaR(A.ack.MUR);break;case 93:BN=A.aaR(A.ack.EBS
);break;case 94:BN=A.aaR(A.ack.ERI);break;case 95:BN=A.aaR(A.ack.PAR);break;case
96:BN=A.aaR(A.ack.XZF);break;case 97:BN=A.aaR(A.ack.XZM);break;case 98:BN=A.aaR(
A.ack.XZZ);break;default:throw new Error(Ay1+Bv.toFixed());}return BN;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.BreedToString;},_className:
"Device::BreedToString"};C.T6={timer:null,Q:null,Ee:0,Dy:0,J4:0,PQ:1000,P0:1000,
Bw:false,Cy:false,B5:true,Mv:function(G){var F;if(!this.timer)return;if(this.Ee<
0){this.Dy=this.timer.Bp;this.Ee=0;}var Av=(this.timer.Bp-this.Dy)|0;var OJ=this.
PQ;var Hi=this.P0+this.PQ;var LV=0;var Jv=this.Ee;if(!Jv&&(Av>=OJ)){Jv=1;Av=Av-OJ;
}if((Jv>0)&&(Av>=Hi)){var Im=(Av/Hi)|0;Av=Av-(Im*Hi);Jv=Jv+Im;}if((Jv>2)&&!this.
J4)Jv=1;if(Jv!==this.Ee){this.Dy=this.timer.Bp-(((B=Av)<0)?B+0x100000000:B);this.
Ee=Jv;}if(Jv>0)LV=this.P0;var KR=(Jv>=this.J4)&&(this.J4>0);if(!!this.Q){if((!KR&&(
Av>=LV))&&((F=this.Q,F[1].call(F[0]))!==this.Cy))(F=this.Q,F[2].call(F[0],this.Cy
));if((KR||((Av<LV)&&(Jv>0)))&&((F=this.Q,F[1].call(F[0]))!==this.B5))(F=this.Q,
F[2].call(F[0],this.B5));}if(KR)this.Aq(false);},HS:function(E){if(E<0)E=0;this.
J4=E;},Fu:function(E){if(E<100)E=100;this.PQ=E;},UM:function(E){if(E<0)E=0;this.
P0=E;},Aq:function(E){if(this.Bw===E)return;this.Bw=E;if(!E&&!!this.timer){A.z9([
this,this.Mv],this.timer,0);this.timer=null;}if(E){this.timer=A._GetAutoObject(A.
acl.AeC);A.zV([this,this.Mv],this.timer,0);this.Ee=-1;}},_Init:function(aArg){this.
__proto__=C.T6;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::BoolEffect"
};C.Ir={AnimalId:0,TransponderId:1,BF$:2,BF_:3,BGc:4,BGb:5};C.AvC={BED:0,BFb:1};
C.AnimalIdGenerationMethodToString={BU:function(A9){var AlW=A9;var ApA=A.jV;switch(
AlW){case 0:ApA=A.aaR(A.acf.UE);break;case 1:ApA=A.aaR(A.acf.Transponder);break;
case 3:ApA=(A.aaR(A.acf.Manual)+NH)+A.aaR(A.acf.Male);break;case 2:ApA=(A.aaR(A.
acf.Manual)+NH)+A.aaR(A.acf.Female);break;case 4:ApA=(A.aaR(A.acf.Manual)+NH)+A.
aaR(A.acf.Unknown);break;case 5:ApA=(A.aaR(A.acf.Manual)+NH)+Ay2;break;default:throw new
Error(A0s+AlW.toFixed());}return ApA;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.AnimalIdGenerationMethodToString;},_className:"Device::AnimalIdGenerationMethodToString"
};C.DirectionOfCountingToString={BU:function(A9){var Az8=A9;var A2Q=A.jV;switch(
Az8){case 0:A2Q=A0t;break;case 1:A2Q=A0u;break;default:throw new Error(AJa+Az8.toFixed(
));}return A2Q;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.
__proto__=C.DirectionOfCountingToString;},_className:"Device::DirectionOfCountingToString"
};C.EnumToIcon={Atn:function(A9){throw new Error(AtB+A9.toFixed());},Ato:function(
A9){throw new Error(AtB+A9.toFixed());},_Init:function(aArg){this.__proto__=C.EnumToIcon;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:
0,_observers:null,_className:"Device::EnumToIcon"};C.AeB={Atn:function(A9){return A.
aaL(A.ach.AVV);},Ato:function(A9){var Az8=A9;var R1=-1;switch(Az8){case 0:R1=3;break;
case 1:R1=2;break;default:throw new Error(AJb+Az8.toFixed());}return R1;},_Init:
function(aArg){C.EnumToIcon._Init.call(this,aArg);this.__proto__=C.AeB;},_className:
"Device::DirectionOfCountingToIcon"};C.Aeg={Atn:function(A9){return A.aaL(A.ach.
AVT);},Ato:function(A9){var AlW=A9;var R1=-1;switch(AlW){case 0:R1=0;break;case 1:
R1=6;break;case 3:R1=4;break;case 2:R1=5;break;case 4:R1=2;break;case 5:R1=3;break;
default:throw new Error(AJb+AlW.toFixed());}return R1;},_Init:function(aArg){C.EnumToIcon.
_Init.call(this,aArg);this.__proto__=C.Aeg;},_className:"Device::AnimalIdGenerationMethodToIcon"
};C.PW={UNDEFINED:0,SH:1,APD:2,ASD:3,APC:4,A8W:5,HE:6,Baa:7,A6p:8,ANu:9,AVl:10,BE:
11,BB:12,A8I:13,AVm:14,AVn:15,AV0:16};C.GermanStateToString={BU:function(A9){var
Bq=A9;var GI=A.jV;switch(Bq){case 1:GI=A.aaR(A.acp.SH);break;case 2:GI=A.aaR(A.acp.
APD);break;case 3:GI=A.aaR(A.acp.ASD);break;case 4:GI=A.aaR(A.acp.APC);break;case
5:GI=A.aaR(A.acp.A8W);break;case 6:GI=A.aaR(A.acp.HE);break;case 7:GI=A.aaR(A.acp.
Baa);break;case 8:GI=A.aaR(A.acp.A6p);break;case 9:GI=A.aaR(A.acp.ANu);break;case
10:GI=A.aaR(A.acp.AVl);break;case 11:GI=A.aaR(A.acp.BE);break;case 12:GI=A.aaR(A.
acp.BB);break;case 13:GI=A.aaR(A.acp.A8I);break;case 14:GI=A.aaR(A.acp.AVm);break;
case 15:GI=A.aaR(A.acp.AVn);break;case 16:GI=A.aaR(A.acp.AV0);break;case 0:GI=A.
aaR(A.acf.Unknown);break;default:throw new Error(AtP+Bq.toFixed());}return GI;},
LJ:function(A9){var Bq=A9;var GI=A.jV;switch(Bq){case 1:GI=A.aaR(A.acp.BpZ);break;
case 2:GI=A.aaR(A.acp.APD);break;case 3:GI=A.aaR(A.acp.ASD);break;case 4:GI=A.aaR(
A.acp.APC);break;case 5:GI=A.aaR(A.acp.BlA);break;case 6:GI=A.aaR(A.acp.HE);break;
case 7:GI=A.aaR(A.acp.BpB);break;case 8:GI=A.aaR(A.acp.BiA);break;case 9:GI=A.aaR(
A.acp.ANu);break;case 10:GI=A.aaR(A.acp.AVl);break;case 11:GI=A.aaR(A.acp.BE);break;
case 12:GI=A.aaR(A.acp.BB);break;case 13:GI=A.aaR(A.acp.Blm);break;case 14:GI=A.
aaR(A.acp.AVm);break;case 15:GI=A.aaR(A.acp.AVn);break;case 16:GI=A.aaR(A.acp.AV0
);break;case 0:GI=A.aaR(A.acf.Unknown);break;default:throw new Error(AtP+Bq.toFixed(
));}return GI;},Bri:function(A9){var Bq=A9;var Gm=-1;switch(Bq){case 0:Gm=0;break;
case 1:Gm=1;break;case 2:Gm=2;break;case 3:Gm=3;break;case 4:Gm=4;break;case 5:Gm=
5;break;case 6:Gm=6;break;case 7:Gm=7;break;case 8:Gm=8;break;case 9:Gm=9;break;
case 10:Gm=10;break;case 11:Gm=11;break;case 12:Gm=12;break;case 13:Gm=13;break;
case 14:Gm=14;break;case 15:Gm=15;break;case 16:Gm=16;break;default:throw new Error(
AtP+Bq.toFixed());}return Gm;},Brj:function(A9){var Bq=A9;var Gm=A.jV;switch(Bq){
case 1:Gm=A0v;break;case 2:Gm=A0w;break;case 3:Gm=A0x;break;case 4:Gm=A0y;break;
case 5:Gm=A0z;break;case 6:Gm=A0A;break;case 7:Gm=AJc;break;case 8:Gm=A0B;break;
case 9:Gm=A0C;break;case 10:Gm=AIF;break;case 11:Gm=Vc;break;case 12:Gm=A0D;break;
case 13:Gm=A0E;break;case 14:Gm=A0F;break;case 15:Gm=A0G;break;case 16:Gm=A0H;break;
case 0:Gm=AI$;break;default:throw new Error(AtP+Bq.toFixed());}return Gm;},_Init:
function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.GermanStateToString;
},_className:"Device::GermanStateToString"};C.EartagNrAssignmentMode={OneSingleRange:
0,TwoNumberRanges:1,LAST:2};C.EartagNrAssignmentModeToString={LJ:function(A9){var
VB=A9;var NQ=A.jV;switch(VB){case 0:NQ=AJd;break;case 1:NQ=A0I;break;default:throw new
Error(Ao9+VB.toFixed());}return NQ;},BU:function(A9){var VB=A9;var NQ=A.jV;switch(
VB){case 0:NQ=A.aaR(A.acf.Bpj);break;case 1:NQ=A.aaR(A.acf.Brw);break;default:throw new
Error(Ao9+VB.toFixed());}return NQ;},_Init:function(aArg){C.EnumToString._Init.call(
this,aArg);this.__proto__=C.EartagNrAssignmentModeToString;},_className:"Device::EartagNrAssignmentModeToString"
};C.BEw={BGq:0,BGg:1,BFs:2,BFt:3,BFu:4,BHr:5};C.EnumToCodeset={Am7:function(Aiq){
throw new Error(A0J+Aiq.toFixed());},AeE:function(A9){throw new Error(AtB+A9.toFixed(
));},Ary:function(){A.ab5("%s",AJe);return 0;},H_:function(){A.ab5("%s",AJe);return 0;
},_Init:function(aArg){this.__proto__=C.EnumToCodeset;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::EnumToCodeset"};C.Ni={Am7:function(Aiq){var Bv;switch(Aiq){case 1:Bv=1;
break;case 2:Bv=2;break;case 3:Bv=3;break;case 4:Bv=4;break;case 5:Bv=5;break;case
6:Bv=6;break;case 9:Bv=7;break;case 10:Bv=8;break;case 11:Bv=9;break;case 12:Bv=
10;break;case 13:Bv=11;break;case 14:Bv=12;break;case 15:Bv=13;break;case 16:Bv=
14;break;case 17:Bv=15;break;case 18:Bv=16;break;case 19:Bv=17;break;case 20:Bv=
18;break;case 21:Bv=19;break;case 22:Bv=20;break;case 23:Bv=21;break;case 24:Bv=
22;break;case 25:Bv=23;break;case 26:Bv=24;break;case 27:Bv=25;break;case 28:Bv=
26;break;case 31:Bv=27;break;case 32:Bv=28;break;case 33:Bv=29;break;case 34:Bv=
30;break;case 35:Bv=31;break;case 36:Bv=32;break;case 41:Bv=33;break;case 42:Bv=
34;break;case 43:Bv=35;break;case 44:Bv=36;break;case 45:Bv=37;break;case 46:Bv=
38;break;case 47:Bv=39;break;case 48:Bv=40;break;case 49:Bv=41;break;case 50:Bv=
42;break;case 51:Bv=43;break;case 52:Bv=44;break;case 53:Bv=45;break;case 54:Bv=
46;break;case 55:Bv=47;break;case 56:Bv=48;break;case 57:Bv=49;break;case 58:Bv=
50;break;case 59:Bv=51;break;case 60:Bv=52;break;case 61:Bv=53;break;case 65:Bv=
54;break;case 66:Bv=55;break;case 67:Bv=56;break;case 68:Bv=57;break;case 69:Bv=
58;break;case 70:Bv=59;break;case 71:Bv=60;break;case 72:Bv=61;break;case 73:Bv=
62;break;case 74:Bv=63;break;case 75:Bv=64;break;case 76:Bv=65;break;case 77:Bv=
66;break;case 78:Bv=67;break;case 79:Bv=68;break;case 80:Bv=69;break;case 81:Bv=
70;break;case 82:Bv=71;break;case 83:Bv=72;break;case 84:Bv=73;break;case 85:Bv=
74;break;case 86:Bv=75;break;case 87:Bv=76;break;case 88:Bv=77;break;case 89:Bv=
78;break;case 90:Bv=79;break;case 91:Bv=80;break;case 92:Bv=81;break;case 93:Bv=
82;break;case 94:Bv=83;break;case 97:Bv=84;break;case 98:Bv=85;break;case 99:Bv=
86;break;case 100:Bv=87;break;case 101:Bv=88;break;case 102:Bv=89;break;case 103:
Bv=90;break;case 104:Bv=91;break;case 105:Bv=92;break;case 106:Bv=93;break;case 107:
Bv=94;break;case 108:Bv=95;break;case 109:Bv=96;break;case 110:Bv=97;break;case 111:
Bv=98;break;default:Bv=0;}return Bv;},AeE:function(A9){var Bv=A9;var BP=0;switch(
Bv){case 0:BP=0;break;case 1:BP=1;break;case 2:BP=2;break;case 3:BP=3;break;case
4:BP=4;break;case 5:BP=5;break;case 6:BP=6;break;case 7:BP=9;break;case 8:BP=10;
break;case 9:BP=11;break;case 10:BP=12;break;case 11:BP=13;break;case 12:BP=14;break;
case 13:BP=15;break;case 14:BP=16;break;case 15:BP=17;break;case 16:BP=18;break;
case 17:BP=19;break;case 18:BP=20;break;case 19:BP=21;break;case 20:BP=22;break;
case 21:BP=23;break;case 22:BP=24;break;case 23:BP=25;break;case 24:BP=26;break;
case 25:BP=27;break;case 26:BP=28;break;case 27:BP=31;break;case 28:BP=32;break;
case 29:BP=33;break;case 30:BP=34;break;case 31:BP=35;break;case 32:BP=36;break;
case 33:BP=41;break;case 34:BP=42;break;case 35:BP=43;break;case 36:BP=44;break;
case 37:BP=45;break;case 38:BP=46;break;case 39:BP=47;break;case 40:BP=48;break;
case 41:BP=49;break;case 42:BP=50;break;case 43:BP=51;break;case 44:BP=52;break;
case 45:BP=53;break;case 46:BP=54;break;case 47:BP=55;break;case 48:BP=56;break;
case 49:BP=57;break;case 50:BP=58;break;case 51:BP=59;break;case 52:BP=60;break;
case 53:BP=61;break;case 54:BP=65;break;case 55:BP=66;break;case 56:BP=67;break;
case 57:BP=68;break;case 58:BP=69;break;case 59:BP=70;break;case 60:BP=71;break;
case 61:BP=72;break;case 62:BP=73;break;case 63:BP=74;break;case 64:BP=75;break;
case 65:BP=76;break;case 66:BP=77;break;case 67:BP=78;break;case 68:BP=79;break;
case 69:BP=80;break;case 70:BP=81;break;case 71:BP=82;break;case 72:BP=83;break;
case 73:BP=84;break;case 74:BP=85;break;case 75:BP=86;break;case 76:BP=87;break;
case 77:BP=88;break;case 78:BP=89;break;case 79:BP=90;break;case 80:BP=91;break;
case 81:BP=92;break;case 82:BP=93;break;case 83:BP=94;break;case 84:BP=97;break;
case 85:BP=98;break;case 86:BP=99;break;case 87:BP=100;break;case 88:BP=101;break;
case 89:BP=102;break;case 90:BP=103;break;case 91:BP=104;break;case 92:BP=105;break;
case 93:BP=106;break;case 94:BP=107;break;case 95:BP=108;break;case 96:BP=109;break;
case 97:BP=110;break;case 98:BP=111;break;default:throw new Error(AtQ+Bv.toFixed(
));}return BP;},Ary:function(){return 0;},H_:function(){return 111;},_Init:function(
aArg){C.EnumToCodeset._Init.call(this,aArg);this.__proto__=C.Ni;},_className:"Device::BreedToHitCodeset"
};C.ReasonOfLeaving={Unknown:0,BaH:1,R_:2,A$5:3,A8k:4,BGz:5,Ba0:6,A8S:7,A6J:8,A$1:
9,A8Q:10,A6N:11,BGQ:12,BGR:13,LAST:14};C.ReasonOfLeavingToString={BU:function(A9
){var AdY=A9;var TM=A.jV;switch(AdY){case 0:TM=A.aaR(A.acf.Unknown);break;case 1:
TM=A.aaR(A.acf.BaH);break;case 2:TM=A.aaR(A.acf.R_);break;case 3:TM=A.aaR(A.acf.
A$5);break;case 4:TM=A.aaR(A.acf.A8k);break;case 5:TM=A.aaR(A.acf.Bpk);break;case
6:TM=A.aaR(A.acf.Ba0);break;case 7:TM=A.aaR(A.acf.A8S);break;case 8:TM=A.aaR(A.acf.
A6J);break;case 9:TM=A.aaR(A.acf.A$1);break;case 10:TM=A.aaR(A.acf.A8Q);break;case
11:TM=A.aaR(A.acf.A6N);break;case 12:TM=A.aaR(A.acf.Bpv);break;case 13:TM=A.aaR(
A.acf.Bpu);break;default:throw new Error(Ay3+AdY.toFixed());}return TM;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.ReasonOfLeavingToString;
},_className:"Device::ReasonOfLeavingToString"};C.AhX={Am7:function(Aiq){var PC;
switch(Aiq){case 1:PC=1;break;case 2:PC=2;break;case 3:PC=3;break;case 4:PC=4;break;
case 5:PC=5;break;case 6:PC=6;break;case 7:PC=7;break;case 8:PC=8;break;case 9:PC=
9;break;case 10:PC=10;break;case 11:PC=11;break;case 12:PC=12;break;case 13:PC=13;
break;default:PC=0;}return PC;},AeE:function(A9){var PC=A9;var Ju=0;switch(PC){case
0:Ju=0;break;case 2:Ju=2;break;case 8:Ju=8;break;case 11:Ju=11;break;case 4:Ju=4;
break;case 10:Ju=10;break;case 7:Ju=7;break;case 5:Ju=5;break;case 9:Ju=9;break;
case 3:Ju=3;break;case 12:Ju=12;break;case 13:Ju=13;break;case 1:Ju=1;break;case
6:Ju=6;break;default:throw new Error(AtR+PC.toFixed());}return Ju;},Ary:function(
){return 0;},H_:function(){return 13;},_Init:function(aArg){C.EnumToCodeset._Init.
call(this,aArg);this.__proto__=C.AhX;},_className:"Device::ReasonOfLeavingToCodeset"
};C.K_={Am7:function(Aiq){var Lj;switch(Aiq){case 1:Lj=1;break;case 2:Lj=2;break;
case 3:Lj=3;break;case 4:Lj=4;break;case 5:Lj=5;break;case 6:Lj=6;break;case 7:Lj=
7;break;case 8:Lj=8;break;case 9:Lj=9;break;case 10:Lj=10;break;default:Lj=0;}return Lj;
},AeE:function(A9){var Lj=A9;var Ju=0;switch(Lj){case 0:Ju=0;break;case 2:Ju=2;break;
case 1:Ju=1;break;case 9:Ju=9;break;case 6:Ju=6;break;case 8:Ju=8;break;case 7:Ju=
7;break;case 5:Ju=5;break;case 10:Ju=10;break;case 4:Ju=4;break;case 3:Ju=3;break;
default:throw new Error(AtR+Lj.toFixed());}return Ju;},Ary:function(){return 0;}
,H_:function(){return 10;},_Init:function(aArg){C.EnumToCodeset._Init.call(this,
aArg);this.__proto__=C.K_;},_className:"Device::WhereAboutsToCodeset"};C.And={_Init:
function(aArg){this.__proto__=C.And;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::EmptyClass"
};C.CalfDeregistrationsTableFields={Year:0,Deregistrations:1,Deaths:2};C.CalfDeregistrations={
Deregistrations:0,Deaths:0,Year:0,EP:function(Ad,AH){var HI=C.Row.EP.call(this,Ad
,AH);if(HI&&!!AH){this.Ak3(AH.CH(Ad,0));this.Axb(AH.CH(Ad,1));this.Axa(AH.CH(Ad,
2));}return HI;},Cj:function(AH){var HI=C.Row.Cj.call(this,AH);if(HI&&!!AH){var Jy=
AH.OT();if(Jy<=0)A.ab5("%s",RI);else{if(this.Anw())this.CN=AH.YX();AH.Hq(this.CN
,0,this.Year);AH.Hq(this.CN,1,this.Deregistrations);AH.Hq(this.CN,2,this.Deaths);
AH.OV(Jy);}}return HI;},Gu:function(){C.Row.Gu.call(this);this.Ak3(-1);},E9:function(
){C.Row.E9.call(this);this.Ak3(0);this.Axb(0);this.Axa(0);},Axb:function(E){if(this.
Deregistrations===E)return;this.Deregistrations=E;A.abo([this,this.Bma,this.Axb]
,0);},Axa:function(E){if(this.Deaths===E)return;this.Deaths=E;A.abo([this,this.Bl_
,this.Axa],0);},Ak3:function(E){if(this.Year===E)return;this.Year=E;A.abo([this,
this.Asi,this.Ak3],0);},Bma:function(){return this.Deregistrations;},Bl_:function(
){return this.Deaths;},Asi:function(){return this.Year;},_Init:function(aArg){C.
Row._Init.call(this,aArg);this.__proto__=C.CalfDeregistrations;this.TableId=4;},
_className:"Device::CalfDeregistrations"};C.AvA={Undefined:0,Display:1,A$$:2,Bam:
3,Bbh:4,BFM:5,BG2:6,BHC:7,BF9:8,BEZ:9,BEl:10,A7H:11,Bab:12,BHM:13,A8V:14,BHP:15};
C.DeviceComponentToString={BU:function(A9){var Bd7=A9;var QG=A.jV;switch(Bd7){case
0:QG=A0K;break;case 10:QG=A.aaR(A.acf.Bic);break;case 9:QG=A.aaR(A.acf.BiR);break;
case 1:QG=A.aaR(A.acf.BjF);break;case 11:QG=A.aaR(A.acf.A7H);break;case 5:QG=A.aaR(
A.acf.BrQ);break;case 8:QG=A.aaR(A.acf.BjH);break;case 14:QG=A.aaR(A.acf.A8V);break;
case 2:QG=A.aaR(A.acf.A$$);break;case 12:QG=A.aaR(A.acf.Bab);break;case 6:QG=A.aaR(
A.acf.BpA);break;case 3:QG=A.aaR(A.acf.Bam);break;case 7:QG=A.aaR(A.acf.BjI);break;
case 13:QG=A.aaR(A.acf.Bjh);break;case 15:QG=A.aaR(A.acf.BrU);break;case 4:QG=A.
aaR(A.acf.Bbh);break;default:throw new Error(A0L+Bd7.toFixed());}return QG;},_Init:
function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.DeviceComponentToString;
},_className:"Device::DeviceComponentToString"};C.Ahe={Am7:function(Aiq){return Aiq;
},AeE:function(A9){return A9;},Ary:function(){return 0;},H_:function(){return 4;
},_Init:function(aArg){C.EnumToCodeset._Init.call(this,aArg);this.__proto__=C.Ahe;
},_className:"Device::EaseOfDeliveryToCodeset"};C.Afc={Atn:function(A9){return A.
aaL(A.ach.AQP);},Ato:function(A9){var Beh=A9;var R1=-1;switch(Beh){case 0:R1=0;break;
case 1:R1=1;break;case 2:R1=2;break;default:throw new Error(A0M+Beh.toFixed());}
return R1;},_Init:function(aArg){C.EnumToIcon._Init.call(this,aArg);this.__proto__=
C.Afc;},_className:"Device::MotherSelectionFilterModeToIcon"};C.WhereAboutsFilterCriterion={
A4:0,AbI:function(){var Aw=A._NewObject(C.WhereAboutsFilterCriterion,0);Aw.Fc(this
);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.WhereAboutsFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:function(A5,Ed,A8,
Qz){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YZ=Qz;return this;},_Init:function(
aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.WhereAboutsFilterCriterion;
},_className:"Device::WhereAboutsFilterCriterion"};C.BGj={AOF:0,BE7:1,AQo:2,LAST:
3};C.BHt={GO:0,AWE:1,Hm:2,Year:3,LAST:4};C.TimespanDaysToString={BU:function(A9){
var BhK=A9;var ABT=A.jV;switch(BhK){case 0:ABT=A.aaR(A.acf.A61);break;case 1:ABT=
A.aaR(A.acf.AWE);break;case 2:ABT=A.aaR(A.acf.Hm);break;case 3:ABT=A.aaR(A.acf.Year
);break;default:throw new Error(AJf+BhK.toFixed());}return ABT;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.TimespanDaysToString;
},_className:"Device::TimespanDaysToString"};C.Aai={BGw:0,BFc:1,BFO:2,BFR:3,BFQ:
4,BFd:5,BFP:6,LAST:7};C.USBStateToString={BU:function(A9){var Bh8=A9;var Bq=A.jV;
switch(Bh8){case 0:Bq=AJg;break;case 2:Bq=AlL;break;case 1:Bq=A0N;break;case 5:Bq=
A0O;break;case 3:Bq=A0P;break;case 4:Bq=A0Q;break;case 6:Bq=Ay4;break;default:throw new
Error(AIw+Bh8.toFixed());}return Bq;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.USBStateToString;},_className:"Device::USBStateToString"
};C.AbB={Undefined:0,BFN:1,BEx:2,BGS:3,BF2:4,AOt:5};C.Ayf={AC0:A.jV,Timestamp:0,
AEN:0,AES:0,AG2:0,OnSetTimestamp:function(E){if(this.Timestamp===E)return;this.Timestamp=
E;},AF1:function(E){if(this.AEN===E)return;this.AEN=E;},AF7:function(E){if(this.
AES===E)return;this.AES=E;},AGf:function(E){if(this.AG2===E)return;this.AG2=E;},
AFG:function(E){if(this.AC0===E)return;this.AC0=E;},_Init:function(aArg){this.__proto__=
C.Ayf;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Device::SoftwareVersionInformation"};C.Av5={
Timestamp:0,ASr:0,ASs:0,AWg:0,AWh:0,AWf:0,ASq:0,OnSetTimestamp:function(E){if(this.
Timestamp===E)return;this.Timestamp=E;},AFY:function(E){if(this.ASr===E)return;this.
ASr=E;},AFZ:function(E){if(this.ASs===E)return;this.ASs=E;},AGt:function(E){if(this.
AWg===E)return;this.AWg=E;},AGu:function(E){if(this.AWh===E)return;this.AWh=E;},
AGs:function(E){if(this.AWf===E)return;this.AWf=E;},AFX:function(E){if(this.ASq===
E)return;this.ASq=E;},_Init:function(aArg){this.__proto__=C.Av5;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::HardwareVersionInformation"};C.Aq8={Undefined:0,BFD:1,BEL:2};C.AgX={Manual:
0,TransponderId:1,LAST:2};C.AnimalIdAutoGenerationMethodToString={BU:function(A9
){var BdC=A9;var A2k=A.jV;switch(BdC){case 0:A2k=A.aaR(A.acf.A6R);break;case 1:A2k=
A.aaR(A.acf.A68);break;default:throw new Error(AtS+BdC.toFixed());}return A2k;},
_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.AnimalIdAutoGenerationMethodToString;
},_className:"Device::AnimalIdAutoGenerationMethodToString"};C.Hm={A6z:0,AEC:1,ADl:
2,AEO:3,ACl:4,AEQ:5,AEE:6,AED:7,ACs:8,AG9:9,AE3:10,AE1:11,AC8:12,LAST:13};C.MonthToString={
BU:function(A9){var Bfo=A9;var XV=A.jV;switch(Bfo){case 1:XV=A.aaR(A.act.AEC);break;
case 2:XV=A.aaR(A.act.ADl);break;case 3:XV=A.aaR(A.act.AEO);break;case 4:XV=A.aaR(
A.act.ACl);break;case 5:XV=A.aaR(A.act.AEQ);break;case 6:XV=A.aaR(A.act.AEE);break;
case 7:XV=A.aaR(A.act.AED);break;case 8:XV=A.aaR(A.act.ACs);break;case 9:XV=A.aaR(
A.act.AG9);break;case 10:XV=A.aaR(A.act.AE3);break;case 11:XV=A.aaR(A.act.AE1);break;
case 12:XV=A.aaR(A.act.AC8);break;default:throw new Error(AJh+Bfo.toFixed());}return XV;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.MonthToString;
},_className:"Device::MonthToString"};C.Sx={FileName:A.jV,As9:0,BK:0,EH:0,AbB:0,
AVM:false,E9:function(){this.EQ(0);this.AbB=2;this.FileName=A.jV;this.As9=0;this.
AVM=false;this.BK=0;},EQ:function(E){if(this.EH===E)return;this.EH=E;A.abo([this
,this.S1,this.EQ],0);},S1:function(){return this.EH;},_Init:function(aArg){this.
__proto__=C.Sx;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Device::DataExportContext"};C.AWL={Init:
function(aArg){var B;A.zX([this,this.BgC],[B=A._GetAutoObject(C.Device),B.A_v,B.
BcD],0);this.BgC(this);},Cj:function(){A._GetAutoObject(C.Device).AsQ(this.toString(
));},BgC:function(G){this.EP(A._GetAutoObject(C.Device).AHS);A.we(this,0);},_Init:
function(aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWL;this.
ZR(3);this.Init(aArg);},_className:"Device::WeightGainsLowClass"};C.AWK={Init:function(
aArg){var B;A.zX([this,this.BgA],[B=A._GetAutoObject(C.Device),B.A_u,B.BcC],0);this.
BgA(this);},Cj:function(){A._GetAutoObject(C.Device).AsP(this.toString());},BgA:
function(G){this.EP(A._GetAutoObject(C.Device).AHR);A.we(this,0);},_Init:function(
aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWK;this.ZR(3);
this.Init(aArg);},_className:"Device::WeightGainsHighClass"};C.AWN={Init:function(
aArg){var B;A.zX([this,this.BgE],[B=A._GetAutoObject(C.Device),B.A_y,B.BcG],0);this.
BgE(this);},Cj:function(){A._GetAutoObject(C.Device).AsR(this.toString());},BgE:
function(G){this.EP(A._GetAutoObject(C.Device).AHV);A.we(this,0);},_Init:function(
aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWN;this.ZR(3);
this.Init(aArg);},_className:"Device::WeightValuesBirthClass"};C.AWJ={Init:function(
aArg){var B;A.zX([this,this.Bgy],[B=A._GetAutoObject(C.Device),B.A_t,B.BcB],0);this.
Bgy(this);},Cj:function(){A._GetAutoObject(C.Device).AsO(this.toString());},Bgy:
function(G){this.EP(A._GetAutoObject(C.Device).AHQ);A.we(this,0);},_Init:function(
aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWJ;this.ZR(3);
this.Init(aArg);},_className:"Device::WeightGainsAverageClass"};C.ANk={Init:function(
aArg){var B;A.zX([this,this.BfV],[B=A._GetAutoObject(C.Device),B.A9y,B.Bb$],0);this.
BfV(this);},BfV:function(G){this.EP(A._GetAutoObject(C.Device).ACk);A.we(this,0);
},_Init:function(aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=
C.ANk;this.ZR(3);this.Init(aArg);},_className:"Device::AnimalTypesWeightGainsClass"
};C.BGm={BGp:0,BGd:1,BE6:2,BHN:3,Unknown:4};C.BEJ={None:0,BGx:1,BGr:2,BGn:3,BGo:
4};C.BHH={A8_:0,Manual:1,TransponderId:2,NaisId:3,LAST:4};C.TransponderLinkageIdChangeMethodToString={
BU:function(A9){var BhP=A9;var ABV=A.jV;switch(BhP){case 0:ABV=A.aaR(A.acf.A8_);
break;case 1:ABV=A.aaR(A.acf.A6R);break;case 2:ABV=A.aaR(A.acf.A68);break;case 3:
ABV=A.aaR(A.acf.Bjf);break;default:throw new Error(AJi+BhP.toFixed());}return ABV;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.TransponderLinkageIdChangeMethodToString;
},_className:"Device::TransponderLinkageIdChangeMethodToString"};C.A$2={BgN:function(
Pu){if((Pu.length>=14)&&(A.abV(Pu,2)===KN)){var Apz=A.ab0(A.ab2(A.abV(Pu,14),12)
,0,10);return(A._GetAutoObject(C.Converter).Ag_(38)*1000000000000)+Apz;}else if((
Pu.length===11)&&(A.abV(Pu,2)===RE)){var Apz=A.ab0(A.ab2(Pu,9),0,10);return(A._GetAutoObject(
C.Converter).Ag_(1)*1000000000000)+Apz;}else if(((Pu.length===16)&&A._GetAutoObject(
A.acj.T4).AHL(Pu))&&(A.ab0(A.abV(Pu,4),0,10)===756))return A.ab0(Pu,0,10);var Kn=
A.ab0(A.abV(Pu,15),0,10);var II=A._GetAutoObject(C.Converter).Tn(Kn);if(!!II){if(
II===10){if((((Pu.length!==16)||!A._GetAutoObject(A.acj.T4).AHL(Pu))||!!A._GetAutoObject(
C.Converter).BaV(Kn))||!A._GetAutoObject(C.Converter).AWk(Kn))return 0;else return Kn;
}else return Kn;}else{II=A._GetAutoObject(C.Converter).Tn(A._GetAutoObject(C.Device
).O$);if(!!II&&(II===10)){if(!A._GetAutoObject(A.acj.T4).AHL(Pu))return 0;if((Pu.
length===14)||(Pu.length===12)){var Apz=A.ab0(A.abV(Pu,Pu.length-2),0,10);var AKV=
A._GetAutoObject(C.Converter).AWk(Apz);if((Apz>0)&&!!AKV)return(A._GetAutoObject(
C.Converter).Ag_(II)*1000000000000)+Apz;}}}return 0;},BgM:function(JO){if(!((JO.
length===8)||((JO.length===10)&&A._GetAutoObject(A.acj.T4).AHL(JO))))return 0;var
ABl=A._NewObject(A.Core.Bp,0);var A43=false;var A48=A.abW(JO,4,4);var Aut=A.wz(A48
,0,10);if((Aut<2000)||(Aut>2100)){A48=A.abV(JO,4);Aut=A.wz(A48,0,10);A43=true;}if((
Aut<2000)||(Aut>2100))return 0;ABl.Year=Aut;var ALF;var AAq;if(A43){ALF=A.abW(JO
,4,2);AAq=A.wz(ALF,0,10);}else{ALF=A.abW(JO,2,2);AAq=A.wz(ALF,0,10);}if((AAq<1)||(
AAq>12))return 0;ABl.UO(AAq);var ALE;var AAp;if(A43){ALE=A.abW(JO,6,2);AAp=A.wz(
ALE,0,10);}else{ALE=A.abV(JO,2);AAp=A.wz(ALE,0,10);}if((AAp<1)||(AAp>ABl.ZF()))return 0;
ABl.LB(AAp);return ABl.J5();},_Init:function(aArg){this.__proto__=C.A$2;A.h7++;}
,_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Device::ParserClass"};C.Ak6={_Init:function(){C.A$2._Init.call(
this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.
AnimalTableFieldsToString={BU:function(A9){var AaK=A9;var M8=A.jV;switch(AaK){case
14:M8=A.aaR(A.acf.AfO);break;case 32:M8=A.aaR(A.acf.Breed);break;case 4:M8=A.aaR(
A.acf.Aez);break;case 28:M8=A.aaR(A.acf.A6F);break;case 33:M8=A.aaR(A.acf.Ag7);break;
case 23:M8=A.aaR(A.acf.KX);break;case 7:M8=A.aaR(A.acf.AfJ);break;case 2:M8=A.aaR(
A.acf.P);break;case 0:M8=A.aaR(A.acf.GS);break;case 8:M8=A.aaR(A.acf.Alarm);break;
case 9:M8=A.aaR(A.acf.ACS);break;case 38:M8=A.aaR(A.acf.BjG);break;case 11:M8=A.
aaR(A.acf.Fever);break;case 29:M8=A.aaR(A.acf.ASe);break;case 18:M8=A.aaR(A.acf.
Nk);break;case 26:M8=A.aaR(A.acf.UE);break;case 22:M8=A.aaR(A.acf.Ac0);break;case
1:M8=A.aaR(A.acf.GL);break;case 34:M8=A.aaR(A.acf.Js);break;case 6:case 25:case 27:
case 10:case 37:case 12:case 17:case 5:case 3:case 35:case 36:case 15:case 16:case
24:case 31:case 20:case 30:case 21:case 19:case 13:M8=A.jV;break;default:throw new
Error(A0R+A9.toFixed());}return M8;},_Init:function(aArg){C.EnumToString._Init.call(
this,aArg);this.__proto__=C.AnimalTableFieldsToString;},_className:"Device::AnimalTableFieldsToString"
};C.AEL={Bg:0,BHl:1,LAST:2};C.ListViewScopeToString={BU:function(A9){var BBy=A9;
var A3K=A.jV;switch(BBy){case 0:A3K=A.aaR(A.acf.Bg);break;case 1:A3K=A.aaR(A.acf.
Bqr);break;default:throw new Error(A0S+A9.toFixed());}return A3K;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.ListViewScopeToString;
},_className:"Device::ListViewScopeToString"};C.AHU={BIe:0,BId:1,BIc:2,LAST:3};C.
WeightValuePrecisionToString={BU:function(A9){var BEg=A9;var AMf=A.jV;switch(BEg
){case 0:AMf=A0T+A.aaR(A.acf.AAE);break;case 1:AMf=AJj+A.aaR(A.acf.Ai1);break;case
2:AMf=AJk+A.aaR(A.acf.Ai1);break;default:throw new Error(A0U+A9.toFixed());}return AMf;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.WeightValuePrecisionToString;
},_className:"Device::WeightValuePrecisionToString"};C.Ag2={BU:function(A9){var ALN=
A9;if(ALN===1)return A.aaR(A.acf.BkH);else return C.AnimalTypeToString.BU.call(this
,A9);},_Init:function(aArg){C.AnimalTypeToString._Init.call(this,aArg);this.__proto__=
C.Ag2;},_className:"Device::AnimalTypeToStringHeifer"};C.WF={R_:0,BGt:1,LAST:2};
C.MassDeregistrationCriterionToString={BU:function(A9){var BBB=A9;var A3P=A.jV;switch(
BBB){case 0:A3P=A.aaR(A.acf.BlN);break;case 1:A3P=A.aaR(A.acf.AS0);break;default:
throw new Error(AH9+A9.toFixed());}return A3P;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.MassDeregistrationCriterionToString;},_className:
"Device::MassDeregistrationCriterionToString"};C.UInt64PartialFilterCriterion={A4:
A.jV,ZD:0,OW:0,AbI:function(){var Aw=A._NewObject(C.UInt64PartialFilterCriterion
,0);Aw.Fc(this);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Aw=(C.UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Aw){this.A4=Aw.
A4;this.ZD=Aw.ZD;this.OW=Aw.OW;}},Initialize:function(A5,Ed,A8,At3,AJL,Qz){this.
EC=A5;this.Operator=Ed;this.A4=A8;this.YZ=Qz;this.ZD=At3;this.OW=AJL;return this;
},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.
UInt64PartialFilterCriterion;},_className:"Device::UInt64PartialFilterCriterion"
};C.BE$={Idle:0,BE4:1,BG9:2,BHo:3,Error:4};C.AWv={AsY:0,Att:0,Aai:0,AUD:function(
E){if(this.Aai===E)return;this.Aai=E;A.abo([this,this.BmV,this.AUD],0);},AUF:function(
E){if(this.Att===E)return;this.Att=E;A.abo([this,this.BmX,this.AUF],0);},AUf:function(
E){if(this.AsY===E)return;this.AsY=E;A.abo([this,this.Bmx,this.AUf],0);},BmV:function(
){return this.Aai;},BmX:function(){return this.Att;},Bmx:function(){return this.
AsY;},_Init:function(aArg){this.__proto__=C.AWv;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::UsbDevice"
};
C._Init=function(){C.Int32FilterCriterion.__proto__=C.FilterCriterion;C.StringFilterCriterion.
__proto__=C.FilterCriterion;C.Table.__proto__=C.ITable;C.Animal.__proto__=C.Row;
C.Rating.__proto__=C.Row;C.HelperClass.__proto__=C.And;C.BoolFilterCriterion.__proto__=
C.FilterCriterion;C.UInt32FilterCriterion.__proto__=C.FilterCriterion;C.ScreenTypeToString.
__proto__=C.EnumToString;C.OverlayMenuToString.__proto__=C.EnumToString;C.ScanStateToString.
__proto__=C.EnumToString;C.MeasureStateToString.__proto__=C.EnumToString;C.TemperatureUnitToString.
__proto__=C.EnumToString;C.AnimalTypeToString.__proto__=C.EnumToString;C.LanguageToString.
__proto__=C.EnumToString;C.GenderToString.__proto__=C.EnumToString;C.BirthTypeToString.
__proto__=C.EnumToString;C.SyncStateToString.__proto__=C.EnumToString;C.RatedAttributeToString.
__proto__=C.EnumToString;C.AssesmentToString.__proto__=C.EnumToString;C.BooleanToYesNo.
__proto__=C.EnumToString;C.AnimalGroup.__proto__=C.Row;C.PopupIdToString.__proto__=
C.EnumToString;C.TransponderTypeToString.__proto__=C.EnumToString;C.TransponderProtocolToString.
__proto__=C.EnumToString;C.RatingModeToString.__proto__=C.EnumToString;C.MassUnitToString.
__proto__=C.EnumToString;C.ActionToString.__proto__=C.EnumToString;C.WeightRecordingModeToString.
__proto__=C.EnumToString;C.BooleanToAutoOnOff.__proto__=C.EnumToString;C.WeightRecordingScopeToString.
__proto__=C.EnumToString;C.AnimalListContentToString.__proto__=C.EnumToString;C.
GenderFilterCriterion.__proto__=C.FilterCriterion;C.AnimalTypeFilterCriterion.__proto__=
C.FilterCriterion;C.AutoRegistrationModeToString.__proto__=C.EnumToString;C.AssessmentFilterCriterion.
__proto__=C.FilterCriterion;C.FactoryResetScopeToString.__proto__=C.EnumToString;
C.AV8.__proto__=C.Int32ArrayWrapper;C.AV7.__proto__=C.Int32ArrayWrapper;C.ANj.__proto__=
C.Int32ArrayWrapper;C.UInt64FilterCriterion.__proto__=C.FilterCriterion;C.BooleanToAssignedUnassignedString.
__proto__=C.EnumToString;C.CountryToString.__proto__=C.EnumToString;C.EaseOfDeliveryToString.
__proto__=C.EnumToString;C.WhereAboutsToString.__proto__=C.EnumToString;C.BreedToString.
__proto__=C.EnumToString;C.AnimalIdGenerationMethodToString.__proto__=C.EnumToString;
C.DirectionOfCountingToString.__proto__=C.EnumToString;C.AeB.__proto__=C.EnumToIcon;
C.Aeg.__proto__=C.EnumToIcon;C.GermanStateToString.__proto__=C.EnumToString;C.EartagNrAssignmentModeToString.
__proto__=C.EnumToString;C.Ni.__proto__=C.EnumToCodeset;C.ReasonOfLeavingToString.
__proto__=C.EnumToString;C.AhX.__proto__=C.EnumToCodeset;C.K_.__proto__=C.EnumToCodeset;
C.CalfDeregistrations.__proto__=C.Row;C.DeviceComponentToString.__proto__=C.EnumToString;
C.Ahe.__proto__=C.EnumToCodeset;C.Afc.__proto__=C.EnumToIcon;C.WhereAboutsFilterCriterion.
__proto__=C.FilterCriterion;C.TimespanDaysToString.__proto__=C.EnumToString;C.USBStateToString.
__proto__=C.EnumToString;C.AnimalIdAutoGenerationMethodToString.__proto__=C.EnumToString;
C.MonthToString.__proto__=C.EnumToString;C.AWL.__proto__=C.Int32ArrayWrapper;C.AWK.
__proto__=C.Int32ArrayWrapper;C.AWN.__proto__=C.Int32ArrayWrapper;C.AWJ.__proto__=
C.Int32ArrayWrapper;C.ANk.__proto__=C.Int32ArrayWrapper;C.TransponderLinkageIdChangeMethodToString.
__proto__=C.EnumToString;C.AnimalTableFieldsToString.__proto__=C.EnumToString;C.
ListViewScopeToString.__proto__=C.EnumToString;C.WeightValuePrecisionToString.__proto__=
C.EnumToString;C.Ag2.__proto__=C.AnimalTypeToString;C.MassDeregistrationCriterionToString.
__proto__=C.EnumToString;C.UInt64PartialFilterCriterion.__proto__=C.FilterCriterion;
};C._ReInit=function(){var B;if((B=C.Device._this))B._ReInit(),C.Device._ReInit.
call(B);if((B=C.Converter._this))B._ReInit(),C.Converter._ReInit.call(B);if((B=C.
Helper._this))B._ReInit(),C.Helper._ReInit.call(B);if((B=C.Ak6._this))B._ReInit(
),C.Ak6._ReInit.call(B);};C.DJ=function(D){var B;if((B=C.Device._this)&&(B._cycle
!=D))B._Done(C.Device._this=null);if((B=C.Converter._this)&&(B._cycle!=D))B._Done(
C.Converter._this=null);if((B=C.Helper._this)&&(B._cycle!=D))B._Done(C.Helper._this=
null);if((B=C.Ak6._this)&&(B._cycle!=D))B._Done(C.Ak6._this=null);};return C;})(
);

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
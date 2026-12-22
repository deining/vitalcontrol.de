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
var E_="ERROR: UpdateChargeActive is read only";var Hu="ERROR: ScanState is read only.";
var I6="ERROR: MeasureState is read only.";var IC="ERROR: Temperature value is read only";
var Po="ERROR: UpdateDataTable called for Undefined data table.";var Qr="ERROR: UpdateDataTable called for unknown data table id=";
var Qs="ERROR: SyncState is read only.";var CK="ERROR: ScanTransponder is read only.";
var Fi="ERROR: Body weight value is read only";var LL="ERROR: Predicted temperature value is read only";
var Qt="ERROR: TransferProgress is read only";var Kc="ERROR: TransferTarget is read only";
var Ou="ERROR: unhandled assessment.";var Qu="Unhandled enum BodyTemperature: ";
var M4="AU";var RD="AT";var Vc="BE";var Aap="BA";var Xt="BG";var ID="CA";var Tr=
"CN";var Aaq="TW";var Vd="HR";var Aar="CY";var Xu="CZ";var Aas="DK";var Aat="EE";
var Ve="FI";var Xv="FR";var Pp="DE";var Aau="GR";var Ov="HU";var RE="IE";var Xw=
"IT";var Xx="JP";var Vf="LV";var Xy="LT";var Aav="LU";var Xz="MT";var XA="NL";var
Ts="NO";var Tt="PL";var RF="PT";var Aaw="RO";var Tu="RU";var Aax="SK";var AfY="SI";
var Aay="ES";var XB="SE";var Aaz="CH";var AaA="TR";var Vg="UA";var KN="UK";var Ada=
"US";var LM=".";var Aif="-";var AoJ="ERROR: Unhandled mass unit: ";var NJ=" ";var
XC="Unhandled gender";var AoK="Unhandled animal type";var AfZ="Unhandled Device::MassUnit.";
var Adb="Unhandled Device::AnimalListContent.";var AaB="Avid";var Vh="Ordicam / IER SA";
var Alz="Agrident";var AoL="Datamars";var AoM="Allflex";var AoN="Texas Instruments";
var Af0="Nedap";var AlA="Digital Angel";var AoO="null";var AoP="[ ";var Mh=", ";
var Pq=" ]";var AoQ="Unhandled language";var RG="Unhandled Device::AnimalListAction.";
var AlB="Temperature unit conversion not supported: ";var AoR="->";var AoS="=";var
Af1=">";var AoT="<";var AaC="!=";var Aig="WARNING: Unhandled operator.";var HD="Unknown birth type";
var Af2="Unhandled country: ";var Aih="Unhandled Device::Action: ";var Tv="ERROR: Cannot start transaction";
var Aii="ERROR: Table is null, cannot load row (";var Aij=")";var Aik="Table Id mismatch!";
var Ail="ERROR: Row index (";var AlC=") out of bounds [0,";var Af3="]";var AoU="ERROR: Table is full. Item limit: ";
var AoV="Device::ScanTransponder not set";var AoW="Unhandled TransponderType.";var
AlD="Unhandled ScanState.";var AoX="Could not load animal with transponder";var NK=
"Birth type";var AoY="Time calving";var AyH="Perished";var AyI="Rating temp.";var
AWW="Location";var AWX=" mother";var AHY="Reason leaving";var AHZ="Time alarm";var
Af4="Time first weighing";var AoZ="Time control";var AWY="Time temp.";var AH0="Time watch";
var AlE="Time weighing";var AH1="Assessment";var AH2="Time rating";var AWZ="ERROR: Unhandled AnimalTable filter field:";
var AH3="Field ";var AW0="ERROR: Unhandled RatingTable filter field:";var AW1="ERROR: Unhandled table ";
var AaD=" filter fields.";var AW2=" [";var AW3="WARNING: Unhandled filter criterion type.";
var AH4="0";var AtC="No table specified";var AH5="Invalid animal id generation method: ";
var AH6="Unhandled AnimalIdGenerationMethod: ";var AyJ="Invalid gender: ";var AH7=
"Invalid ear tag number assignment mode: ";var AyK=";";var AW4="Invalid animal creation error code: ";
var AW5="Invalid EartagNrAssignmentMode: ";var AW6="Unsupported exponent: ";var AW7=
"Unknown whereabouts type: ";var AH8="Unhandled Gender: ";var AW8="Unhandled AnimalIdAutoGenerationMethod: ";
var M5="\n";var AyL="\n\n";var AW9="Bootloader:\nV\xA0";var AW_="Middleware:\nV\xA0";
var AW$="GUI:\nV\xA0";var AXa="Mainboard: ";var AXb="Torchboard: ";var AXc="Operator not supported.";
var AH9="Unhandled Device::TransponderAssignmentIdChangeMethod: ";var AH_="Unhandled mass deregistration criterion: ";
var AH$="Could not load animal with naisId";var AtD="Unhandled enum value ";var AyM=
"UNDEFINED";var AXd="Boot";var AXe="Charge";var AIa="ChargeWarning";var AXf="ControlledPowerOff";
var AIb="DeviceMain";var AIc="DeviceService";var AId="DeviceInfo";var AXg="DeviceDataManagement";
var AIe="DeviceAnimalDataMenu";var AXh="DeviceDeviceDataMenu";var AXi="DeviceCheck";
var Qv="Home";var Vi="Settings";var AXj="DateTimeSettings";var AXk="UnitsSettings";
var AXl="DataAcquisitionSettings";var AXm="RegistrationAutomaticSettings";var AXn=
"RegistrationPresettingsSettings";var AXo="TransponderAssignmentSettings";var AXp=
"TransponderUnlinkSettings";var Aim="TemperatureSettings";var AIf="WeightGainSettings";
var AXq="DeviceSettings";var AXr="RegistrationSettings";var AIg="InitializationSettings";
var AIh="PremisesSettings";var AtE="Sleep";var Pr="Sync";var AXs="EditAnimalData";
var AXt="EditAnimalDataNaisId";var AXu="AnimalList";var AtF="AnimalListFilter";var
AXv="AlarmListFilter";var AXw="WatchListFilter";var AXx="AnimalActionActions";var
AXy="AnimalActionTemperature";var AXz="TemperatureMeasurement";var AXA="AnimalActionWeighing";
var AtG="AnimalActionRate";var AXB="AnimalActionUnregister";var AXC="AnimalActionPerished";
var AXD="AnimalActionNewBornCare";var AXE="AlarmList";var AXF="ControlMeasure";var
AXG="ControlList";var AXH="RangeTest";var AXI="ListsMain";var AXJ="ListsIdManagement";
var AXK="WatchList";var AIi="EvaluationMenuMain";var AlF="EvaluationMenuWeights";
var AXL="EvaluationLosses";var AXM="EvaluationRatings";var AXN="EvaluationTemperatures";
var AyN="EvaluationWeights";var AlG="EvaluationWeightsRecent";var AlH="EvaluationBirthWeights";
var AyO="AnimalEvaluationFilter";var Ao0="NewMenu";var Ain="NewAnimals";var AXO=
"NewAnimalManualData";var AIj="MassRecording";var AyP="NewAnimalTransponderData";
var AIk="NewAnimalLoss";var Af5="AutoActionScanScreen";var AIl="ManualActionScanScreen";
var AaE="SetTransponderScreen";var AlI="SetSaveTransponderScreen";var Ao1="NewAnimalSetTransponderScreen";
var AXP="NewAnimalsSetTransponderScreen";var AXQ="NewAnimalCalvingDataScreen";var
AXR="WeightListScreen";var AXS="AnimalSingleInfoScreen";var AXT="AnimalMultiInfoScreen";
var Ao2="AnimalRegistrationDetails";var AIm="FreshCowListScreen";var AIn="FreshCowListFilterScreen";
var AXU="DryCowListScreen";var AXV="DryCowListFilterScreen";var AXW="NoTransponderListScreen";
var AXX="NoTransponderListFilterScreen";var AXY="YoungNoTransponderListScreen";var
AXZ="YoungNoTransponderListFilterScreen";var AX0="NoNaisIdListScreen";var AX1="NoNaisIdListFilterScreen";
var AX2="RegistrationsListScreen";var AX3="RegistrationsListFilterScreen";var AX4=
"ActionListScreen";var AyQ="ActionListFilterScreen";var AIo="UpdateScreen";var AIp=
"MotherScanScreen";var AIq="SetSaveNaisIdScreen";var AIr="PurchasedAnimalsList";
var AIs="TextInput";var AIt="AnimalActions";var AX5="Unhandled display mode: ";var
AX6="None";var AX7="Actions Settings";var AX8="Auto Action";var AX9="Menu Item Settings";
var AX_="Rating Type";var AX$="Weighing settings";var AyR="Options";var AIu="AnimalSearch";
var AYa="AnimalSearchUnfiltered";var AIv="AnimalSearchDriedOff";var Aio="MeasurementReady";
var Vj="AnimalMultiInfoMenu";var AYb="MassRecordingDefaults";var AaF="MassRecordingFields";
var AYc="MassRecordingMenu";var AYd="BirthRegistrationsListMenu";var AlJ="PurchasedAnimalsListMenu";
var Af6="Unhandled overlay menu: ";var Adc="Error";var Ao3="Idle";var AYe="IdScanned";
var Ps="NotFound";var AIw="Progress";var AIx="Unhandled scan state: ";var AYf="Prediction";
var AIy="Ready";var AIz="Unhandled measure state: ";var AIA="Unhandled temperature unit: ";
var AYg="Unhandled species: ";var AYh="Bosanski";var AYi="\u0411\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438";
var AYj="\u6B63\u9AD4\u5B57/\u7E41\u9AD4\u5B57";var AYk="Hrvatski";var AYl="\u010Ce\u0161tina";
var AYm="Dansk";var AYn="English";var AIB="Nederlands";var AYo="Eesti";var AIC="Suomalainen";
var AID="Fran\xE7ais";var AyS="Deutsch";var AYp="\u0395\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC";
var AYq="Magyar";var AYr="Italiano";var AYs="\u65E5\u672C\u8A9E";var AYt="Latvie\u0161u";
var AYu="Lietuvi\u0161kas";var AYv="Norsk";var AYw="Polski";var Ao4="Portugu\xEAs";
var AtH="Rom\xE2n\u0103";var AIE="\u0420\u0443\u0441\u0441\u043A\u0438\u0439";var
AYx="Sloven\u0161\u010Dina";var AYy="Espa\xF1ol";var AYz="Svenska";var AYA="T\xFCrk\xE7e";
var AYB="\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0438\u0439";var
AIF="Unhandled language: ";var AYC="BS";var AYD="ZH";var AYE="CS";var AYF="DA";var
AYG="EN";var AYH="ET";var AYI="EL";var AYJ="JA";var AIG="SL";var AYK="SV";var AYL=
"Unhandled gender: ";var AYM="Unhandled birth type: ";var AIH="Exporting";var AII=
"ImportFinish";var AIJ="ImportStart";var AIK="Importing";var AyT="Init";var AyU=
"Unhandled sync state: ";var AyV="Unhandled rating attribute: ";var AYN="Unhandled assessment: ";
var AtI="Illegal boolean value: ";var AIL="Unhandled popup ID:";var AIM="Unknown";
var AYO="Severe Error";var AYP="ErrorsDeviceDriverCheck";var AYQ="Enter Sleep";var
AYR="About";var AYS="InfoSoftwareVersions";var AYT="InfoHardwareVersions";var AYU=
"InfoSerial";var AYV="ShutDown";var AYW="SuccessDataSync";var AYX="SuccessResetFactory";
var AYY="SuccessResetSettings";var AYZ="SuccessResetAnimalData";var AyW="SuccessCreateBackup";
var AY0="SuccessRestoreBackup";var AY1="CreateBackupInProgress";var AyX="RestoreBackupInProgress";
var AtJ="FailedCreateBackup";var Vk="FailedRestoreBackup";var AtK="TechnicalDetails";
var AY2="WarningDataSync";var AY3="WarningFactory";var AY4="WarningResetAnimalData";
var AIN="WarningResetDeviceData";var AY5="WarningRestart";var AIO="WarningAutoAction";
var AY6="WarningAutoActionNotApplicable";var AY7="WarningNoMenuItem";var AtL="WarningEnterDemoMode";
var AY8="NoAnimalsRegistered";var AY9="MaxNumAnimalsReached";var AIP="MaxNumRatingsReached";
var AY_="MaxNumCalfDeregistrationsReached";var AY$="MissingTransponder";var AZa=
"EarTagNumberTooShort";var AZb="NoValidCountryCode";var Add="WarningOutdatedAnimalWeight";
var AZc="WarningOutdatedAnimalWeights";var AZd="WarningWeightEvaluationSingular";
var AZe="WarningWeightEvaluationPlural";var AZf="ScanError";var AIQ="ScanNotFound";
var AZg="ScannedAnimalNotFound";var AZh="ScannedTransponderNotFound";var AZi="ScannedNaisIdNotFound";
var AZj="AnimalNotFound";var AZk="SuccessUnregister";var AZl="SuccessUnregisterPerished";
var AIR="SuccessCreationNewAnimal";var AZm="SuccessCreationNewAnimals";var AZn="AnimalCreationInProgress";
var AZo="EvaluationInProgress";var AIS="DataSyncInProgress";var AIT="AddedToAlarm";
var AZp="RemovedFromAlarm";var AZq="AddedToWatch";var AZr="RemovedFromWatch";var
AZs="AddedToDryOff";var RH="RemovedFromDryOff";var AtM="AnimalIdAlreadyExists";var
AIU="AnimalIdAlreadyExistsContinuable";var AIV="MissingAnimalId";var Ao5="MissingAnimalIdMother";
var Ao6="MissingEartagNumber";var AyY="MissingTransponderId";var AZt="TransponderAlreadyRegistered";
var AIW="TransponderAlreadyRegisteredContinuable";var AZu="TransponderAlreadyRegisteredCapturable";
var AZv="HelpAnimalInfoRating";var AZw="WarningReassignTransponder";var AZx="CannotReassignNaisId";
var AZy="WarningResetToDefaultValue";var AZz="WarningResetThresholds";var AZA="WarningResetTempThresholds";
var AZB="UpdateFirmware";var AZC="UpdateFirmwareBatteryLow";var AZD="ConfirmFirmwareUpdated";
var AZE="ConfirmBootloaderUpdated";var AZF="QuestionAddAnotherCalfMultiples";var
AZG="RemovedAllBirthNoticesPending";var AZH="RemovedAllPurchasedNoticePending";var
AZI="RemovedFromBirthNoticePending";var AZJ="RemovedFromPurchasedNoticePending";
var AZK="SuccessClearAnimalLoss";var Ao7="RemovedAnimalBirth";var AIX="RemovedAnimalPurchased";
var AZL="WarningNoActionsForAnimalLoss";var AIY="SuccessLinkTransponder";var AIZ=
"SuccessChangeTransponder";var Ade="SuccessUnlinkTransponder";var AI0="SuccessLinkNaisId";
var AZM="WarningDataExportHitBirthFailed";var AI1="SuccessDataExportHitBirth";var
AZN="SuccessDataExportHitBirthDownload";var AyZ="SuccessDataExportHitBirthResetAdvice";
var AZO="WarningDataExportPurchasedFailed";var AZP="SuccessDataExportPurchased";
var Ay0="SuccessDataExportPurchasedDownload";var AZQ="WarningDataExportLeavingsFailed";
var AZR="SuccessDataExportLeavings";var AZS="SuccessDataExportLeavingsDownload";
var AI2="WarningDataExportDeliveryNoteFailed";var Ao8="SuccessDataExportDeliveryNote";
var AI3="SuccessDataExportDeliveryNoteDownload";var AZT="SuccessDataExportPurchasedResetAdvice";
var AI4="WarningDataExportAnimalsFailed";var AI5="SuccessDataExportAnimalsRatings";
var AlK="SuccessDataExportAnimalsDownload";var AZU="WarningNoPremisesID";var Ao9=
"WarningNoPremisesCountry";var AZV="WarningNoFlashDrivePresent";var AI6="WarningNoBackupPathPresent";
var AI7="WarningNoBackupFilePresent";var AZW="DemoFunctionNotAvailable";var AZX=
"WarningImpreciseTimeSetting";var AI8="ConfirmationRestoreBackup";var AZY="ConfirmationMassDeregistration";
var AZZ="SuccessMassDeregistration";var AZ0="WarningParsedDateInFutureInvalid";var
AZ1="WarningParsingDateFailed";var AZ2="WarningParsingNaisIdFailed";var AZ3="WarningParsingShortNaisIdWithoutPremisesId";
var AZ4="DataExportInProgress";var AZ5="BarcodeScannerConnectedSwitchScreen";var
AZ6="BarcodeScannerDisconnectedSwitchScreen";var AZ7="AnimalId";var AZ8="FarmId";
var AZ9="GroupId";var AZ_="PersonId";var AZ$="Unhandled transponder type: ";var AI9=
"FDX";var AaG="HDX";var A0a="HDX (Urban)";var Ay1="Unhandled transponder protocol: ";
var A0b="Illegal RatingMode: ";var A0c="Unhandled mass unit: ";var A0d="Max array size is 10";
var AI_="Index out of bounds";var A0e="ERROR: Received more integers than expected!";
var AI$="Unhandled double scan action :";var AtN="Illegal WeightRecordingMode: ";
var AtO="Illegal WeightRecordingScope: ";var AtP="AnimalDataGenderType";var AtQ=
"AnimalDataShortNaisId";var Ay2="Rating";var Ao_="Temperature";var A0f="Weight";
var A0g="Alarm infos";var A0h="Control infos";var A0i="Watch infos";var A0j="Fresh cow infos";
var A0k="No transponder infos";var A0l="Dry cow info";var A0m="No nais id infos";
var A0n="Birth registrations infos";var A0o="Purchased registrations infos";var A0p=
"Young no transponder infos";var A0q="Unhandled animal list content:";var A0r="Illegal AutoRegistrationMode: ";
var A0s="Illegal FactoryResetScope: ";var AJa="??";var Ay3="Illegal EaseOfDelivery: ";
var A0t="Illegal Whereabouts: ";var Ay4="Illegal breed: ";var Ay5="Unisex";var A0u=
"Illegal animalIdGenerationMethod: ";var A0v="Ascending";var A0w="Descending";var
AJb="Illegal directionOfCountingName: ";var AJc="Unhandled direction of counting: ";
var AtR="Unhandled German state: ";var A0x="SH";var A0y="HH";var A0z="NI";var A0A=
"HB";var A0B="NW";var A0C="HE";var AJd="RP";var A0D="BW";var A0E="BY";var A0F="BB";
var A0G="MV";var A0H="SN";var A0I="ST";var A0J="TH";var AJe="One Range Male Female";
var A0K="Two Ranges Male Female";var Ao$="Illegal EartagAssignmentMode: ";var A0L=
"Unhandled code set value ";var AJf="Implement in derived class";var AtS="Illegal HIT-Code: ";
var Ay6="Illegal ReasonOfLeaving: ";var AtT="Illegal code: ";var A0M="Undefined";
var A0N="Illegal DeviceComponent: ";var A0O="Unhandled Device::MotherSelectionFilterMode: ";
var AJg="Illegal Device::TimespanDays: ";var AJh="Not connected";var AlL="Host";
var A0P="Device";var A0Q="Device CDC";var A0R="Host MSC";var A0S="Host HID";var Ay7=
"Host CDC";var AtU="Illegal animalIdAutoGenerationMethod: ";var AJi="Unhandled month: ";
var AJj="Illegal transponderAssignmentIdChangeMethod: ";var A0T="Unhandled animal table field: ";
var A0U="Unhandled list view scope: ";var A0V="1 ";var AJk="100 ";var AJl="10 ";
var A0W="Unhandled weight value precision: ";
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
B$:null,Ca:null,CR:function(AI){if(!AI)return;var Aw=this.B$;while(!!Aw){if(Aw===
AI)throw new Error(Cg);Aw=Aw.Ai;}AI.AJ=this.Ca;if(!!this.Ca)this.Ca.Ai=AI;this.Ca=
AI;if(!this.B$)this.B$=AI;},APs:function(){return this.B$;},APx:function(Bc0){if(
!!Bc0)return Bc0.Ai;return null;},DH:function(AJO,Ed){var Aw=this.B$;while(!!Aw){
if(Aw.ED===AJO){if(Ed===1)return Aw;else if(Aw.Operator===Ed)return Aw;}Aw=Aw.Ai;
}return null;},MZ:function(AI){var Aw=this.B$;while(!!Aw){if(Aw===AI){if(!!Aw.AJ
)Aw.AJ.Ai=Aw.Ai;if(!!Aw.Ai)Aw.Ai.AJ=Aw.AJ;if(this.B$===Aw)this.B$=Aw.Ai;if(this.
Ca===Aw)this.Ca=Aw.AJ;Aw.Ai=null;Aw.AJ=null;return;}Aw=Aw.Ai;}},Fc:function(){var
Bc=A._NewObject(C.Filter,0);var Aw=this.B$;while(!!Aw){Bc.CR(Aw.AbK());Aw=Aw.Ai;
}return Bc;},_Init:function(aArg){this.__proto__=C.Filter;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.B$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ca)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Device::Filter"};C.FilterCriterion={Ai:null,AJ:null,ED:-1,Operator:
1,Wo:false,AbK:function(){return null;},Fc:function(AI){if(!AI)return;this.ED=AI.
ED;this.Operator=AI.Operator;this.Wo=AI.Wo;},_Init:function(aArg){this.__proto__=
C.FilterCriterion;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D
))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::FilterCriterion"
};C.Int32FilterCriterion={A4:0,AbK:function(){var Aw=A._NewObject(C.Int32FilterCriterion
,0);Aw.Fc(this);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Aw=(C.Int32FilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:
function(A5,Ed,A8,Qy){this.ED=A5;this.Operator=Ed;this.A4=A8;this.Wo=Qy;return this;
},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.
Int32FilterCriterion;},_className:"Device::Int32FilterCriterion"};C.DeviceClass={
AEX:0,AEW:0,AwB:0,O$:0,Pa:null,SW:null,Rg:null,Tj:null,Sh:null,Qm:null,Es:null,Am:
null,Bt:null,AgV:null,Aof:null,PN:null,Avf:A.jV,AutoActions:A.jV,ACk:A.jV,AHv:A.
jV,AHw:A.jV,Ah5:A.jV,AHS:A.jV,AHT:A.jV,ACl:A.jV,AHR:A.jV,AHW:A.jV,ACd:A.jV,ACe:A.
jV,ASY:A.jV,AS3:A.jV,AWT:A.jV,Abu:100,LI:0,ANI:75,Ac6:3600,AU4:0,A3:5,AF:0,K9:50000
,PH:0,AGN:0,Aec:0,ArL:0,ArK:0,ASL:1,ASK:1,Akg:0,ASM:1,Ays:0,AfO:0,Arx:10,AVQ:5,Awx:
60,Awv:0,BH:0,Aoy:0,O5:1,WhereAbouts:0,Als:0,Ayk:3,ADi:0,AgX:1,Aci:0,Aq8:0,AOH:11
,Breed:0,EartagNrAssignmentMode:0,AvF:0,ADb:0,ADa:0,Is:5,ACc:2,Aq_:0,APj:2,AWE:0
,Ea:0,AMS:0,Kt:0,Gender:2,WeightRecordingScope:1,WeightRecordingMode:1,AnimalType:
0,MassUnit:0,AutoRegistrationMode:0,RatingMode:0,SyncState:0,OverlayMenu:0,TemperatureUnit:
0,Language:0,MeasureState:0,ScanState:0,Ir:3,IsRegistrationNoticePending:false,AU3:
false,ANB:false,Ae$:true,ASx:false,AqU:true,Ary:false,Anj:true,HK:false,AWh:false
,Ank:false,AWC:false,Atw:false,AEV:false,Am7:false,UpdateActiveScreen:function(AK
){if(this.Ir===AK)return;this.Ir=AK;A.abo([this,this.AE9,this.Bb9],0);},ZI:function(
E){if(this.K&&this.K.ZI)return this.K.ZI.apply(this,arguments);else return C.DeviceClass.
Bv0.apply(this,arguments);},Bv0:function(E){},Bb9:function(Ar){this.ZI(Ar);},UpdateBatteryChargeState:
function(AK){if(this.Abu===AK)return;this.Abu=AK;A.abo([this,this.AwH,this.Azc],
0);},Aw6:function(E){if(this.K&&this.K.Aw6)return this.K.Aw6.apply(this,arguments
);else return C.DeviceClass.Bv$.apply(this,arguments);},Bv$:function(E){A.ab5("%s"
,BC);},Azc:function(Ar){this.Aw6(Ar);},UpdateChargeActive:function(AK){if(this.Am7===
AK)return;this.Am7=AK;A.abo([this,this.AwK,this.Azd],0);},AFE:function(E){if(this.
K&&this.K.AFE)return this.K.AFE.apply(this,arguments);else return C.DeviceClass.
Bwg.apply(this,arguments);},Bwg:function(E){A.ab5("%s",E_);},Azd:function(Ar){this.
AFE(Ar);},UpdateScanState:function(AK){var B;if(this.ScanState===AK)return;this.
ScanState=AK;A.abo([this,this.ATB,this.A1q],0);A._GetAutoObject(C.Helper).BCA(this
);},AsI:function(E){if(this.K&&this.K.AsI)return this.K.AsI.apply(this,arguments
);else return C.DeviceClass.BwZ.apply(this,arguments);},BwZ:function(E){A.ab5("%s"
,Hu);},A1q:function(Ar){this.AsI(Ar);},UpdateMeasureState:function(AK){if(this.MeasureState===
AK)return;this.MeasureState=AK;A.abo([this,this.AFf,this.AJy],0);},Axv:function(
E){if(this.K&&this.K.Axv)return this.K.Axv.apply(this,arguments);else return C.DeviceClass.
BwG.apply(this,arguments);},BwG:function(E){A.ab5("%s",I6);},AJy:function(Ar){this.
Axv(Ar);},UpdateTempValue:function(AK){if(this.LI===AK)return;this.LI=AK;A.abo([
this,this.AFj,this.AJA],0);},AxJ:function(E){if(this.K&&this.K.AxJ)return this.K.
AxJ.apply(this,arguments);else return C.DeviceClass.Bw5.apply(this,arguments);},
Bw5:function(E){A.ab5("%s",IC);},AJA:function(Ar){this.AxJ(Ar);},An6:function(E){
if(this.K&&this.K.An6)return this.K.An6.apply(this,arguments);else return C.DeviceClass.
BwA.apply(this,arguments);},BwA:function(E){},Bco:function(Ar){this.An6(Ar);},AxK:
function(E){if(this.K&&this.K.AxK)return this.K.AxK.apply(this,arguments);else return C.
DeviceClass.Bw6.apply(this,arguments);},Bw6:function(E){},AtX:function(Ar){this.
AxK(Ar);},AFC:function(E){if(this.K&&this.K.AFC)return this.K.AFC.apply(this,arguments
);else return C.DeviceClass.Bwf.apply(this,arguments);},Bwf:function(E){},Bcf:function(
Ar){this.AFC(Ar);},AF9:function(E){if(this.K&&this.K.AF9)return this.K.AF9.apply(
this,arguments);else return C.DeviceClass.BwI.apply(this,arguments);},BwI:function(
E){},A1j:function(Ar){this.AF9(Ar);},UpdateMonitoring:function(AK){if(this.AEV===
AK)return;this.AEV=AK;A.abo([this,this.ATr,this.A1j],0);},UpdateDataTable:function(
Bc2){var B;switch(Bc2){case 0:A.pe([B=this.Am,B.AkK],this);break;case 1:A.pe([B=
this.Bt,B.AkK],this);break;case 3:A.pe([B=this.AgV,B.AkK],this);break;case 4:A.pe([
B=this.PN,B.AkK],this);break;case 2:A.ab5("%s",Po);break;default:A.ab5("%s%e",Qr
,Bc2);}},Ayj:function(){if(this.K&&this.K.Ayj)return this.K.Ayj.apply(this,arguments
);else return C.DeviceClass.BxE.apply(this,arguments);},BxE:function(){},Ah9:function(
){if(this.K&&this.K.Ah9)return this.K.Ah9.apply(this,arguments);else return C.DeviceClass.
BxH.apply(this,arguments);},BxH:function(){},Ah6:function(){if(this.K&&this.K.Ah6
)return this.K.Ah6.apply(this,arguments);else return C.DeviceClass.BxF.apply(this
,arguments);},BxF:function(){},Aor:function(){if(this.K&&this.K.Aor)return this.
K.Aor.apply(this,arguments);else return C.DeviceClass.BxI.apply(this,arguments);
},BxI:function(){},UpdateLanguage:function(AK){if(this.Language===AK)return;this.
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
A._SetLanguage(0);}A.abo([this,this.A9X,this.Bco],0);},UpdateTemperatureUnit:function(
AK){if(this.TemperatureUnit===AK)return;this.TemperatureUnit=AK;A.abo([this,this.
Asi,this.AtX],0);},UpdateBrightness:function(AK){if(this.ANI===AK)return;this.ANI=
AK;A.abo([this,this.A9H,this.Bcf],0);},SetSystemTime:function(Aiw){if(this.K&&this.
K.SetSystemTime)return this.K.SetSystemTime.apply(this,arguments);else return C.
DeviceClass.BxC.apply(this,arguments);},BxC:function(Aiw){},Ayc:function(){if(this.
K&&this.K.Ayc)return this.K.Ayc.apply(this,arguments);else return C.DeviceClass.
BbX.apply(this,arguments);},BbX:function(){},AG1:function(){if(this.K&&this.K.AG1
)return this.K.AG1.apply(this,arguments);else return C.DeviceClass.BbV.apply(this
,arguments);},BbV:function(){},BpX:function(){},UpdateOverlayMenu:function(AK){if(
this.OverlayMenu===AK)return;this.OverlayMenu=AK;A.abo([this,this.AwX,this.Azk],
0);},Dr:function(E){if(this.K&&this.K.Dr)return this.K.Dr.apply(this,arguments);
else return C.DeviceClass.BwT.apply(this,arguments);},BwT:function(E){},Azk:function(
Ar){this.Dr(Ar);},AxR:function(E){if(this.K&&this.K.AxR)return this.K.AxR.apply(
this,arguments);else return C.DeviceClass.Bxe.apply(this,arguments);},Bxe:function(
E){},Bcz:function(Ar){this.AxR(Ar);},UpdateUnderTemp:function(AK){if(this.Ac6===
AK)return;this.Ac6=AK;A.abo([this,this.A_p,this.Bcz],0);},UpdateSyncState:function(
AK){if(this.SyncState===AK)return;this.SyncState=AK;A.abo([this,this.ATD,this.A1s
],0);},Acx:function(E){if(this.K&&this.K.Acx)return this.K.Acx.apply(this,arguments
);else return C.DeviceClass.Bw4.apply(this,arguments);},Bw4:function(E){A.ab5("%s"
,Qs);},A1s:function(Ar){this.Acx(Ar);},ADH:function(){if(this.K&&this.K.ADH)return this.
K.ADH.apply(this,arguments);else return C.DeviceClass.BvS.apply(this,arguments);
},BvS:function(){return A.jV;},UpdatePopup:function(IG,A2c,A19,A2f){this.AV(IG,A2c
,A19,A2f,[this,this.BCg]);},PopupStateChanged:function(IG,Ae){if(this.K&&this.K.
PopupStateChanged)return this.K.PopupStateChanged.apply(this,arguments);else return C.
DeviceClass.Bxr.apply(this,arguments);},Bxr:function(IG,Ae){},AGy:function(E){if(
this.K&&this.K.AGy)return this.K.AGy.apply(this,arguments);else return C.DeviceClass.
Bxg.apply(this,arguments);},Bxg:function(E){},BcA:function(Ar){this.AGy(Ar);},UpdateVibrationOnKeypressEnabled:
function(AK){if(this.Atw===AK)return;this.Atw=AK;A.abo([this,this.A_q,this.BcA],
0);},Afx:function(E){if(this.K&&this.K.Afx)return this.K.Afx.apply(this,arguments
);else return C.DeviceClass.Bxf.apply(this,arguments);},Bxf:function(E){},AJB:function(
Ar){this.Afx(Ar);},UpdateVibrationOn:function(Bdu){if(this.AWC===Bdu)return;this.
AWC=Bdu;A.abo([this,this.AFk,this.AJB],0);},AV:function(IG,A2c,A19,A2f,A1_){var AgM=
A._NewObject(C.PopupContext,0);AgM.Id=IG;AgM.Show=A2c;AgM.Ak6=A19;AgM.Alr=A2f;AgM.
AGG=A1_;this.Aof.Trigger(AgM,false);},BCg:function(G){var At=(C.PopupContext.isPrototypeOf(
G)?G:null);if(!!At)this.PopupStateChanged(At.Id,At.PopupState);},AxF:function(E){
if(this.K&&this.K.AxF)return this.K.AxF.apply(this,arguments);else return C.DeviceClass.
BwY.apply(this,arguments);},BwY:function(E){},A1p:function(Ar){this.AxF(Ar);},UpdateRatingMode:
function(AK){if(this.RatingMode===AK)return;this.RatingMode=AK;A.abo([this,this.
ATA,this.A1p],0);},Afm:function(E){if(this.K&&this.K.Afm)return this.K.Afm.apply(
this,arguments);else return C.DeviceClass.Bwr.apply(this,arguments);},Bwr:function(
E){},AtW:function(Ar){this.Afm(Ar);},UpdateFlashLightOn:function(Bc$){if(this.Ank===
Bc$)return;this.Ank=Bc$;A.abo([this,this.Asf,this.AtW],0);},UP:function(E){if(this.
K&&this.K.UP)return this.K.UP.apply(this,arguments);else return C.DeviceClass.Bw9.
apply(this,arguments);},Bw9:function(E){},A1t:function(Ar){this.UP(Ar);},UpdateTopLightOn:
function(Bdp){if(this.AWh===Bdp)return;this.AWh=Bdp;A.abo([this,this.ATF,this.A1t
],0);},W4:function(E){if(this.K&&this.K.W4)return this.K.W4.apply(this,arguments
);else return C.DeviceClass.BwX.apply(this,arguments);},BwX:function(E){},BxV:function(
Ar){this.W4(Ar);},UpdateRGBTopLight:function(Bdk){if(this.AU4===Bdk)return;this.
AU4=Bdk;A.abo([this,this.BmC,this.BxV],0);},Aw4:function(E){if(this.K&&this.K.Aw4
)return this.K.Aw4.apply(this,arguments);else return C.DeviceClass.Bv_.apply(this
,arguments);},Bv_:function(E){},BxO:function(Ar){this.Aw4(Ar);},UpdateAutoRegistrationMode:
function(BcY){if(this.AutoRegistrationMode===BcY)return;this.AutoRegistrationMode=
BcY;A.abo([this,this.Bl3,this.BxO],0);},AsJ:function(E){if(this.K&&this.K.AsJ)return this.
K.AsJ.apply(this,arguments);else return C.DeviceClass.Bw0.apply(this,arguments);
},Bw0:function(E){A.ab5("%s",CK);},A1r:function(Ar){this.AsJ(Ar);},UpdateScanTransponder:
function(IG,Bdr,Bdq){if(((this.Pa.Id===IG)&&(this.Pa.TransponderType===Bdr))&&(this.
Pa.TransponderProtocol===Bdq))return;this.Pa.OnSetId(IG);this.Pa.AUF(Bdr);this.Pa.
AUE(Bdq);A.abo([this,this.ATC,this.A1r],0);},O6:function(E){if(this.K&&this.K.O6
)return this.K.O6.apply(this,arguments);else return C.DeviceClass.Bwj.apply(this
,arguments);},Bwj:function(E){},Vm:function(Ar){this.O6(Ar);},UpdateDigitsID:function(
Bc6){if(this.A3===Bc6)return;this.A3=Bc6;A.abo([this,this.UG,this.Vm],0);},Qd:function(
E){if(this.K&&this.K.Qd)return this.K.Qd.apply(this,arguments);else return C.DeviceClass.
BwS.apply(this,arguments);},BwS:function(E){},Vn:function(Ar){this.Qd(Ar);},UpdateOffsetID:
function(Bdf){if(this.AF===Bdf)return;this.AF=Bdf;A.abo([this,this.UH,this.Vn],0
);},AGC:function(E){if(this.K&&this.K.AGC)return this.K.AGC.apply(this,arguments
);else return C.DeviceClass.Bxn.apply(this,arguments);},Bxn:function(E){A.ab5("%s"
,Fi);},AJC:function(Ar){this.AGC(Ar);},UpdateWeightValue:function(AK){if(this.K9===
AK)return;this.K9=AK;A.abo([this,this.AFl,this.AJC],0);},Axs:function(E){if(this.
K&&this.K.Axs)return this.K.Axs.apply(this,arguments);else return C.DeviceClass.
BwD.apply(this,arguments);},BwD:function(E){},A1i:function(Ar){this.Axs(Ar);},UpdateMassUnit:
function(AK){if(this.MassUnit===AK)return;this.MassUnit=AK;A.abo([this,this.ATq,
this.A1i],0);},Asl:function(E){if(this.K&&this.K.Asl)return this.K.Asl.apply(this
,arguments);else return C.DeviceClass.BbR.apply(this,arguments);},BbR:function(E
){},Bb6:function(Ar){this.Asl(Ar);},Asm:function(E){if(this.K&&this.K.Asm)return this.
K.Asm.apply(this,arguments);else return C.DeviceClass.BbS.apply(this,arguments);
},BbS:function(E){},A1c:function(Ar){this.Asm(Ar);},UpdateActiveActions:function(
AK){if(this.PH===AK)return;this.PH=AK;A.abo([this,this.A9r,this.Bb6],0);},UpdateActiveActionsOrder:
function(AK){if(this.Avf===AK)return;this.Avf=AK;A.abo([this,this.ATc,this.A1c],
0);},AkR:function(E){if(this.K&&this.K.AkR)return this.K.AkR.apply(this,arguments
);else return C.DeviceClass.BbT.apply(this,arguments);},BbT:function(E){},Bcc:function(
Ar){this.AkR(Ar);},UpdateAutoActions:function(AK){if(this.AutoActions===AK)return;
this.AutoActions=AK;A.abo([this,this.A9C,this.Bcc],0);},AHo:function(){if(this.K&&
this.K.AHo)return this.K.AHo.apply(this,arguments);else return C.DeviceClass.BxG.
apply(this,arguments);},BxG:function(){},Atm:function(){if(this.K&&this.K.Atm)return this.
K.Atm.apply(this,arguments);else return C.DeviceClass.BxK.apply(this,arguments);
},BxK:function(){},EG:function(E){if(this.K&&this.K.EG)return this.K.EG.apply(this
,arguments);else return C.DeviceClass.Bv7.apply(this,arguments);},Bv7:function(E
){},BxN:function(Ar){this.EG(Ar);},UpdateAnimalType:function(Er){if(this.AnimalType===
Er)return;this.AnimalType=Er;A.abo([this,this.Qc,this.BxN],0);},AxS:function(E){
if(this.K&&this.K.AxS)return this.K.AxS.apply(this,arguments);else return C.DeviceClass.
Bxl.apply(this,arguments);},Bxl:function(E){},BcF:function(Ar){this.AxS(Ar);},UpdateWeightRecordingMode:
function(Bdw){if(this.WeightRecordingMode===Bdw)return;this.WeightRecordingMode=
Bdw;A.abo([this,this.A_y,this.BcF],0);},AGc:function(E){if(this.K&&this.K.AGc)return this.
K.AGc.apply(this,arguments);else return C.DeviceClass.BwU.apply(this,arguments);
},BwU:function(E){A.ab5("%s",LL);},A1m:function(Ar){this.AGc(Ar);},UpdatePredictedTempValue:
function(AK){if(this.AGN===AK)return;this.AGN=AK;A.abo([this,this.ATw,this.A1m],
0);},Ta:function(Mp){if(this.K&&this.K.Ta)return this.K.Ta.apply(this,arguments);
else return C.DeviceClass.BxB.apply(this,arguments);},BxB:function(Mp){},AFI:function(
E){if(this.K&&this.K.AFI)return this.K.AFI.apply(this,arguments);else return C.DeviceClass.
Bwi.apply(this,arguments);},Bwi:function(E){},AJv:function(Ar){this.AFI(Ar);},UpdateDemoMode:
function(AK){if(this.HK===AK)return;this.HK=AK;A.abo([this,this.AFc,this.AJv],0);
},AFr:function(E){if(this.K&&this.K.AFr)return this.K.AFr.apply(this,arguments);
else return C.DeviceClass.Bv1.apply(this,arguments);},Bv1:function(E){},Bb_:function(
Ar){this.AFr(Ar);},UpdateAgeRegistration:function(Bde){if(this.Aec===Bde)return;
this.Aec=Bde;A.abo([this,this.A9w,this.Bb_],0);},AxT:function(E){if(this.K&&this.
K.AxT)return this.K.AxT.apply(this,arguments);else return C.DeviceClass.Bxm.apply(
this,arguments);},Bxm:function(E){},BcG:function(Ar){this.AxT(Ar);},UpdateWeightRecordingScope:
function(Bdl){if(this.WeightRecordingScope===Bdl)return;this.WeightRecordingScope=
Bdl;A.abo([this,this.A_z,this.BcG],0);},J7:function(E){if(this.K&&this.K.J7)return this.
K.J7.apply(this,arguments);else return C.DeviceClass.Bwv.apply(this,arguments);}
,Bwv:function(E){},A1h:function(Ar){this.J7(Ar);},UpdateGender:function(Mk){if(this.
Gender===Mk)return;this.Gender=Mk;A.abo([this,this.WZ,this.A1h],0);},Asy:function(
E){if(this.K&&this.K.Asy)return this.K.Asy.apply(this,arguments);else return C.DeviceClass.
Bwx.apply(this,arguments);},Bwx:function(E){},Azg:function(Ar){this.Asy(Ar);},UpdateIDLastUsedMale:
function(Ml){if(this.ArL===Ml)return;this.ArL=Ml;A.abo([this,this.AwP,this.Azg],
0);},Asx:function(E){if(this.K&&this.K.Asx)return this.K.Asx.apply(this,arguments
);else return C.DeviceClass.Bww.apply(this,arguments);},Bww:function(E){},Azf:function(
Ar){this.Asx(Ar);},UpdateIDLastUsedFemale:function(Ml){if(this.ArK===Ml)return;this.
ArK=Ml;A.abo([this,this.AwO,this.Azf],0);},ZJ:function(E){if(this.K&&this.K.ZJ)return this.
K.ZJ.apply(this,arguments);else return C.DeviceClass.Bv6.apply(this,arguments);}
,Bv6:function(E){},AJt:function(Ar){this.ZJ(Ar);},UpdateAnimalListContent:function(
AK){if(this.Kt===AK)return;this.Kt=AK;A.abo([this,this.AE$,this.AJt],0);},AFt:function(
E){if(this.K&&this.K.AFt)return this.K.AFt.apply(this,arguments);else return C.DeviceClass.
Bv2.apply(this,arguments);},Bv2:function(E){},Bb$:function(Ar){this.AFt(Ar);},UpdateAlarmListAction:
function(AK){if(this.AMS===AK)return;this.AMS=AK;A.abo([this,this.A9y,this.Bb$],
0);},AFL:function(E){if(this.K&&this.K.AFL)return this.K.AFL.apply(this,arguments
);else return C.DeviceClass.Bwq.apply(this,arguments);},Bwq:function(E){},Bci:function(
Ar){this.AFL(Ar);},UpdateFlashLightInMeasureState:function(Bda){if(this.Anj===Bda
)return;this.Anj=Bda;A.abo([this,this.A9L,this.Bci],0);},Afh:function(E){if(this.
K&&this.K.Afh)return this.K.Afh.apply(this,arguments);else return C.DeviceClass.
Bv5.apply(this,arguments);},Bv5:function(E){},AJs:function(Ar){this.Afh(Ar);},UpdateAnimalInfoContent:
function(AK){if(this.Ea===AK)return;this.Ea=AK;A.abo([this,this.AE_,this.AJs],0);
},AGB:function(E){if(this.K&&this.K.AGB)return this.K.AGB.apply(this,arguments);
else return C.DeviceClass.Bxh.apply(this,arguments);},Bxh:function(E){},BcB:function(
Ar){this.AGB(Ar);},UpdateWatchListAction:function(AK){if(this.AWE===AK)return;this.
AWE=AK;A.abo([this,this.A_u,this.BcB],0);},AFN:function(E){if(this.K&&this.K.AFN
)return this.K.AFN.apply(this,arguments);else return C.DeviceClass.Bws.apply(this
,arguments);},Bws:function(E){},Bck:function(Ar){this.AFN(Ar);},UpdateFreshCowListAction:
function(AK){if(this.APj===AK)return;this.APj=AK;A.abo([this,this.A9N,this.Bck],
0);},ResetActiveActions:function(G){if(this.K&&this.K.ResetActiveActions)return this.
K.ResetActiveActions.apply(this,arguments);else return C.DeviceClass.Bxs.apply(this
,arguments);},Bxs:function(G){},BH0:function(s){this.ResetActiveActions(s);},ResetAutoActions:
function(G){if(this.K&&this.K.ResetAutoActions)return this.K.ResetAutoActions.apply(
this,arguments);else return C.DeviceClass.Bxu.apply(this,arguments);},Bxu:function(
G){},BH2:function(s){this.ResetAutoActions(s);},Aw2:function(E){if(this.K&&this.
K.Aw2)return this.K.Aw2.apply(this,arguments);else return C.DeviceClass.Bv8.apply(
this,arguments);},Bv8:function(E){},Bca:function(Ar){this.Aw2(Ar);},AsM:function(
E){if(this.K&&this.K.AsM)return this.K.AsM.apply(this,arguments);else return C.DeviceClass.
Bw7.apply(this,arguments);},Bw7:function(E){},Bcw:function(Ar){this.AsM(Ar);},AsN:
function(E){if(this.K&&this.K.AsN)return this.K.AsN.apply(this,arguments);else return C.
DeviceClass.Bw8.apply(this,arguments);},Bw8:function(E){},Bcx:function(Ar){this.
AsN(Ar);},As8:function(G){if(this.K&&this.K.As8)return this.K.As8.apply(this,arguments
);else return C.DeviceClass.Bxx.apply(this,arguments);},Bxx:function(G){},BH5:function(
s){this.As8(s);},UpdateTemperaturesLowString:function(AK){if(this.AHw===AK)return;
this.AHw=AK;A.abo([this,this.A_l,this.Bcx],0);},UpdateTemperaturesHighString:function(
AK){if(this.AHv===AK)return;this.AHv=AK;A.abo([this,this.A_k,this.Bcw],0);},UpdateAnimalTypesString:
function(AK){if(this.ACk===AK)return;this.ACk=AK;A.abo([this,this.A9A,this.Bca],
0);},Axm:function(E){if(this.K&&this.K.Axm)return this.K.Axm.apply(this,arguments
);else return C.DeviceClass.Bwu.apply(this,arguments);},Bwu:function(E){},Bcm:function(
Ar){this.Axm(Ar);},UpdateFreshCowsHideMeasured:function(AK){if(this.Ary===AK)return;
this.Ary=AK;A.abo([this,this.A9P,this.Bcm],0);},AsE:function(E){if(this.K&&this.
K.AsE)return this.K.AsE.apply(this,arguments);else return C.DeviceClass.BwO.apply(
this,arguments);},BwO:function(E){},Bcs:function(Ar){this.AsE(Ar);},UpdateNaisIdLastUsedMale:
function(Mo){if(this.AEX===Mo)return;this.AEX=Mo;A.abo([this,this.A95,this.Bcs],
0);},AsD:function(E){if(this.K&&this.K.AsD)return this.K.AsD.apply(this,arguments
);else return C.DeviceClass.BwN.apply(this,arguments);},BwN:function(E){},Bcr:function(
Ar){this.AsD(Ar);},UpdateNaisIdLastUsedFemale:function(Mo){if(this.AEW===Mo)return;
this.AEW=Mo;A.abo([this,this.A94,this.Bcr],0);},Axz:function(E){if(this.K&&this.
K.Axz)return this.K.Axz.apply(this,arguments);else return C.DeviceClass.BwL.apply(
this,arguments);},BwL:function(E){},Azi:function(Ar){this.Axz(Ar);},UpdateNaisIdIncrementMale:
function(AlU){if(this.ASL===AlU)return;this.ASL=AlU;A.abo([this,this.AwU,this.Azi
],0);},Axy:function(E){if(this.K&&this.K.Axy)return this.K.Axy.apply(this,arguments
);else return C.DeviceClass.BwK.apply(this,arguments);},BwK:function(E){},Azh:function(
Ar){this.Axy(Ar);},UpdateNaisIdIncrementFemale:function(AlU){if(this.ASK===AlU)return;
this.ASK=AlU;A.abo([this,this.AwT,this.Azh],0);},UpdateFirmware:function(){if(this.
K&&this.K.UpdateFirmware)return this.K.UpdateFirmware.apply(this,arguments);else
return C.DeviceClass.BbY.apply(this,arguments);},BbY:function(){},An0:function(E
){if(this.K&&this.K.An0)return this.K.An0.apply(this,arguments);else return C.DeviceClass.
Bwc.apply(this,arguments);},Bwc:function(E){},Bce:function(Ar){this.An0(Ar);},UpdateBootloaderMessage:
function(AK){if(this.Aq_===AK)return;this.Aq_=AK;A.abo([this,this.A9G,this.Bce],
0);},AFo:function(E){if(this.K&&this.K.AFo)return this.K.AFo.apply(this,arguments
);else return C.DeviceClass.BvW.apply(this,arguments);},BvW:function(E){},Bb4:function(
Ar){this.AFo(Ar);},UpdateActionListAction:function(AK){if(this.ACc===AK)return;this.
ACc=AK;A.abo([this,this.A9p,this.Bb4],0);},Aw0:function(E){if(this.K&&this.K.Aw0
)return this.K.Aw0.apply(this,arguments);else return C.DeviceClass.BvX.apply(this
,arguments);},BvX:function(E){},Bb5:function(Ar){this.Aw0(Ar);},UpdateActionListHideMeasured:
function(AK){if(this.AqU===AK)return;this.AqU=AK;A.abo([this,this.A9q,this.Bb5],
0);},UJ:function(E){if(this.K&&this.K.UJ)return this.K.UJ.apply(this,arguments);
else return C.DeviceClass.Bv4.apply(this,arguments);},Bv4:function(E){},Apb:function(
Ar){this.UJ(Ar);},UpdateAnimalIdGenerationMethod:function(BdB){if(this.Is===BdB)
return;this.Is=BdB;A.abo([this,this.AnS,this.Apb],0);},Axe:function(E){if(this.K&&
this.K.Axe)return this.K.Axe.apply(this,arguments);else return C.DeviceClass.Bwk.
apply(this,arguments);},Bwk:function(E){},A1f:function(Ar){this.Axe(Ar);},UpdateDirectionOfCountingFemale:
function(AlO){if(this.ADa===AlO)return;this.ADa=AlO;A.abo([this,this.ATj,this.A1f
],0);},Axf:function(E){if(this.K&&this.K.Axf)return this.K.Axf.apply(this,arguments
);else return C.DeviceClass.Bwl.apply(this,arguments);},Bwl:function(E){},A1g:function(
Ar){this.Axf(Ar);},UpdateDirectionOfCountingMale:function(AlO){if(this.ADb===AlO
)return;this.ADb=AlO;A.abo([this,this.ATk,this.A1g],0);},Axg:function(E){if(this.
K&&this.K.Axg)return this.K.Axg.apply(this,arguments);else return C.DeviceClass.
Bwm.apply(this,arguments);},Bwm:function(E){},AJw:function(Ar){this.Axg(Ar);},UpdateDirectionOfCountingUnisex:
function(AlO){if(this.AvF===AlO)return;this.AvF=AlO;A.abo([this,this.AFd,this.AJw
],0);},Asz:function(E){if(this.K&&this.K.Asz)return this.K.Asz.apply(this,arguments
);else return C.DeviceClass.Bwy.apply(this,arguments);},Bwy:function(E){},Apc:function(
Ar){this.Asz(Ar);},UpdateIDLastUsedUnisex:function(Ml){if(this.Akg===Ml)return;this.
Akg=Ml;A.abo([this,this.AnV,this.Apc],0);},AsF:function(E){if(this.K&&this.K.AsF
)return this.K.AsF.apply(this,arguments);else return C.DeviceClass.BwP.apply(this
,arguments);},BwP:function(E){},A1k:function(Ar){this.AsF(Ar);},UpdateNaisIdLastUsedUnisex:
function(Mo){if(this.AwB===Mo)return;this.AwB=Mo;A.abo([this,this.ATs,this.A1k],
0);},AxA:function(E){if(this.K&&this.K.AxA)return this.K.AxA.apply(this,arguments
);else return C.DeviceClass.BwM.apply(this,arguments);},BwM:function(E){},Azj:function(
Ar){this.AxA(Ar);},UpdateNaisIdIncrementUnisex:function(AlU){if(this.ASM===AlU)return;
this.ASM=AlU;A.abo([this,this.AwV,this.Azj],0);},AkT:function(E){if(this.K&&this.
K.AkT)return this.K.AkT.apply(this,arguments);else return C.DeviceClass.Bwo.apply(
this,arguments);},Bwo:function(E){},Aze:function(Ar){this.AkT(Ar);},UpdateEartagNrAssignmentMode:
function(AlP){if(this.EartagNrAssignmentMode===AlP)return;this.EartagNrAssignmentMode=
AlP;A.abo([this,this.AwN,this.Aze],0);},Oh:function(E){if(this.K&&this.K.Oh)return this.
K.Oh.apply(this,arguments);else return C.DeviceClass.Bwe.apply(this,arguments);}
,Bwe:function(E){},BxQ:function(Ar){this.Oh(Ar);},UpdateBreed:function(Adl){if(this.
Breed===Adl)return;this.Breed=Adl;A.abo([this,this.AwJ,this.BxQ],0);},AF7:function(
E){if(this.K&&this.K.AF7)return this.K.AF7.apply(this,arguments);else return C.DeviceClass.
BwH.apply(this,arguments);},BwH:function(E){},BxT:function(Ar){this.AF7(Ar);},UpdateMiddlewareVersions:
function(QA,A15,A16,A2b,A1U){this.SW.OnSetTimestamp(QA);this.SW.AF2(A15);this.SW.
AF8(A16);this.SW.AGg(A2b);this.SW.AFH(A1U);A.abo([this,this.Bmw,this.BxT],0);},AF1:
function(E){if(this.K&&this.K.AF1)return this.K.AF1.apply(this,arguments);else return C.
DeviceClass.BwB.apply(this,arguments);},BwB:function(E){},BxS:function(Ar){this.
AF1(Ar);},UpdateMainboardVersions:function(QA,A13,A14,A12,A2h,A2i,A2g){this.Rg.OnSetTimestamp(
QA);this.Rg.AFZ(A13);this.Rg.AF0(A14);this.Rg.AFY(A12);this.Rg.AGu(A2h);this.Rg.
AGv(A2i);this.Rg.AGt(A2g);A.abo([this,this.Bmu,this.BxS],0);},AGw:function(E){if(
this.K&&this.K.AGw)return this.K.AGw.apply(this,arguments);else return C.DeviceClass.
Bw_.apply(this,arguments);},Bw_:function(E){},BxZ:function(Ar){this.AGw(Ar);},UpdateTorchboardVersions:
function(QA,A13,A14,A12,A2h,A2i,A2g){this.Tj.OnSetTimestamp(QA);this.Tj.AFZ(A13);
this.Tj.AF0(A14);this.Tj.AFY(A12);this.Tj.AGu(A2h);this.Tj.AGv(A2i);this.Tj.AGt(
A2g);A.abo([this,this.BmU,this.BxZ],0);},AFy:function(E){if(this.K&&this.K.AFy)return this.
K.AFy.apply(this,arguments);else return C.DeviceClass.Bwd.apply(this,arguments);
},Bwd:function(E){},BxP:function(Ar){this.AFy(Ar);},UpdateBootloaderVersions:function(
QA,A15,A16,A2b,A1U){this.Sh.OnSetTimestamp(QA);this.Sh.AF2(A15);this.Sh.AF8(A16);
this.Sh.AGg(A2b);this.Sh.AFH(A1U);A.abo([this,this.Bl6,this.BxP],0);},AFJ:function(
E){if(this.K&&this.K.AFJ)return this.K.AFJ.apply(this,arguments);else return C.DeviceClass.
Bwn.apply(this,arguments);},Bwn:function(E){},Bch:function(Ar){this.AFJ(Ar);},UpdateDryCowListAction:
function(AK){if(this.AOH===AK)return;this.AOH=AK;A.abo([this,this.A9J,this.Bch],
0);},AKn:function(A1V){if(this.K&&this.K.AKn)return this.K.AKn.apply(this,arguments
);else return C.DeviceClass.Bya.apply(this,arguments);},Bya:function(A1V){return false;
},AFw:function(E){if(this.K&&this.K.AFw)return this.K.AFw.apply(this,arguments);
else return C.DeviceClass.Bwa.apply(this,arguments);},Bwa:function(E){},AJu:function(
Ar){this.AFw(Ar);},UpdateBirthListView:function(AK){if(this.Aq8===AK)return;this.
Aq8=AK;A.abo([this,this.AFa,this.AJu],0);},BatchResetBirthNoticePending:function(
){var O;var Ajk=0;var AdF=A._GetAutoObject(C.Device).Am.Filter;var Bc=A._GetAutoObject(
C.Helper).APo();A._GetAutoObject(C.Device).Am.Bk(Bc);for(O=0;O<A._GetAutoObject(
C.Device).Am.B8();O++){A._GetAutoObject(C.Helper).GW(O);A._GetAutoObject(C.Helper
).W.O7(false);A._GetAutoObject(C.Helper).W.Cj(A._GetAutoObject(C.Device).Am);Ajk++;
}A._GetAutoObject(C.Device).Am.Bk(AdF);return Ajk;},UpdateTransferProgress:function(
AK){if(this.Ays===AK)return;this.Ays=AK;A.abo([this,this.ATG,this.A1u],0);},AGx:
function(E){if(this.K&&this.K.AGx)return this.K.AGx.apply(this,arguments);else return C.
DeviceClass.Bw$.apply(this,arguments);},Bw$:function(E){A.ab5("%s",Qt);},A1u:function(
Ar){this.AGx(Ar);},UpdateTransferTarget:function(AK){if(this.AfO===AK)return;this.
AfO=AK;A.abo([this,this.A_o,this.Bcy],0);},AsO:function(E){if(this.K&&this.K.AsO
)return this.K.AsO.apply(this,arguments);else return C.DeviceClass.Bxa.apply(this
,arguments);},Bxa:function(E){A.ab5("%s",Kc);},Bcy:function(Ar){this.AsO(Ar);},Atl:
function(){if(this.K&&this.K.Atl)return this.K.Atl.apply(this,arguments);else return C.
DeviceClass.BxJ.apply(this,arguments);},BxJ:function(){},AxE:function(E){if(this.
K&&this.K.AxE)return this.K.AxE.apply(this,arguments);else return C.DeviceClass.
BwV.apply(this,arguments);},BwV:function(E){},A1n:function(Ar){this.AxE(Ar);},UpdatePremisesID:
function(Ml){if(this.O$===Ml)return;this.O$=Ml;A.abo([this,this.ATx,this.A1n],0);
},Axx:function(E){if(this.K&&this.K.Axx)return this.K.Axx.apply(this,arguments);
else return C.DeviceClass.BwJ.apply(this,arguments);},BwJ:function(E){},AJz:function(
Ar){this.Axx(Ar);},UpdateMotherSelectionDriedOffFilter:function(AK){if(this.Aci===
AK)return;this.Aci=AK;A.abo([this,this.AFh,this.AJz],0);},AFO:function(E){if(this.
K&&this.K.AFO)return this.K.AFO.apply(this,arguments);else return C.DeviceClass.
Bwt.apply(this,arguments);},Bwt:function(E){},Bcl:function(Ar){this.AFO(Ar);},UpdateFreshCowSpan:
function(AK){if(this.Arx===AK)return;this.Arx=AK;A.abo([this,this.A9O,this.Bcl],
0);},UpdateUSBDevice:function(Bds,Bdt,Bdj){if(((this.Qm.Aak===Bds)&&(this.Qm.Atv===
Bdt))&&(this.Qm.As0===Bdj))return;this.Qm.AUG(Bds);this.Qm.AUI(Bdt);this.Qm.AUi(
Bdj);A.abo([this,this.UI,this.Vp],0);},AxQ:function(E){if(this.K&&this.K.AxQ)return this.
K.AxQ.apply(this,arguments);else return C.DeviceClass.Bxd.apply(this,arguments);
},Bxd:function(E){A.ab5("%s",E_);},Vp:function(Ar){this.AxQ(Ar);},Ayi:function(){
if(this.K&&this.K.Ayi)return this.K.Ayi.apply(this,arguments);else return C.DeviceClass.
BxD.apply(this,arguments);},BxD:function(){},ArZ:function(){if(this.K&&this.K.ArZ
)return this.K.ArZ.apply(this,arguments);else return C.DeviceClass.BvV.apply(this
,arguments);},BvV:function(){return false;},Ari:function(){if(this.K&&this.K.Ari
)return this.K.Ari.apply(this,arguments);else return C.DeviceClass.BvQ.apply(this
,arguments);},BvQ:function(){},AGj:function(E){if(this.K&&this.K.AGj)return this.
K.AGj.apply(this,arguments);else return C.DeviceClass.Bw1.apply(this,arguments);
},Bw1:function(E){},BxW:function(Ar){this.AGj(Ar);},UpdateSerialNumber:function(
AK){if(this.Ah5===AK)return;this.Ah5=AK;A.abo([this,this.BmJ,this.BxW],0);},Aw1:
function(E){if(this.K&&this.K.Aw1)return this.K.Aw1.apply(this,arguments);else return C.
DeviceClass.Bv3.apply(this,arguments);},Bv3:function(E){},A1d:function(Ar){this.
Aw1(Ar);},UpdateAnimalIdAutoGenerationMethod:function(BdA){if(this.AgX===BdA)return;
this.AgX=BdA;A.abo([this,this.ATd,this.A1d],0);},AC0:function(){return false;},AG2:
function(){return false;},AGl:function(E){if(this.K&&this.K.AGl)return this.K.AGl.
apply(this,arguments);else return C.DeviceClass.Bw2.apply(this,arguments);},Bw2:
function(E){},Bcv:function(Ar){this.AGl(Ar);},UpdateShutdownTimer:function(AK){if(
this.AVQ===AK)return;this.AVQ=AK;A.abo([this,this.A_h,this.Bcv],0);},As9:function(
G){if(this.K&&this.K.As9)return this.K.As9.apply(this,arguments);else return C.DeviceClass.
Bxy.apply(this,arguments);},Bxy:function(G){},BH6:function(s){this.As9(s);},AsR:
function(E){if(this.K&&this.K.AsR)return this.K.AsR.apply(this,arguments);else return C.
DeviceClass.Bxj.apply(this,arguments);},Bxj:function(E){},BcD:function(Ar){this.
AsR(Ar);},AsS:function(E){if(this.K&&this.K.AsS)return this.K.AsS.apply(this,arguments
);else return C.DeviceClass.Bxk.apply(this,arguments);},Bxk:function(E){},BcE:function(
Ar){this.AsS(Ar);},UpdateWeightGainsLowString:function(AK){if(this.AHT===AK)return;
this.AHT=AK;A.abo([this,this.A_x,this.BcE],0);},UpdateWeightGainsHighString:function(
AK){if(this.AHS===AK)return;this.AHS=AK;A.abo([this,this.A_w,this.BcD],0);},Aw3:
function(E){if(this.K&&this.K.Aw3)return this.K.Aw3.apply(this,arguments);else return C.
DeviceClass.Bv9.apply(this,arguments);},Bv9:function(E){},Bcb:function(Ar){this.
Aw3(Ar);},UpdateAnimalTypesWeightGainsString:function(AK){if(this.ACl===AK)return;
this.ACl=AK;A.abo([this,this.A9B,this.Bcb],0);},AsQ:function(E){if(this.K&&this.
K.AsQ)return this.K.AsQ.apply(this,arguments);else return C.DeviceClass.Bxi.apply(
this,arguments);},Bxi:function(E){},BcC:function(Ar){this.AsQ(Ar);},AsT:function(
E){if(this.K&&this.K.AsT)return this.K.AsT.apply(this,arguments);else return C.DeviceClass.
Bxo.apply(this,arguments);},Bxo:function(E){},BcH:function(Ar){this.AsT(Ar);},UpdateWeightValueBirthString:
function(AK){if(this.AHW===AK)return;this.AHW=AK;A.abo([this,this.A_A,this.BcH],
0);},UpdateWeightGainsAverageString:function(AK){if(this.AHR===AK)return;this.AHR=
AK;A.abo([this,this.A_v,this.BcC],0);},Axh:function(E){if(this.K&&this.K.Axh)return this.
K.Axh.apply(this,arguments);else return C.DeviceClass.Bwp.apply(this,arguments);
},Bwp:function(E){},BxR:function(Ar){this.Axh(Ar);},UpdateEvaluationAnimalType:function(
Er){if(this.ADi===Er)return;this.ADi=Er;A.abo([this,this.Bme,this.BxR],0);},UpdateStartScreen:
function(AK){if(this.Ayk===AK)return;this.Ayk=AK;A.abo([this,this.BmK,this.BxX],
0);},AxI:function(E){if(this.K&&this.K.AxI)return this.K.AxI.apply(this,arguments
);else return C.DeviceClass.Bw3.apply(this,arguments);},Bw3:function(E){},BxX:function(
Ar){this.AxI(Ar);},AEy:function(){if(this.K&&this.K.AEy)return this.K.AEy.apply(
this,arguments);else return C.DeviceClass.BvT.apply(this,arguments);},BvT:function(
){return 1;},AEz:function(){if(this.K&&this.K.AEz)return this.K.AEz.apply(this,arguments
);else return C.DeviceClass.BvU.apply(this,arguments);},BvU:function(){return 1;
},GetCommitCount:function(){return-1;},GetCommitEpoch:function(){return 0;},GetCommitHash:
function(){return A.kR.Bi0;},GetVersionMajor:function(){return 1;},GetVersionMinor:
function(){return 1;},GetVersionRev:function(){return 1;},AF6:function(E){if(this.
K&&this.K.AF6)return this.K.AF6.apply(this,arguments);else return C.DeviceClass.
BwF.apply(this,arguments);},BwF:function(E){},Bcq:function(Ar){this.AF6(Ar);},UpdateMaximumAgeNewOnFarm:
function(AK){if(this.Awx===AK)return;this.Awx=AK;A.abo([this,this.A93,this.Bcq],
0);},AxO:function(E){if(this.K&&this.K.AxO)return this.K.AxO.apply(this,arguments
);else return C.DeviceClass.Bxb.apply(this,arguments);},Bxb:function(E){},A1v:function(
Ar){this.AxO(Ar);},UpdateTransponderAssignmentIdChangeMethod:function(Azx){if(this.
Als===Azx)return;this.Als=Azx;A.abo([this,this.ATH,this.A1v],0);},BatchResetPurchasedNoticePending:
function(){var O;var Ajk=0;var AdF=A._GetAutoObject(C.Device).Am.Filter;var Bc=A.
_GetAutoObject(C.Helper).Av4();A._GetAutoObject(C.Device).Am.Bk(Bc);for(O=0;O<A.
_GetAutoObject(C.Device).Am.B8();O++){A._GetAutoObject(C.Helper).GW(O);A._GetAutoObject(
C.Helper).W.O7(false);A._GetAutoObject(C.Helper).W.Cj(A._GetAutoObject(C.Device).
Am);Ajk++;}A._GetAutoObject(C.Device).Am.Bk(AdF);return Ajk;},Bow:function(E){},
UpdateMassRecordingAutomatic:function(AK){if(this.ASx===AK)return;this.ASx=AK;A.
abo([this,this.Bmv,this.Bow],0);},NE:function(E){if(this.K&&this.K.NE)return this.
K.NE.apply(this,arguments);else return C.DeviceClass.Bxp.apply(this,arguments);}
,Bxp:function(E){},Bx0:function(Ar){this.NE(Ar);},UpdateWhereAbouts:function(Agb
){if(this.WhereAbouts===Agb)return;this.WhereAbouts=Agb;A.abo([this,this.AwY,this.
Bx0],0);},Aso:function(E){if(this.K&&this.K.Aso)return this.K.Aso.apply(this,arguments
);else return C.DeviceClass.BvY.apply(this,arguments);},BvY:function(E){},Bb7:function(
Ar){this.Aso(Ar);},Asp:function(E){if(this.K&&this.K.Asp)return this.K.Asp.apply(
this,arguments);else return C.DeviceClass.BvZ.apply(this,arguments);},BvZ:function(
E){},Bb8:function(Ar){this.Asp(Ar);},UpdateActiveMassRecordingFields:function(AK
){if(this.ACd===AK)return;this.ACd=AK;A.abo([this,this.A9s,this.Bb7],0);},UpdateActiveMassRecordingFieldsOrder:
function(AK){if(this.ACe===AK)return;this.ACe=AK;A.abo([this,this.A9t,this.Bb8],
0);},As6:function(G){if(this.K&&this.K.As6)return this.K.As6.apply(this,arguments
);else return C.DeviceClass.Bxt.apply(this,arguments);},Bxt:function(G){},BH1:function(
s){this.As6(s);},AF4:function(E){if(this.K&&this.K.AF4)return this.K.AF4.apply(this
,arguments);else return C.DeviceClass.BwC.apply(this,arguments);},BwC:function(E
){},AJx:function(Ar){this.AF4(Ar);},UpdateMassRecordingDateOfBirthMandatory:function(
AK){if(this.Ae$===AK)return;this.Ae$=AK;A.abo([this,this.AFe,this.AJx],0);},AF3:
function(E){this.UpdateMassRecordingCounter(E);},UpdateMassRecordingCounter:function(
AK){if(this.Awv===AK)return;this.Awv=AK;A.abo([this,this.A91,this.AF3],0);},Yk:function(
){if(this.K&&this.K.Yk)return this.K.Yk.apply(this,arguments);else return C.DeviceClass.
BvN.apply(this,arguments);},BvN:function(){return false;},Aq5:function(){if(this.
K&&this.K.Aq5)return this.K.Aq5.apply(this,arguments);else return C.DeviceClass.
BvM.apply(this,arguments);},BvM:function(){return false;},Aq4:function(){if(this.
K&&this.K.Aq4)return this.K.Aq4.apply(this,arguments);else return C.DeviceClass.
BvL.apply(this,arguments);},BvL:function(){return false;},Aq6:function(){if(this.
K&&this.K.Aq6)return this.K.Aq6.apply(this,arguments);else return C.DeviceClass.
BvO.apply(this,arguments);},BvO:function(){return false;},Axu:function(E){if(this.
K&&this.K.Axu)return this.K.Axu.apply(this,arguments);else return C.DeviceClass.
BwE.apply(this,arguments);},BwE:function(E){},Bcp:function(Ar){this.Axu(Ar);},UpdateMaxWeightValuePrecision:
function(AK){if(this.O5===AK)return;this.O5=AK;A.abo([this,this.A92,this.Bcp],0);
},AxB:function(E){if(this.K&&this.K.AxB)return this.K.AxB.apply(this,arguments);
else return C.DeviceClass.BwQ.apply(this,arguments);},BwQ:function(E){},Bct:function(
Ar){this.AxB(Ar);},UpdateNoNaisIdListActions:function(AK){if(this.ASY===AK)return;
this.ASY=AK;A.abo([this,this.A96,this.Bct],0);},ResetNoNaisIdListActions:function(
G){if(this.K&&this.K.ResetNoNaisIdListActions)return this.K.ResetNoNaisIdListActions.
apply(this,arguments);else return C.DeviceClass.Bxv.apply(this,arguments);},Bxv:
function(G){},BH3:function(s){this.ResetNoNaisIdListActions(s);},AxC:function(E){
if(this.K&&this.K.AxC)return this.K.AxC.apply(this,arguments);else return C.DeviceClass.
BwR.apply(this,arguments);},BwR:function(E){},Bcu:function(Ar){this.AxC(Ar);},UpdateNoTransponderListActions:
function(AK){if(this.AS3===AK)return;this.AS3=AK;A.abo([this,this.A97,this.Bcu],
0);},ResetNoTransponderListActions:function(G){if(this.K&&this.K.ResetNoTransponderListActions
)return this.K.ResetNoTransponderListActions.apply(this,arguments);else return C.
DeviceClass.Bxw.apply(this,arguments);},Bxw:function(G){},BH4:function(s){this.ResetNoTransponderListActions(
s);},AxV:function(E){if(this.K&&this.K.AxV)return this.K.AxV.apply(this,arguments
);else return C.DeviceClass.Bxq.apply(this,arguments);},Bxq:function(E){},BcI:function(
Ar){this.AxV(Ar);},UpdateYoungNoTransponderListActions:function(AK){if(this.AWT===
AK)return;this.AWT=AK;A.abo([this,this.A_C,this.BcI],0);},ResetYoungNoTransponderListActions:
function(G){if(this.K&&this.K.ResetYoungNoTransponderListActions)return this.K.ResetYoungNoTransponderListActions.
apply(this,arguments);else return C.DeviceClass.Bxz.apply(this,arguments);},Bxz:
function(G){},BH7:function(s){this.ResetYoungNoTransponderListActions(s);},AxP:function(
E){if(this.K&&this.K.AxP)return this.K.AxP.apply(this,arguments);else return C.DeviceClass.
Bxc.apply(this,arguments);},Bxc:function(E){},A1w:function(Ar){this.AxP(Ar);},UpdateTransponderUnlinkIdChangeMethod:
function(Azx){if(this.Aoy===Azx)return;this.Aoy=Azx;A.abo([this,this.ATI,this.A1w
],0);},Are:function(Fw,Aph,AJV){if(this.K&&this.K.Are)return this.K.Are.apply(this
,arguments);else return C.DeviceClass.BvP.apply(this,arguments);},BvP:function(Fw
,Aph,AJV){this.Es.E9();this.Es.BH=Fw;this.Es.Wc=Aph;this.Es.AVP=AJV;this.Es.EQ(1
);},BB1:function(G){var At=(C.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.
PopupState===9))A.aaS([this,this.BDE],this);},BDE:function(G){this.Es.EQ(2);this.
Ayi();A._GetAutoObject(C.Device).AV(110,false,A.jV,0,null);},AFx:function(E){if(
this.K&&this.K.AFx)return this.K.AFx.apply(this,arguments);else return C.DeviceClass.
Bwb.apply(this,arguments);},Bwb:function(E){},Bcd:function(Ar){this.AFx(Ar);},UpdateBirthRegistrationsListResetOnExport:
function(AK){if(this.ANB===AK)return;this.ANB=AK;A.abo([this,this.A9E,this.Bcd],
0);},AGd:function(E){if(this.K&&this.K.AGd)return this.K.AGd.apply(this,arguments
);else return C.DeviceClass.BwW.apply(this,arguments);},BwW:function(E){},A1o:function(
Ar){this.AGd(Ar);},UpdatePurchasedListResetOnExport:function(AK){if(this.AU3===AK
)return;this.AU3=AK;A.abo([this,this.ATy,this.A1o],0);},BpV:function(){},Aw$:function(
E){if(this.K&&this.K.Aw$)return this.K.Aw$.apply(this,arguments);else return C.DeviceClass.
Bwh.apply(this,arguments);},Bwh:function(E){},A1e:function(Ar){this.Aw$(Ar);},UpdateCountry:
function(Fw){if(this.BH===Fw)return;this.BH=Fw;A.abo([this,this.ATi,this.A1e],0);
},O7:function(E){if(this.K&&this.K.O7)return this.K.O7.apply(this,arguments);else
return C.DeviceClass.Bwz.apply(this,arguments);},Bwz:function(E){},Bcn:function(
Ar){this.O7(Ar);},UpdateIsRegistrationNoticePending:function(AJP){if(this.IsRegistrationNoticePending===
AJP)return;this.IsRegistrationNoticePending=AJP;A.abo([this,this.AwS,this.Bcn],0
);},Ata:function(){if(this.K&&this.K.Ata)return this.K.Ata.apply(this,arguments);
else return C.DeviceClass.BxA.apply(this,arguments);},BxA:function(){A._GetAutoObject(
C.Device).AV(110,true,A.jV,0,[this,this.BB1]);},AE9:function(){return this.Ir;},
AwH:function(){return this.Abu;},AwK:function(){return this.Am7;},ATB:function(){
return this.ScanState;},AFf:function(){return this.MeasureState;},AFj:function(){
return this.LI;},A9X:function(){return this.Language;},Asi:function(){return this.
TemperatureUnit;},A9H:function(){return this.ANI;},ATr:function(){return this.AEV;
},AwX:function(){return this.OverlayMenu;},A_p:function(){return this.Ac6;},ATD:
function(){return this.SyncState;},A_q:function(){return this.Atw;},AFk:function(
){return this.AWC;},ATA:function(){return this.RatingMode;},Asf:function(){return this.
Ank;},ATF:function(){return this.AWh;},BmC:function(){return this.AU4;},Bl3:function(
){return this.AutoRegistrationMode;},ATC:function(){return this.Pa;},UG:function(
){return this.A3;},UH:function(){return this.AF;},AFl:function(){return this.K9;
},ATq:function(){return this.MassUnit;},A9r:function(){return this.PH;},ATc:function(
){return this.Avf;},A9C:function(){return this.AutoActions;},Qc:function(){return this.
AnimalType;},A_y:function(){return this.WeightRecordingMode;},ATw:function(){return this.
AGN;},AFc:function(){return this.HK;},A9w:function(){return this.Aec;},A_z:function(
){return this.WeightRecordingScope;},WZ:function(){return this.Gender;},AwP:function(
){return this.ArL;},AwO:function(){return this.ArK;},AE$:function(){return this.
Kt;},A9y:function(){return this.AMS;},A9L:function(){return this.Anj;},AE_:function(
){return this.Ea;},A_u:function(){return this.AWE;},A9N:function(){return this.APj;
},A9A:function(){return this.ACk;},A_k:function(){return this.AHv;},A_l:function(
){return this.AHw;},A9P:function(){return this.Ary;},A95:function(){return this.
AEX;},A94:function(){return this.AEW;},AwU:function(){return this.ASL;},AwT:function(
){return this.ASK;},A9G:function(){return this.Aq_;},A9p:function(){return this.
ACc;},A9q:function(){return this.AqU;},AnS:function(){return this.Is;},ATj:function(
){return this.ADa;},ATk:function(){return this.ADb;},AFd:function(){return this.
AvF;},AnV:function(){return this.Akg;},ATs:function(){return this.AwB;},AwV:function(
){return this.ASM;},AwN:function(){return this.EartagNrAssignmentMode;},AwJ:function(
){return this.Breed;},Bmw:function(){return this.SW;},Bmu:function(){return this.
Rg;},BmU:function(){return this.Tj;},Bl6:function(){return this.Sh;},A9J:function(
){return this.AOH;},AFa:function(){return this.Aq8;},ATG:function(){return this.
Ays;},A_o:function(){return this.AfO;},ATx:function(){return this.O$;},AFh:function(
){return this.Aci;},A9O:function(){return this.Arx;},UI:function(){return this.Qm;
},BmJ:function(){return this.Ah5;},ATd:function(){return this.AgX;},A_h:function(
){return this.AVQ;},A_w:function(){return this.AHS;},A_x:function(){return this.
AHT;},A9B:function(){return this.ACl;},A_v:function(){return this.AHR;},A_A:function(
){return this.AHW;},Bme:function(){return this.ADi;},BmK:function(){return this.
Ayk;},A93:function(){return this.Awx;},ATH:function(){return this.Als;},Bmv:function(
){return this.ASx;},AwY:function(){return this.WhereAbouts;},A9s:function(){return this.
ACd;},A9t:function(){return this.ACe;},AFe:function(){return this.Ae$;},A91:function(
){return this.Awv;},A92:function(){return this.O5;},A96:function(){return this.ASY;
},A97:function(){return this.AS3;},A_C:function(){return this.AWT;},ATI:function(
){return this.Aoy;},A9E:function(){return this.ANB;},ATy:function(){return this.
AU3;},ATi:function(){return this.BH;},AwS:function(){return this.IsRegistrationNoticePending;
},_Init:function(aArg){C.Table._Init.call(this.Am={I:this},0);C.Table._Init.call(
this.Bt={I:this},0);C.Table._Init.call(this.AgV={I:this},0);A.Core.BaQ._Init.call(
this.Aof={I:this},0);C.Table._Init.call(this.PN={I:this},0);this.__proto__=C.DeviceClass;
this.Am.OnSetId(0);this.Bt.OnSetId(1);this.AgV.OnSetId(3);this.PN.OnSetId(4);this.
Pa=A._NewObject(C.Transponder,0);this.SW=A._NewObject(C.Ayh,0);this.Rg=A._NewObject(
C.Av7,0);this.Tj=A._NewObject(C.Av7,0);this.Sh=A._NewObject(C.Ayh,0);this.Qm=A._NewObject(
C.AWy,0);this.Es=A._NewObject(C.Sv,0);var Kd=this._variants();if(Kd){this.K={};Kd.
_Init.call(this,aArg);}A.h7++;},_Done:function(){if(this.K)this.K._Done.call(this
);this.__proto__=null;this.Am._Done();this.Bt._Done();this.AgV._Done();this.Aof.
_Done();this.PN._Done();A.h7--;},_ReInit:function(){this.Am._ReInit();this.Bt._ReInit(
);this.AgV._ReInit();this.Aof._ReInit();this.PN._ReInit();if(this.K)this.K._ReInit.
call(this);},_Mark:function(D){var B;if((B=this.Pa)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.SW)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Rg)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Tj)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Sh)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Qm)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Es)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Am)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Bt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AgV)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Aof)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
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
A4:A.jV,AbK:function(){var Aw=A._NewObject(C.StringFilterCriterion,0);Aw.Fc(this
);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.StringFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},_Init:function(aArg){C.FilterCriterion.
_Init.call(this,aArg);this.__proto__=C.StringFilterCriterion;},_className:"Device::StringFilterCriterion"
};C.Table={CH:function(Ad,A5){if(this.K&&this.K.CH)return this.K.CH.apply(this,arguments
);else return C.ITable.CH.apply(this,arguments);},Wj:function(Ad,A5){if(this.K&&
this.K.Wj)return this.K.Wj.apply(this,arguments);else return C.ITable.Wj.apply(this
,arguments);},H_:function(Ad,A5){if(this.K&&this.K.H_)return this.K.H_.apply(this
,arguments);else return C.ITable.H_.apply(this,arguments);},OnSetId:function(E){
if(this.K&&this.K.OnSetId)return this.K.OnSetId.apply(this,arguments);else return C.
ITable.OnSetId.apply(this,arguments);},B8:function(){if(this.K&&this.K.B8)return this.
K.B8.apply(this,arguments);else return C.ITable.B8.apply(this,arguments);},Bk:function(
E){if(this.K&&this.K.Bk)return this.K.Bk.apply(this,arguments);else return C.ITable.
Bk.apply(this,arguments);},Wk:function(Ad,A5){if(this.K&&this.K.Wk)return this.K.
Wk.apply(this,arguments);else return C.ITable.Wk.apply(this,arguments);},SF:function(
Ad,A5){if(this.K&&this.K.SF)return this.K.SF.apply(this,arguments);else return C.
ITable.SF.apply(this,arguments);},OT:function(){if(this.K&&this.K.OT)return this.
K.OT.apply(this,arguments);else return C.ITable.OT.apply(this,arguments);},OV:function(
Aps){if(this.K&&this.K.OV)return this.K.OV.apply(this,arguments);else return C.ITable.
OV.apply(this,arguments);},Y1:function(){if(this.K&&this.K.Y1)return this.K.Y1.apply(
this,arguments);else return C.ITable.Y1.apply(this,arguments);},Z5:function(Ad,A5
,C3){if(this.K&&this.K.Z5)return this.K.Z5.apply(this,arguments);else return C.ITable.
Z5.apply(this,arguments);},Hr:function(Ad,A5,C3){if(this.K&&this.K.Hr)return this.
K.Hr.apply(this,arguments);else return C.ITable.Hr.apply(this,arguments);},Z4:function(
Ad,A5,C3){if(this.K&&this.K.Z4)return this.K.Z4.apply(this,arguments);else return C.
ITable.Z4.apply(this,arguments);},Op:function(Ad,A5,C3){if(this.K&&this.K.Op)return this.
K.Op.apply(this,arguments);else return C.ITable.Op.apply(this,arguments);},Z3:function(
Ad,A5,C3){if(this.K&&this.K.Z3)return this.K.Z3.apply(this,arguments);else return C.
ITable.Z3.apply(this,arguments);},L9:function(aColumn,A8){if(this.K&&this.K.L9)return this.
K.L9.apply(this,arguments);else return C.ITable.L9.apply(this,arguments);},K2:function(
Ad,A5){if(this.K&&this.K.K2)return this.K.K2.apply(this,arguments);else return C.
ITable.K2.apply(this,arguments);},UW:function(Ad,A5,C3){if(this.K&&this.K.UW)return this.
K.UW.apply(this,arguments);else return C.ITable.UW.apply(this,arguments);},AeO:function(
aColumn,A8){if(this.K&&this.K.AeO)return this.K.AeO.apply(this,arguments);else return C.
ITable.AeO.apply(this,arguments);},E9:function(){if(this.K&&this.K.E9)return this.
K.E9.apply(this,arguments);else return C.ITable.E9.apply(this,arguments);},Aj8:function(
aColumn,A8){if(this.K&&this.K.Aj8)return this.K.Aj8.apply(this,arguments);else return C.
ITable.Aj8.apply(this,arguments);},AeH:function(aColumn,A8){if(this.K&&this.K.AeH
)return this.K.AeH.apply(this,arguments);else return C.ITable.AeH.apply(this,arguments
);},HP:function(){if(this.K&&this.K.HP)return this.K.HP.apply(this,arguments);else
return C.ITable.HP.apply(this,arguments);},AbS:function(){if(this.K&&this.K.AbS)
return this.K.AbS.apply(this,arguments);else return C.ITable.AbS.apply(this,arguments
);},Q1:function(){if(this.K&&this.K.Q1)return this.K.Q1.apply(this,arguments);else
return C.ITable.Q1.apply(this,arguments);},_Init:function(aArg){C.ITable._Init.call(
this,aArg);this.__proto__=C.Table;var Kd=this._variants();if(Kd){this.K={};Kd._Init.
call(this,aArg);}},_Done:function(){if(this.K)this.K._Done.call(this);this.__proto__=
C.ITable;C.ITable._Done.call(this);},_ReInit:function(){C.ITable._ReInit.call(this
);if(this.K)this.K._ReInit.call(this);},_Mark:function(D){C.ITable._Mark.call(this
,D);if(this.K)this.K._Mark(D);},_variants:function(){return A.acq.Table._variants(
);},K:null,_className:"Device::Table"};C.TableId={Animal:0,Rating:1,Undefined:2,
AnimalGroup:3,CalfDeregistrations:4};C.ScanState={Idle:0,Progress:1,IdScanned:2,
NotFound:3,Error:4,LAST:5};C.RatedAttribute={None:0,Feed:1,Appearance:2,Respiratory:
3,Faeces:4};C.ConverterClass={Nl:null,Alp:function(Apq){var Bd$;var Au3=this.AV9(
Apq/100,0,A._GetAutoObject(C.Device).TemperatureUnit);Bd$=A.abk(Au3,0,1);return Bd$;
},Ba0:function(NM){if(NM<=0)return 0;else if(NM<=1)return 5;else if(NM<=2)return 3;
else if(NM<=4)return 2;else if(NM<=6)return 1;else if(NM<=8)return 4;else return 0;
},Ael:function(NM){var a=0;switch(NM){case 3:a=2;break;case 2:a=4;break;case 1:a=
6;break;case 0:a=0;break;case 4:a=8;break;case 5:a=1;break;default:A.ab5("%s",Ou
);}return a;},Atn:function(Er,RL){var NO=A._GetAutoObject(C.Converter).AjL(RL,Er
);switch(NO){case 3:return 1;case 2:return 2;case 1:return 3;case 0:return 4;default:
throw new Error(Qu+NO.toFixed());}},Aib:function(){var B;var D$=A._NewObject(A.Core.
Bp,0).Initialize(A._GetAutoObject(C.Helper).Dq());D$.An5(0);D$.An8(0);D$.An$(0);
return((B=(D$.J5()|0))<0)?B+0x100000000:B;},ACZ:function(AtZ){var CQ;switch(AtZ){
case 36:CQ=M4;break;case 40:CQ=RD;break;case 56:CQ=Vc;break;case 70:CQ=Aap;break;
case 100:CQ=Xt;break;case 124:CQ=ID;break;case 156:CQ=Tr;break;case 158:CQ=Aaq;break;
case 191:CQ=Vd;break;case 196:CQ=Aar;break;case 203:CQ=Xu;break;case 208:CQ=Aas;
break;case 233:CQ=Aat;break;case 246:CQ=Ve;break;case 250:CQ=Xv;break;case 276:CQ=
Pp;break;case 300:CQ=Aau;break;case 348:CQ=Ov;break;case 372:CQ=RE;break;case 380:
CQ=Xw;break;case 392:CQ=Xx;break;case 428:CQ=Vf;break;case 440:CQ=Xy;break;case 442:
CQ=Aav;break;case 470:CQ=Xz;break;case 528:CQ=XA;break;case 578:CQ=Ts;break;case
616:CQ=Tt;break;case 620:CQ=RF;break;case 642:CQ=Aaw;break;case 643:CQ=Tu;break;
case 703:CQ=Aax;break;case 705:CQ=AfY;break;case 724:CQ=Aay;break;case 752:CQ=XB;
break;case 756:CQ=Aaz;break;case 792:CQ=AaA;break;case 804:CQ=Vg;break;case 826:
CQ=KN;break;case 840:CQ=Ada;break;default:CQ=AtZ.toFixed();}return CQ;},Alw:function(
M9){var AaR;if((M9<10000)&&(A._GetAutoObject(C.Device).O5===2))AaR=2;else if((M9<
100000)&&!!A._GetAutoObject(C.Device).O5)AaR=1;else AaR=0;return this.Tq(M9,AaR,
false);},AyF:function(M9,AaR){return this.Tq(M9,AaR,false);},Tq:function(M9,AaR,
BBu){var B;var Al7=A.jV;switch(A._GetAutoObject(C.Device).MassUnit){case 0:if(BBu
)Al7=A.abl(M9,0,0);else{var BfD=M9<0;if(AaR<3)M9=M9+(((BfD?-1:1)*5)*(Math.pow(10
,2-AaR)|0));Al7=(((((B=M9)>-2147483648)?Math.abs(B):B)/1000)|0).toFixed();if(AaR>
0)Al7=Al7+(LM+A.abV(A.abl((((B=M9)>-2147483648)?Math.abs(B):B)%1000,3,10),AaR));
if(BfD)Al7=Aif+Al7;}break;case 1:Al7=A.abk(M9/453.592,0,AaR);break;default:A.ab5(
"%s%s",AoJ,A._GetAutoObject(C.Device).MassUnit.toFixed());}return Al7;},Ayv:function(
HX){var A5D=HX.toFixed();var BhU=A5D.length;if((BhU>=14)&&(BhU<=15)){var AAq=this.
Aox(HX);var AzX=A._GetAutoObject(C.Converter).ACZ(AAq);A5D=(AzX+NJ)+A.abm(A._GetAutoObject(
C.Helper).QZ(HX,0,12),12,10);}return A5D;},Ann:function(Mk){switch(Mk){case 0:return A.
aaL(A.ach.ARj);case 1:return A.aaL(A.ach.AEf);case 2:return A.aaL(A.ach.AEj);default:{
A.ab5("%s%e",XC,Mk);return null;}}},A6h:function(BzJ){switch(BzJ){case 0:return A.
aaL(A.ach.Awd);case 1:return A.aaL(A.ach.AEb);case 2:return A.aaL(A.ach.ARc);default:
throw new Error(AoK);}},Aej:function(AJ5){switch(AJ5){case 0:case 14:return A.aaL(
A.ach.Akh);case 2:return A.aaL(A.ach.ArT);case 1:return A.aaL(A.ach.Ahr);case 3:
switch(A._GetAutoObject(C.Device).MassUnit){case 0:return A.aaL(A.ach.AEp);case 1:
return A.aaL(A.ach.AEq);default:throw new Error(AfZ+A._GetAutoObject(C.Device).MassUnit.
toFixed());}break;case 4:return A.aaL(A.ach.AQA);case 5:return A.aaL(A.ach.AQB);
case 6:return A.aaL(A.ach.AQG);case 7:return A.aaL(A.ach.APY);case 8:case 13:return A.
aaL(A.ach.AP5);case 9:return A.aaL(A.ach.ADO);case 10:return A.aaL(A.ach.AP4);case
12:return A.aaL(A.ach.AP6);case 11:return A.aaL(A.ach.AQM);default:throw new Error(
Adb+AJ5.toFixed());}},Biu:function(AzB){switch(AzB){case 0:return A.aaL(A.ach.ARb
);case 3:return A.aaL(A.ach.ArT);case 1:return A.aaL(A.ach.Ahr);case 2:return A.
_GetAutoObject(A.acj.DV).BeC();default:throw new Error(Adb+AzB.toFixed());}},Bi3:
function(AtZ){switch(AtZ){case 977:return AaB;case 978:return Vh;case 980:return Alz;
case 981:return AoL;case 982:return AoM;case 983:return AoN;case 984:return Af0;
case 985:return AlA;default:return A.aaR(A.acf.Unknown);}},Bjm:function(Adn){switch(
Adn){case 1:return 0x278A;case 2:return 0x278B;case 3:return 0x278C;case 4:return 0x278D;
case 5:return 0x278E;case 6:return 0x278F;case 7:return 0x2790;case 8:return 0x2791;
case 9:return 0x2792;case 10:return 0x2793;default:return 0x20;}},Brr:function(HX
){if(!HX)return-1;return(HX%100000000)|0;},Bj5:function(App,aFilter){var B;if(!aFilter
)return AoO;var ApU=AoP;var Aw=aFilter.APs();while(!!Aw){ApU=ApU+A._GetAutoObject(
C.Helper).A7T(App,Aw);Aw=aFilter.APx(Aw);if(!!Aw)ApU=ApU+Mh;}ApU=ApU+Pq;return ApU;
},A8y:function(Bdb){var Fw=0;switch(Bdb){case 14:Fw=2;break;case 13:Fw=4;break;case
6:Fw=36;break;case 25:Fw=17;break;case 11:Fw=9;break;case 17:Fw=11;break;case 0:
Fw=39;break;case 10:Fw=26;break;case 12:Fw=12;break;case 5:Fw=14;break;case 3:Fw=
15;break;case 1:Fw=10;break;case 8:Fw=16;break;case 18:Fw=18;break;case 4:Fw=20;
break;case 19:Fw=21;break;case 20:Fw=24;break;case 26:Fw=22;break;case 15:Fw=27;
break;case 21:Fw=28;break;case 22:Fw=29;break;case 23:Fw=30;break;case 9:Fw=31;break;
case 27:Fw=33;break;case 2:Fw=13;break;case 24:Fw=32;break;case 7:Fw=35;break;case
16:Fw=37;break;default:A.ab5("%s%e",AoQ,Bdb);}return Fw;},Bit:function(AzB){switch(
AzB){case 0:return 1;case 3:return 0;case 1:return 2;case 2:switch(A._GetAutoObject(
C.Device).MassUnit){case 0:return 3;case 1:return 4;default:throw new Error(AfZ+
A._GetAutoObject(C.Device).MassUnit.toFixed());}break;default:throw new Error(Adb+
AzB.toFixed());}},AjP:function(ApA){switch(ApA){case 0:switch(A._GetAutoObject(C.
Device).MassUnit){case 0:return A.aaL(A.ach.AQx);case 1:return A.aaL(A.ach.AQw);
default:throw new Error(AfZ+A._GetAutoObject(C.Device).MassUnit.toFixed());}break;
case 1:return A.aaL(A.ach.AQ$);case 9:return A.aaL(A.ach.AQt);case 4:return A.aaL(
A.ach.ARw);case 6:return A.aaL(A.ach.ARx);case 8:return A.aaL(A.ach.AQH);case 2:
return A.aaL(A.ach.ARB);case 3:return A.aaL(A.ach.ARv);case 7:return A.aaL(A.ach.
ARC);case 5:return A.aaL(A.ach.ARD);case 10:switch(A._GetAutoObject(C.Device).MassUnit
){case 0:return A.aaL(A.ach.ARK);case 1:return A.aaL(A.ach.ARJ);default:throw new
Error(AfZ+A._GetAutoObject(C.Device).MassUnit.toFixed());}break;case 11:return A.
aaL(A.ach.AQN);case 12:return A.aaL(A.ach.ARd);case 16:return A.aaL(A.ach.ARe);case
19:case 13:case 14:case 18:case 15:case 17:return A.aaL(A.aci.T$);default:throw new
Error(RG+ApA.toFixed());}},AOf:function(AtZ){switch(AtZ){case 40:return 1;case 56:
return 3;case 70:return 2;case 100:return 4;case 124:return 5;case 156:return 7;
case 158:return 36;case 191:return 17;case 196:return 8;case 203:return 9;case 208:
return 11;case 233:return 12;case 246:return 14;case 250:return 15;case 276:return 10;
case 300:return 16;case 348:return 18;case 372:return 19;case 380:return 20;case
392:return 21;case 428:return 24;case 440:return 22;case 442:return 23;case 470:
return 25;case 528:return 26;case 578:return 27;case 616:return 28;case 620:return 29;
case 642:return 30;case 643:return 31;case 703:return 34;case 705:return 33;case
724:return 13;case 752:return 32;case 756:return 6;case 792:return 35;case 804:return 37;
case 826:return 38;case 840:return 39;default:return 0;}},Tm:function(HX){var AAq=
this.Aox(HX);return this.AOf(AAq);},Aox:function(HX){return A._GetAutoObject(C.Helper
).QZ(HX,12,3)|0;},Bbh:function(Apu,Er){if(Apu<A._GetAutoObject(C.Helper).ADK(Er)
)return 1;else if(Apu<A._GetAutoObject(C.Helper).ADJ(Er))return 2;else return 3;
},ADw:function(Bzm){switch(Bzm){case 1:return 1;case 2:return 2;case 3:return 3;
case 4:return 4;case 5:return 5;case 6:return 6;case 7:return 7;case 8:return 8;
case 9:return 9;case 10:return 10;case 11:return 11;case 12:return 12;case 13:return 13;
case 14:return 14;case 15:return 15;case 16:return 16;default:return 0;}},AV9:function(
A8,AJX,AJY){if(AJX===AJY)return A8;if(!AJX&&(AJY===1)){var result=((A8*9)/5)+32;
return result;}if((AJX===1)&&!AJY){var result=((A8-32)*5)/9;return result;}throw new
Error(((AlB+AJX.toFixed())+AoR)+AJY.toFixed());},A7D:function(Ed){switch(Ed){case
0:return AoS;case 1:return A.jV;case 2:return Af1;case 3:return AoT;case 4:return A.
aaR(A.acf.Contains);case 5:return AaC;default:{A.ab5("%s%e",Aig,Ed);return A.jV;
}}},A6G:function(Adl){return this.Nl.AeG(Adl);},BkN:function(Adl){return this.Nl.
Am9(Adl);},BiL:function(AtY){var AAX=0;switch(AtY){case 0:AAX=1;break;case 1:AAX=
2;break;case 2:AAX=3;break;case 3:AAX=4;break;default:A.ab5("%s%e",HD,AtY);}return AAX;
},AjL:function(A1O,Er){if(A1O>=A._GetAutoObject(C.Helper).A7O(Er))return 3;else if(
A1O>=A._GetAutoObject(C.Helper).ADx(Er))return 2;else if(A1O<A._GetAutoObject(C.
Device).Ac6)return 0;else return 1;},Ag_:function(Fw){var BG=-1;switch(Fw){case 0:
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
throw new Error(Af2+Fw.toFixed());}return BG;},BaY:function(HX){return A._GetAutoObject(
C.Helper).QZ(HX,8,2)|0;},AWn:function(HX){var BBp=this.BaY(HX);return this.ADw(BBp
);},AMK:function(Ek){var RN=19;switch(Ek){case 0:break;case 4:RN=7;break;case 32:
case 2048:RN=9;break;case 4096:RN=11;break;case 32768:RN=14;break;case 524288:RN=
18;break;case 65536:RN=15;break;case 128:RN=17;break;case 16:RN=1;break;case 16384:
RN=12;break;case 1024:RN=8;break;case 2:RN=3;break;case 131072:RN=16;break;case 1:
RN=2;break;case 8:RN=5;break;case 256:RN=10;break;default:throw new Error(Aih+Ek.
toFixed());}return RN;},BaX:function(HX){return A._GetAutoObject(C.Helper).QZ(HX
,10,2)|0;},Bi4:function(Fw){var BG=this.Ag_(Fw);return this.ACZ(BG);},Acj:function(
Mo){var A30=Mo.toFixed();var Bfw=A30.length;if((Bfw>=14)&&(Bfw<=15)){var IJ=this.
Tm(Mo);var Aul;switch(IJ){case 1:Aul=9;break;case 10:if(!A._GetAutoObject(C.Helper
).QZ(Mo,10,2))Aul=10;else Aul=12;break;default:Aul=12;}var AzX=A._GetAutoObject(
C.Converter).Bi4(IJ);A30=(AzX+NJ)+A.abm(A._GetAutoObject(C.Helper).QZ(Mo,0,Aul),
Aul,10);}return A30;},Bru:function(HX){var BG=this.Aox(HX);return this.ACZ(BG);}
,_Init:function(aArg){C.Nl._Init.call(this.Nl={I:this},0);this.__proto__=C.ConverterClass;
A.h7++;},_Done:function(){this.__proto__=null;this.Nl._Done();A.h7--;},_ReInit:function(
){this.Nl._ReInit();},_Mark:function(D){var B;if((B=this.Nl)._cycle!=D)B._Mark(B.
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
,IsRegistered:false,IsControl:false,IsAlarm:false,EP:function(Ad,AH){var HJ=C.Row.
EP.call(this,Ad,AH);if(HJ&&!!AH){this.OnSetId(AH.CH(Ad,0));this.S5(AH.CH(Ad,1));
this.Acs(AH.CH(Ad,2));this.An7(AH.CH(Ad,3));this.Rl(AH.Hy(Ad,4));this.J7(AH.APu(
Ad,7));this.AkS(AH.Bkl(Ad,6));this.EG(AH.Ano(Ad,14));this.ND(AH.K2(Ad,22));this.
NB(AH.K2(Ad,26));this.AxU(AH.Jf(Ad,13));this.Afn(AH.H_(Ad,8));this.AxL(AH.Hy(Ad,
15));this.AUz(AH.Hy(Ad,31));this.Afs(AH.A73(Ad,5));this.AT8(AH.Jf(Ad,17));this.UN(
AH.H_(Ad,11));this.AUy(AH.Hy(Ad,16));this.AUB(AH.Hy(Ad,30));this.Ak0(AH.H_(Ad,9)
);this.Afq(AH.H_(Ad,12));this.AUA(AH.Hy(Ad,20));this.AxN(AH.Hy(Ad,21));this.Afp(
AH.H_(Ad,10));this.Axp(AH.H_(Ad,27));this.AFX(AH.ADF(Ad,18));this.AGp(AH.Hy(Ad,19
));this.Axk(AH.ADF(Ad,23));this.AxM(AH.Hy(Ad,24));this.AT0(AH.CH(Ad,25));this.Axb(
AH.Hy(Ad,28));this.Axq(AH.CH(Ad,29));this.AsA(AH.H_(Ad,38));this.Oh(AH.Bkm(Ad,32
));this.AkU(AH.Bkr(Ad,33));this.An9(AH.K2(Ad,35));this.NE(AH.APC(Ad,34));this.O7(
AH.H_(Ad,37));this.AGe(AH.BkA(Ad,36));}return HJ;},Cj:function(AH){var HJ=C.Row.
Cj.call(this,AH);if(HJ&&!!AH){var Jy=AH.OT();if(Jy<=0)A.ab5("%s",Tv);else{var AAB=
this.Any();if(AAB)this.CN=AH.Y1();else AH.Hr(this.CN,0,this.Id);AH.Hr(this.CN,1,
this.VisualId);AH.Hr(this.CN,2,this.GroupId);AH.Hr(this.CN,3,this.LocationId);AH.
AcN(this.CN,4,this.DateOfBirth);AH.Bqh(this.CN,7,this.Gender);AH.Bqd(this.CN,6,this.
BirthType);AH.Bqb(this.CN,14,this.AnimalType);AH.UW(this.CN,22,this.TransponderId
);AH.UW(this.CN,26,this.NaisId);AH.Alg(this.CN,13,this.WorstAssessment);AH.Op(this.
CN,8,this.IsAlarm);AH.AcN(this.CN,15,this.TimestampAlarm);AH.Op(this.CN,11,this.
IsFever);AH.AcN(this.CN,16,this.TimestampExpirationFeverAlarm);AH.Op(this.CN,9,this.
IsControl);AH.Op(this.CN,12,this.IsWatch);AH.AcN(this.CN,20,this.TimestampLastControl
);AH.AcN(this.CN,21,this.TimestampLastWatch);AH.Op(this.CN,10,this.IsRegistered);
AH.Op(this.CN,27,this.IsPerished);AH.AcN(this.CN,28,this.DateOfLastCalving);AH.Hr(
this.CN,29,this.LactationNumber);AH.Op(this.CN,38,this.IsDry);AH.Bqf(this.CN,32,
this.Breed);AH.Bqg(this.CN,33,this.EaseOfDelivery);AH.UW(this.CN,35,this.NaisIdMother
);AH.Bqm(this.CN,34,this.WhereAbouts);AH.Op(this.CN,37,this.IsRegistrationNoticePending
);AH.Bql(this.CN,36,this.ReasonOfLeaving);HJ=AH.OV(Jy);if(AAB)this.OnSetId(AH.AbS(
));}}return HJ;},Gu:function(){C.Row.Gu.call(this);this.OnSetId(-1);this.Afp(true
);},E9:function(){C.Row.E9.call(this);this.OnSetId(0);this.S5(0);this.Acs(0);this.
An7(0);this.Rl(0);this.J7(A._GetAutoObject(C.Device).Gender);this.AkS(0);this.EG(
A._GetAutoObject(C.Device).AnimalType);this.ND(0);this.NB(0);this.AxU(0);this.Afn(
false);this.AxL(0);this.AUz(0);this.Afs(0);this.AT8(0);this.UN(false);this.AUB(0
);this.AUy(0);this.Ak0(false);this.Afq(false);this.AUA(0);this.AxN(0);this.Afp(false
);this.Axp(false);this.AFX(0);this.AGp(0);this.Axk(0);this.AxM(0);this.AT0(-1);this.
Axb(0);this.Axq(0);this.AsA(false);this.Oh(0);this.AkU(0);this.An9(0);this.NE(0);
this.O7(false);this.AGe(0);},OnSetId:function(E){if(this.Id===E)return;this.Id=E;
A.abo([this,this.Rj,this.OnSetId],0);},S5:function(E){if(this.VisualId===E)return;
this.VisualId=E;A.abo([this,this.Asj,this.S5],0);},Acs:function(E){if(this.GroupId===
E)return;this.GroupId=E;A.abo([this,this.Bml,this.Acs],0);},Rl:function(E){if(this.
DateOfBirth===E)return;this.DateOfBirth=E;A.abo([this,this.AwL,this.Rl],0);},J7:
function(E){if(this.Gender===E)return;this.Gender=E;A.abo([this,this.WZ,this.J7]
,0);},AkS:function(E){if(this.BirthType===E)return;this.BirthType=E;A.abo([this,
this.ATg,this.AkS],0);},An7:function(E){if(this.LocationId===E)return;this.LocationId=
E;A.abo([this,this.A90,this.An7],0);},Afs:function(E){if(this.LastTemperature===
E)return;this.LastTemperature=E;A.abo([this,this.A9Z,this.Afs],0);},Afn:function(
E){if(this.IsAlarm===E)return;this.IsAlarm=E;A.abo([this,this.A9R,this.Afn],0);}
,Ak0:function(E){if(this.IsControl===E)return;this.IsControl=E;A.abo([this,this.
Bmo,this.Ak0],0);},Afp:function(E){if(this.IsRegistered===E)return;this.IsRegistered=
E;A.abo([this,this.Bmr,this.Afp],0);},Afq:function(E){if(this.IsWatch===E)return;
this.IsWatch=E;A.abo([this,this.A9V,this.Afq],0);},AxU:function(E){if(this.WorstAssessment===
E)return;this.WorstAssessment=E;A.abo([this,this.A_B,this.AxU],0);},UN:function(
E){if(this.IsFever===E)return;this.IsFever=E;A.abo([this,this.A9S,this.UN],0);},
AUA:function(E){if(this.TimestampLastControl===E)return;this.TimestampLastControl=
E;A.abo([this,this.BmR,this.AUA],0);},AxN:function(E){if(this.TimestampLastWatch===
E)return;this.TimestampLastWatch=E;A.abo([this,this.BmT,this.AxN],0);},AT8:function(
E){if(this.LastRatingTemperature===E)return;this.LastRatingTemperature=E;A.abo([
this,this.Bmt,this.AT8],0);},AUy:function(E){if(this.TimestampExpirationFeverAlarm===
E)return;this.TimestampExpirationFeverAlarm=E;A.abo([this,this.BmP,this.AUy],0);
},AxL:function(E){if(this.TimestampAlarm===E)return;this.TimestampAlarm=E;A.abo([
this,this.BmO,this.AxL],0);},EG:function(E){if(this.AnimalType===E)return;this.AnimalType=
E;A.abo([this,this.Qc,this.EG],0);},AFX:function(E){if(this.LastBodyWeight===E)return;
this.LastBodyWeight=E;A.abo([this,this.A9Y,this.AFX],0);},AGp:function(E){if(this.
TimestampLastWeighing===E)return;this.TimestampLastWeighing=E;A.abo([this,this.A_n
,this.AGp],0);},ND:function(E){if(this.TransponderId===E)return;this.TransponderId=
E;A.abo([this,this.AnY,this.ND],0);},R8:function(){return A._GetAutoObject(C.Helper
).Mr(this.DateOfBirth,A._GetAutoObject(C.Helper).Dq());},Axk:function(E){if(this.
FirstBodyWeight===E)return;this.FirstBodyWeight=E;A.abo([this,this.ATm,this.Axk]
,0);},AxM:function(E){if(this.TimestampFirstWeighing===E)return;this.TimestampFirstWeighing=
E;A.abo([this,this.ATE,this.AxM],0);},ArY:function(){var Px=A._NewObject(A.Core.
Bp,0);Px.Initialize(this.DateOfBirth);var A3b=A._NewObject(A.Core.Bp,0);A3b.Initialize(
this.TimestampFirstWeighing);if(((Px.Year===A3b.Year)&&(Px.Aco()===A3b.Aco()))&&(
this.FirstBodyWeight>0))return true;else return false;},Aie:function(AJQ){var Aa1;
var Au8;if(this.TimestampLastWeighing>0){Au8=this.TimestampLastWeighing;Aa1=this.
LastBodyWeight;}else{Au8=this.DateOfBirth;Aa1=A._GetAutoObject(C.Helper).AbR(this.
AnimalType);}return A._GetAutoObject(C.Helper).Aie(Aa1,Au8,AJQ,this.AnimalType);
},AT0:function(E){if(this.FirstBodyWeightId===E)return;this.FirstBodyWeightId=E;
A.abo([this,this.Bmk,this.AT0],0);},Aom:function(Bdz){this.Afn(Bdz);if(Bdz){if(!
this.TimestampAlarm)this.AxL(A._GetAutoObject(C.Helper).Dq());}else this.AxL(0);
},NB:function(E){if(this.NaisId===E)return;this.NaisId=E;A.abo([this,this.AnW,this.
NB],0);},AHc:function(Bdv){this.Afq(Bdv);if(Bdv){if(!this.TimestampLastWatch)this.
AxN(A._GetAutoObject(C.Helper).Dq());}else this.AxN(0);},Axb:function(E){if(this.
DateOfLastCalving===E)return;this.DateOfLastCalving=E;A.abo([this,this.Bma,this.
Axb],0);},Axq:function(E){if(this.LactationNumber===E)return;this.LactationNumber=
E;A.abo([this,this.Bms,this.Axq],0);},Axp:function(E){if(this.IsPerished===E)return;
this.IsPerished=E;A.abo([this,this.Bmq,this.Axp],0);},AUB:function(E){if(this.TimestampLastTemperature===
E)return;this.TimestampLastTemperature=E;A.abo([this,this.BmS,this.AUB],0);},AUz:
function(E){if(this.TimestampLastAssessment===E)return;this.TimestampLastAssessment=
E;A.abo([this,this.BmQ,this.AUz],0);},Oh:function(E){if(this.Breed===E)return;this.
Breed=E;A.abo([this,this.AwJ,this.Oh],0);},AkU:function(E){if(this.EaseOfDelivery===
E)return;this.EaseOfDelivery=E;A.abo([this,this.ATl,this.AkU],0);},NE:function(E
){if(this.WhereAbouts===E)return;this.WhereAbouts=E;A.abo([this,this.AwY,this.NE
],0);},An9:function(E){if(this.NaisIdMother===E)return;this.NaisIdMother=E;A.abo([
this,this.ATt,this.An9],0);},AGe:function(E){if(this.ReasonOfLeaving===E)return;
this.ReasonOfLeaving=E;A.abo([this,this.BmE,this.AGe],0);},O7:function(E){if(this.
IsRegistrationNoticePending===E)return;this.IsRegistrationNoticePending=E;A.abo([
this,this.AwS,this.O7],0);},AsA:function(E){if(this.IsDry===E)return;this.IsDry=
E;A.abo([this,this.Bmp,this.AsA],0);},Rj:function(){return this.Id;},Asj:function(
){return this.VisualId;},Bml:function(){return this.GroupId;},AwL:function(){return this.
DateOfBirth;},WZ:function(){return this.Gender;},ATg:function(){return this.BirthType;
},A90:function(){return this.LocationId;},A9Z:function(){return this.LastTemperature;
},A9R:function(){return this.IsAlarm;},Bmo:function(){return this.IsControl;},Bmr:
function(){return this.IsRegistered;},A9V:function(){return this.IsWatch;},A_B:function(
){return this.WorstAssessment;},A9S:function(){return this.IsFever;},BmR:function(
){return this.TimestampLastControl;},BmT:function(){return this.TimestampLastWatch;
},Bmt:function(){return this.LastRatingTemperature;},BmP:function(){return this.
TimestampExpirationFeverAlarm;},BmO:function(){return this.TimestampAlarm;},Qc:function(
){return this.AnimalType;},A9Y:function(){return this.LastBodyWeight;},A_n:function(
){return this.TimestampLastWeighing;},AnY:function(){return this.TransponderId;}
,ATm:function(){return this.FirstBodyWeight;},ATE:function(){return this.TimestampFirstWeighing;
},Bmk:function(){return this.FirstBodyWeightId;},AnW:function(){return this.NaisId;
},Bma:function(){return this.DateOfLastCalving;},Bms:function(){return this.LactationNumber;
},Bmq:function(){return this.IsPerished;},BmS:function(){return this.TimestampLastTemperature;
},BmQ:function(){return this.TimestampLastAssessment;},AwJ:function(){return this.
Breed;},ATl:function(){return this.EaseOfDelivery;},AwY:function(){return this.WhereAbouts;
},ATt:function(){return this.NaisIdMother;},BmE:function(){return this.ReasonOfLeaving;
},AwS:function(){return this.IsRegistrationNoticePending;},Bmp:function(){return this.
IsDry;},_Init:function(aArg){C.Row._Init.call(this,aArg);this.__proto__=C.Animal;
this.TableId=0;},_className:"Device::Animal"};C.Row={CN:-1,TableId:2,EP:function(
Ad,AH){if(!AH){A.ab5("%s",(Aii+this.CN.toFixed())+Aij);return false;}else if(AH.
Id!==this.TableId)throw new Error(Aik);else if((Ad<0)||(Ad>=AH.B8())){A.ab5("%s"
,(((Ail+this.CN.toFixed())+AlC)+AH.B8().toFixed())+Af3);return false;}this.CN=Ad;
return true;},Cj:function(AH){if(!AH){A.ab5("%s",(Aii+this.CN.toFixed())+Aij);return false;
}else if(AH.Id!==this.TableId)throw new Error(Aik);else if(this.Any()&&AH.Lr()){
A.ab5("%s",AoU+AH.HP().toFixed());return false;}else if(!this.Any()&&((this.CN<0
)||(this.CN>=AH.B8()))){A.ab5("%s",(((Ail+this.CN.toFixed())+AlC)+AH.B8().toFixed(
))+Af3);return false;}return true;},Gu:function(){this.E9();this.CN=-1;},Any:function(
){return this.CN===-1;},E9:function(){this.CN=-2;},ArE:function(){return this.CN
!==-2;},A_b:function(){return this.CN;},A$B:function(E){this.CN=E;},_Init:function(
aArg){this.__proto__=C.Row;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::Row"};C.Rating={
Temperature:0,Id:0,AnimalId:0,Timestamp:0,BodyWeight:0,RatingTemperature:0,Faeces:
0,Respiratory:0,Appearance:0,Feed:0,EP:function(Ad,AH){var HJ=C.Row.EP.call(this
,Ad,AH);if(HJ&&!!AH){this.OnSetId(AH.CH(Ad,0));this.OnSetAnimalId(AH.CH(Ad,1));this.
OnSetTimestamp(AH.Hy(Ad,6));this.OnSetFeed(AH.Jf(Ad,2));this.OnSetAppearance(AH.
Jf(Ad,3));this.OnSetRespiratory(AH.Jf(Ad,4));this.OnSetFaeces(AH.Jf(Ad,5));this.
OnSetTemperature(AH.A73(Ad,7));this.OnSetBodyWeight(AH.ADF(Ad,8));this.OnSetRatingTemperature(
AH.Jf(Ad,9));}return HJ;},Cj:function(AH){if(this.K&&this.K.Cj)return this.K.Cj.
apply(this,arguments);else return C.Rating.BbW.apply(this,arguments);},BbW:function(
AH){var HJ=C.Row.Cj.call(this,AH);if((HJ&&!!AH)&&(AH.Id===1)){var Jy=AH.OT();if(
Jy<=0)A.ab5("%s",Tv);else{var AAB=this.Any();if(AAB)this.CN=AH.Y1();else AH.Hr(this.
CN,0,this.Id);AH.Hr(this.CN,1,this.AnimalId);AH.AcN(this.CN,6,this.Timestamp);AH.
Alg(this.CN,2,this.Feed);AH.Alg(this.CN,3,this.Appearance);AH.Alg(this.CN,4,this.
Respiratory);AH.Alg(this.CN,5,this.Faeces);AH.Bax(this.CN,7,this.Temperature);AH.
AVz(this.CN,8,this.BodyWeight);AH.Alg(this.CN,9,this.RatingTemperature);AH.OV(Jy
);if(AAB)this.OnSetId(AH.AbS());var RP=A._GetAutoObject(C.Device).Am;var Ad=A._GetAutoObject(
C.Device).Am.L9(0,this.AnimalId);if(Ad>=0){var Cz=A._NewObject(C.Animal,0);Cz.EP(
Ad,RP);if(this.Temperature>0)Cz.UN(A._GetAutoObject(C.Helper).A8s(this));if((this.
Temperature>0)&&A._GetAutoObject(C.Helper).AGV(this)){var OD=A._GetAutoObject(C.
Helper).ARY(this);Cz.Ak0(OD);Cz.Aom(OD);}else if(this.Temperature>0){var OD=(A._GetAutoObject(
C.Helper).ARY(this)||(Cz.WorstAssessment===2))||(Cz.WorstAssessment===1);Cz.Ak0(
OD);Cz.Aom(OD);}else{var OD=A._GetAutoObject(C.Helper).ARY(this)||Cz.IsFever;Cz.
Ak0(OD);Cz.Aom(OD);}Cz.Cj(RP);}}}return HJ;},Gu:function(){C.Row.Gu.call(this);this.
OnSetTimestamp(A._GetAutoObject(C.Helper).Dq());this.OnSetId(-1);},E9:function(){
C.Row.E9.call(this);this.OnSetTimestamp(0);this.OnSetId(0);this.OnSetAnimalId(0);
this.OnSetFeed(0);this.OnSetAppearance(0);this.OnSetRespiratory(0);this.OnSetFaeces(
0);this.OnSetTemperature(0);this.OnSetBodyWeight(0);this.OnSetRatingTemperature(
0);},OnSetTemperature:function(E){if(this.Temperature===E)return;this.Temperature=
E;A.abo([this,this.BmN,this.OnSetTemperature],0);},OnSetId:function(E){if(this.Id===
E)return;this.Id=E;A.abo([this,this.Rj,this.OnSetId],0);},OnSetAnimalId:function(
E){if(this.AnimalId===E)return;this.AnimalId=E;A.abo([this,this.Bl0,this.OnSetAnimalId
],0);},OnSetFeed:function(E){if(this.Feed===E)return;this.Feed=E;A.abo([this,this.
Bmh,this.OnSetFeed],0);},OnSetAppearance:function(E){if(this.Appearance===E)return;
this.Appearance=E;A.abo([this,this.Bl1,this.OnSetAppearance],0);},OnSetRespiratory:
function(E){if(this.Respiratory===E)return;this.Respiratory=E;A.abo([this,this.BmF
,this.OnSetRespiratory],0);},OnSetFaeces:function(E){if(this.Faeces===E)return;this.
Faeces=E;A.abo([this,this.Bmf,this.OnSetFaeces],0);},OnSetTimestamp:function(E){
if(this.Timestamp===E)return;this.Timestamp=E;A.abo([this,this.A_m,this.OnSetTimestamp
],0);},Bqc:function(NN,A8){switch(NN){case 2:this.OnSetAppearance(A8);break;case
1:this.OnSetFeed(A8);break;case 4:this.OnSetFaeces(A8);break;case 3:this.OnSetRespiratory(
A8);break;default:;}},Bkj:function(NN){switch(NN){case 2:return this.Appearance;
case 1:return this.Feed;case 4:return this.Faeces;case 3:return this.Respiratory;
default:return 0;}},OnSetRatingTemperature:function(E){if(this.RatingTemperature===
E)return;this.RatingTemperature=E;A.abo([this,this.BmD,this.OnSetRatingTemperature
],0);},OnSetBodyWeight:function(E){if(this.BodyWeight===E)return;this.BodyWeight=
E;A.abo([this,this.Bl5,this.OnSetBodyWeight],0);},BmN:function(){return this.Temperature;
},Rj:function(){return this.Id;},Bl0:function(){return this.AnimalId;},Bmh:function(
){return this.Feed;},Bl1:function(){return this.Appearance;},BmF:function(){return this.
Respiratory;},Bmf:function(){return this.Faeces;},A_m:function(){return this.Timestamp;
},BmD:function(){return this.RatingTemperature;},Bl5:function(){return this.BodyWeight;
},_Init:function(aArg){C.Row._Init.call(this,aArg);this.__proto__=C.Rating;this.
TableId=1;var Kd=this._variants();if(Kd){this.K={};Kd._Init.call(this,aArg);}},_Done:
function(){if(this.K)this.K._Done.call(this);this.__proto__=C.Row;C.Row._Done.call(
this);},_ReInit:function(){C.Row._ReInit.call(this);if(this.K)this.K._ReInit.call(
this);},_Mark:function(D){C.Row._Mark.call(this,D);if(this.K)this.K._Mark(D);},_variants:
function(){return A.acq.Rating._variants();},K:null,_className:"Device::Rating"};
C.HelperClass={W$:null,Ah2:null,AVs:null,AVt:null,W:null,Av:null,KV:null,Td:null
,Aek:null,U2:null,U1:null,AeJ:null,AfV:null,AfU:null,AfT:null,AfW:null,Ag3:null,
AHr:0,Init:function(aArg){A.pe([this,this.AUV],this);},Ak2:function(E){this.W$=E;
A.abo([this,this.Ash,this.Ak2],0);},AGh:function(E){this.Ah2=E;A.abo([this,this.
A_c,this.AGh],0);},BCA:function(G){switch(A._GetAutoObject(C.Device).ScanState){
case 2:{var Au_=A._GetAutoObject(C.Device).Pa;if(!Au_)throw new Error(AoV);switch(
Au_.TransponderType){case 1:this.Ak2(Au_);break;case 2:this.AUp(Au_);break;case 3:
this.AGh(Au_);break;case 4:this.AUq(Au_);break;case 0:break;default:throw new Error(
AoW);}}break;case 4:A._GetAutoObject(C.Device).AV(11,true,A.jV,2000,null);break;
case 3:A._GetAutoObject(C.Device).AV(12,true,A.jV,2000,null);break;case 0:case 1:
break;default:throw new Error(AlD);}},Alc:function(){this.Ak2(null);this.AUp(null
);this.AGh(null);this.AUq(null);},AGm:function(E){if(this.K&&this.K.AGm)return this.
K.AGm.apply(this,arguments);else return C.HelperClass.BbU.apply(this,arguments);
},BbU:function(E){A.abo([this,this.Vl,this.Vo],0);A._GetAutoObject(C.Device).SetSystemTime(
E);},Vo:function(Ar){this.AGm(Ar);},Dq:function(){if(this.K&&this.K.Dq)return this.
K.Dq.apply(this,arguments);else return C.HelperClass.BbQ.apply(this,arguments);}
,BbQ:function(){var B;return((B=(this.Av.Bez()|0))<0)?B+0x100000000:B;},Vl:function(
){return this.Dq();},As7:function(){A._GetAutoObject(C.Device).Ta(-1);this.W.E9(
);A.we(this.W,0);},A8I:function(HX){if(!HX){A.ab5("%s%U",AoX,HX);return false;}var
Be=A._GetAutoObject(C.Device).Am.AeO(22,HX);return this.GW(Be);},Anp:function(App
,AJO){switch(App){case 0:{var ApT=AJO;switch(ApT){case 14:return A.aaR(A.acf.AfQ
);case 6:return NK;case 4:return A.aaR(A.acf.AeB);case 28:return AoY;case 7:return A.
aaR(A.acf.AfL);case 2:return A.aaR(A.acf.P);case 0:return A.aaR(A.acf.GS);case 37:
return A.aaR(A.acf.BpB);case 8:return A.aaR(A.acf.Alarm);case 9:return A.aaR(A.acf.
ACT);case 38:return A.aaR(A.acf.AOG);case 11:return A.aaR(A.acf.Fever);case 27:return AyH;
case 10:return A.aaR(A.acf.BpP);case 12:return A.aaR(A.acf.AsU);case 29:return A.
aaR(A.acf.ASg);case 18:return A.aaR(A.acf.Weighing);case 17:return AyI;case 5:return A.
aaR(A.acf.Temperature);case 3:return AWW;case 26:return A.aaR(A.acf.UE);case 35:
return A.aaR(A.acf.UE)+AWX;case 36:return AHY;case 15:return AHZ;case 24:return Af4;
case 20:return AoZ;case 30:return AWY;case 21:return AH0;case 19:return AlE;case
22:return A.aaR(A.acf.Transponder);case 1:return A.aaR(A.acf.GL);case 34:return A.
aaR(A.acf.Js);case 13:return AH1;case 31:return AH2;default:{A.ab5("%s",AWZ+ApT.
toFixed());return AH3+ApT.toFixed();}}}case 1:{var ApT=AJO;switch(ApT){case 1:return A.
aaR(A.acf.Animal);case 3:return A.aaR(A.acf.AGU);case 8:return A.aaR(A.acf.AfS);
case 5:return A.aaR(A.acf.AGW);case 2:return A.aaR(A.acf.Feed);case 4:return A.aaR(
A.acf.AGX);case 7:return A.aaR(A.acf.Temperature);case 6:return A.aaR(A.acf.Bp);
default:{A.ab5("%s",AW0+ApT.toFixed());return AH3+ApT.toFixed();}}}default:A.ab5(
"%s",(AW1+App.toFixed())+AaD);}return A.jV;},A7T:function(App,AI){var result=A.jV;
if(!!AI){result=this.Anp(App,AI.ED);result=((result+NJ)+A._GetAutoObject(C.Converter
).A7D(AI.Operator))+NJ;if(!!(C.Int32FilterCriterion.isPrototypeOf(AI)?AI:null))result=
result+(C.Int32FilterCriterion.isPrototypeOf(AI)?AI:null).A4.toFixed();else if(!
!(C.UInt32FilterCriterion.isPrototypeOf(AI)?AI:null))result=result+(C.UInt32FilterCriterion.
isPrototypeOf(AI)?AI:null).A4.toFixed();else if(!!(C.StringFilterCriterion.isPrototypeOf(
AI)?AI:null))result=result+(C.StringFilterCriterion.isPrototypeOf(AI)?AI:null).A4;
else if(!!(C.BoolFilterCriterion.isPrototypeOf(AI)?AI:null)){if((C.BoolFilterCriterion.
isPrototypeOf(AI)?AI:null).A4)result=this.Anp(App,AI.ED);else result=A.jV;}else if(
!!(C.GenderFilterCriterion.isPrototypeOf(AI)?AI:null)){var BAT=A._NewObject(C.GenderToString
,0);result=result+BAT.LJ((C.GenderFilterCriterion.isPrototypeOf(AI)?AI:null).A4);
}else if(!!(C.AnimalTypeFilterCriterion.isPrototypeOf(AI)?AI:null)){var BzL=A._NewObject(
C.AnimalTypeToString,0);result=result+BzL.LJ((C.AnimalTypeFilterCriterion.isPrototypeOf(
AI)?AI:null).A4);}else if(!!(C.AssessmentFilterCriterion.isPrototypeOf(AI)?AI:null
)){var BzO=A._NewObject(C.AssesmentToString,0);result=result+BzO.LJ((C.AssessmentFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);}else if(!!(C.UInt64FilterCriterion.isPrototypeOf(
AI)?AI:null))result=result+(C.UInt64FilterCriterion.isPrototypeOf(AI)?AI:null).A4.
toFixed();else if(!!(C.UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null)){
var Aw=(C.UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null);result=(((((result+
Aw.A4)+AW2)+Aw.OW.toFixed())+Mh)+Aw.ZF.toFixed())+Af3;}else if(!!(C.WhereAboutsFilterCriterion.
isPrototypeOf(AI)?AI:null)){var BEk=A._NewObject(C.WhereAboutsToString,0);result=
result+BEk.LJ((C.WhereAboutsFilterCriterion.isPrototypeOf(AI)?AI:null).A4);}else
A.ab5("%s",AW3);}return result;},M1:function(aString,Bdg,By0){var result=A.jV;var
Bg_=false;var index=0;var By2=Bdg.length;while(!Bg_){var A4X=aString.indexOf(Bdg
,index);if(A4X!==-1){result=(result+A.abW(aString,index,A4X-index))+By0;index=A4X+
By2;}else{var Bdm=aString.length;if(index<Bdm)result=result+A.ab2(aString,Bdm-index
);Bg_=true;}}return result;},AUp:function(E){this.AVs=E;A.abo([this,this.BmH,this.
AUp],0);},AUq:function(E){this.AVt=E;A.abo([this,this.BmI,this.AUq],0);},Be1:function(
){return((A._GetAutoObject(C.Device).ScanState===2)&&!!A._GetAutoObject(C.Device
).Pa)&&(A._GetAutoObject(C.Device).Pa.TransponderType===1);},Aa5:function(G){if(
!this.W.Any()&&!!this.W.Id)this.Bll(this.W.Id);},ADx:function(Er){return A._GetAutoObject(
C.Helper).U2.Get(Er);},A7O:function(Er){return A._GetAutoObject(C.Helper).U1.Get(
Er);},A7Z:function(){var O=0;var min=32767;while(O<A._GetAutoObject(C.Helper).U2.
M0){if(A._GetAutoObject(C.Helper).U2.Get(O)<min)min=A._GetAutoObject(C.Helper).U2.
Get(O);O=O+1;}return min;},AUV:function(G){A.zV([this,this.Aa5],A._GetAutoObject(
C.Device).Am,0);},ARY:function(D6){if(!D6)return false;var BkY=(((this.AAx(D6.Faeces
)||this.AAx(D6.Feed))||this.AAx(D6.Appearance))||this.AAx(D6.Respiratory))||this.
AAx(D6.RatingTemperature);return BkY||this.A8s(D6);},AAx:function(BcW){return(BcW===
2)||(BcW===1);},A8s:function(D6){return!!D6&&(D6.Temperature>A._GetAutoObject(C.
Helper).ADx(A._GetAutoObject(C.Helper).W.AnimalType));},GW:function(Mp){var A3P=
false;if(Mp>=0){if(Mp!==this.W.CN)A._GetAutoObject(C.Device).Ta(Mp);A3P=this.W.EP(
Mp,A._GetAutoObject(C.Device).Am);if(A3P)A.we(this.W,0);}else{A._GetAutoObject(C.
Device).Ta(-1);this.W.E9();A.we(this.W,0);}return A3P;},Ah$:function(Ait){var B;
return(((B=(this.Av.Bez()|0))<0)?B+0x100000000:B)-this.Ana(Ait);},Atl:function(){
var B;A.pe([B=this.KV,B.Aoq],this);},BDL:function(G){A._GetAutoObject(C.Device).
AV(16,false,AH4,0,null);A._GetAutoObject(C.Device).AV(5,true,A.jV,0,null);},Bph:
function(G){var At=(C.PopupContext.isPrototypeOf(G)?G:null);if(!!At&&(At.PopupState===
5))this.Atl();},Bo3:function(E){if(this.AHr===E)return;this.AHr=E;A._GetAutoObject(
C.Device).AV(16,true,this.AHr.toFixed(),0,[this,this.Bph]);},Mr:function(ByB,Bze
){var D$;var BhG=A._NewObject(A.Core.Aow,0);var GJ=A._NewObject(A.Core.Bp,0);var
Lg=A._NewObject(A.Core.Bp,0);GJ.Initialize(ByB);Lg.Initialize(Bze);D$=Lg.Bjl(GJ);
BhG.Initialize2(0,D$.AD8,D$.AEU,D$.AG7);if(GJ.J(BhG).GO===GJ.GO)return D$.Kv;else
return D$.Kv+1;},BDN:function(G){A._GetAutoObject(C.Device).UpdateMeasureState(3
);},ALN:function(G){var Biv=A._GetAutoObject(C.Helper).ADx(A._GetAutoObject(C.Helper
).W.AnimalType);var Bis=A._GetAutoObject(C.Helper).A7O(A._GetAutoObject(C.Helper
).W.AnimalType);var AgO=A.abz(Biv-100,Bis+100);this.Bea(AgO);},Ana:function(Ait){
return Ait*86400;},Aoz:function(IG){var B;if(!!IG&&(IG<(((B=Math.trunc(Math.pow(
10,A._GetAutoObject(C.Device).AF)))<0)?B+0x10000000000000000:B)))return-1;return A.
_GetAutoObject(C.Helper).QZ(IG,A._GetAutoObject(C.Device).AF&0xFF,A._GetAutoObject(
C.Device).A3&0xFF)|0;},AGV:function(D6){if(!D6)return false;return((!!D6.Faeces||
!!D6.Feed)||!!D6.Appearance)||!!D6.Respiratory;},Aie:function(A10,Bdo,AJQ,Er){var
B;var Aqv;if((A10<650000)&&(Bdo<this.Dq())){var BdL=this.Ag3.Av3(Er);var BdK=0;if(
BdL>=0)BdK=this.AfT.Get(BdL);Aqv=A10+(this.Mr(Bdo,this.Dq())*BdK);if(AJQ>0){var A2V=
this.Aqu(AJQ);Aqv=(Math.trunc(((((B=Aqv)<0)?B+0x10000000000000000:B)+Math.trunc(
A2V/2))/A2V)*A2V)|0;}if(Aqv>650000)Aqv=650000;}else Aqv=A10;return Aqv;},ADL:function(
D6){var AqT=A._GetAutoObject(C.Converter).Ael(D6.Faeces);if(AqT<A._GetAutoObject(
C.Converter).Ael(D6.Feed))AqT=A._GetAutoObject(C.Converter).Ael(D6.Feed);if(AqT<
A._GetAutoObject(C.Converter).Ael(D6.Appearance))AqT=A._GetAutoObject(C.Converter
).Ael(D6.Appearance);if(AqT<A._GetAutoObject(C.Converter).Ael(D6.Respiratory))AqT=
A._GetAutoObject(C.Converter).Ael(D6.Respiratory);return A._GetAutoObject(C.Converter
).Ba0(AqT);},Ax9:function(D6,NM){if(!!D6){D6.OnSetFaeces(NM);D6.OnSetFeed(NM);D6.
OnSetAppearance(NM);D6.OnSetRespiratory(NM);}},Bkh:function(AH,AJW,Adt,XJ,Af9){if(
!AH)throw new Error(AtC);var Bc=A._NewObject(C.Filter,0);var Aqi=AH.Filter;var Oy=
A._NewObject(C.Int32FilterCriterion,0);Oy.Operator=0;Oy.ED=1;Oy.A4=Adt;Bc.CR(Oy);
if(XJ>0){var OL=A._NewObject(C.UInt32FilterCriterion,0);OL.Operator=2;OL.ED=6;OL.
A4=XJ;Bc.CR(OL);}if(Af9>0){var OC=A._NewObject(C.UInt32FilterCriterion,0);OC.Operator=
3;OC.ED=6;OC.A4=Af9;Bc.CR(OC);}AH.Bk(Bc);var Mq=A._NewObject(C.Int32ArrayWrapper
,0);Mq.ZT(6);var O;for(O=0;O<Mq.M0;O=O+1)Mq.Set(O,0);var Vv;for(O=0;O<AH.B8();O=
O+1){Vv=AH.Jf(O,AJW);Mq.Set(Vv,Mq.Get(Vv)+1);}AH.Bk(Aqi);return Mq;},Aaa:function(
Ait){var B;var GJ=A._NewObject(A.Core.Bp,0);var BhF=A._NewObject(A.Core.Aow,0);GJ.
Initialize(A._GetAutoObject(C.Converter).Aib());BhF.Initialize2(Ait,0,0,0);GJ=GJ.
BqE(BhF);return((B=(GJ.J5()|0))<0)?B+0x100000000:B;},A7P:function(AH,Adt,Af9,XJ){
if(!AH)throw new Error(AtC);var Bc=A._NewObject(C.Filter,0);var Aqi=AH.Filter;var
Oy=A._NewObject(C.Int32FilterCriterion,0);Oy.Operator=0;Oy.ED=1;Oy.A4=Adt;Bc.CR(
Oy);if(XJ>0){var OL=A._NewObject(C.UInt32FilterCriterion,0);OL.Operator=2;OL.ED=
6;OL.A4=XJ;Bc.CR(OL);}if(Af9>0){var OC=A._NewObject(C.UInt32FilterCriterion,0);OC.
Operator=3;OC.ED=6;OC.A4=Af9;Bc.CR(OC);}AH.Bk(Bc);var Mq=A._NewObject(C.Int32ArrayWrapper
,0);Mq.ZT(6);var O;for(O=0;O<Mq.M0;O=O+1)Mq.Set(O,0);var ApI=A._NewObject(C.Rating
,0);var A2N;for(O=0;O<AH.B8();O=O+1){ApI.EP(O,AH);if(A._GetAutoObject(C.Helper).
AGV(ApI)){A2N=A._GetAutoObject(C.Helper).ADL(ApI);Mq.Set(A2N,Mq.Get(A2N)+1);}}AH.
Bk(Aqi);return Mq;},A3m:function(AH,Adt,BAl){if(!AH)throw new Error(AtC);var Bc=
A._NewObject(C.Filter,0);var Aqi=AH.Filter;var Oy=A._NewObject(C.Int32FilterCriterion
,0);Oy.Operator=0;Oy.ED=1;Oy.A4=Adt;Bc.CR(Oy);var XJ=A._GetAutoObject(C.Converter
).Aib()+A._GetAutoObject(C.Helper).Ana(BAl);var Af9=XJ+A._GetAutoObject(C.Helper
).Ana(1);var OL=A._NewObject(C.UInt32FilterCriterion,0);OL.Operator=2;OL.ED=6;OL.
A4=XJ;Bc.CR(OL);var OC=A._NewObject(C.UInt32FilterCriterion,0);OC.Operator=3;OC.
ED=6;OC.A4=Af9;Bc.CR(OC);AH.Bk(Bc);var ApI=A._NewObject(C.Rating,0);var Vv;var L6=
0;var O;for(O=0;O<AH.B8();O=O+1){ApI.EP(O,AH);if(A._GetAutoObject(C.Helper).AGV(
ApI)){Vv=A._GetAutoObject(C.Helper).ADL(ApI);if(A._GetAutoObject(C.Converter).Ael(
Vv)>A._GetAutoObject(C.Converter).Ael(L6))L6=Vv;}}AH.Bk(Aqi);return L6;},Anx:function(
){if((A._GetAutoObject(C.Device).WeightRecordingScope===2)||(A._GetAutoObject(C.
Device).WeightRecordingScope===1))return true;else return false;},A8v:function(){
if((A._GetAutoObject(C.Device).WeightRecordingScope===2)||!A._GetAutoObject(C.Device
).WeightRecordingScope)return true;else return false;},Bki:function(AH,AJW,Adt,XJ
,Af9){if(!AH)throw new Error(AtC);var Bc=A._NewObject(C.Filter,0);var Aqi=AH.Filter;
var Oy=A._NewObject(C.Int32FilterCriterion,0);Oy.Operator=0;Oy.ED=1;Oy.A4=Adt;Bc.
CR(Oy);if(XJ>0){var OL=A._NewObject(C.UInt32FilterCriterion,0);OL.Operator=2;OL.
ED=6;OL.A4=XJ;Bc.CR(OL);}if(Af9>0){var OC=A._NewObject(C.UInt32FilterCriterion,0
);OC.Operator=3;OC.ED=6;OC.A4=Af9;Bc.CR(OC);}AH.Bk(Bc);var Mq=A._NewObject(C.Int32ArrayWrapper
,0);Mq.ZT(6);var O;for(O=0;O<Mq.M0;O=O+1)Mq.Set(O,0);if(AH.B8()>0){var Vv=AH.Jf(
0,AJW);var AqA=AH.Hy(O,6);var Ac=A._NewObject(A.Core.Bp,0);Ac.Initialize(AqA);var
AqS=Vv;var AKP=A._NewObject(A.Core.Bp,0);AKP.Initialize(Ac.J5());for(O=1;O<AH.B8(
);O=O+1){Vv=AH.Jf(O,AJW);AqA=AH.Hy(O,6);Ac.Initialize(AqA);if((Ac.Aco()!==AKP.Aco(
))||(Ac.Year!==AKP.Year)){Mq.Set(AqS,Mq.Get(AqS)+1);AKP.Initialize(Ac.J5());AqS=
Vv;}else if(!!Vv&&(Vv<AqS))AqS=Vv;}Mq.Set(AqS,Mq.Get(AqS)+1);}AH.Bk(Aqi);return Mq;
},Aq7:function(Mj){var B;var GJ=A._NewObject(A.Core.Bp,0);GJ.Initialize(Mj);GJ.An5(
0);GJ.An8(0);GJ.An$(0);return((B=(GJ.J5()|0))<0)?B+0x100000000:B;},AOT:function(
Mj){var B;Mj=Mj+86400;var GJ=A._NewObject(A.Core.Bp,0);GJ.Initialize(Mj);GJ.An5(
0);GJ.An8(0);GJ.An$(0);return((B=(GJ.J5()|0))<0)?B+0x100000000:B;},Bkk:function(
BDJ,BAx,AmK,Al8){var Bd6=A._GetAutoObject(C.Helper).Mr(BDJ,BAx);if(Bd6>0)return((
Al8-AmK)/Bd6)|0;return 0;},Brj:function(ByC,Bzf){var GJ=A._NewObject(A.Core.Bp,0
);var Lg=A._NewObject(A.Core.Bp,0);GJ.Initialize(ByC);Lg.Initialize(Bzf);return(
GJ.Year===Lg.Year)&&(GJ.Aco()===Lg.Aco());},A7V:function(){var Bc=A._GetAutoObject(
C.Helper).L_();var Bfe=A._NewObject(C.UInt32FilterCriterion,0);var Bzo=A._GetAutoObject(
C.Helper).Aaa(A._GetAutoObject(C.Device).Arx)-1;Bfe.Initialize(28,2,Bzo,true);Bc.
CR(Bfe);var Vr=A._NewObject(C.AnimalTypeFilterCriterion,0);Vr.Initialize(14,0,1,
true);Bc.CR(Vr);if(A._GetAutoObject(C.Device).Ary){var AAN=A._NewObject(C.UInt32FilterCriterion
,0);var A3J=A._GetAutoObject(C.Helper).Dq()-21600;AAN.Initialize(30,3,A3J,true);
Bc.CR(AAN);}return Bc;},BpW:function(){var Jy=A._GetAutoObject(C.Device).Am.OT();
if(Jy<=0)A.ab5("%s",Tv);else{A._GetAutoObject(C.Device).Am.E9();A._GetAutoObject(
C.Device).Am.OV(Jy);}Jy=A._GetAutoObject(C.Device).AgV.OT();if(Jy<=0)A.ab5("%s",
Tv);else{A._GetAutoObject(C.Device).AgV.E9();A._GetAutoObject(C.Device).AgV.OV(Jy
);}Jy=A._GetAutoObject(C.Device).Bt.OT();if(Jy<=0)A.ab5("%s",Tv);else{A._GetAutoObject(
C.Device).Bt.E9();A._GetAutoObject(C.Device).Bt.OV(Jy);}Jy=A._GetAutoObject(C.Device
).PN.OT();if(Jy<=0)A.ab5("%s",Tv);else{A._GetAutoObject(C.Device).PN.E9();A._GetAutoObject(
C.Device).PN.OV(Jy);}},Bll:function(Adt){var Be=A._GetAutoObject(C.Device).Am.L9(
0,Adt);return this.GW(Be);},AR6:function(HX){var AiX=A._GetAutoObject(C.Device).
Am.AeH(22,HX);return AiX;},ADC:function(){var Bc=A._GetAutoObject(C.Helper).L_();
var AjA=A._NewObject(C.UInt64FilterCriterion,0);AjA.Initialize(22,0,0,true);Bc.CR(
AjA);return Bc;},APr:function(ApA,BAu,Qy){var AaN=-1;switch(ApA){case 2:AaN=30;break;
case 3:AaN=31;break;case 10:AaN=19;break;default:A.ab5("%s%e",RG,ApA);}if(AaN<0)
return null;var AdG=A._NewObject(C.UInt32FilterCriterion,0);AdG.Initialize(AaN,3
,A._GetAutoObject(C.Helper).Dq()-BAu,Qy);return AdG;},BpS:function(aFilter){var AI=
aFilter.DH(30,3);if(!!AI)aFilter.MZ(AI);AI=aFilter.DH(31,3);if(!!AI)aFilter.MZ(AI
);AI=aFilter.DH(19,3);if(!!AI)aFilter.MZ(AI);},A2E:function(Agg,Azp,AH){if(AH.Lr(
))return 5;if(Agg.VisualId<=0)switch(Azp){case 0:if(!Agg.NaisId)return 1;break;case
1:if(!Agg.TransponderId)return 1;break;case 3:case 2:case 5:case 4:return 1;default:
throw new Error(AH5+Azp.toFixed());}if((!Agg.NaisId&&!Agg.TransponderId)&&A._GetAutoObject(
C.Device).Am.Aj8(1,Agg.VisualId))return 2;if(!!Agg.NaisId&&A._GetAutoObject(C.Helper
).AR3(Agg.NaisId))return 3;if(!!Agg.TransponderId&&A._GetAutoObject(C.Helper).AR6(
Agg.TransponderId))return 4;return 0;},AqY:function(CW){CW.EG(A._GetAutoObject(C.
Device).AnimalType);CW.Oh(A._GetAutoObject(C.Device).Breed);CW.Rl(A._GetAutoObject(
C.Helper).Dq()-A._GetAutoObject(C.Helper).Ana(A._GetAutoObject(C.Device).Aec));CW.
J7(A._GetAutoObject(C.Device).Gender);CW.NE(A._GetAutoObject(C.Device).WhereAbouts
);CW.O7(A._GetAutoObject(C.Device).IsRegistrationNoticePending);},AM2:function(RI
,CW){var FO=0;switch(RI){case 0:FO=A._GetAutoObject(C.Helper).Aoz(CW.NaisId);break;
case 1:FO=A._GetAutoObject(C.Helper).Aoz(CW.TransponderId);break;case 3:FO=A._GetAutoObject(
C.Device).ArK;break;case 2:FO=A._GetAutoObject(C.Device).ArL;break;case 4:case 5:
FO=A._GetAutoObject(C.Device).Akg;break;default:throw new Error(AH6+RI.toFixed()
);}return FO;},Ba7:function(AlP,Mk,Bc1,Bym,ByV){var B;var QL=null;var XV=null;switch(
AlP){case 0:{QL=[B=A._GetAutoObject(C.Device),B.ATs,B.A1k];XV=[B=A._GetAutoObject(
C.Device),B.AwV,B.Azj];}break;case 1:switch(Mk){case 1:{QL=[B=A._GetAutoObject(C.
Device),B.A94,B.Bcr];XV=[B=A._GetAutoObject(C.Device),B.AwT,B.Azh];}break;case 0:{
QL=[B=A._GetAutoObject(C.Device),B.A95,B.Bcs];XV=[B=A._GetAutoObject(C.Device),B.
AwU,B.Azi];}break;case 2:{QL=[B=A._GetAutoObject(C.Device),B.ATs,B.A1k];XV=[B=A.
_GetAutoObject(C.Device),B.AwV,B.Azj];}break;default:throw new Error(AyJ+Mk.toFixed(
));}break;default:throw new Error(AH7+AlP.toFixed());}if(!!QL&&!!XV){QL[2].call(
QL[0],Bc1);if(Bc1>0){if((XV[1].call(XV[0])>0)&&(Bym<ByV))QL[2].call(QL[0],QL[1].
call(QL[0])+XV[1].call(XV[0]));else if(XV[1].call(XV[0])<0)QL[2].call(QL[0],QL[1
].call(QL[0])+XV[1].call(XV[0]));}return QL[1].call(QL[0]);}return 0;},AWt:function(
CW,AlP,Byu){if(!CW||(Byu===true))return;switch(AlP){case 0:CW.NB(A._GetAutoObject(
C.Device).AwB);break;case 1:switch(CW.Gender){case 0:CW.NB(A._GetAutoObject(C.Device
).AEX);break;case 1:CW.NB(A._GetAutoObject(C.Device).AEW);break;case 2:CW.NB(A._GetAutoObject(
C.Device).AwB);break;default:throw new Error(AyJ+CW.Gender.toFixed());}break;default:
throw new Error(AH7+AlP.toFixed());}},BkZ:function(RI,CW){var result=false;switch(
RI){case 0:result=!!CW.NaisId;break;case 1:result=!!CW.TransponderId;break;case 3:
case 2:case 4:case 5:result=false;break;default:throw new Error(AH6+RI.toFixed()
);}return result;},AK2:function(CW,BcU,Azp,Aua,Aga){switch(BcU){case 2:if(Aua<=0
)A._GetAutoObject(C.Device).AV(21,true,CW.VisualId.toFixed(),0,Aga);else A._GetAutoObject(
C.Device).AV(48,true,(CW.VisualId.toFixed()+AyK)+Aua.toFixed(),0,Aga);break;case
3:if(Aua<=0)A._GetAutoObject(C.Device).AV(21,true,A._GetAutoObject(C.Converter).
Acj(CW.NaisId),0,Aga);else A._GetAutoObject(C.Device).AV(48,true,(A._GetAutoObject(
C.Converter).Acj(CW.NaisId)+AyK)+Aua.toFixed(),0,Aga);break;case 4:if(Aua<=0)A._GetAutoObject(
C.Device).AV(25,true,A._GetAutoObject(C.Converter).Ayv(CW.TransponderId),0,Aga);
else A._GetAutoObject(C.Device).AV(47,true,(A._GetAutoObject(C.Converter).Ayv(CW.
TransponderId)+AyK)+Aua.toFixed(),0,Aga);break;case 1:switch(Azp){case 1:A._GetAutoObject(
C.Device).AV(42,true,A.jV,0,Aga);break;case 0:A._GetAutoObject(C.Device).AV(43,true
,A.jV,0,Aga);break;case 3:case 2:case 5:case 4:A._GetAutoObject(C.Device).AV(22,
true,A.jV,0,Aga);break;default:throw new Error(AH5+Azp.toFixed());}break;case 5:
A._GetAutoObject(C.Device).AV(41,true,A._GetAutoObject(C.Device).Am.HP().toFixed(
),0,Aga);break;case 0:break;default:throw new Error(AW4+BcU.toFixed());}},BeE:function(
Bc8,Mk){var B;var AAR=null;switch(Bc8){case 0:AAR=[B=A._GetAutoObject(C.Device),
B.AwV,B.Azj];break;case 1:switch(Mk){case 1:AAR=[B=A._GetAutoObject(C.Device),B.
AwT,B.Azh];break;case 0:AAR=[B=A._GetAutoObject(C.Device),B.AwU,B.Azi];break;case
2:AAR=[B=A._GetAutoObject(C.Device),B.AwV,B.Azj];break;default:throw new Error(AyJ+
Mk.toFixed());}break;default:throw new Error(AW5+Bc8.toFixed());}return AAR;},A76:
function(QA,By8){var Abd=A._NewObject(A.Core.Bp,0);Abd.Initialize(QA);var AB$=Abd.
Year;var Be=A._GetAutoObject(C.Device).PN.L9(0,AB$);var Vu=A._NewObject(C.CalfDeregistrations
,0);if(Be<0){if(A._GetAutoObject(C.Device).PN.Lr())A._GetAutoObject(C.Device).AV(
51,true,A._GetAutoObject(C.Device).PN.HP().toFixed(),0,null);else{Vu.Gu();Vu.Ak4(
AB$);}}else Vu.EP(Be,A._GetAutoObject(C.Device).PN);Vu.Axd(Vu.Deregistrations+1);
if(By8)Vu.Axc(Vu.Deaths+1);Vu.Cj(A._GetAutoObject(C.Device).PN);},AM0:function(L6
,Amg,Al9){var ALn=0;if((Amg&&(Al9===1))||(L6===1))ALn=1;else if((Amg&&(Al9===2))||(
L6===2))ALn=2;else if(!!L6&&(L6!==5))ALn=L6;return ALn;},Bea:function(Bzn){var B;
if(A._GetAutoObject(C.Device).MeasureState===1){this.Td.Cy=A._GetAutoObject(C.Device
).Ac6;this.Td.B5=Bzn;this.Td.Aoo(this);}},ADz:function(){var Bc=this.APq();var Be5=
A._NewObject(C.BoolFilterCriterion,0);Be5.Initialize(38,0,true,true);Bc.CR(Be5);
return Bc;},A7N:function(Ek){var Bc=A._GetAutoObject(C.Helper).L_();if(A._GetAutoObject(
C.Device).AqU){var A3p=A._GetAutoObject(C.Helper).APr(Ek,21600,true);Bc.CR(A3p);
}return Bc;},A71:function(){var Bc=A._GetAutoObject(C.Helper).L_();var Amn=A._NewObject(
C.UInt64FilterCriterion,0);Amn.Initialize(26,0,0,true);Bc.CR(Amn);return Bc;},QZ:
function(A8,At5,A11){var B;A8=Math.trunc(A8/this.Aqu(At5));A8%=this.Aqu(A11);return A8;
},Aqu:function(Bc9){switch(Bc9){case 0:return 1;case 1:return 10;case 2:return 100;
case 3:return 1000;case 4:return 10000;case 5:return 100000;case 6:return 1000000;
case 7:return 10000000;case 8:return 100000000;case 9:return 1000000000;case 10:
return 10000000000;case 11:return 100000000000;case 12:return 1000000000000;case
13:return 10000000000000;case 14:return 100000000000000;case 15:return 1000000000000000;
default:throw new Error(AW6+Bc9.toFixed());}},L_:function(){var Bc=A._NewObject(
C.Filter,0);var Bhc=A._NewObject(C.BoolFilterCriterion,0);Bhc.Initialize(10,0,true
,true);Bc.CR(Bhc);var Amp=A._NewObject(C.WhereAboutsFilterCriterion,0);Amp.Initialize(
34,3,6,true);Bc.CR(Amp);return Bc;},ArX:function(aFilter){return!this.ADD(aFilter
);},ADD:function(aFilter){var Jv=0;var Aw=aFilter.APs();while(!!Aw){if(Aw.Wo===false
)Jv++;Aw=aFilter.APx(Aw);}return Jv;},APq:function(){var Bc=this.L_();var Vr=A._NewObject(
C.AnimalTypeFilterCriterion,0);Vr.Initialize(14,0,1,true);Bc.CR(Vr);return Bc;},
ADI:function(){var B;var A5u;var IJ=this.BkB();A5u=(((B=A._GetAutoObject(C.Converter
).Ag_(IJ))<0)?B+0x10000000000000000:B)*this.Aqu(12);if((IJ===10)&&(A._GetAutoObject(
C.Device).O$>0)){var BAU=A._GetAutoObject(C.Helper).QZ(A._GetAutoObject(C.Device
).O$,10,2)*this.Aqu(8);A5u+=BAU;}return A5u;},BkB:function(){var IJ=0;if(!!A._GetAutoObject(
C.Device).BH)IJ=A._GetAutoObject(C.Device).BH;else if(A._GetAutoObject(C.Device).
O$>0)IJ=A._GetAutoObject(C.Converter).Tm(A._GetAutoObject(C.Device).O$);if(!IJ)IJ=
A._GetAutoObject(C.Converter).A8y(A._GetAutoObject(C.Device).Language);return IJ;
},AR3:function(Mo){var AiX=A._GetAutoObject(C.Device).Am.AeH(26,Mo);return AiX;}
,Aks:function(Agb){switch(Agb){case 0:case 1:case 2:case 3:case 4:case 5:return false;
case 6:case 7:case 8:case 9:case 10:return true;default:throw new Error(AW7+Agb.
toFixed());}},Bir:function(RI,CW){var FO=0;switch(RI){case 1:FO=A._GetAutoObject(
C.Helper).Aoz(CW.TransponderId);break;case 0:if(!A._GetAutoObject(C.Device).EartagNrAssignmentMode
)FO=A._GetAutoObject(C.Device).Akg;else switch(CW.Gender){case 0:FO=A._GetAutoObject(
C.Device).ArL;break;case 1:FO=A._GetAutoObject(C.Device).ArK;break;case 2:FO=A._GetAutoObject(
C.Device).Akg;break;default:throw new Error(AH8+CW.Gender.toFixed());}break;default:
throw new Error(AW8+RI.toFixed());}return FO;},Bj9:function(){var B;var AAt=(((((((
A.aaR(A.acf.Ah5)+A.aaR(A.acf.Colon))+M5)+A._GetAutoObject(C.Device).Ah5)+AyL)+A.
aaR(A.acf.Bpz))+A.aaR(A.acf.Colon))+M5)+A._GetAutoObject(A.acj.K0).Bj7(((B=A._GetAutoObject(
C.Device).Rg.Timestamp)<0)?B+0x100000000:B);return AAt;},Bj_:function(){var B;var
AAt=((((((((((((((((((((((((((((AW9+A._GetAutoObject(C.Device).Sh.AEO.toFixed())+
LM)+A._GetAutoObject(C.Device).Sh.AET.toFixed())+LM)+A._GetAutoObject(C.Device).
Sh.AG3.toFixed())+Mh)+A._GetAutoObject(C.Device).Sh.AC1)+Mh)+A._GetAutoObject(A.
acj.K0).Aj_(((B=A._GetAutoObject(C.Device).Sh.Timestamp)<0)?B+0x100000000:B))+M5
)+AW_)+A._GetAutoObject(C.Device).SW.AEO.toFixed())+LM)+A._GetAutoObject(C.Device
).SW.AET.toFixed())+LM)+A._GetAutoObject(C.Device).SW.AG3.toFixed())+Mh)+A._GetAutoObject(
C.Device).SW.AC1)+Mh)+A._GetAutoObject(A.acj.K0).Aj_(((B=A._GetAutoObject(C.Device
).SW.Timestamp)<0)?B+0x100000000:B))+M5)+AW$)+A._GetAutoObject(C.Helper).BkE())+
Mh)+A._GetAutoObject(C.Device).GetCommitHash())+Mh)+A._GetAutoObject(C.Device).GetCommitCount(
).toFixed())+Mh)+A._GetAutoObject(A.acj.K0).Aj_(A._GetAutoObject(C.Device).GetCommitEpoch(
));return AAt;},Bj8:function(){var B;var AAt=(((((((((((((((((((((AXa+A._GetAutoObject(
C.Device).Rg.ASt.toFixed())+LM)+A._GetAutoObject(C.Device).Rg.ASu.toFixed())+LM)+
A._GetAutoObject(C.Device).Rg.ASs.toFixed())+M5)+A.aaR(A.acf.A7G))+A.aaR(A.acf.Colon
))+NJ)+A._GetAutoObject(A.acj.K0).Aj_(((B=A._GetAutoObject(C.Device).Rg.Timestamp
)<0)?B+0x100000000:B))+AyL)+AXb)+A._GetAutoObject(C.Device).Tj.AWj.toFixed())+LM
)+A._GetAutoObject(C.Device).Tj.AWk.toFixed())+LM)+A._GetAutoObject(C.Device).Tj.
AWi.toFixed())+M5)+A.aaR(A.acf.A7G))+A.aaR(A.acf.Colon))+NJ)+A._GetAutoObject(A.
acj.K0).Aj_(((B=A._GetAutoObject(C.Device).Tj.Timestamp)<0)?B+0x100000000:B);return AAt;
},A72:function(A11){var B;var O;var ABu=A.jV;for(O=1;O<=A11;O=O+1)if(!!A.abz(0,2
))ABu=ABu+String.fromCharCode(A.abz(97,104)&0xFFFF);else ABu=ABu+String.fromCharCode(
A.abz(48,57)&0xFFFF);return ABu;},AbR:function(Er){var AzI=0;if(Er===1)Er=0;var BdQ=
this.Ag3.Av3(Er);if(BdQ>=0)AzI=this.AfW.Get(BdQ);return AzI;},ADK:function(Er){var
F_=0;var AB9=this.Ag3.Av3(Er);if(AB9>=0)F_=this.AfV.Get(AB9);return F_;},ADJ:function(
Er){var F_=0;var AB9=this.Ag3.Av3(Er);if(AB9>=0)F_=this.AfU.Get(AB9);return F_;}
,A7S:function(){var Bc=this.L_();var Vr=A._NewObject(C.AnimalTypeFilterCriterion
,0);Vr.Initialize(14,0,A._GetAutoObject(C.Device).ADi,true);Bc.CR(Vr);return Bc;
},AR7:function(IG){var BG=Math.trunc(IG/1000000000000)|0;if(!BG)return 0;else if(
BG>=900)return 1;else if(!A._GetAutoObject(C.Converter).AOf(BG))return 2;else return 3;
},A75:function(BBF){var Bc=A._GetAutoObject(C.Helper).ADC();var XK=A._GetAutoObject(
C.Helper).APn(3,BBF);XK.Wo=true;Bc.CR(XK);return Bc;},APn:function(Ed,BcT){var Aw=
A._NewObject(C.UInt32FilterCriterion,0);Aw.ED=4;switch(Ed){case 2:{Aw.Operator=3;
Aw.A4=A._GetAutoObject(C.Helper).Aaa(BcT);}break;case 3:{Aw.Operator=2;Aw.A4=A._GetAutoObject(
C.Helper).Aaa(BcT-1);}break;default:A.ab5("%s%e",AXc,Ed);}return Aw;},BkE:function(
){return(((A._GetAutoObject(C.Device).GetVersionMajor().toFixed()+LM)+A._GetAutoObject(
C.Device).GetVersionMinor().toFixed())+LM)+A._GetAutoObject(C.Device).GetVersionRev(
).toFixed();},A6e:function(RI,CW){var FO=0;switch(RI){case 0:FO=CW.VisualId;break;
case 2:FO=A._GetAutoObject(C.Helper).Aoz(CW.TransponderId);break;case 3:if(CW.NaisId>
0)FO=A._GetAutoObject(C.Helper).Aoz(CW.NaisId);else FO=CW.VisualId;break;case 1:
if(!A._GetAutoObject(C.Device).EartagNrAssignmentMode)FO=A._GetAutoObject(C.Device
).Akg;else switch(CW.Gender){case 0:FO=A._GetAutoObject(C.Device).ArL;break;case
1:FO=A._GetAutoObject(C.Device).ArK;break;case 2:FO=A._GetAutoObject(C.Device).Akg;
break;default:throw new Error(AH8+CW.Gender.toFixed());}break;default:throw new Error(
AH9+RI.toFixed());}return FO;},Ba8:function(){var B;var I8=null;var TD=0;if(!A._GetAutoObject(
C.Device).EartagNrAssignmentMode){I8=[B=A._GetAutoObject(C.Device),B.AnV,B.Apc];
TD=A._GetAutoObject(C.Device).AvF;}else switch(A._GetAutoObject(C.Helper).W.Gender
){case 1:{I8=[B=A._GetAutoObject(C.Device),B.AwO,B.Azf];TD=A._GetAutoObject(C.Device
).ADa;}break;case 0:{I8=[B=A._GetAutoObject(C.Device),B.AwP,B.Azg];TD=A._GetAutoObject(
C.Device).ADb;}break;case 2:{I8=[B=A._GetAutoObject(C.Device),B.AnV,B.Apc];TD=A.
_GetAutoObject(C.Device).AvF;}break;default:;}if(!!I8)switch(TD){case 1:I8[2].call(
I8[0],A._GetAutoObject(C.Helper).W.VisualId-1);break;case 0:I8[2].call(I8[0],A._GetAutoObject(
C.Helper).W.VisualId+1);break;default:;}},A8w:function(Mo,CW){return(CW.NaisId!==
Mo)&&this.AR3(Mo);},Bk8:function(HX,CW){return(CW.TransponderId!==HX)&&this.AR6(
HX);},APo:function(){var B;var Bc=A._GetAutoObject(C.Helper).L_();var Amp=(C.WhereAboutsFilterCriterion.
isPrototypeOf(B=Bc.DH(34,3))?B:null);if(!!Amp)Bc.MZ(Amp);var ABn=A._NewObject(C.
BoolFilterCriterion,0);ABn.Initialize(37,0,true,true);Bc.CR(ABn);var Amn=A._NewObject(
C.UInt64FilterCriterion,0);Amn.Initialize(26,5,0,true);Bc.CR(Amn);var AAP=A._NewObject(
C.UInt64FilterCriterion,0);AAP.Initialize(35,5,0,true);Bc.CR(AAP);return Bc;},Av4:
function(){var B;var Bc=A._GetAutoObject(C.Helper).L_();var Amp=(C.WhereAboutsFilterCriterion.
isPrototypeOf(B=Bc.DH(34,3))?B:null);if(!!Amp)Bc.MZ(Amp);if(A._GetAutoObject(C.Device
).BH!==1){var ABn=A._NewObject(C.BoolFilterCriterion,0);ABn.Initialize(37,0,true
,true);Bc.CR(ABn);}else{var XK=this.APn(3,7);XK.Wo=true;Bc.CR(XK);}var Amn=A._NewObject(
C.UInt64FilterCriterion,0);Amn.Initialize(26,5,0,true);Bc.CR(Amn);var AAP=A._NewObject(
C.UInt64FilterCriterion,0);AAP.Initialize(35,0,0,true);Bc.CR(AAP);return Bc;},JI:
function(A1S,Ais){A1S.Af(Ais);A1S.Aq(Ais);A1S.Y(Ais);},AN$:function(Aiu){var B;var
Aa;var A36=false;var XP=Aiu.Ua(null,0x1);while(!!XP&&(((B=XP)?B.__proto__:null)!==
A.Core.Z)){Aa=(A.kR.Cn.isPrototypeOf(XP)?XP:null);if(!!Aa){Aa.Bh(A36);A36=!A36;}
XP=Aiu.Ua(XP,0x1);}},BpU:function(HX){var XM=A._GetAutoObject(C.Device).Am.Filter;
A._GetAutoObject(C.Device).Am.Bk(null);var A5a=A._GetAutoObject(C.Device).Am.AeO(
22,HX);var Cz=A._NewObject(C.Animal,0);Cz.EP(A5a,A._GetAutoObject(C.Device).Am);
Cz.ND(0);Cz.Cj(A._GetAutoObject(C.Device).Am);A._GetAutoObject(C.Device).Am.Bk(XM
);},A7Q:function(At4,Apg){var Bc=null;switch(At4){case 0:Bc=this.Bkp(Apg);break;
case 1:Bc=this.ADC();break;default:throw new Error(AH_+At4.toFixed());}return Bc;
},Bkp:function(Byg){var Bc=A._GetAutoObject(C.Helper).L_();var XK=this.APn(2,Byg
);Bc.CR(XK);return Bc;},BzN:function(At4,Apg){var XM=A._GetAutoObject(C.Device).
Am.Filter;A._GetAutoObject(C.Device).Am.Bk(this.A7Q(At4,Apg));var CC=A._GetAutoObject(
C.Device).Am.B8();var O;for(O=CC-1;O>=0;O--){A._GetAutoObject(C.Helper).GW(O);A.
_GetAutoObject(C.Helper).W.Afp(false);A._GetAutoObject(C.Helper).W.Cj(A._GetAutoObject(
C.Device).Am);}A._GetAutoObject(C.Device).Am.Bk(XM);},Bkq:function(At4,Apg){var XM=
A._GetAutoObject(C.Device).Am.Filter;A._GetAutoObject(C.Device).Am.Bk(this.A7Q(At4
,Apg));var Gl=A._GetAutoObject(C.Device).Am.B8();A._GetAutoObject(C.Device).Am.Bk(
XM);return Gl;},A7Y:function(AH){var XM=AH.Filter;AH.Bk(this.Av4());var O;var A3V=
4294967295;for(O=0;O<AH.B8();O++){var Px=AH.Hy(O,4);if(Px<A3V)A3V=Px;}AH.Bk(XM);
return A._GetAutoObject(C.Helper).Mr(A3V,A._GetAutoObject(C.Helper).Dq());},AR5:
function(){if(A._GetAutoObject(C.Device).Qm.Aak!==6)return false;if((A._GetAutoObject(
C.Device).Qm.Atv===1529)&&(A._GetAutoObject(C.Device).Qm.As0===16900))return true;
return false;},Blm:function(Mo){if(!Mo){A.ab5("%s%U",AH$,Mo);return false;}var Be=
A._GetAutoObject(C.Device).Am.AeO(26,Mo);return this.GW(Be);},Ash:function(){return this.
W$;},A_c:function(){return this.Ah2;},BmH:function(){return this.AVs;},BmI:function(
){return this.AVt;},BmL:function(){return this.AHr;},_Init:function(aArg){C.Anf.
_Init.call(this,aArg);C.Animal._Init.call(this.W={I:this},0);A.Core.Bp._Init.call(
this.Av={I:this},0);A.acl.Gp._Init.call(this.KV={I:this},0);A.acl.Gp._Init.call(
this.Td={I:this},0);C.ANk._Init.call(this.Aek={I:this},0);C.AV$._Init.call(this.
U2={I:this},0);C.AV_._Init.call(this.U1={I:this},0);C.T6._Init.call(this.AeJ={I:
this},0);C.AWO._Init.call(this.AfV={I:this},0);C.AWN._Init.call(this.AfU={I:this
},0);C.AWM._Init.call(this.AfT={I:this},0);C.AWQ._Init.call(this.AfW={I:this},0);
C.ANl._Init.call(this.Ag3={I:this},0);this.__proto__=C.HelperClass;var B;this.KV.
HT(1);this.KV.Fu(3000);this.KV.B5=100;this.Td.Axi(10);this.Td.W5(5);this.Td.HT(1
);this.Td.Fu(4000);this.AeJ.B5=false;this.AeJ.Cy=true;this.AeJ.HT(1);this.AeJ.Fu(
100);this.KV.SY=[this,this.BDL];this.KV.Q=[this,this.BmL,this.Bo3];this.Td.SY=[this
,this.BDN];this.Td.Q=[B=A._GetAutoObject(C.Device),B.AFj,B.AJA];this.AeJ.Q=[B=A.
_GetAutoObject(C.Device),B.AFk,B.AJB];this.Init(aArg);var Kd=this._variants();if(
Kd){this.K={};Kd._Init.call(this,aArg);}},_Done:function(){if(this.K)this.K._Done.
call(this);this.__proto__=C.Anf;this.W._Done();this.Av._Done();this.KV._Done();this.
Td._Done();this.Aek._Done();this.U2._Done();this.U1._Done();this.AeJ._Done();this.
AfV._Done();this.AfU._Done();this.AfT._Done();this.AfW._Done();this.Ag3._Done();
C.Anf._Done.call(this);},_ReInit:function(){C.Anf._ReInit.call(this);this.W._ReInit(
);this.Av._ReInit();this.KV._ReInit();this.Td._ReInit();this.Aek._ReInit();this.
U2._ReInit();this.U1._ReInit();this.AeJ._ReInit();this.AfV._ReInit();this.AfU._ReInit(
);this.AfT._ReInit();this.AfW._ReInit();this.Ag3._ReInit();if(this.K)this.K._ReInit.
call(this);},_Mark:function(D){var B;C.Anf._Mark.call(this,D);if((B=this.W$)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.Ah2)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.AVs)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AVt)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.W)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Av
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KV)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Td)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aek)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.U2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.U1)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AeJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfV)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AfU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AfT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfW)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Ag3)._cycle!=D)B._Mark(B._cycle=D);if(this.K)this.K._Mark(D);},_variants:
function(){return A.acq.HelperClass._variants();},K:null,_className:"Device::HelperClass"
};C.Helper={_Init:function(){C.HelperClass._Init.call(this,0);},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.BoolFilterCriterion={A4:false
,AbK:function(){var Aw=A._NewObject(C.BoolFilterCriterion,0);Aw.Fc(this);return Aw;
},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.BoolFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:function(A5,Ed,A8,
Qy){this.ED=A5;this.Operator=Ed;this.A4=A8;this.Wo=Qy;return this;},_Init:function(
aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.BoolFilterCriterion;
},_className:"Device::BoolFilterCriterion"};C.UInt32FilterCriterion={A4:0,AbK:function(
){var Aw=A._NewObject(C.UInt32FilterCriterion,0);Aw.Fc(this);return Aw;},Fc:function(
AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.UInt32FilterCriterion.isPrototypeOf(
AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:function(A5,Ed,A8,Qy){this.ED=A5;
this.Operator=Ed;this.A4=A8;this.Wo=Qy;return this;},_Init:function(aArg){C.FilterCriterion.
_Init.call(this,aArg);this.__proto__=C.UInt32FilterCriterion;},_className:"Device::UInt32FilterCriterion"
};C.OverlayMenu={None:0,Home:1,AutoAction:2,MenuItemSettings:3,RatingSettings:4,
WeighingSettings:5,Options:6,AnimalSearch:7,ActionSettings:8,MeasurementReady:9,
AnimalMultiInfoMenu:10,AnimalSearchUnfiltered:11,AnimalSearchDriedOff:12,MassRecordingMenu:
13,MassRecordingDefaults:14,MassRecordingFields:15,BirthRegistrationsListMenu:16
,PurchasedAnimalsListMenu:17,LAST:18};C.EnumToString={BU:function(A9){throw new Error(
AtD+A9.toFixed());},LJ:function(A9){return this.BU(A9);},_Init:function(aArg){this.
__proto__=C.EnumToString;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},
_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::EnumToString"};
C.ScreenTypeToString={BU:function(A9){var AKE=A9;var BF;switch(AKE){case 3:BF=A.
aaR(A.acf.Av_);break;case 34:BF=A.aaR(A.acf.TT);break;case 35:BF=A.aaR(A.acf.VS);
break;case 43:BF=A.aaR(A.acf.APm);break;default:BF=this.Brk(A9);}return BF;},Brk:
function(A9){var AKE=A9;var BF=A.jV;switch(AKE){case 0:BF=AyM;break;case 2:BF=AXd;
break;case 4:BF=AXe;break;case 39:BF=AIa;break;case 38:BF=AXf;break;case 63:BF=AIb;
break;case 64:BF=AIc;break;case 82:BF=AId;break;case 83:BF=AXg;break;case 92:BF=
AIe;break;case 93:BF=AXh;break;case 65:BF=AXi;break;case 3:BF=Qv;break;case 6:BF=
Vi;break;case 16:BF=AXj;break;case 22:BF=AXk;break;case 42:BF=AXl;break;case 88:
BF=AXm;break;case 87:BF=AXn;break;case 89:BF=AXo;break;case 95:BF=AXp;break;case
17:BF=Aim;break;case 23:BF=AIf;break;case 18:BF=AXq;break;case 19:BF=AXr;break;case
37:BF=AIg;break;case 76:BF=AIh;break;case 1:BF=AtE;break;case 5:BF=Pr;break;case
7:BF=AXs;break;case 81:BF=AXt;break;case 8:BF=AXu;break;case 9:BF=AtF;break;case
40:BF=AXv;break;case 41:BF=AXw;break;case 24:BF=AXx;break;case 10:BF=AXy;break;case
60:BF=AXz;break;case 21:BF=AXA;break;case 11:BF=AtG;break;case 29:BF=AXB;break;case
48:BF=AXC;break;case 30:BF=AXD;break;case 12:BF=AXE;break;case 13:BF=AXF;break;case
14:BF=AXG;break;case 15:BF=AXH;break;case 69:BF=AXI;break;case 70:BF=AXJ;break;case
20:BF=AXK;break;case 25:BF=AIi;break;case 66:BF=AlF;break;case 59:BF=AXL;break;case
58:BF=AXM;break;case 56:BF=AXN;break;case 57:BF=AyN;break;case 68:BF=AlG;break;case
67:BF=AlH;break;case 84:BF=AyO;break;case 77:BF=Ao0;break;case 26:BF=Ain;break;case
28:BF=AXO;break;case 27:BF=AIj;break;case 31:BF=AyP;break;case 78:BF=AIk;break;case
34:BF=Af5;break;case 35:BF=AIl;break;case 32:BF=AaE;break;case 45:BF=AlI;break;case
49:BF=Ao1;break;case 55:BF=AXP;break;case 54:BF=AXQ;break;case 33:BF=AXR;break;case
36:BF=AXS;break;case 50:BF=AXT;break;case 75:BF=Ao2;break;case 43:BF=AIm;break;case
44:BF=AIn;break;case 61:BF=AXU;break;case 62:BF=AXV;break;case 46:BF=AXW;break;case
47:BF=AXX;break;case 85:BF=AXY;break;case 86:BF=AXZ;break;case 71:BF=AX0;break;case
72:BF=AX1;break;case 74:BF=AX2;break;case 73:BF=AX3;break;case 51:BF=AX4;break;case
52:BF=AyQ;break;case 53:BF=AIo;break;case 79:BF=AIp;break;case 80:BF=AIq;break;case
90:BF=AIr;break;case 91:BF=AIs;break;case 94:BF=AIt;break;default:throw new Error(
AX5+AKE.toFixed());}return BF;},_Init:function(aArg){C.EnumToString._Init.call(this
,aArg);this.__proto__=C.ScreenTypeToString;},_className:"Device::ScreenTypeToString"
};C.OverlayMenuToString={BU:function(A9){var BgM=A9;var OH=A.jV;switch(BgM){case
0:OH=AX6;break;case 1:OH=Qv;break;case 8:OH=AX7;break;case 2:OH=AX8;break;case 3:
OH=AX9;break;case 4:OH=AX_;break;case 5:OH=AX$;break;case 6:OH=AyR;break;case 7:
OH=AIu;break;case 11:OH=AYa;break;case 12:OH=AIv;break;case 9:OH=Aio;break;case 10:
OH=Vj;break;case 14:OH=AYb;break;case 15:OH=AaF;break;case 13:OH=AYc;break;case 16:
OH=AYd;break;case 17:OH=AlJ;break;default:throw new Error(Af6+BgM.toFixed());}return OH;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.OverlayMenuToString;
},_className:"Device::OverlayMenuToString"};C.ScanStateToString={BU:function(A9){
var Bhk=A9;var Bq=A.jV;switch(Bhk){case 4:Bq=Adc;break;case 0:Bq=Ao3;break;case 2:
Bq=AYe;break;case 3:Bq=Ps;break;case 1:Bq=AIw;break;default:throw new Error(AIx+
Bhk.toFixed());}return Bq;},_Init:function(aArg){C.EnumToString._Init.call(this,
aArg);this.__proto__=C.ScanStateToString;},_className:"Device::ScanStateToString"
};C.MeasureStateToString={BU:function(A9){var Bfp=A9;var Bq=A.jV;switch(Bfp){case
4:Bq=Adc;break;case 0:Bq=Ao3;break;case 2:Bq=AYf;break;case 1:Bq=AIw;break;case 3:
Bq=AIy;break;default:throw new Error(AIz+Bfp.toFixed());}return Bq;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.MeasureStateToString;
},_className:"Device::MeasureStateToString"};C.TemperatureUnit={Celsius:0,Fahrenheit:
1,LAST:2};C.TemperatureUnitToString={BU:function(A9){var BhK=A9;var AqL=A.jV;switch(
BhK){case 0:AqL=A.aaR(A.acf.BrC);break;case 1:AqL=A.aaR(A.acf.BrD);break;default:
throw new Error(AIA+BhK.toFixed());}return AqL;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.TemperatureUnitToString;},_className:"Device::TemperatureUnitToString"
};C.AnimalType={DairyCalf:0,DairyCow:1,SheepLamb:2,LAST:3};C.AnimalTypeToString={
BU:function(A9){var ALO=A9;var type=A.jV;switch(ALO){case 0:type=A.aaR(A.acf.BiR
);break;case 1:type=A.aaR(A.acf.Bi5);break;case 2:type=A.aaR(A.acf.Ble);break;default:
throw new Error(AYg+ALO.toFixed());}return type;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.AnimalTypeToString;},_className:"Device::AnimalTypeToString"
};C.Language={Default:0,German:1,Spanish:2,French:3,Italian:4,Finnish:5,Chinese_TW:
6,Turkish:7,Greek:8,Russian:9,Dutch:10,Czech:11,Estonian:12,Bulgarian:13,Bosnian:
14,Norwegian:15,Ukrainian:16,Danish:17,Hungarian:18,Japanese:19,Latvian:20,Polish:
21,Portuguese:22,Romanian:23,Swedish:24,Croatian:25,Lithuanian:26,Slovenian:27,LAST:
28};C.LanguageToString={BU:function(A9){var AAI=A9;var I9=A.jV;switch(AAI){case 14:
I9=AYh;break;case 13:I9=AYi;break;case 6:I9=AYj;break;case 25:I9=AYk;break;case 11:
I9=AYl;break;case 17:I9=AYm;break;case 0:I9=AYn;break;case 10:I9=AIB;break;case 12:
I9=AYo;break;case 5:I9=AIC;break;case 3:I9=AID;break;case 1:I9=AyS;break;case 8:
I9=AYp;break;case 18:I9=AYq;break;case 4:I9=AYr;break;case 19:I9=AYs;break;case 20:
I9=AYt;break;case 26:I9=AYu;break;case 15:I9=AYv;break;case 21:I9=AYw;break;case
22:I9=Ao4;break;case 23:I9=AtH;break;case 9:I9=AIE;break;case 27:I9=AYx;break;case
2:I9=AYy;break;case 24:I9=AYz;break;case 7:I9=AYA;break;case 16:I9=AYB;break;default:
throw new Error(AIF+AAI.toFixed());}return I9;},LJ:function(A9){var AAI=A9;var CQ=
A.jV;switch(AAI){case 14:CQ=AYC;break;case 13:CQ=Xt;break;case 6:CQ=AYD;break;case
25:CQ=Vd;break;case 11:CQ=AYE;break;case 17:CQ=AYF;break;case 0:CQ=AYG;break;case
10:CQ=XA;break;case 12:CQ=AYH;break;case 5:CQ=Ve;break;case 3:CQ=Xv;break;case 1:
CQ=Pp;break;case 8:CQ=AYI;break;case 18:CQ=Ov;break;case 4:CQ=Xw;break;case 19:CQ=
AYJ;break;case 20:CQ=Vf;break;case 26:CQ=Xy;break;case 15:CQ=Ts;break;case 21:CQ=
Tt;break;case 22:CQ=RF;break;case 23:CQ=Aaw;break;case 9:CQ=Tu;break;case 27:CQ=
AIG;break;case 2:CQ=Aay;break;case 24:CQ=AYK;break;case 7:CQ=AaA;break;case 16:CQ=
KN;break;default:throw new Error(AIF+AAI.toFixed());}return CQ;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.LanguageToString;},_className:
"Device::LanguageToString"};C.Gender={Male:0,Female:1,Unknown:2,LAST:3};C.BirthType={
Single:0,Twins:1,Triplets:2,Quadruplets:3,LAST:4};C.GenderToString={BU:function(
A9){var Auu=A9;var AKV=A.jV;switch(Auu){case 0:AKV=A.aaR(A.acf.Male);break;case 1:
AKV=A.aaR(A.acf.Female);break;case 2:AKV=A.aaR(A.acf.Unknown);break;default:throw new
Error(AYL+Auu.toFixed());}return AKV;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.GenderToString;},_className:"Device::GenderToString"
};C.BirthTypeToString={BU:function(A9){var type=A9;var Agj=A.jV;switch(type){case
0:Agj=A.aaR(A.acf.Bqv);break;case 1:Agj=A.aaR(A.acf.Bry);break;case 2:Agj=A.aaR(
A.acf.Triplets);break;case 3:Agj=A.aaR(A.acf.Quadruplets);break;default:throw new
Error(AYM+type.toFixed());}return Agj;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.BirthTypeToString;},_className:"Device::BirthTypeToString"
};C.SyncState={Idle:0,Init:1,Exporting:2,ImportStart:3,Importing:4,ImportFinish:
5,Ready:6,Error:7,LAST:8};C.SyncStateToString={BU:function(A9){var BhE=A9;var Bq=
A.jV;switch(BhE){case 7:Bq=Adc;break;case 0:Bq=Ao3;break;case 6:Bq=AIy;break;case
2:Bq=AIH;break;case 5:Bq=AII;break;case 3:Bq=AIJ;break;case 4:Bq=AIK;break;case 1:
Bq=AyT;break;default:throw new Error(AyU+BhE.toFixed());}return Bq;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.SyncStateToString;},
_className:"Device::SyncStateToString"};C.RatedAttributeToString={BU:function(A9
){var ABv=A9;switch(ABv){case 0:return A.jV;case 1:return A.aaR(A.acf.BpH);case 4:
return A.aaR(A.acf.BpG);case 3:return A.aaR(A.acf.BpI);case 2:return A.aaR(A.acf.
BpF);default:throw new Error(AyV+ABv.toFixed());}},LJ:function(A9){var ABv=A9;switch(
ABv){case 0:return A.jV;case 1:return A.aaR(A.acf.Feed);case 4:return A.aaR(A.acf.
AGW);case 3:return A.aaR(A.acf.AGX);case 2:return A.aaR(A.acf.AGU);default:throw new
Error(AyV+ABv.toFixed());}},_Init:function(aArg){C.EnumToString._Init.call(this,
aArg);this.__proto__=C.RatedAttributeToString;},_className:"Device::RatedAttributeToString"
};C.AssesmentToString={BU:function(A9){var AlY=A9;var AzP=A.jV;switch(AlY){case 0:
case 5:AzP=A.jV;break;case 3:AzP=A.aaR(A.acj.BqB);break;case 2:AzP=A.aaR(A.acj.BqD
);break;case 1:AzP=A.aaR(A.acj.BqC);break;default:throw new Error(AYN+AlY.toFixed(
));}return AzP;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.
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
9};C.PopupContext={AGG:null,Ak6:A.jV,Alr:0,PopupState:1,Id:0,Show:false,BoL:function(
E){var B;if(this.PopupState===E)return;this.PopupState=E;if(!!this.AGG)(B=this.AGG
)?B[1].call(B[0],this):null;},_Init:function(aArg){this.__proto__=C.PopupContext;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.AGG)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::PopupContext"};C.Boolean={No:0,Yes:1,LAST:2};C.BooleanToYesNo={BU:function(
A9){switch(A9){case 0:return A.aaR(A.acf.No);case 1:return A.aaR(A.acf.Yes);default:
return AtI+A9.toFixed();}},_Init:function(aArg){C.EnumToString._Init.call(this,aArg
);this.__proto__=C.BooleanToYesNo;},_className:"Device::BooleanToYesNo"};C.AnimalGroupTableFields={
Id:0,GroupName:1};C.AnimalGroup={GroupName:AH4,Id:0,EP:function(Ad,AH){var HJ=C.
Row.EP.call(this,Ad,AH);if(HJ&&!!AH){this.OnSetId(AH.CH(Ad,0));this.AFQ(AH.Wj(Ad
,1));}return HJ;},Cj:function(AH){var HJ=C.Row.Cj.call(this,AH);if(HJ&&!!AH){var
Jy=AH.OT();if(Jy<=0)A.ab5("%s",Tv);else{if(this.Any())this.CN=AH.Y1();AH.Hr(this.
CN,0,this.Id);AH.Z3(this.CN,1,this.GroupName);AH.OV(Jy);}}return HJ;},Gu:function(
){C.Row.Gu.call(this);this.OnSetId(-1);},E9:function(){C.Row.E9.call(this);this.
OnSetId(0);this.AFQ(A.jV);},OnSetId:function(E){if(this.Id===E)return;this.Id=E;
A.abo([this,this.Rj,this.OnSetId],0);},AFQ:function(E){if(this.GroupName===E)return;
this.GroupName=E;A.abo([this,this.Bmm,this.AFQ],0);},Rj:function(){return this.Id;
},Bmm:function(){return this.GroupName;},_Init:function(aArg){C.Row._Init.call(this
,aArg);this.__proto__=C.AnimalGroup;this.TableId=3;},_className:"Device::AnimalGroup"
};C.PopupIdToString={BU:function(A9){var AdZ=A9;var As=A.jV;var AKC;AKC=A.aaR(A.
acf.BrW)+M5;switch(AdZ){case 0:As=A.aaR(A.acf.Unknown);break;case 1:As=A.aaR(A.acf.
SevereError);break;case 58:As=A.aaR(A.acf.BjS);break;case 2:As=A.aaR(A.acf.BjQ);
break;case 3:As=A.aaR(A.acf.BrI);break;case 77:As=A._GetAutoObject(C.Helper).Bj_(
);break;case 78:As=A._GetAutoObject(C.Helper).Bj8();break;case 79:As=A._GetAutoObject(
C.Helper).Bj9();break;case 9:As=A.aaR(A.acf.Br_);break;case 5:As=A.aaR(A.acf.SuccessDataSync
);break;case 8:As=A.aaR(A.acf.SuccessResetFactorySettings);break;case 116:As=A.aaR(
A.acf.BqV);break;case 34:As=A.aaR(A.acf.SuccessResetAnimalData);break;case 10:As=
A._GetAutoObject(C.Device).ADH();break;case 82:As=A.aaR(A.acf.BjU);break;case 83:
As=A.aaR(A.acf.BjV);break;case 80:As=A.aaR(A.acf.BqN);break;case 81:As=A.aaR(A.acf.
SuccessRestoreBackup);break;case 91:As=A.aaR(A.acf.BiE);break;case 92:As=A.aaR(A.
acf.BpY);break;case 4:As=A.aaR(A.acf.WarningDataSync);break;case 7:As=A.aaR(A.acf.
Br8);break;case 33:As=A.aaR(A.acf.WarningResetAnimalData);break;case 115:As=A.aaR(
A.acf.WarningResetDeviceData);break;case 6:As=A.aaR(A.acf.WarningRestart);break;
case 27:As=A.aaR(A.acf.WarningNoActionDefined);break;case 64:As=A.aaR(A.acf.WarningActionNotApplicable
);break;case 28:As=A.aaR(A.acf.WarningNoMenuItemVisible);break;case 29:As=A.aaR(
A.acf.WarningEnterPresentationMode);break;case 30:As=A.aaR(A.acf.WarningNoAnimalsRegistered
);break;case 41:As=((AKC+A.aaR(A.acf.ASB))+M5)+A.aaR(A.acf.Bls);break;case 50:As=((
AKC+A.aaR(A.acf.ASB))+M5)+A.aaR(A.acf.Blu);break;case 51:As=((AKC+A.aaR(A.acf.ASB
))+M5)+A.aaR(A.acf.Blt);break;case 42:As=A.aaR(A.acf.Br6);break;case 45:As=A.aaR(
A.acf.Br0);break;case 46:As=A.aaR(A.acf.WarningNoValidCountryCode);break;case 57:
As=A.aaR(A.acf.WarningOutdatedAnimalWeight);break;case 52:As=A.aaR(A.acf.WarningOutdatedAnimalWeights
);break;case 53:As=A.aaR(A.acf.WarningWeightEvaluationSingular);break;case 56:As=
A.aaR(A.acf.WarningWeightEvaluationPlural);break;case 11:As=A.aaR(A.acf.ScanError
);break;case 12:As=A.aaR(A.acf.ScanNotFound);break;case 13:As=A.aaR(A.acf.Biw);break;
case 36:As=A.aaR(A.acf.Brs);break;case 117:As=A.aaR(A.acf.Bsa);break;case 14:As=
A.aaR(A.acf.AnimalNotFound);break;case 15:As=A.aaR(A.acf.SuccessUnregister);break;
case 35:As=A.aaR(A.acf.SuccessUnregisterPerished);break;case 26:As=A.aaR(A.acf.SuccessCreationNewAnimal
);break;case 23:As=A.aaR(A.acf.SuccessCreationNewAnimals);break;case 24:As=A.aaR(
A.acf.Bi8);break;case 49:As=A.aaR(A.acf.EvaluationInProgress);break;case 16:As=A.
aaR(A.acf.Bjb);break;case 17:As=A.aaR(A.acf.BqF);break;case 18:As=A.aaR(A.acf.BqT
);break;case 19:As=A.aaR(A.acf.BqG);break;case 20:As=A.aaR(A.acf.BqU);break;case
54:As=A.aaR(A.acf.BqO);break;case 55:As=A.aaR(A.acf.BqR);break;case 21:As=A.aaR(
A.acf.Bba);break;case 48:As=(A.aaR(A.acf.Bba)+M5)+A.aaR(A.acf.A6X);break;case 22:
As=A.aaR(A.acf.Br2);break;case 63:As=A.aaR(A.acf.Br3);break;case 85:As=A.aaR(A.acf.
Br5);break;case 43:As=A.aaR(A.acf.Br4);break;case 25:As=A.aaR(A.acf.BaV);break;case
47:As=(A.aaR(A.acf.BaV)+M5)+A.aaR(A.acf.A6X);break;case 107:As=A.aaR(A.acf.BrE);
break;case 31:{var BBo=(((((((((((((((((((A.aaR(A.acf.BiZ)+AyL)+A.aaR(A.acf.AOb)
)+A.aaR(A.acf.Colon))+NJ)+A.aaR(A.acf.Bi1))+M5)+A.aaR(A.acf.APc))+A.aaR(A.acf.Colon
))+NJ)+A.aaR(A.acf.Bj2))+M5)+A.aaR(A.acf.AVc))+A.aaR(A.acf.Colon))+NJ)+A.aaR(A.acf.
BpK))+M5)+A.aaR(A.acf.AVb))+A.aaR(A.acf.Colon))+NJ)+A.aaR(A.acf.BpJ);As=BBo;}break;
case 32:As=A.aaR(A.acf.Brt);break;case 69:As=A.aaR(A.acf.BlF);break;case 44:As=A.
aaR(A.acf.Br9);break;case 37:As=A.aaR(A.acf.WarningResetWeightSettings);break;case
38:As=A.aaR(A.acf.WarningResetTempThresholds);break;case 39:As=A.aaR(A.acf.BpA);
break;case 76:As=(A.aaR(A.acf.A6z)+M5)+A.aaR(A.acf.AVe);break;case 40:As=A.aaR(A.
acf.BqP);break;case 75:As=A.aaR(A.acf.BqH);break;case 59:As=A.aaR(A.acf.QuestionAddAnotherCalfMultiples
);break;case 62:As=A.aaR(A.acf.BqJ);break;case 96:As=A.aaR(A.acf.BqK);break;case
60:As=A.aaR(A.acf.BqL);break;case 98:As=A.aaR(A.acf.BqM);break;case 61:As=A.aaR(
A.acf.BqW);break;case 104:As=A.aaR(A.acf.BqX);break;case 65:As=A.aaR(A.acf.SuccessClearAnimalLoss
);break;case 66:As=A.aaR(A.acf.WarningNoActionsForAnimalLoss);break;case 67:As=A.
aaR(A.acf.SuccessLinkTransponder);break;case 106:As=A.aaR(A.acf.BqI);break;case 86:
As=A.aaR(A.acf.SuccessUnlinkTransponder);break;case 68:As=A.aaR(A.acf.BqQ);break;
case 70:As=A.aaR(A.acf.BjW);break;case 71:As=A.aaR(A.acf.BaN);break;case 72:As=A.
aaR(A.acf.Bq0);break;case 113:As=(A.aaR(A.acf.BaN)+M5)+A.aaR(A.acf.A8M);break;case
97:As=A.aaR(A.acf.BjZ);break;case 100:As=(A.aaR(A.acf.BaO)+M5)+A.aaR(A.acf.A$$);
break;case 114:As=(A.aaR(A.acf.BaO)+M5)+A.aaR(A.acf.A8M);break;case 99:As=A.aaR(
A.acf.Bq3);break;case 121:As=A.aaR(A.acf.BjY);break;case 120:As=A.aaR(A.acf.Bq1);
break;case 119:As=A.aaR(A.acf.Bq2);break;case 124:As=A.aaR(A.acf.Bj0);break;case
123:As=A.aaR(A.acf.Bq4);break;case 122:As=A.aaR(A.acf.Bq5);break;case 88:As=A.aaR(
A.acf.BjX);break;case 89:As=A.aaR(A.acf.BqY);break;case 90:As=A.aaR(A.acf.BqZ);break;
case 73:As=A.aaR(A.acf.WarningNoPremisesID);break;case 118:As=A.aaR(A.acf.WarningNoPremisesCountry
);break;case 74:As=A.aaR(A.acf.WarningNoFlashDrivePresent);break;case 94:As=A.aaR(
A.acf.WarningNoBackupPathPresent);break;case 93:As=A.aaR(A.acf.WarningNoBackupFilePresent
);break;case 84:As=A.aaR(A.acf.Bkf);break;case 87:As=A.aaR(A.acf.Bsb);break;case
95:As=A.aaR(A.acf.BrZ);break;case 108:As=A.aaR(A.acf.Br1);break;case 109:As=A.aaR(
A.acf.SuccessMassDeregistration);break;case 102:As=A.aaR(A.acf.WarningParsedDateInFutureInvalid
);break;case 101:As=A.aaR(A.acf.WarningParsingDateFailed);break;case 103:As=A.aaR(
A.acf.WarningParsingNaisIdFailed);break;case 105:As=A.aaR(A.acf.Br7);break;case 110:
As=A.aaR(A.acf.Bj4);break;case 111:As=A.aaR(A.acf.Bp9);break;case 112:As=A.aaR(A.
acf.Bp_);break;default:throw new Error(AIL+AdZ.toFixed());}return As;},LJ:function(
A9){var AdZ=A9;var As=A.jV;switch(AdZ){case 0:As=AIM;break;case 1:As=AYO;break;case
58:As=AYP;break;case 2:As=AYQ;break;case 3:As=AYR;break;case 77:As=AYS;break;case
78:As=AYT;break;case 79:As=AYU;break;case 9:As=AYV;break;case 5:As=AYW;break;case
8:As=AYX;break;case 116:As=AYY;break;case 34:As=AYZ;break;case 80:As=AyW;break;case
81:As=AY0;break;case 91:As=AY1;break;case 92:As=AyX;break;case 82:As=AtJ;break;case
83:As=Vk;break;case 10:As=AtK;break;case 4:As=AY2;break;case 7:As=AY3;break;case
33:As=AY4;break;case 115:As=AIN;break;case 6:As=AY5;break;case 27:As=AIO;break;case
64:As=AY6;break;case 28:As=AY7;break;case 29:As=AtL;break;case 30:As=AY8;break;case
41:As=AY9;break;case 50:As=AIP;break;case 51:As=AY_;break;case 42:As=AY$;break;case
45:As=AZa;break;case 46:As=AZb;break;case 57:As=Add;break;case 52:As=AZc;break;case
53:As=AZd;break;case 56:As=AZe;break;case 11:As=AZf;break;case 12:As=AIQ;break;case
13:As=AZg;break;case 36:As=AZh;break;case 117:As=AZi;break;case 14:As=AZj;break;
case 15:As=AZk;break;case 35:As=AZl;break;case 26:As=AIR;break;case 23:As=AZm;break;
case 24:As=AZn;break;case 49:As=AZo;break;case 16:As=AIS;break;case 17:As=AIT;break;
case 18:As=AZp;break;case 19:As=AZq;break;case 20:As=AZr;break;case 54:As=AZs;break;
case 55:As=RH;break;case 21:As=AtM;break;case 48:As=AIU;break;case 22:As=AIV;break;
case 63:As=Ao5;break;case 43:As=Ao6;break;case 85:As=AyY;break;case 25:As=AZt;break;
case 47:As=AIW;break;case 107:As=AZu;break;case 31:As=AZv;break;case 32:As=AZw;break;
case 69:As=AZx;break;case 44:As=AZy;break;case 37:As=AZz;break;case 38:As=AZA;break;
case 39:As=AZB;break;case 76:As=AZC;break;case 40:As=AZD;break;case 75:As=AZE;break;
case 59:As=AZF;break;case 62:As=AZG;break;case 96:As=AZH;break;case 60:As=AZI;break;
case 98:As=AZJ;break;case 65:As=AZK;break;case 61:As=Ao7;break;case 104:As=AIX;break;
case 66:As=AZL;break;case 67:As=AIY;break;case 106:As=AIZ;break;case 86:As=Ade;break;
case 68:As=AI0;break;case 70:As=AZM;break;case 71:As=AI1;break;case 72:As=AZN;break;
case 113:As=AyZ;break;case 97:As=AZO;break;case 100:As=AZP;break;case 99:As=Ay0;
break;case 121:As=AZQ;break;case 120:As=AZR;break;case 119:As=AZS;break;case 124:
As=AI2;break;case 123:As=Ao8;break;case 122:As=AI3;break;case 114:As=AZT;break;case
88:As=AI4;break;case 89:As=AI5;break;case 90:As=AlK;break;case 73:As=AZU;break;case
118:As=Ao9;break;case 74:As=AZV;break;case 94:As=AI6;break;case 93:As=AI7;break;
case 84:As=AZW;break;case 87:As=AZX;break;case 95:As=AI8;break;case 108:As=AZY;break;
case 109:As=AZZ;break;case 102:As=AZ0;break;case 101:As=AZ1;break;case 103:As=AZ2;
break;case 105:As=AZ3;break;case 110:As=AZ4;break;case 111:As=AZ5;break;case 112:
As=AZ6;break;default:throw new Error(AIL+AdZ.toFixed());}return As;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.PopupIdToString;},_className:
"Device::PopupIdToString"};C.PopupParamSeparator=";";C.RatingMode={Basic:0,Extended:
1,LAST:2};C.TransponderType={UNDEFINED:0,AnimalId:1,FarmId:2,GroupId:3,PersonId:
4,LAST:5};C.TransponderProtocol={UNDEFINED:0,FDX:1,HDX:2,HDX_URBAN:3,LAST:4};C.TransponderTypeToString={
BU:function(A9){var BhX=A9;var type=A.jV;switch(BhX){case 1:type=AZ7;break;case 2:
type=AZ8;break;case 3:type=AZ9;break;case 4:type=AZ_;break;case 0:type=AyM;break;
default:throw new Error(AZ$+BhX.toFixed());}return type;},_Init:function(aArg){C.
EnumToString._Init.call(this,aArg);this.__proto__=C.TransponderTypeToString;},_className:
"Device::TransponderTypeToString"};C.TransponderProtocolToString={BU:function(A9
){var BhV=A9;var ABs=A.jV;switch(BhV){case 1:ABs=AI9;break;case 2:ABs=AaG;break;
case 3:ABs=A0a;break;case 0:ABs=AyM;break;default:throw new Error(Ay1+BhV.toFixed(
));}return ABs;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.
__proto__=C.TransponderProtocolToString;},_className:"Device::TransponderProtocolToString"
};C.Transponder={Id:0,TransponderProtocol:0,TransponderType:0,AUF:function(E){if(
this.TransponderType===E)return;this.TransponderType=E;A.abo([this,this.BmX,this.
AUF],0);},AUE:function(E){if(this.TransponderProtocol===E)return;this.TransponderProtocol=
E;A.abo([this,this.BmW,this.AUE],0);},OnSetId:function(E){if(this.Id===E)return;
this.Id=E;A.abo([this,this.Rj,this.OnSetId],0);},APA:function(){return A._GetAutoObject(
C.Converter).Brr(this.Id);},Bkn:function(){return A._GetAutoObject(C.Converter).
Aox(this.Id);},BmX:function(){return this.TransponderType;},BmW:function(){return this.
TransponderProtocol;},Rj:function(){return this.Id;},_Init:function(aArg){this.__proto__=
C.Transponder;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Device::Transponder"};C.RatingModeToString={
BU:function(A9){var VC=A9;var NR=A.jV;switch(VC){case 0:NR=A.aaR(A.acf.Basic);break;
case 1:NR=A.aaR(A.acf.Extended);break;default:throw new Error(A0b+VC.toFixed());
}return NR;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=
C.RatingModeToString;},_className:"Device::RatingModeToString"};C.TableRowsCount={
_Init:function(aArg){this.__proto__=C.TableRowsCount;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::TableRowsCount"};C.MassUnit={Kilogramm:0,Pound:1,LAST:2};C.MassUnitToString={
BU:function(A9){var Bfl=A9;var AqL=A.jV;switch(Bfl){case 0:AqL=A.aaR(A.acf.Blc);
break;case 1:AqL=A.aaR(A.acf.Pound);break;default:throw new Error(A0c+Bfl.toFixed(
));}return AqL;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.
__proto__=C.MassUnitToString;},_className:"Device::MassUnitToString"};C.MinWeightGain=
20;C.MaxWeightGain=2000;C.WeightGainStep=10;C.Int32ArrayWrapper={M0:10,Array:A.abi(
10,0,null),ZT:function(E){if(this.M0===E)return;if(E>10)throw new Error(A0d);this.
M0=E;},Set:function(aIndex,AK){if((aIndex<0)||(aIndex>=this.M0))throw new Error(
AI_);this.Array.Set(aIndex,AK);},Get:function(aIndex){if((aIndex<0)||(aIndex>=this.
M0))throw new Error(AI_);return this.Array.Get(aIndex);},Anq:function(){var QR=0;
var O;for(O=0;O<this.M0;O=O+1)QR=QR+this.Get(O);return QR;},toString:function(){
var A34=this.Array.Get(0).toFixed();var O;for(O=1;O<this.M0;O=O+1)A34=(A34+Mh)+this.
Array.Get(O).toFixed();return A34;},EP:function(aString){var HF=aString.indexOf(
String.fromCharCode(0x2C),0);var A2M=A.jV;var O=0;while(O<10){if(aString===A.jV)
this.Array.Set(O,0);else{if(HF===-1){A2M=aString;aString=A.jV;}else{A2M=A.abV(aString
,HF);aString=A.ab1(aString,0,HF+1);}this.Array.Set(O,A.wz(A2M,0,10));HF=aString.
indexOf(String.fromCharCode(0x2C),0);}O=O+1;}if(aString!==A.jV)A.ab5("%s",A0e);}
,Cj:function(){},E9:function(){var O;for(O=0;O<this.M0;O=O+1)this.Set(O,0);},Av3:
function(A8){var O=0;while(O<this.M0){if(this.Array.Get(O)===A8)return O;O=O+1;}
return-1;},H$:function(){var O=0;var max=-1;while(O<this.M0){if(this.Array.Get(O
)>max)max=this.Array.Get(O);O=O+1;}return max;},_Init:function(aArg){(this.Array=[
]).__proto__=C.Int32ArrayWrapper.Array;this.__proto__=C.Int32ArrayWrapper;A.h7++;
},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Device::Int32ArrayWrapper"};C.ActionToString={BU:function(A9){var
AAa=A9;var Fa=A.jV;switch(AAa){case 4:Fa=A.aaR(A.acf.Alarm);break;case 256:Fa=A.
aaR(A.acf.Weighing);break;case 128:Fa=A.aaR(A.acf.A7s);break;case 16:Fa=A.aaR(A.
acf.AM3);break;case 1:Fa=A.aaR(A.acf.Temperature);break;case 32:Fa=A.aaR(A.acf.AnimalLoss
);break;case 2:Fa=A.aaR(A.acf.Rating);break;case 8:Fa=A.aaR(A.acf.AsU);break;case
64:Fa=A.aaR(A.acf.Unregister);break;case 512:Fa=A.aaR(A.acf.ASV);break;case 1024:
Fa=A.aaR(A.acf.LinkTransponder);break;case 262144:Fa=A.aaR(A.acf.UnlinkTransponder
);break;case 2048:Fa=A.aaR(A.acf.TT);break;case 4096:Fa=A.aaR(A.acf.Calving);break;
case 8192:Fa=A.aaR(A.acf.DryOff);break;case 16384:Fa=A.aaR(A.acf.A8F);break;case
32768:Fa=A.aaR(A.acf.ACL);break;case 524288:Fa=A.aaR(A.acf.ACN);break;case 65536:
Fa=A.aaR(A.acf.Delete);break;case 131072:Fa=A.aaR(A.acf.A8G);break;case 0:Fa=A.aaR(
A.acf.A84);break;default:throw new Error(AI$+AAa.toFixed());}return Fa;},LJ:function(
A9){var AAa=A9;var Fa=A.jV;switch(AAa){case 4:Fa=A.aaR(A.acf.Alarm);break;case 256:
Fa=A.aaR(A.acf.Weighing);break;case 128:Fa=A.aaR(A.acf.A7s);break;case 16:Fa=A.aaR(
A.acf.AM3);break;case 1:Fa=A.aaR(A.acf.Temperature);break;case 32:Fa=A.aaR(A.acf.
AnimalLoss);break;case 2:Fa=A.aaR(A.acf.Rating);break;case 8:Fa=A.aaR(A.acf.AsU);
break;case 64:Fa=A.aaR(A.acf.Unregister);break;case 512:Fa=A.aaR(A.acf.ASV);break;
case 1024:Fa=A.aaR(A.acf.LinkTransponder);break;case 262144:Fa=A.aaR(A.acf.UnlinkTransponder
);break;case 2048:Fa=A.aaR(A.acf.TT);break;case 4096:Fa=A.aaR(A.acf.Calving);break;
case 8192:Fa=A.aaR(A.acf.DryOff);break;case 32768:Fa=A.aaR(A.acf.ACL);break;case
524288:Fa=A.aaR(A.acf.ACN);break;case 65536:Fa=A.aaR(A.acf.Delete);break;case 16384:
case 131072:Fa=A.aaR(A.acf.Blj);break;case 0:Fa=A.aaR(A.acf.A84);break;default:throw new
Error(AI$+AAa.toFixed());}return Fa;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.ActionToString;},_className:"Device::ActionToString"
};C.ACTIONS_COUNT=19;C.PopupTimeout=2000;C.ITable={Filter:null,Id:2,CH:function(
Ad,A5){return 0;},Wj:function(Ad,A5){return A.jV;},AkK:function(G){A.we(this,0);
A.pe([this,this.DY],this);},H_:function(Ad,A5){return false;},Hy:function(Ad,A5){
return this.SF(Ad,A5);},OnSetId:function(E){if(this.Id===E)return;this.Id=E;},B8:
function(){return 0;},Bk:function(E){if(this.Filter===E)return;this.Filter=E;A.abo([
this,this.Ff,this.Fj],0);},Fj:function(Ar){this.Bk(Ar);},Jf:function(Ad,A5){var BC2=
this.Wk(Ad,A5);return A._GetAutoObject(C.Converter).Ba0(BC2);},Wk:function(Ad,A5
){return 0;},SF:function(Ad,A5){return 0;},A73:function(Ad,A5){return this.CH(Ad
,A5);},OT:function(){var Jy=0;var BDM=this.Id;return Jy;},OV:function(Aps){var HJ=
0;var BDM=this.Id;return HJ===1;},Y1:function(){return-1;},Z5:function(Ad,A5,C3){
return false;},Hr:function(Ad,A5,C3){return false;},Z4:function(Ad,A5,C3){return false;
},Op:function(Ad,A5,C3){return false;},Z3:function(Ad,A5,C3){return false;},AcN:
function(Ad,A5,C3){return this.Z4(Ad,A5,C3);},Alg:function(Ad,A5,C3){var BC3=A._GetAutoObject(
C.Converter).Ael(C3);return this.Z5(Ad,A5,BC3);},Bax:function(Ad,A5,C3){return this.
Hr(Ad,A5,C3);},APu:function(Ad,A5){return this.CH(Ad,A5);},Bkl:function(Ad,A5){return this.
CH(Ad,A5);},Bqh:function(Ad,A5,C3){return this.Hr(Ad,A5,C3);},Bqd:function(Ad,A5
,C3){return this.Hr(Ad,A5,C3);},L9:function(aColumn,A8){return-1;},Ano:function(
Ad,A5){return this.CH(Ad,A5);},Bqb:function(Ad,A5,C3){return this.Hr(Ad,A5,C3);}
,ADF:function(Ad,A5){return this.CH(Ad,A5);},AVz:function(Ad,A5,M9){return this.
Hr(Ad,A5,M9);},DY:function(G){this.BzW();},BzW:function(){return-1;},K2:function(
Ad,A5){return 0;},UW:function(Ad,A5,C3){return false;},AeO:function(aColumn,A8){
return-1;},E9:function(){return false;},Bkm:function(Ad,A5){var BC4=this.CH(Ad,A5
);return A._GetAutoObject(C.Converter).BkN(BC4);},Bkr:function(Ad,A5){return this.
CH(Ad,A5);},APC:function(Ad,A5){return this.CH(Ad,A5);},Bqf:function(Ad,A5,C3){var
BC5=A._GetAutoObject(C.Converter).A6G(C3);return this.Hr(Ad,A5,BC5);},Bqg:function(
Ad,A5,C3){return this.Hr(Ad,A5,C3);},Bqm:function(Ad,A5,C3){return this.Hr(Ad,A5
,C3);},Aj8:function(aColumn,A8){return false;},AeH:function(aColumn,A8){return false;
},BkA:function(Ad,A5){return this.CH(Ad,A5);},Bql:function(Ad,A5,C3){return this.
Hr(Ad,A5,C3);},Lr:function(){return this.Q1()>=this.HP();},HP:function(){return 0;
},AbS:function(){return-1;},Q1:function(){return 0;},Ff:function(){return this.Filter;
},_Init:function(aArg){this.__proto__=C.ITable;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Filter)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D
);},I:null,_cycle:0,_observers:null,_className:"Device::ITable"};C.MaxAutoActionsCount=
4;C.WeightRecordingMode={Automatic:0,Manual:1,LAST:2};C.WeightRecordingModeToString={
BU:function(A9){var VC=A9;var NR=A.jV;switch(VC){case 0:NR=A.aaR(A.acf.Automatic
);break;case 1:NR=A.aaR(A.acf.Manual);break;default:throw new Error(AtN+VC.toFixed(
));}return NR;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=
C.WeightRecordingModeToString;},_className:"Device::WeightRecordingModeToString"
};C.BooleanToAutoOnOff={BU:function(A9){switch(A9){case 0:return A.aaR(A.acf.Off
);case 1:return A.aaR(A.acf.Abs);default:return AtI+A9.toFixed();}},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.BooleanToAutoOnOff;}
,_className:"Device::BooleanToAutoOnOff"};C.WeightStep=100;C.WeightRecordingScope={
CurrentWeightOnly:0,BirthWeightOnly:1,BirthAndCurrentWeight:2,NoWeightRecording:
3,LAST:4};C.WeightRecordingScopeToString={BU:function(A9){var Bhl=A9;var ABH=A.jV;
switch(Bhl){case 0:ABH=A.aaR(A.acf.Bi_);break;case 1:ABH=A.aaR(A.acf.BiM);break;
case 2:ABH=A.aaR(A.acf.BiI);break;case 3:ABH=A.aaR(A.acf.BlM);break;default:throw new
Error(AtO+Bhl.toFixed());}return ABH;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.WeightRecordingScopeToString;},_className:"Device::WeightRecordingScopeToString"
};C.BodyTemperature={Undertemperature:0,Normal:1,Elevated:2,Fever:3,LAST:4};C.Kt={
A6d:0,Temperature:1,Rating:2,AfS:3,BEq:4,BE8:5,BHT:6,BFM:7,BGx:8,BFk:9,BGv:10,BGZ:
11,BG0:12,BHY:13,BEB:14,LAST:15};C.AnimalListContentToString={BU:function(A9){var
BdF=A9;var RO=A.jV;switch(BdF){case 0:RO=AtP;break;case 14:RO=AtQ;break;case 2:RO=
Ay2;break;case 1:RO=Ao_;break;case 3:RO=A0f;break;case 4:RO=A0g;break;case 5:RO=
A0h;break;case 6:RO=A0i;break;case 7:RO=A0j;break;case 8:RO=A0k;break;case 9:RO=
A0l;break;case 10:RO=A0m;break;case 11:RO=A0n;break;case 12:RO=A0o;break;case 13:
RO=A0p;break;default:throw new Error(A0q+BdF.toFixed());}return RO;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.AnimalListContentToString;
},_className:"Device::AnimalListContentToString"};C.GenderFilterCriterion={A4:0,
AbK:function(){var Aw=A._NewObject(C.GenderFilterCriterion,0);Aw.Fc(this);return Aw;
},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.GenderFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},_Init:function(aArg){C.FilterCriterion.
_Init.call(this,aArg);this.__proto__=C.GenderFilterCriterion;},_className:"Device::GenderFilterCriterion"
};C.AnimalTypeFilterCriterion={A4:0,AbK:function(){var Aw=A._NewObject(C.AnimalTypeFilterCriterion
,0);Aw.Fc(this);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Aw=(C.AnimalTypeFilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;
},Initialize:function(A5,Ed,A8,Qy){this.ED=A5;this.Operator=Ed;this.A4=A8;this.Wo=
Qy;return this;},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.
__proto__=C.AnimalTypeFilterCriterion;},_className:"Device::AnimalTypeFilterCriterion"
};C.BED={Ave:0,BEC:1,BGh:2,Bae:3,A6P:4,BHz:5,BE6:6,BHy:7,LinkTransponder:8,TT:9,
Weighing:10,Calving:11,LinkNaisId:12,BGY:13,ClearBirthNoticePending:14,DeleteAnimal:
15,ScanNaisId:16,Edit:17,ClearPurchaseNoticePending:18,UNDEFINED:19};C.AutoRegistrationModeToString={
BU:function(A9){var VC=A9;var NR=A.jV;switch(VC){case 0:NR=A.aaR(A.acf.Bi2);break;
case 1:NR=A.aaR(A.acf.BkR);break;case 2:NR=A.aaR(A.acf.Off);break;default:throw new
Error(A0r+VC.toFixed());}return NR;},_Init:function(aArg){C.EnumToString._Init.call(
this,aArg);this.__proto__=C.AutoRegistrationModeToString;},_className:"Device::AutoRegistrationModeToString"
};C.AutoRegistrationMode={UserConfirmed:0,Background:1,Off:2,LAST:3};C.AssessmentFilterCriterion={
A4:0,AbK:function(){var Aw=A._NewObject(C.AssessmentFilterCriterion,0);Aw.Fc(this
);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.AssessmentFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:function(A5,Ed,A8,
Qy){this.ED=A5;this.Operator=Ed;this.A4=A8;this.Wo=Qy;return this;},_Init:function(
aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.AssessmentFilterCriterion;
},_className:"Device::AssessmentFilterCriterion"};C.Ea={Aee:0,Temperature:1,AfS:
2,Rating:3,LAST:4};C.FactoryResetScope={DeviceAndAnimalData:0,AnimalDataOnly:1,DeviceDataOnly:
2,LAST:3};C.FactoryResetScopeToString={BU:function(A9){switch(A9){case 0:return A.
aaR(A.acf.DeviceAndAnimalData);case 1:return A.aaR(A.acf.AnimalDataOnly);case 2:
return A.aaR(A.acf.DeviceDataOnly);default:return A0s+A9.toFixed();}},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.FactoryResetScopeToString;
},_className:"Device::FactoryResetScopeToString"};C.AV$={Cj:function(){A._GetAutoObject(
C.Device).AsN(this.toString());},Init:function(aArg){var B;A.zX([this,this.Bgt],[
B=A._GetAutoObject(C.Device),B.A_l,B.Bcx],0);this.Bgt(this);},Bgt:function(G){this.
EP(A._GetAutoObject(C.Device).AHw);A.we(this,0);},_Init:function(aArg){C.Int32ArrayWrapper.
_Init.call(this,aArg);this.__proto__=C.AV$;this.ZT(3);this.Init(aArg);},_className:
"Device::TemperaturesLowClass"};C.AV_={Init:function(aArg){var B;A.zX([this,this.
Bgr],[B=A._GetAutoObject(C.Device),B.A_k,B.Bcw],0);this.Bgr(this);},Cj:function(
){A._GetAutoObject(C.Device).AsM(this.toString());},Bgr:function(G){this.EP(A._GetAutoObject(
C.Device).AHv);A.we(this,0);},_Init:function(aArg){C.Int32ArrayWrapper._Init.call(
this,aArg);this.__proto__=C.AV_;this.ZT(3);this.Init(aArg);},_className:"Device::TemperaturesHighClass"
};C.ANk={Init:function(aArg){var B;A.zX([this,this.BfX],[B=A._GetAutoObject(C.Device
),B.A9A,B.Bca],0);this.BfX(this);},BfX:function(G){this.EP(A._GetAutoObject(C.Device
).ACk);A.we(this,0);},_Init:function(aArg){C.Int32ArrayWrapper._Init.call(this,aArg
);this.__proto__=C.ANk;this.ZT(3);this.Init(aArg);},_className:"Device::AnimalTypesClass"
};C.UInt64FilterCriterion={A4:0,AbK:function(){var Aw=A._NewObject(C.UInt64FilterCriterion
,0);Aw.Fc(this);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Aw=(C.UInt64FilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:
function(A5,Ed,A8,Qy){this.ED=A5;this.Operator=Ed;this.A4=A8;this.Wo=Qy;return this;
},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.
UInt64FilterCriterion;},_className:"Device::UInt64FilterCriterion"};C.BooleanToAssignedUnassignedString={
BU:function(A9){switch(A9){case 0:return A.aaR(A.acf.Afg);case 1:return A.aaR(A.
acf.Bip);default:return AtI+A9.toFixed();}},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.BooleanToAssignedUnassignedString;},_className:
"Device::BooleanToAssignedUnassignedString"};C.BH={UNDEFINED:0,AT:1,BA:2,BE:3,BEI:
4,BEX:5,BEY:6,BEZ:7,BE0:8,BE1:9,BFa:10,BFb:11,BFl:12,BFm:13,BFB:14,FR:15,GR:16,BFN:
17,BFO:18,BFV:19,BFW:20,BF1:21,BF2:22,BF3:23,BF4:24,BF$:25,BGn:26,BGo:27,BGE:28,
BGF:29,BGW:30,BGX:31,BHc:32,BHd:33,BHe:34,BHs:35,BHt:36,BHM:37,Ba1:38,BHN:39,LAST:
40};C.CountryToString={BU:function(A9){var IJ=A9;var FK=A.jV;switch(IJ){case 1:FK=
A.aaR(A.acm.BiA);break;case 2:FK=A.aaR(A.acm.BiN);break;case 3:FK=A.aaR(A.acm.BiH
);break;case 4:FK=A.aaR(A.acm.BiP);break;case 5:FK=A.aaR(A.acm.BiS);break;case 6:
FK=A.aaR(A.acm.Bq9);break;case 7:FK=A.aaR(A.acm.BiV);break;case 8:FK=A.aaR(A.acm.
Bi$);break;case 9:FK=A.aaR(A.acm.Bja);break;case 10:FK=A.aaR(A.acm.Bkg);break;case
11:FK=A.aaR(A.acm.Bjh);break;case 12:FK=A.aaR(A.acm.BjT);break;case 13:FK=A.aaR(
A.acm.Bqy);break;case 14:FK=A.aaR(A.acm.Bj6);break;case 15:FK=A.aaR(A.acm.Bkc);break;
case 16:FK=A.aaR(A.acm.BkI);break;case 17:FK=A.aaR(A.acm.Bi9);break;case 18:FK=A.
aaR(A.acm.BkO);break;case 19:FK=A.aaR(A.acm.BkX);break;case 20:FK=A.aaR(A.acm.Bk9
);break;case 21:FK=A.aaR(A.acm.Bk$);break;case 22:FK=A.aaR(A.acm.Blk);break;case
23:FK=A.aaR(A.acm.Blo);break;case 24:FK=A.aaR(A.acm.Blh);break;case 25:FK=A.aaR(
A.acm.Blq);break;case 26:FK=A.aaR(A.acm.BlG);break;case 27:FK=A.aaR(A.acm.BlN);break;
case 28:FK=A.aaR(A.acm.Bpt);break;case 29:FK=A.aaR(A.acm.Bpu);break;case 30:FK=A.
aaR(A.acm.BpZ);break;case 31:FK=A.aaR(A.acm.Bp1);break;case 32:FK=A.aaR(A.acm.Bq8
);break;case 33:FK=A.aaR(A.acm.Bqx);break;case 34:FK=A.aaR(A.acm.Bqw);break;case
35:FK=A.aaR(A.acm.Brx);break;case 36:FK=A.aaR(A.acm.Brg);break;case 37:FK=A.aaR(
A.acm.BrB);break;case 38:FK=A.aaR(A.acm.Ba1);break;case 39:FK=A.aaR(A.acm.BrA);break;
case 0:FK=A.aaR(A.acf.Unknown);break;default:throw new Error(Af2+IJ.toFixed());}
return FK;},LJ:function(A9){var IJ=A9;var BG=A.jV;switch(IJ){case 1:BG=RD;break;
case 2:BG=Aap;break;case 3:BG=Vc;break;case 4:BG=Xt;break;case 5:BG=ID;break;case
6:BG=Aaz;break;case 7:BG=Tr;break;case 8:BG=Aar;break;case 9:BG=Xu;break;case 10:
BG=Pp;break;case 11:BG=Aas;break;case 12:BG=Aat;break;case 13:BG=Aay;break;case 14:
BG=Ve;break;case 15:BG=Xv;break;case 16:BG=Aau;break;case 17:BG=Vd;break;case 18:
BG=Ov;break;case 19:BG=RE;break;case 20:BG=Xw;break;case 21:BG=Xx;break;case 22:
BG=Xy;break;case 23:BG=Aav;break;case 24:BG=Vf;break;case 25:BG=Xz;break;case 26:
BG=XA;break;case 27:BG=Ts;break;case 28:BG=Tt;break;case 29:BG=RF;break;case 30:
BG=Aaw;break;case 31:BG=Tu;break;case 32:BG=XB;break;case 33:BG=AfY;break;case 34:
BG=Aax;break;case 35:BG=AaA;break;case 36:BG=Aaq;break;case 37:BG=Vg;break;case 38:
BG=KN;break;case 39:BG=Ada;break;case 0:BG=AJa;break;default:throw new Error(Af2+
IJ.toFixed());}return BG;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg
);this.__proto__=C.CountryToString;},_className:"Device::CountryToString"};C.EaseOfDelivery={
Unspecified:0,Easy:1,Moderate:2,Difficult:3,Surgery:4,LAST:5};C.EaseOfDeliveryToString={
BU:function(A9){var Bee=A9;var Aun=A.jV;switch(Bee){case 0:Aun=A.aaR(A.acf.Unspecified
);break;case 1:Aun=A.aaR(A.acf.Easy);break;case 2:Aun=A.aaR(A.acf.Moderate);break;
case 3:Aun=A.aaR(A.acf.Difficult);break;case 4:Aun=A.aaR(A.acf.Surgery);break;default:
throw new Error(Ay3+Bee.toFixed());}return Aun;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.EaseOfDeliveryToString;},_className:"Device::EaseOfDeliveryToString"
};C.WhereAbouts={UNB:0,EZU:1,EMA:2,VZU:3,VMA:4,VIV:5,TOT:6,V48:7,V3T:8,MGE:9,VKB:
10,LAST:11};C.WhereAboutsToString={BU:function(A9){var Bie=A9;var Abg=A.jV;switch(
Bie){case 0:Abg=A.aaR(A.acf.Unknown);break;case 1:Abg=A.aaR(A.acf.BrK);break;case
2:Abg=A.aaR(A.acf.BrJ);break;case 3:Abg=A.aaR(A.acf.BrS);break;case 4:Abg=A.aaR(
A.acf.BrR);break;case 5:Abg=A.aaR(A.acf.BrP);break;case 6:Abg=A.aaR(A.acf.BrM);break;
case 7:Abg=A.aaR(A.acf.BrO);break;case 8:Abg=A.aaR(A.acf.BrN);break;case 9:Abg=A.
aaR(A.acf.BrL);break;case 10:Abg=A.aaR(A.acf.BrQ);break;default:throw new Error(
A0t+Bie.toFixed());}return Abg;},_Init:function(aArg){C.EnumToString._Init.call(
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
A.ack.XZZ);break;default:throw new Error(Ay4+Bv.toFixed());}return BN;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.BreedToString;},_className:
"Device::BreedToString"};C.T6={timer:null,Q:null,Ee:0,Dy:0,J4:0,PQ:1000,P0:1000,
Bw:false,Cy:false,B5:true,My:function(G){var F;if(!this.timer)return;if(this.Ee<
0){this.Dy=this.timer.Bp;this.Ee=0;}var Av=(this.timer.Bp-this.Dy)|0;var OJ=this.
PQ;var Hj=this.P0+this.PQ;var LV=0;var Jv=this.Ee;if(!Jv&&(Av>=OJ)){Jv=1;Av=Av-OJ;
}if((Jv>0)&&(Av>=Hj)){var In=(Av/Hj)|0;Av=Av-(In*Hj);Jv=Jv+In;}if((Jv>2)&&!this.
J4)Jv=1;if(Jv!==this.Ee){this.Dy=this.timer.Bp-(((B=Av)<0)?B+0x100000000:B);this.
Ee=Jv;}if(Jv>0)LV=this.P0;var KR=(Jv>=this.J4)&&(this.J4>0);if(!!this.Q){if((!KR&&(
Av>=LV))&&((F=this.Q,F[1].call(F[0]))!==this.Cy))(F=this.Q,F[2].call(F[0],this.Cy
));if((KR||((Av<LV)&&(Jv>0)))&&((F=this.Q,F[1].call(F[0]))!==this.B5))(F=this.Q,
F[2].call(F[0],this.B5));}if(KR)this.Aq(false);},HT:function(E){if(E<0)E=0;this.
J4=E;},Fu:function(E){if(E<100)E=100;this.PQ=E;},UM:function(E){if(E<0)E=0;this.
P0=E;},Aq:function(E){if(this.Bw===E)return;this.Bw=E;if(!E&&!!this.timer){A.z9([
this,this.My],this.timer,0);this.timer=null;}if(E){this.timer=A._GetAutoObject(A.
acl.AeE);A.zV([this,this.My],this.timer,0);this.Ee=-1;}},_Init:function(aArg){this.
__proto__=C.T6;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);
if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::BoolEffect"
};C.Is={AnimalId:0,TransponderId:1,BGc:2,BGb:3,BGf:4,BGe:5};C.AvE={BEG:0,BFe:1};
C.AnimalIdGenerationMethodToString={BU:function(A9){var AlW=A9;var ApC=A.jV;switch(
AlW){case 0:ApC=A.aaR(A.acf.UE);break;case 1:ApC=A.aaR(A.acf.Transponder);break;
case 3:ApC=(A.aaR(A.acf.Manual)+NJ)+A.aaR(A.acf.Male);break;case 2:ApC=(A.aaR(A.
acf.Manual)+NJ)+A.aaR(A.acf.Female);break;case 4:ApC=(A.aaR(A.acf.Manual)+NJ)+A.
aaR(A.acf.Unknown);break;case 5:ApC=(A.aaR(A.acf.Manual)+NJ)+Ay5;break;default:throw new
Error(A0u+AlW.toFixed());}return ApC;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.AnimalIdGenerationMethodToString;},_className:"Device::AnimalIdGenerationMethodToString"
};C.DirectionOfCountingToString={BU:function(A9){var Az$=A9;var A2T=A.jV;switch(
Az$){case 0:A2T=A0v;break;case 1:A2T=A0w;break;default:throw new Error(AJb+Az$.toFixed(
));}return A2T;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.
__proto__=C.DirectionOfCountingToString;},_className:"Device::DirectionOfCountingToString"
};C.EnumToIcon={Atp:function(A9){throw new Error(AtD+A9.toFixed());},Atq:function(
A9){throw new Error(AtD+A9.toFixed());},_Init:function(aArg){this.__proto__=C.EnumToIcon;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:
0,_observers:null,_className:"Device::EnumToIcon"};C.AeD={Atp:function(A9){return A.
aaL(A.ach.AVY);},Atq:function(A9){var Az$=A9;var RZ=-1;switch(Az$){case 0:RZ=3;break;
case 1:RZ=2;break;default:throw new Error(AJc+Az$.toFixed());}return RZ;},_Init:
function(aArg){C.EnumToIcon._Init.call(this,aArg);this.__proto__=C.AeD;},_className:
"Device::DirectionOfCountingToIcon"};C.Aei={Atp:function(A9){return A.aaL(A.ach.
AVW);},Atq:function(A9){var AlW=A9;var RZ=-1;switch(AlW){case 0:RZ=0;break;case 1:
RZ=6;break;case 3:RZ=4;break;case 2:RZ=5;break;case 4:RZ=2;break;case 5:RZ=3;break;
default:throw new Error(AJc+AlW.toFixed());}return RZ;},_Init:function(aArg){C.EnumToIcon.
_Init.call(this,aArg);this.__proto__=C.Aei;},_className:"Device::AnimalIdGenerationMethodToIcon"
};C.PW={UNDEFINED:0,SH:1,APF:2,ASF:3,APE:4,A8Z:5,HE:6,Bac:7,A6u:8,ANv:9,AVo:10,BE:
11,BB:12,A8L:13,AVp:14,AVq:15,AV3:16};C.GermanStateToString={BU:function(A9){var
Bq=A9;var GI=A.jV;switch(Bq){case 1:GI=A.aaR(A.acp.SH);break;case 2:GI=A.aaR(A.acp.
APF);break;case 3:GI=A.aaR(A.acp.ASF);break;case 4:GI=A.aaR(A.acp.APE);break;case
5:GI=A.aaR(A.acp.A8Z);break;case 6:GI=A.aaR(A.acp.HE);break;case 7:GI=A.aaR(A.acp.
Bac);break;case 8:GI=A.aaR(A.acp.A6u);break;case 9:GI=A.aaR(A.acp.ANv);break;case
10:GI=A.aaR(A.acp.AVo);break;case 11:GI=A.aaR(A.acp.BE);break;case 12:GI=A.aaR(A.
acp.BB);break;case 13:GI=A.aaR(A.acp.A8L);break;case 14:GI=A.aaR(A.acp.AVp);break;
case 15:GI=A.aaR(A.acp.AVq);break;case 16:GI=A.aaR(A.acp.AV3);break;case 0:GI=A.
aaR(A.acf.Unknown);break;default:throw new Error(AtR+Bq.toFixed());}return GI;},
LJ:function(A9){var Bq=A9;var GI=A.jV;switch(Bq){case 1:GI=A.aaR(A.acp.Bp2);break;
case 2:GI=A.aaR(A.acp.APF);break;case 3:GI=A.aaR(A.acp.ASF);break;case 4:GI=A.aaR(
A.acp.APE);break;case 5:GI=A.aaR(A.acp.BlD);break;case 6:GI=A.aaR(A.acp.HE);break;
case 7:GI=A.aaR(A.acp.BpE);break;case 8:GI=A.aaR(A.acp.BiD);break;case 9:GI=A.aaR(
A.acp.ANv);break;case 10:GI=A.aaR(A.acp.AVo);break;case 11:GI=A.aaR(A.acp.BE);break;
case 12:GI=A.aaR(A.acp.BB);break;case 13:GI=A.aaR(A.acp.Blp);break;case 14:GI=A.
aaR(A.acp.AVp);break;case 15:GI=A.aaR(A.acp.AVq);break;case 16:GI=A.aaR(A.acp.AV3
);break;case 0:GI=A.aaR(A.acf.Unknown);break;default:throw new Error(AtR+Bq.toFixed(
));}return GI;},Brl:function(A9){var Bq=A9;var Gm=-1;switch(Bq){case 0:Gm=0;break;
case 1:Gm=1;break;case 2:Gm=2;break;case 3:Gm=3;break;case 4:Gm=4;break;case 5:Gm=
5;break;case 6:Gm=6;break;case 7:Gm=7;break;case 8:Gm=8;break;case 9:Gm=9;break;
case 10:Gm=10;break;case 11:Gm=11;break;case 12:Gm=12;break;case 13:Gm=13;break;
case 14:Gm=14;break;case 15:Gm=15;break;case 16:Gm=16;break;default:throw new Error(
AtR+Bq.toFixed());}return Gm;},Brm:function(A9){var Bq=A9;var Gm=A.jV;switch(Bq){
case 1:Gm=A0x;break;case 2:Gm=A0y;break;case 3:Gm=A0z;break;case 4:Gm=A0A;break;
case 5:Gm=A0B;break;case 6:Gm=A0C;break;case 7:Gm=AJd;break;case 8:Gm=A0D;break;
case 9:Gm=A0E;break;case 10:Gm=AIG;break;case 11:Gm=Vc;break;case 12:Gm=A0F;break;
case 13:Gm=A0G;break;case 14:Gm=A0H;break;case 15:Gm=A0I;break;case 16:Gm=A0J;break;
case 0:Gm=AJa;break;default:throw new Error(AtR+Bq.toFixed());}return Gm;},_Init:
function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.GermanStateToString;
},_className:"Device::GermanStateToString"};C.EartagNrAssignmentMode={OneSingleRange:
0,TwoNumberRanges:1,LAST:2};C.EartagNrAssignmentModeToString={LJ:function(A9){var
VC=A9;var NR=A.jV;switch(VC){case 0:NR=AJe;break;case 1:NR=A0K;break;default:throw new
Error(Ao$+VC.toFixed());}return NR;},BU:function(A9){var VC=A9;var NR=A.jV;switch(
VC){case 0:NR=A.aaR(A.acf.Bpm);break;case 1:NR=A.aaR(A.acf.Brz);break;default:throw new
Error(Ao$+VC.toFixed());}return NR;},_Init:function(aArg){C.EnumToString._Init.call(
this,aArg);this.__proto__=C.EartagNrAssignmentModeToString;},_className:"Device::EartagNrAssignmentModeToString"
};C.BEz={BGt:0,BGj:1,BFv:2,BFw:3,BFx:4,BHu:5};C.EnumToCodeset={Am9:function(Air){
throw new Error(A0L+Air.toFixed());},AeG:function(A9){throw new Error(AtD+A9.toFixed(
));},ArA:function(){A.ab5("%s",AJf);return 0;},H$:function(){A.ab5("%s",AJf);return 0;
},_Init:function(aArg){this.__proto__=C.EnumToCodeset;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::EnumToCodeset"};C.Nl={Am9:function(Air){var Bv;switch(Air){case 1:Bv=1;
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
Bv=98;break;default:Bv=0;}return Bv;},AeG:function(A9){var Bv=A9;var BP=0;switch(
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
case 97:BP=110;break;case 98:BP=111;break;default:throw new Error(AtS+Bv.toFixed(
));}return BP;},ArA:function(){return 0;},H$:function(){return 111;},_Init:function(
aArg){C.EnumToCodeset._Init.call(this,aArg);this.__proto__=C.Nl;},_className:"Device::BreedToHitCodeset"
};C.ReasonOfLeaving={Unknown:0,BaJ:1,R8:2,A$7:3,A8n:4,BGD:5,Ba2:6,A8V:7,A6O:8,A$3:
9,A8T:10,A6S:11,BGT:12,BGU:13,LAST:14};C.ReasonOfLeavingToString={BU:function(A9
){var Ad0=A9;var TM=A.jV;switch(Ad0){case 0:TM=A.aaR(A.acf.Unknown);break;case 1:
TM=A.aaR(A.acf.BaJ);break;case 2:TM=A.aaR(A.acf.R8);break;case 3:TM=A.aaR(A.acf.
A$7);break;case 4:TM=A.aaR(A.acf.A8n);break;case 5:TM=A.aaR(A.acf.Bpn);break;case
6:TM=A.aaR(A.acf.Ba2);break;case 7:TM=A.aaR(A.acf.A8V);break;case 8:TM=A.aaR(A.acf.
A6O);break;case 9:TM=A.aaR(A.acf.A$3);break;case 10:TM=A.aaR(A.acf.A8T);break;case
11:TM=A.aaR(A.acf.A6S);break;case 12:TM=A.aaR(A.acf.Bpy);break;case 13:TM=A.aaR(
A.acf.Bpx);break;default:throw new Error(Ay6+Ad0.toFixed());}return TM;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.ReasonOfLeavingToString;
},_className:"Device::ReasonOfLeavingToString"};C.AhX={Am9:function(Air){var PC;
switch(Air){case 1:PC=1;break;case 2:PC=2;break;case 3:PC=3;break;case 4:PC=4;break;
case 5:PC=5;break;case 6:PC=6;break;case 7:PC=7;break;case 8:PC=8;break;case 9:PC=
9;break;case 10:PC=10;break;case 11:PC=11;break;case 12:PC=12;break;case 13:PC=13;
break;default:PC=0;}return PC;},AeG:function(A9){var PC=A9;var Ju=0;switch(PC){case
0:Ju=0;break;case 2:Ju=2;break;case 8:Ju=8;break;case 11:Ju=11;break;case 4:Ju=4;
break;case 10:Ju=10;break;case 7:Ju=7;break;case 5:Ju=5;break;case 9:Ju=9;break;
case 3:Ju=3;break;case 12:Ju=12;break;case 13:Ju=13;break;case 1:Ju=1;break;case
6:Ju=6;break;default:throw new Error(AtT+PC.toFixed());}return Ju;},ArA:function(
){return 0;},H$:function(){return 13;},_Init:function(aArg){C.EnumToCodeset._Init.
call(this,aArg);this.__proto__=C.AhX;},_className:"Device::ReasonOfLeavingToCodeset"
};C.K_={Am9:function(Air){var Lj;switch(Air){case 1:Lj=1;break;case 2:Lj=2;break;
case 3:Lj=3;break;case 4:Lj=4;break;case 5:Lj=5;break;case 6:Lj=6;break;case 7:Lj=
7;break;case 8:Lj=8;break;case 9:Lj=9;break;case 10:Lj=10;break;default:Lj=0;}return Lj;
},AeG:function(A9){var Lj=A9;var Ju=0;switch(Lj){case 0:Ju=0;break;case 2:Ju=2;break;
case 1:Ju=1;break;case 9:Ju=9;break;case 6:Ju=6;break;case 8:Ju=8;break;case 7:Ju=
7;break;case 5:Ju=5;break;case 10:Ju=10;break;case 4:Ju=4;break;case 3:Ju=3;break;
default:throw new Error(AtT+Lj.toFixed());}return Ju;},ArA:function(){return 0;}
,H$:function(){return 10;},_Init:function(aArg){C.EnumToCodeset._Init.call(this,
aArg);this.__proto__=C.K_;},_className:"Device::WhereAboutsToCodeset"};C.Anf={_Init:
function(aArg){this.__proto__=C.Anf;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::EmptyClass"
};C.CalfDeregistrationsTableFields={Year:0,Deregistrations:1,Deaths:2};C.CalfDeregistrations={
Deregistrations:0,Deaths:0,Year:0,EP:function(Ad,AH){var HJ=C.Row.EP.call(this,Ad
,AH);if(HJ&&!!AH){this.Ak4(AH.CH(Ad,0));this.Axd(AH.CH(Ad,1));this.Axc(AH.CH(Ad,
2));}return HJ;},Cj:function(AH){var HJ=C.Row.Cj.call(this,AH);if(HJ&&!!AH){var Jy=
AH.OT();if(Jy<=0)A.ab5("%s",Tv);else{if(this.Any())this.CN=AH.Y1();AH.Hr(this.CN
,0,this.Year);AH.Hr(this.CN,1,this.Deregistrations);AH.Hr(this.CN,2,this.Deaths);
AH.OV(Jy);}}return HJ;},Gu:function(){C.Row.Gu.call(this);this.Ak4(-1);},E9:function(
){C.Row.E9.call(this);this.Ak4(0);this.Axd(0);this.Axc(0);},Axd:function(E){if(this.
Deregistrations===E)return;this.Deregistrations=E;A.abo([this,this.Bmd,this.Axd]
,0);},Axc:function(E){if(this.Deaths===E)return;this.Deaths=E;A.abo([this,this.Bmb
,this.Axc],0);},Ak4:function(E){if(this.Year===E)return;this.Year=E;A.abo([this,
this.Ask,this.Ak4],0);},Bmd:function(){return this.Deregistrations;},Bmb:function(
){return this.Deaths;},Ask:function(){return this.Year;},_Init:function(aArg){C.
Row._Init.call(this,aArg);this.__proto__=C.CalfDeregistrations;this.TableId=4;},
_className:"Device::CalfDeregistrations"};C.AvC={Undefined:0,Display:1,Bab:2,Bao:
3,Bbj:4,BFP:5,BG5:6,BHF:7,BGa:8,BE2:9,BEo:10,A7M:11,Bad:12,BHP:13,A8Y:14,BHS:15};
C.DeviceComponentToString={BU:function(A9){var Bd9=A9;var QF=A.jV;switch(Bd9){case
0:QF=A0M;break;case 10:QF=A.aaR(A.acf.Bif);break;case 9:QF=A.aaR(A.acf.BiU);break;
case 1:QF=A.aaR(A.acf.BjI);break;case 11:QF=A.aaR(A.acf.A7M);break;case 5:QF=A.aaR(
A.acf.BrT);break;case 8:QF=A.aaR(A.acf.BjK);break;case 14:QF=A.aaR(A.acf.A8Y);break;
case 2:QF=A.aaR(A.acf.Bab);break;case 12:QF=A.aaR(A.acf.Bad);break;case 6:QF=A.aaR(
A.acf.BpD);break;case 3:QF=A.aaR(A.acf.Bao);break;case 7:QF=A.aaR(A.acf.BjL);break;
case 13:QF=A.aaR(A.acf.Bjk);break;case 15:QF=A.aaR(A.acf.BrX);break;case 4:QF=A.
aaR(A.acf.Bbj);break;default:throw new Error(A0N+Bd9.toFixed());}return QF;},_Init:
function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.DeviceComponentToString;
},_className:"Device::DeviceComponentToString"};C.Ahe={Am9:function(Air){return Air;
},AeG:function(A9){return A9;},ArA:function(){return 0;},H$:function(){return 4;
},_Init:function(aArg){C.EnumToCodeset._Init.call(this,aArg);this.__proto__=C.Ahe;
},_className:"Device::EaseOfDeliveryToCodeset"};C.Afe={Atp:function(A9){return A.
aaL(A.ach.AQR);},Atq:function(A9){var Bej=A9;var RZ=-1;switch(Bej){case 0:RZ=0;break;
case 1:RZ=1;break;case 2:RZ=2;break;default:throw new Error(A0O+Bej.toFixed());}
return RZ;},_Init:function(aArg){C.EnumToIcon._Init.call(this,aArg);this.__proto__=
C.Afe;},_className:"Device::MotherSelectionFilterModeToIcon"};C.WhereAboutsFilterCriterion={
A4:0,AbK:function(){var Aw=A._NewObject(C.WhereAboutsFilterCriterion,0);Aw.Fc(this
);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Aw=(C.WhereAboutsFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Aw)this.A4=Aw.A4;},Initialize:function(A5,Ed,A8,
Qy){this.ED=A5;this.Operator=Ed;this.A4=A8;this.Wo=Qy;return this;},_Init:function(
aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.WhereAboutsFilterCriterion;
},_className:"Device::WhereAboutsFilterCriterion"};C.BGm={AOG:0,BE_:1,AQq:2,LAST:
3};C.BHw={GO:0,AWH:1,Hn:2,Year:3,LAST:4};C.TimespanDaysToString={BU:function(A9){
var BhN=A9;var ABU=A.jV;switch(BhN){case 0:ABU=A.aaR(A.acf.A66);break;case 1:ABU=
A.aaR(A.acf.AWH);break;case 2:ABU=A.aaR(A.acf.Hn);break;case 3:ABU=A.aaR(A.acf.Year
);break;default:throw new Error(AJg+BhN.toFixed());}return ABU;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.TimespanDaysToString;
},_className:"Device::TimespanDaysToString"};C.Aak={BGz:0,BFf:1,BFR:2,BFU:3,BFT:
4,BFg:5,BFS:6,LAST:7};C.USBStateToString={BU:function(A9){var Bh$=A9;var Bq=A.jV;
switch(Bh$){case 0:Bq=AJh;break;case 2:Bq=AlL;break;case 1:Bq=A0P;break;case 5:Bq=
A0Q;break;case 3:Bq=A0R;break;case 4:Bq=A0S;break;case 6:Bq=Ay7;break;default:throw new
Error(AIx+Bh$.toFixed());}return Bq;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.USBStateToString;},_className:"Device::USBStateToString"
};C.Wc={Undefined:0,BFQ:1,BEA:2,BGV:3,BF5:4,AOu:5};C.Ayh={AC1:A.jV,Timestamp:0,AEO:
0,AET:0,AG3:0,OnSetTimestamp:function(E){if(this.Timestamp===E)return;this.Timestamp=
E;},AF2:function(E){if(this.AEO===E)return;this.AEO=E;},AF8:function(E){if(this.
AET===E)return;this.AET=E;},AGg:function(E){if(this.AG3===E)return;this.AG3=E;},
AFH:function(E){if(this.AC1===E)return;this.AC1=E;},_Init:function(aArg){this.__proto__=
C.Ayh;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Device::SoftwareVersionInformation"};C.Av7={
Timestamp:0,ASt:0,ASu:0,AWj:0,AWk:0,AWi:0,ASs:0,OnSetTimestamp:function(E){if(this.
Timestamp===E)return;this.Timestamp=E;},AFZ:function(E){if(this.ASt===E)return;this.
ASt=E;},AF0:function(E){if(this.ASu===E)return;this.ASu=E;},AGu:function(E){if(this.
AWj===E)return;this.AWj=E;},AGv:function(E){if(this.AWk===E)return;this.AWk=E;},
AGt:function(E){if(this.AWi===E)return;this.AWi=E;},AFY:function(E){if(this.ASs===
E)return;this.ASs=E;},_Init:function(aArg){this.__proto__=C.Av7;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::HardwareVersionInformation"};C.Aq_={Undefined:0,BFG:1,BEO:2};C.AgX={Manual:
0,TransponderId:1,LAST:2};C.AnimalIdAutoGenerationMethodToString={BU:function(A9
){var BdD=A9;var A2n=A.jV;switch(BdD){case 0:A2n=A.aaR(A.acf.A6W);break;case 1:A2n=
A.aaR(A.acf.A7b);break;default:throw new Error(AtU+BdD.toFixed());}return A2n;},
_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.AnimalIdAutoGenerationMethodToString;
},_className:"Device::AnimalIdAutoGenerationMethodToString"};C.Hn={A6E:0,AED:1,ADm:
2,AEP:3,ACm:4,AER:5,AEF:6,AEE:7,ACt:8,AG_:9,AE4:10,AE2:11,AC9:12,LAST:13};C.MonthToString={
BU:function(A9){var Bfr=A9;var XZ=A.jV;switch(Bfr){case 1:XZ=A.aaR(A.act.AED);break;
case 2:XZ=A.aaR(A.act.ADm);break;case 3:XZ=A.aaR(A.act.AEP);break;case 4:XZ=A.aaR(
A.act.ACm);break;case 5:XZ=A.aaR(A.act.AER);break;case 6:XZ=A.aaR(A.act.AEF);break;
case 7:XZ=A.aaR(A.act.AEE);break;case 8:XZ=A.aaR(A.act.ACt);break;case 9:XZ=A.aaR(
A.act.AG_);break;case 10:XZ=A.aaR(A.act.AE4);break;case 11:XZ=A.aaR(A.act.AE2);break;
case 12:XZ=A.aaR(A.act.AC9);break;default:throw new Error(AJi+Bfr.toFixed());}return XZ;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.MonthToString;
},_className:"Device::MonthToString"};C.Sv={FileName:A.jV,As$:0,BH:0,EI:0,Wc:0,AVP:
false,E9:function(){this.EQ(0);this.Wc=2;this.FileName=A.jV;this.As$=0;this.AVP=
false;this.BH=0;},EQ:function(E){if(this.EI===E)return;this.EI=E;A.abo([this,this.
S0,this.EQ],0);},S0:function(){return this.EI;},_Init:function(aArg){this.__proto__=
C.Sv;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){}
,_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Device::DataExportContext"};C.AWO={Init:function(
aArg){var B;A.zX([this,this.BgG],[B=A._GetAutoObject(C.Device),B.A_x,B.BcE],0);this.
BgG(this);},Cj:function(){A._GetAutoObject(C.Device).AsS(this.toString());},BgG:
function(G){this.EP(A._GetAutoObject(C.Device).AHT);A.we(this,0);},_Init:function(
aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWO;this.ZT(3);
this.Init(aArg);},_className:"Device::WeightGainsLowClass"};C.AWN={Init:function(
aArg){var B;A.zX([this,this.BgE],[B=A._GetAutoObject(C.Device),B.A_w,B.BcD],0);this.
BgE(this);},Cj:function(){A._GetAutoObject(C.Device).AsR(this.toString());},BgE:
function(G){this.EP(A._GetAutoObject(C.Device).AHS);A.we(this,0);},_Init:function(
aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWN;this.ZT(3);
this.Init(aArg);},_className:"Device::WeightGainsHighClass"};C.AWQ={Init:function(
aArg){var B;A.zX([this,this.BgI],[B=A._GetAutoObject(C.Device),B.A_A,B.BcH],0);this.
BgI(this);},Cj:function(){A._GetAutoObject(C.Device).AsT(this.toString());},BgI:
function(G){this.EP(A._GetAutoObject(C.Device).AHW);A.we(this,0);},_Init:function(
aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWQ;this.ZT(3);
this.Init(aArg);},_className:"Device::WeightValuesBirthClass"};C.AWM={Init:function(
aArg){var B;A.zX([this,this.BgC],[B=A._GetAutoObject(C.Device),B.A_v,B.BcC],0);this.
BgC(this);},Cj:function(){A._GetAutoObject(C.Device).AsQ(this.toString());},BgC:
function(G){this.EP(A._GetAutoObject(C.Device).AHR);A.we(this,0);},_Init:function(
aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWM;this.ZT(3);
this.Init(aArg);},_className:"Device::WeightGainsAverageClass"};C.ANl={Init:function(
aArg){var B;A.zX([this,this.BfY],[B=A._GetAutoObject(C.Device),B.A9B,B.Bcb],0);this.
BfY(this);},BfY:function(G){this.EP(A._GetAutoObject(C.Device).ACl);A.we(this,0);
},_Init:function(aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=
C.ANl;this.ZT(3);this.Init(aArg);},_className:"Device::AnimalTypesWeightGainsClass"
};C.BGp={BGs:0,BGg:1,BE9:2,BHQ:3,Unknown:4};C.BEM={None:0,BGB:1,BGu:2,BGq:3,BGr:
4};C.BHK={A9b:0,Manual:1,TransponderId:2,NaisId:3,LAST:4};C.TransponderLinkageIdChangeMethodToString={
BU:function(A9){var BhS=A9;var ABW=A.jV;switch(BhS){case 0:ABW=A.aaR(A.acf.A9b);
break;case 1:ABW=A.aaR(A.acf.A6W);break;case 2:ABW=A.aaR(A.acf.A7b);break;case 3:
ABW=A.aaR(A.acf.Bji);break;default:throw new Error(AJj+BhS.toFixed());}return ABW;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.TransponderLinkageIdChangeMethodToString;
},_className:"Device::TransponderLinkageIdChangeMethodToString"};C.A$4={BgR:function(
Pu){if((Pu.length>=14)&&(A.abV(Pu,2)===KN)){var ApB=A.ab0(A.ab2(A.abV(Pu,14),12)
,0,10);return(A._GetAutoObject(C.Converter).Ag_(38)*1000000000000)+ApB;}else if((
Pu.length===11)&&(A.abV(Pu,2)===RD)){var ApB=A.ab0(A.ab2(Pu,9),0,10);return(A._GetAutoObject(
C.Converter).Ag_(1)*1000000000000)+ApB;}else if(((Pu.length===16)&&A._GetAutoObject(
A.acj.T4).AHM(Pu))&&(A.ab0(A.abV(Pu,4),0,10)===756))return A.ab0(Pu,0,10);var Kn=
A.ab0(A.abV(Pu,15),0,10);var IJ=A._GetAutoObject(C.Converter).Tm(Kn);if(!!IJ){if(
IJ===10){if((((Pu.length!==16)||!A._GetAutoObject(A.acj.T4).AHM(Pu))||!!A._GetAutoObject(
C.Converter).BaX(Kn))||!A._GetAutoObject(C.Converter).AWn(Kn))return 0;else return Kn;
}else return Kn;}else{IJ=A._GetAutoObject(C.Converter).Tm(A._GetAutoObject(C.Device
).O$);if(!!IJ&&(IJ===10)){if(!A._GetAutoObject(A.acj.T4).AHM(Pu))return 0;if((Pu.
length===14)||(Pu.length===12)){var ApB=A.ab0(A.abV(Pu,Pu.length-2),0,10);var AKW=
A._GetAutoObject(C.Converter).AWn(ApB);if((ApB>0)&&!!AKW)return(A._GetAutoObject(
C.Converter).Ag_(IJ)*1000000000000)+ApB;}}}return 0;},BgQ:function(JO){if(!((JO.
length===8)||((JO.length===10)&&A._GetAutoObject(A.acj.T4).AHM(JO))))return 0;var
ABl=A._NewObject(A.Core.Bp,0);var A48=false;var A5b=A.abW(JO,4,4);var Auv=A.wz(A5b
,0,10);if((Auv<2000)||(Auv>2100)){A5b=A.abV(JO,4);Auv=A.wz(A5b,0,10);A48=true;}if((
Auv<2000)||(Auv>2100))return 0;ABl.Year=Auv;var ALG;var AAs;if(A48){ALG=A.abW(JO
,4,2);AAs=A.wz(ALG,0,10);}else{ALG=A.abW(JO,2,2);AAs=A.wz(ALG,0,10);}if((AAs<1)||(
AAs>12))return 0;ABl.UO(AAs);var ALF;var AAr;if(A48){ALF=A.abW(JO,6,2);AAr=A.wz(
ALF,0,10);}else{ALF=A.abV(JO,2);AAr=A.wz(ALF,0,10);}if((AAr<1)||(AAr>ABl.ZH()))return 0;
ABl.LB(AAr);return ABl.J5();},_Init:function(aArg){this.__proto__=C.A$4;A.h7++;}
,_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Device::ParserClass"};C.Ak7={_Init:function(){C.A$4._Init.call(
this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null};C.
AnimalTableFieldsToString={BU:function(A9){var AaN=A9;var M$=A.jV;switch(AaN){case
14:M$=A.aaR(A.acf.AfQ);break;case 32:M$=A.aaR(A.acf.Breed);break;case 4:M$=A.aaR(
A.acf.AeB);break;case 28:M$=A.aaR(A.acf.A6K);break;case 33:M$=A.aaR(A.acf.Ag7);break;
case 23:M$=A.aaR(A.acf.KX);break;case 7:M$=A.aaR(A.acf.AfL);break;case 2:M$=A.aaR(
A.acf.P);break;case 0:M$=A.aaR(A.acf.GS);break;case 8:M$=A.aaR(A.acf.Alarm);break;
case 9:M$=A.aaR(A.acf.ACT);break;case 38:M$=A.aaR(A.acf.BjJ);break;case 11:M$=A.
aaR(A.acf.Fever);break;case 29:M$=A.aaR(A.acf.ASg);break;case 18:M$=A.aaR(A.acf.
Nn);break;case 26:M$=A.aaR(A.acf.UE);break;case 22:M$=A.aaR(A.acf.Ac2);break;case
1:M$=A.aaR(A.acf.GL);break;case 34:M$=A.aaR(A.acf.Js);break;case 6:case 25:case 27:
case 10:case 37:case 12:case 17:case 5:case 3:case 35:case 36:case 15:case 16:case
24:case 31:case 20:case 30:case 21:case 19:case 13:M$=A.jV;break;default:throw new
Error(A0T+A9.toFixed());}return M$;},_Init:function(aArg){C.EnumToString._Init.call(
this,aArg);this.__proto__=C.AnimalTableFieldsToString;},_className:"Device::AnimalTableFieldsToString"
};C.AEM={Bg:0,BHo:1,LAST:2};C.ListViewScopeToString={BU:function(A9){var BBB=A9;
var A3O=A.jV;switch(BBB){case 0:A3O=A.aaR(A.acf.Bg);break;case 1:A3O=A.aaR(A.acf.
Bqu);break;default:throw new Error(A0U+A9.toFixed());}return A3O;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.ListViewScopeToString;
},_className:"Device::ListViewScopeToString"};C.AHV={BIh:0,BIg:1,BIf:2,LAST:3};C.
WeightValuePrecisionToString={BU:function(A9){var BEj=A9;var AMg=A.jV;switch(BEj
){case 0:AMg=A0V+A.aaR(A.acf.AAG);break;case 1:AMg=AJk+A.aaR(A.acf.Ai2);break;case
2:AMg=AJl+A.aaR(A.acf.Ai2);break;default:throw new Error(A0W+A9.toFixed());}return AMg;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.WeightValuePrecisionToString;
},_className:"Device::WeightValuePrecisionToString"};C.Ag2={BU:function(A9){var ALO=
A9;if(ALO===1)return A.aaR(A.acf.BkK);else return C.AnimalTypeToString.BU.call(this
,A9);},_Init:function(aArg){C.AnimalTypeToString._Init.call(this,aArg);this.__proto__=
C.Ag2;},_className:"Device::AnimalTypeToStringHeifer"};C.WI={R8:0,BGw:1,LAST:2};
C.MassDeregistrationCriterionToString={BU:function(A9){var BBE=A9;var A3T=A.jV;switch(
BBE){case 0:A3T=A.aaR(A.acf.BlQ);break;case 1:A3T=A.aaR(A.acf.AS2);break;default:
throw new Error(AH_+A9.toFixed());}return A3T;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.MassDeregistrationCriterionToString;},_className:
"Device::MassDeregistrationCriterionToString"};C.UInt64PartialFilterCriterion={A4:
A.jV,ZF:0,OW:0,AbK:function(){var Aw=A._NewObject(C.UInt64PartialFilterCriterion
,0);Aw.Fc(this);return Aw;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Aw=(C.UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Aw){this.A4=Aw.
A4;this.ZF=Aw.ZF;this.OW=Aw.OW;}},Initialize:function(A5,Ed,A8,At5,AJM,Qy){this.
ED=A5;this.Operator=Ed;this.A4=A8;this.Wo=Qy;this.ZF=At5;this.OW=AJM;return this;
},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.
UInt64PartialFilterCriterion;},_className:"Device::UInt64PartialFilterCriterion"
};C.BFc={Idle:0,BE7:1,BHa:2,BHr:3,Error:4};C.AWy={As0:0,Atv:0,Aak:0,AUG:function(
E){if(this.Aak===E)return;this.Aak=E;A.abo([this,this.BmY,this.AUG],0);},AUI:function(
E){if(this.Atv===E)return;this.Atv=E;A.abo([this,this.Bm0,this.AUI],0);},AUi:function(
E){if(this.As0===E)return;this.As0=E;A.abo([this,this.BmA,this.AUi],0);},BmY:function(
){return this.Aak;},Bm0:function(){return this.Atv;},BmA:function(){return this.
As0;},_Init:function(aArg){this.__proto__=C.AWy;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::UsbDevice"
};
C._Init=function(){C.Int32FilterCriterion.__proto__=C.FilterCriterion;C.StringFilterCriterion.
__proto__=C.FilterCriterion;C.Table.__proto__=C.ITable;C.Animal.__proto__=C.Row;
C.Rating.__proto__=C.Row;C.HelperClass.__proto__=C.Anf;C.BoolFilterCriterion.__proto__=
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
C.AV$.__proto__=C.Int32ArrayWrapper;C.AV_.__proto__=C.Int32ArrayWrapper;C.ANk.__proto__=
C.Int32ArrayWrapper;C.UInt64FilterCriterion.__proto__=C.FilterCriterion;C.BooleanToAssignedUnassignedString.
__proto__=C.EnumToString;C.CountryToString.__proto__=C.EnumToString;C.EaseOfDeliveryToString.
__proto__=C.EnumToString;C.WhereAboutsToString.__proto__=C.EnumToString;C.BreedToString.
__proto__=C.EnumToString;C.AnimalIdGenerationMethodToString.__proto__=C.EnumToString;
C.DirectionOfCountingToString.__proto__=C.EnumToString;C.AeD.__proto__=C.EnumToIcon;
C.Aei.__proto__=C.EnumToIcon;C.GermanStateToString.__proto__=C.EnumToString;C.EartagNrAssignmentModeToString.
__proto__=C.EnumToString;C.Nl.__proto__=C.EnumToCodeset;C.ReasonOfLeavingToString.
__proto__=C.EnumToString;C.AhX.__proto__=C.EnumToCodeset;C.K_.__proto__=C.EnumToCodeset;
C.CalfDeregistrations.__proto__=C.Row;C.DeviceComponentToString.__proto__=C.EnumToString;
C.Ahe.__proto__=C.EnumToCodeset;C.Afe.__proto__=C.EnumToIcon;C.WhereAboutsFilterCriterion.
__proto__=C.FilterCriterion;C.TimespanDaysToString.__proto__=C.EnumToString;C.USBStateToString.
__proto__=C.EnumToString;C.AnimalIdAutoGenerationMethodToString.__proto__=C.EnumToString;
C.MonthToString.__proto__=C.EnumToString;C.AWO.__proto__=C.Int32ArrayWrapper;C.AWN.
__proto__=C.Int32ArrayWrapper;C.AWQ.__proto__=C.Int32ArrayWrapper;C.AWM.__proto__=
C.Int32ArrayWrapper;C.ANl.__proto__=C.Int32ArrayWrapper;C.TransponderLinkageIdChangeMethodToString.
__proto__=C.EnumToString;C.AnimalTableFieldsToString.__proto__=C.EnumToString;C.
ListViewScopeToString.__proto__=C.EnumToString;C.WeightValuePrecisionToString.__proto__=
C.EnumToString;C.Ag2.__proto__=C.AnimalTypeToString;C.MassDeregistrationCriterionToString.
__proto__=C.EnumToString;C.UInt64PartialFilterCriterion.__proto__=C.FilterCriterion;
};C._ReInit=function(){var B;if((B=C.Device._this))B._ReInit(),C.Device._ReInit.
call(B);if((B=C.Converter._this))B._ReInit(),C.Converter._ReInit.call(B);if((B=C.
Helper._this))B._ReInit(),C.Helper._ReInit.call(B);if((B=C.Ak7._this))B._ReInit(
),C.Ak7._ReInit.call(B);};C.DK=function(D){var B;if((B=C.Device._this)&&(B._cycle
!=D))B._Done(C.Device._this=null);if((B=C.Converter._this)&&(B._cycle!=D))B._Done(
C.Converter._this=null);if((B=C.Helper._this)&&(B._cycle!=D))B._Done(C.Helper._this=
null);if((B=C.Ak7._this)&&(B._cycle!=D))B._Done(C.Ak7._this=null);};return C;})(
);

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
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
var I5="ERROR: MeasureState is read only.";var Iy="ERROR: Temperature value is read only";
var Pk="ERROR: UpdateDataTable called for Undefined data table.";var Qn="ERROR: UpdateDataTable called for unknown data table id=";
var Qo="ERROR: SyncState is read only.";var CK="ERROR: ScanTransponder is read only.";
var Fi="ERROR: Body weight value is read only";var LK="ERROR: Predicted temperature value is read only";
var Qp="ERROR: TransferProgress is read only";var Kb="ERROR: TransferTarget is read only";
var Oq="ERROR: unhandled assessment.";var Qq="Unhandled enum BodyTemperature: ";
var M0="AU";var Tn="AT";var U7="BE";var Aak="BA";var Xn="BG";var Iz="CA";var U8=
"CN";var Aal="TW";var U9="HR";var Aam="CY";var Xo="CZ";var Aan="DK";var Aao="EE";
var U_="FI";var Xp="FR";var Pl="DE";var Aap="GR";var Or="HU";var RB="IE";var Xq=
"IT";var Xr="JP";var U$="LV";var Xs="LT";var Aaq="LU";var Xt="MT";var Xu="NL";var
RC="NO";var To="PL";var Tp="PT";var Aar="RO";var Tq="RU";var Aas="SK";var AfS="SI";
var Aat="ES";var Xv="SE";var Qr="CH";var Aau="TR";var Ah8="UA";var KL="UK";var Ac5=
"US";var LL=".";var Ah9="-";var Aos="ERROR: Unhandled mass unit: ";var NG=" ";var
Xw="Unhandled gender";var Alm="Unhandled animal type";var Ac6="Unhandled Device::MassUnit.";
var Ah_="Unhandled Device::AnimalListContent.";var Aav="Avid";var Va="Ordicam / IER SA";
var Aot="Agrident";var Aou="Datamars";var Aov="Allflex";var Aow="Texas Instruments";
var AfT="Nedap";var Atd="Digital Angel";var Ayq="null";var Ayr="[ ";var Pm=", ";
var RD=" ]";var Ays="Unhandled language";var Vb="Unhandled Device::AnimalListAction.";
var Ate="Temperature unit conversion not supported: ";var Ayt="->";var Ayu="=";var
Aln=">";var Ayv="<";var AfU="!=";var Aox="WARNING: Unhandled operator.";var IA="Unknown birth type";
var Aoy="Unhandled country: ";var Atf="Unhandled Device::Action: ";var Xx="ERROR: Cannot start transaction";
var Atg="ERROR: Table is null, cannot load row (";var Ath=")";var Ati="Table Id mismatch!";
var Aoz="ERROR: Row index (";var Atj=") out of bounds [0,";var Alo="]";var Ayw="ERROR: Table is full. Item limit: ";
var Ayx="Device::ScanTransponder not set";var Ayy="Unhandled TransponderType.";var
Atk="Unhandled ScanState.";var Ayz="Could not load animal with transponder";var Pn=
"Birth type";var AyA="Time calving";var AWO="Perished";var AWP="Rating temp.";var
AWQ="Location";var AWR=" mother";var AHP="Reason leaving";var AHQ="Time alarm";var
AfV="Time first weighing";var AoA="Time control";var AWS="Time temp.";var AHR="Time watch";
var Alp="Time weighing";var AHS="Assessment";var AHT="Time rating";var AWT="ERROR: Unhandled AnimalTable filter field:";
var AHU="Field ";var AWU="ERROR: Unhandled RatingTable filter field:";var AWV="ERROR: Unhandled table ";
var Ac7=" filter fields.";var AWW=" [";var AWX="WARNING: Unhandled filter criterion type.";
var AHV="0";var Atl="No table specified";var AHW="Invalid animal id generation method: ";
var AHX="Unhandled AnimalIdGenerationMethod: ";var AyB="Invalid gender: ";var AHY=
"Invalid ear tag number assignment mode: ";var AyC=";";var AWY="Invalid animal creation error code: ";
var AWZ="Invalid EartagNrAssignmentMode: ";var AW0="Unsupported exponent: ";var AW1=
"Unknown whereabouts type: ";var AHZ="Unhandled Gender: ";var AW2="Unhandled AnimalIdAutoGenerationMethod: ";
var M1="\n";var AyD="\n\n";var AW3="Bootloader:\nV\xA0";var AW4="Middleware:\nV\xA0";
var AW5="GUI:\nV\xA0";var AW6="Mainboard: ";var AW7="Torchboard: ";var AW8="Operator not supported.";
var AH0="Unhandled Device::TransponderAssignmentIdChangeMethod: ";var AH1="Unhandled mass deregistration criterion: ";
var AH2="Could not load animal with naisId";var Atm="Unhandled enum value ";var AyE=
"UNDEFINED";var AW9="Boot";var AW_="Charge";var AH3="ChargeWarning";var AW$="ControlledPowerOff";
var AH4="DeviceMain";var AH5="DeviceService";var AH6="DeviceInfo";var AXa="DeviceDataManagement";
var AH7="DeviceAnimalDataMenu";var AXb="DeviceDeviceDataMenu";var AXc="DeviceCheck";
var Qs="Home";var Vc="Settings";var AXd="DateTimeSettings";var AXe="UnitsSettings";
var AXf="DataAcquisitionSettings";var AXg="RegistrationAutomaticSettings";var AXh=
"RegistrationPresettingsSettings";var AXi="TransponderAssignmentSettings";var AXj=
"TransponderUnlinkSettings";var Ah$="TemperatureSettings";var AH8="WeightGainSettings";
var AXk="DeviceSettings";var AXl="RegistrationSettings";var AH9="InitializationSettings";
var AH_="PremisesSettings";var Atn="Sleep";var Qt="Sync";var AXm="EditAnimalData";
var AXn="EditAnimalDataNaisId";var AXo="AnimalList";var Ato="AnimalListFilter";var
AXp="AlarmListFilter";var AXq="WatchListFilter";var AXr="AnimalActionActions";var
AXs="AnimalActionTemperature";var AXt="TemperatureMeasurement";var AXu="AnimalActionWeighing";
var Atp="AnimalActionRate";var AXv="AnimalActionUnregister";var AXw="AnimalActionPerished";
var AXx="AnimalActionNewBornCare";var AXy="AlarmList";var AXz="ControlMeasure";var
AXA="ControlList";var AXB="RangeTest";var AXC="ListsMain";var AXD="ListsIdManagement";
var AXE="WatchList";var AH$="EvaluationMenuMain";var Alq="EvaluationMenuWeights";
var AXF="EvaluationLosses";var AXG="EvaluationRatings";var AXH="EvaluationTemperatures";
var AyF="EvaluationWeights";var Alr="EvaluationWeightsRecent";var Als="EvaluationBirthWeights";
var AyG="AnimalEvaluationFilter";var AoB="NewMenu";var Aia="NewAnimals";var AXI=
"NewAnimalManualData";var AIa="MassRecording";var AyH="NewAnimalTransponderData";
var AIb="NewAnimalLoss";var AfW="AutoActionScanScreen";var AIc="ManualActionScanScreen";
var Aaw="SetTransponderScreen";var Alt="SetSaveTransponderScreen";var AoC="NewAnimalSetTransponderScreen";
var AXJ="NewAnimalsSetTransponderScreen";var AXK="NewAnimalCalvingDataScreen";var
AXL="WeightListScreen";var AXM="AnimalSingleInfoScreen";var AXN="AnimalMultiInfoScreen";
var AoD="AnimalRegistrationDetails";var AId="FreshCowListScreen";var AIe="FreshCowListFilterScreen";
var AXO="DryCowListScreen";var AXP="DryCowListFilterScreen";var AXQ="NoTransponderListScreen";
var AXR="NoTransponderListFilterScreen";var AXS="YoungNoTransponderListScreen";var
AXT="YoungNoTransponderListFilterScreen";var AXU="NoNaisIdListScreen";var AXV="NoNaisIdListFilterScreen";
var AXW="RegistrationsListScreen";var AXX="RegistrationsListFilterScreen";var AXY=
"ActionListScreen";var AyI="ActionListFilterScreen";var AIf="UpdateScreen";var AIg=
"MotherScanScreen";var AIh="SetSaveNaisIdScreen";var AIi="PurchasedAnimalsList";
var AIj="TextInput";var AIk="AnimalActions";var AXZ="Unhandled display mode: ";var
AX0="None";var AX1="Actions Settings";var AX2="Auto Action";var AX3="Menu Item Settings";
var AX4="Rating Type";var AX5="Weighing settings";var AyJ="Options";var AIl="AnimalSearch";
var AX6="AnimalSearchUnfiltered";var AIm="AnimalSearchDriedOff";var Aib="MeasurementReady";
var Vd="AnimalMultiInfoMenu";var AX7="MassRecordingDefaults";var Aax="MassRecordingFields";
var AX8="MassRecordingMenu";var AX9="BirthRegistrationsListMenu";var Alu="PurchasedAnimalsListMenu";
var AfX="Unhandled overlay menu: ";var Ac8="Error";var AoE="Idle";var AX_="IdScanned";
var Po="NotFound";var AIn="Progress";var AIo="Unhandled scan state: ";var AX$="Prediction";
var AIp="Ready";var AIq="Unhandled measure state: ";var AIr="Unhandled temperature unit: ";
var AYa="Unhandled species: ";var AYb="Bosanski";var AYc="\u0411\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438";
var AYd="\u6B63\u9AD4\u5B57/\u7E41\u9AD4\u5B57";var AYe="Hrvatski";var AYf="\u010Ce\u0161tina";
var AYg="Dansk";var AYh="English";var AIs="Nederlands";var AYi="Eesti";var AIt="Suomalainen";
var AIu="Fran\xE7ais";var AyK="Deutsch";var AYj="\u0395\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC";
var AYk="Magyar";var AYl="Italiano";var AYm="\u65E5\u672C\u8A9E";var AYn="Latvie\u0161u";
var AYo="Lietuvi\u0161kas";var AYp="Norsk";var AYq="Polski";var AoF="Portugu\xEAs";
var Atq="Rom\xE2n\u0103";var AIv="\u0420\u0443\u0441\u0441\u043A\u0438\u0439";var
AYr="Sloven\u0161\u010Dina";var AYs="Espa\xF1ol";var AYt="Svenska";var AYu="T\xFCrk\xE7e";
var AYv="\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0438\u0439";var
AIw="Unhandled language: ";var AYw="BS";var AYx="ZH";var AYy="CS";var AYz="DA";var
AYA="EN";var AYB="ET";var AYC="EL";var AYD="JA";var AIx="SL";var AYE="SV";var AYF=
"Unhandled gender: ";var AYG="Unhandled birth type: ";var AIy="Exporting";var AIz=
"ImportFinish";var AIA="ImportStart";var AIB="Importing";var AyL="Init";var AyM=
"Unhandled sync state: ";var AyN="Unhandled rating attribute: ";var AYH="Unhandled assessment: ";
var Atr="Illegal boolean value: ";var AIC="Unhandled popup ID:";var AID="Unknown";
var AYI="Severe Error";var AYJ="ErrorsDeviceDriverCheck";var AYK="Enter Sleep";var
AYL="About";var AYM="InfoSoftwareVersions";var AYN="InfoHardwareVersions";var AYO=
"InfoSerial";var AYP="ShutDown";var AYQ="SuccessDataSync";var AYR="SuccessResetFactory";
var AYS="SuccessResetSettings";var AYT="SuccessResetAnimalData";var AyO="SuccessCreateBackup";
var AYU="SuccessRestoreBackup";var AYV="CreateBackupInProgress";var AyP="RestoreBackupInProgress";
var Ats="FailedCreateBackup";var Ve="FailedRestoreBackup";var Att="TechnicalDetails";
var AYW="WarningDataSync";var AYX="WarningFactory";var AYY="WarningResetAnimalData";
var AIE="WarningResetDeviceData";var AYZ="WarningRestart";var AIF="WarningAutoAction";
var AY0="WarningAutoActionNotApplicable";var AY1="WarningNoMenuItem";var Atu="WarningEnterDemoMode";
var AY2="NoAnimalsRegistered";var AY3="MaxNumAnimalsReached";var AIG="MaxNumRatingsReached";
var AY4="MaxNumCalfDeregistrationsReached";var AY5="MissingTransponder";var AY6=
"EarTagNumberTooShort";var AY7="NoValidCountryCode";var Ac9="WarningOutdatedAnimalWeight";
var AY8="WarningOutdatedAnimalWeights";var AY9="WarningWeightEvaluationSingular";
var AY_="WarningWeightEvaluationPlural";var AY$="ScanError";var AIH="ScanNotFound";
var AZa="ScannedAnimalNotFound";var AZb="ScannedTransponderNotFound";var AZc="ScannedNaisIdNotFound";
var AZd="AnimalNotFound";var AZe="SuccessUnregister";var AZf="SuccessUnregisterPerished";
var AII="SuccessCreationNewAnimal";var AZg="SuccessCreationNewAnimals";var AZh="AnimalCreationInProgress";
var AZi="EvaluationInProgress";var AIJ="DataSyncInProgress";var AIK="AddedToAlarm";
var AZj="RemovedFromAlarm";var AZk="AddedToWatch";var AZl="RemovedFromWatch";var
AZm="AddedToDryOff";var RE="RemovedFromDryOff";var Atv="AnimalIdAlreadyExists";var
AIL="AnimalIdAlreadyExistsContinuable";var AIM="MissingAnimalId";var AoG="MissingAnimalIdMother";
var AoH="MissingEartagNumber";var AyQ="MissingTransponderId";var AZn="TransponderAlreadyRegistered";
var AIN="TransponderAlreadyRegisteredContinuable";var AZo="TransponderAlreadyRegisteredCapturable";
var AZp="HelpAnimalInfoRating";var AZq="WarningReassignTransponder";var AZr="CannotReassignNaisId";
var AZs="WarningResetToDefaultValue";var AZt="WarningResetThresholds";var AZu="WarningResetTempThresholds";
var AZv="UpdateFirmware";var AZw="UpdateFirmwareBatteryLow";var AZx="ConfirmFirmwareUpdated";
var AZy="ConfirmBootloaderUpdated";var AZz="QuestionAddAnotherCalfMultiples";var
AZA="RemovedAllBirthNoticesPending";var AZB="RemovedAllPurchasedNoticePending";var
AZC="RemovedFromBirthNoticePending";var AZD="RemovedFromPurchasedNoticePending";
var AZE="SuccessClearAnimalLoss";var AoI="RemovedAnimalBirth";var AIO="RemovedAnimalPurchased";
var AZF="WarningNoActionsForAnimalLoss";var AIP="SuccessLinkTransponder";var AIQ=
"SuccessChangeTransponder";var Ac_="SuccessUnlinkTransponder";var AIR="SuccessLinkNaisId";
var AZG="WarningDataExportHitBirthFailed";var AIS="SuccessDataExportHitBirth";var
AZH="SuccessDataExportHitBirthDownload";var AyR="SuccessDataExportHitBirthResetAdvice";
var AZI="WarningDataExportPurchasedFailed";var AZJ="SuccessDataExportPurchased";
var AyS="SuccessDataExportPurchasedDownload";var AZK="WarningDataExportLeavingsFailed";
var AZL="SuccessDataExportLeavings";var AZM="SuccessDataExportLeavingsDownload";
var AIT="SuccessDataExportPurchasedResetAdvice";var AoJ="WarningDataExportAnimalsFailed";
var AIU="SuccessDataExportAnimalsRatings";var AZN="SuccessDataExportAnimalsDownload";
var AIV="WarningNoPremisesID";var AIW="WarningNoPremisesCountry";var Alv="WarningNoFlashDrivePresent";
var AZO="WarningNoBackupPathPresent";var AoK="WarningNoBackupFilePresent";var AZP=
"DemoFunctionNotAvailable";var AIX="WarningImpreciseTimeSetting";var AIY="ConfirmationRestoreBackup";
var AZQ="ConfirmationMassDeregistration";var AZR="SuccessMassDeregistration";var
AIZ="WarningParsedDateInFutureInvalid";var AZS="WarningParsingDateFailed";var AZT=
"WarningParsingNaisIdFailed";var AZU="WarningParsingShortNaisIdWithoutPremisesId";
var AZV="DataExportInProgress";var AZW="BarcodeScannerConnectedSwitchScreen";var
AZX="BarcodeScannerDisconnectedSwitchScreen";var AZY="AnimalId";var AZZ="FarmId";
var AZ0="GroupId";var AZ1="PersonId";var AZ2="Unhandled transponder type: ";var AZ3=
"FDX";var AZ4="HDX";var AZ5="HDX (Urban)";var AI0="Unhandled transponder protocol: ";
var Aay="Illegal RatingMode: ";var AZ6="Unhandled mass unit: ";var AyT="Max array size is 10";
var AI1="Index out of bounds";var AZ7="ERROR: Received more integers than expected!";
var AI2="Unhandled double scan action :";var AZ8="Illegal WeightRecordingMode: ";
var AZ9="Illegal WeightRecordingScope: ";var AZ_="AnimalDataGenderType";var Atw=
"AnimalDataShortNaisId";var Atx="Rating";var Aty="Temperature";var Atz="Weight";
var AyU="Alarm infos";var AoL="Control infos";var AZ$="Watch infos";var A0a="Fresh cow infos";
var A0b="No transponder infos";var A0c="Dry cow info";var A0d="No nais id infos";
var A0e="Birth registrations infos";var A0f="Purchased registrations infos";var A0g=
"Young no transponder infos";var A0h="Unhandled animal list content:";var A0i="Illegal AutoRegistrationMode: ";
var A0j="Illegal FactoryResetScope: ";var AI3="??";var A0k="Illegal EaseOfDelivery: ";
var A0l="Illegal Whereabouts: ";var A0m="Illegal breed: ";var AyV="Unisex";var A0n=
"Illegal animalIdGenerationMethod: ";var AyW="Ascending";var AyX="Descending";var
A0o="Illegal directionOfCountingName: ";var AI4="Unhandled direction of counting: ";
var AtA="Unhandled German state: ";var AI5="SH";var A0p="HH";var A0q="NI";var A0r=
"HB";var A0s="NW";var A0t="HE";var A0u="RP";var A0v="BW";var A0w="BY";var AI6="BB";
var A0x="MV";var A0y="SN";var A0z="ST";var A0A="TH";var A0B="One Range Male Female";
var A0C="Two Ranges Male Female";var AI7="Illegal EartagAssignmentMode: ";var AI8=
"Unhandled code set value ";var AI9="Implement in derived class";var AtB="Illegal HIT-Code: ";
var A0D="Illegal ReasonOfLeaving: ";var AI_="Illegal code: ";var AtC="Undefined";
var AyY="Illegal DeviceComponent: ";var AyZ="Unhandled Device::MotherSelectionFilterMode: ";
var A0E="Illegal Device::TimespanDays: ";var A0F="Not connected";var A0G="Host";
var AI$="Device";var AJa="Device CDC";var Alw="Host MSC";var A0H="Host HID";var A0I=
"Host CDC";var A0J="Illegal animalIdAutoGenerationMethod: ";var A0K="Unhandled month: ";
var Ay0="Illegal transponderAssignmentIdChangeMethod: ";var AtD="Unhandled animal table field: ";
var AJb="Unhandled list view scope: ";var AJc="1 ";var A0L="100 ";var A0M="10 ";
var A0N="Unhandled weight value precision: ";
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
B$:null,Ca:null,CX:function(AI){if(!AI)return;var Av=this.B$;while(!!Av){if(Av===
AI)throw new Error(Cg);Av=Av.Ai;}AI.AJ=this.Ca;if(!!this.Ca)this.Ca.Ai=AI;this.Ca=
AI;if(!this.B$)this.B$=AI;},APk:function(){return this.B$;},APp:function(BcU){if(
!!BcU)return BcU.Ai;return null;},DN:function(AJF,Ed){var Av=this.B$;while(!!Av){
if(Av.EC===AJF){if(Ed===1)return Av;else if(Av.Operator===Ed)return Av;}Av=Av.Ai;
}return null;},ND:function(AI){var Av=this.B$;while(!!Av){if(Av===AI){if(!!Av.AJ
)Av.AJ.Ai=Av.Ai;if(!!Av.Ai)Av.Ai.AJ=Av.AJ;if(this.B$===Av)this.B$=Av.Ai;if(this.
Ca===Av)this.Ca=Av.AJ;Av.Ai=null;Av.AJ=null;return;}Av=Av.Ai;}},Fc:function(){var
Be=A._NewObject(C.Filter,0);var Av=this.B$;while(!!Av){Be.CX(Av.AbD());Av=Av.Ai;
}return Be;},_Init:function(aArg){this.__proto__=C.Filter;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.B$)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ca)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Device::Filter"};C.FilterCriterion={Ai:null,AJ:null,EC:-1,Operator:
1,YX:false,AbD:function(){return null;},Fc:function(AI){if(!AI)return;this.EC=AI.
EC;this.Operator=AI.Operator;this.YX=AI.YX;},_Init:function(aArg){this.__proto__=
C.FilterCriterion;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){var B;if((B=this.Ai)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AJ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D
))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::FilterCriterion"
};C.Int32FilterCriterion={A4:0,AbD:function(){var Av=A._NewObject(C.Int32FilterCriterion
,0);Av.Fc(this);return Av;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Av=(C.Int32FilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Av)this.A4=Av.A4;},Initialize:
function(A5,Ed,A8,Qw){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YX=Qw;return this;
},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.
Int32FilterCriterion;},_className:"Device::Int32FilterCriterion"};C.DeviceClass={
AEP:0,AEO:0,Awj:0,Qb:0,O8:null,SS:null,Re:null,Tf:null,Sf:null,Qi:null,ER:null,Am:
null,Bt:null,AgN:null,An1:null,PH:null,AuZ:A.jV,AutoActions:A.jV,ACd:A.jV,AHn:A.
jV,AHo:A.jV,AhW:A.jV,AHJ:A.jV,AHK:A.jV,ACe:A.jV,AHI:A.jV,AHN:A.jV,AB8:A.jV,AB9:A.
jV,ASQ:A.jV,ASV:A.jV,AWL:A.jV,Abm:100,LF:0,ANB:75,AcZ:3600,AUV:0,A3:5,AF:0,K6:50000
,PC:0,AGF:0,Ad8:0,Arm:0,Arl:0,ASD:1,ASC:1,Aj5:0,ASE:1,Ayb:0,AfI:0,Aq_:10,AVH:5,Awf:
60,Awd:0,BU:0,Aoh:0,O2:1,WhereAbouts:0,Alf:0,Ax5:3,ADa:0,AgP:1,Acb:0,AqI:0,AOA:11
,Breed:0,EartagNrAssignmentMode:0,Avn:0,AC5:0,AC4:0,Io:5,AB7:2,AqK:0,APc:2,AWw:0
,Ea:0,AML:0,Kr:0,Gender:2,WeightRecordingScope:1,WeightRecordingMode:1,AnimalType:
0,MassUnit:0,AutoRegistrationMode:0,RatingMode:0,SyncState:0,OverlayMenu:0,TemperatureUnit:
0,Language:0,MeasureState:0,ScanState:0,In:3,IsRegistrationNoticePending:false,AUU:
false,ANu:false,Ae5:true,ASp:false,Aqu:true,Aq$:false,Am5:true,HI:false,AV_:false
,Am6:false,AWu:false,As9:false,AEN:false,AmR:false,UpdateActiveScreen:function(AK
){if(this.In===AK)return;this.In=AK;A.abo([this,this.AE1,this.Bb2],0);},ZD:function(
E){if(this.K&&this.K.ZD)return this.K.ZD.apply(this,arguments);else return C.DeviceClass.
BvM.apply(this,arguments);},BvM:function(E){},Bb2:function(Ar){this.ZD(Ar);},UpdateBatteryChargeState:
function(AK){if(this.Abm===AK)return;this.Abm=AK;A.abo([this,this.Awp,this.Ay7],
0);},AwO:function(E){if(this.K&&this.K.AwO)return this.K.AwO.apply(this,arguments
);else return C.DeviceClass.BvX.apply(this,arguments);},BvX:function(E){A.ab5("%s"
,BC);},Ay7:function(Ar){this.AwO(Ar);},UpdateChargeActive:function(AK){if(this.AmR===
AK)return;this.AmR=AK;A.abo([this,this.Aws,this.Ay8],0);},AFw:function(E){if(this.
K&&this.K.AFw)return this.K.AFw.apply(this,arguments);else return C.DeviceClass.
Bv4.apply(this,arguments);},Bv4:function(E){A.ab5("%s",E_);},Ay8:function(Ar){this.
AFw(Ar);},UpdateScanState:function(AK){var B;if(this.ScanState===AK)return;this.
ScanState=AK;A.abo([this,this.ATs,this.A1g],0);A._GetAutoObject(C.Helper).BCk(this
);},Asj:function(E){if(this.K&&this.K.Asj)return this.K.Asj.apply(this,arguments
);else return C.DeviceClass.BwL.apply(this,arguments);},BwL:function(E){A.ab5("%s"
,Ht);},A1g:function(Ar){this.Asj(Ar);},UpdateMeasureState:function(AK){if(this.MeasureState===
AK)return;this.MeasureState=AK;A.abo([this,this.AE9,this.AJp],0);},Axd:function(
E){if(this.K&&this.K.Axd)return this.K.Axd.apply(this,arguments);else return C.DeviceClass.
Bws.apply(this,arguments);},Bws:function(E){A.ab5("%s",I5);},AJp:function(Ar){this.
Axd(Ar);},UpdateTempValue:function(AK){if(this.LF===AK)return;this.LF=AK;A.abo([
this,this.AFb,this.AJr],0);},Axr:function(E){if(this.K&&this.K.Axr)return this.K.
Axr.apply(this,arguments);else return C.DeviceClass.BwR.apply(this,arguments);},
BwR:function(E){A.ab5("%s",Iy);},AJr:function(Ar){this.Axr(Ar);},AnQ:function(E){
if(this.K&&this.K.AnQ)return this.K.AnQ.apply(this,arguments);else return C.DeviceClass.
Bwm.apply(this,arguments);},Bwm:function(E){},Bci:function(Ar){this.AnQ(Ar);},Axs:
function(E){if(this.K&&this.K.Axs)return this.K.Axs.apply(this,arguments);else return C.
DeviceClass.BwS.apply(this,arguments);},BwS:function(E){},AtG:function(Ar){this.
Axs(Ar);},AFu:function(E){if(this.K&&this.K.AFu)return this.K.AFu.apply(this,arguments
);else return C.DeviceClass.Bv3.apply(this,arguments);},Bv3:function(E){},Bb_:function(
Ar){this.AFu(Ar);},AF1:function(E){if(this.K&&this.K.AF1)return this.K.AF1.apply(
this,arguments);else return C.DeviceClass.Bwu.apply(this,arguments);},Bwu:function(
E){},A0$:function(Ar){this.AF1(Ar);},UpdateMonitoring:function(AK){if(this.AEN===
AK)return;this.AEN=AK;A.abo([this,this.ATi,this.A0$],0);},UpdateDataTable:function(
BcW){var B;switch(BcW){case 0:A.pe([B=this.Am,B.Akx],this);break;case 1:A.pe([B=
this.Bt,B.Akx],this);break;case 3:A.pe([B=this.AgN,B.Akx],this);break;case 4:A.pe([
B=this.PH,B.Akx],this);break;case 2:A.ab5("%s",Pk);break;default:A.ab5("%s%e",Qn
,BcW);}},Ax4:function(){if(this.K&&this.K.Ax4)return this.K.Ax4.apply(this,arguments
);else return C.DeviceClass.Bxq.apply(this,arguments);},Bxq:function(){},Ah0:function(
){if(this.K&&this.K.Ah0)return this.K.Ah0.apply(this,arguments);else return C.DeviceClass.
Bxt.apply(this,arguments);},Bxt:function(){},AhX:function(){if(this.K&&this.K.AhX
)return this.K.AhX.apply(this,arguments);else return C.DeviceClass.Bxr.apply(this
,arguments);},Bxr:function(){},Aob:function(){if(this.K&&this.K.Aob)return this.
K.Aob.apply(this,arguments);else return C.DeviceClass.Bxu.apply(this,arguments);
},Bxu:function(){},UpdateLanguage:function(AK){if(this.Language===AK)return;this.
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
A._SetLanguage(0);}A.abo([this,this.A9P,this.Bci],0);},UpdateTemperatureUnit:function(
AK){if(this.TemperatureUnit===AK)return;this.TemperatureUnit=AK;A.abo([this,this.
ArV,this.AtG],0);},UpdateBrightness:function(AK){if(this.ANB===AK)return;this.ANB=
AK;A.abo([this,this.A9y,this.Bb_],0);},SetSystemTime:function(Aij){if(this.K&&this.
K.SetSystemTime)return this.K.SetSystemTime.apply(this,arguments);else return C.
DeviceClass.Bxo.apply(this,arguments);},Bxo:function(Aij){},AxX:function(){if(this.
K&&this.K.AxX)return this.K.AxX.apply(this,arguments);else return C.DeviceClass.
BbQ.apply(this,arguments);},BbQ:function(){},AGT:function(){if(this.K&&this.K.AGT
)return this.K.AGT.apply(this,arguments);else return C.DeviceClass.BbO.apply(this
,arguments);},BbO:function(){},BpL:function(){},UpdateOverlayMenu:function(AK){if(
this.OverlayMenu===AK)return;this.OverlayMenu=AK;A.abo([this,this.AwF,this.Azd],
0);},Dq:function(E){if(this.K&&this.K.Dq)return this.K.Dq.apply(this,arguments);
else return C.DeviceClass.BwF.apply(this,arguments);},BwF:function(E){},Azd:function(
Ar){this.Dq(Ar);},Axz:function(E){if(this.K&&this.K.Axz)return this.K.Axz.apply(
this,arguments);else return C.DeviceClass.Bw2.apply(this,arguments);},Bw2:function(
E){},Bct:function(Ar){this.Axz(Ar);},UpdateUnderTemp:function(AK){if(this.AcZ===
AK)return;this.AcZ=AK;A.abo([this,this.A_h,this.Bct],0);},UpdateSyncState:function(
AK){if(this.SyncState===AK)return;this.SyncState=AK;A.abo([this,this.ATu,this.A1i
],0);},Acq:function(E){if(this.K&&this.K.Acq)return this.K.Acq.apply(this,arguments
);else return C.DeviceClass.BwQ.apply(this,arguments);},BwQ:function(E){A.ab5("%s"
,Qo);},A1i:function(Ar){this.Acq(Ar);},ADz:function(){if(this.K&&this.K.ADz)return this.
K.ADz.apply(this,arguments);else return C.DeviceClass.BvE.apply(this,arguments);
},BvE:function(){return A.jV;},UpdatePopup:function(ID,A14,A1Z,A17){this.AW(ID,A14
,A1Z,A17,[this,this.BB2]);},PopupStateChanged:function(ID,Ae){if(this.K&&this.K.
PopupStateChanged)return this.K.PopupStateChanged.apply(this,arguments);else return C.
DeviceClass.Bxd.apply(this,arguments);},Bxd:function(ID,Ae){},AGq:function(E){if(
this.K&&this.K.AGq)return this.K.AGq.apply(this,arguments);else return C.DeviceClass.
Bw4.apply(this,arguments);},Bw4:function(E){},Bcu:function(Ar){this.AGq(Ar);},UpdateVibrationOnKeypressEnabled:
function(AK){if(this.As9===AK)return;this.As9=AK;A.abo([this,this.A_i,this.Bcu],
0);},Afr:function(E){if(this.K&&this.K.Afr)return this.K.Afr.apply(this,arguments
);else return C.DeviceClass.Bw3.apply(this,arguments);},Bw3:function(E){},AJs:function(
Ar){this.Afr(Ar);},UpdateVibrationOn:function(Bdn){if(this.AWu===Bdn)return;this.
AWu=Bdn;A.abo([this,this.AFc,this.AJs],0);},AW:function(ID,A14,A1Z,A17,A10){var AgE=
A._NewObject(C.PopupContext,0);AgE.Id=ID;AgE.Show=A14;AgE.AkT=A1Z;AgE.Ale=A17;AgE.
AGy=A10;this.An1.Trigger(AgE,false);},BB2:function(G){var As=(C.PopupContext.isPrototypeOf(
G)?G:null);if(!!As)this.PopupStateChanged(As.Id,As.PopupState);},Axn:function(E){
if(this.K&&this.K.Axn)return this.K.Axn.apply(this,arguments);else return C.DeviceClass.
BwK.apply(this,arguments);},BwK:function(E){},A1f:function(Ar){this.Axn(Ar);},UpdateRatingMode:
function(AK){if(this.RatingMode===AK)return;this.RatingMode=AK;A.abo([this,this.
ATr,this.A1f],0);},Afg:function(E){if(this.K&&this.K.Afg)return this.K.Afg.apply(
this,arguments);else return C.DeviceClass.Bwd.apply(this,arguments);},Bwd:function(
E){},AtF:function(Ar){this.Afg(Ar);},UpdateFlashLightOn:function(Bc5){if(this.Am6===
Bc5)return;this.Am6=Bc5;A.abo([this,this.ArS,this.AtF],0);},UI:function(E){if(this.
K&&this.K.UI)return this.K.UI.apply(this,arguments);else return C.DeviceClass.BwV.
apply(this,arguments);},BwV:function(E){},A1j:function(Ar){this.UI(Ar);},UpdateTopLightOn:
function(Bdi){if(this.AV_===Bdi)return;this.AV_=Bdi;A.abo([this,this.ATw,this.A1j
],0);},WY:function(E){if(this.K&&this.K.WY)return this.K.WY.apply(this,arguments
);else return C.DeviceClass.BwJ.apply(this,arguments);},BwJ:function(E){},BxH:function(
Ar){this.WY(Ar);},UpdateRGBTopLight:function(Bdd){if(this.AUV===Bdd)return;this.
AUV=Bdd;A.abo([this,this.Bmq,this.BxH],0);},AwM:function(E){if(this.K&&this.K.AwM
)return this.K.AwM.apply(this,arguments);else return C.DeviceClass.BvW.apply(this
,arguments);},BvW:function(E){},BxA:function(Ar){this.AwM(Ar);},UpdateAutoRegistrationMode:
function(BcS){if(this.AutoRegistrationMode===BcS)return;this.AutoRegistrationMode=
BcS;A.abo([this,this.BlR,this.BxA],0);},Ask:function(E){if(this.K&&this.K.Ask)return this.
K.Ask.apply(this,arguments);else return C.DeviceClass.BwM.apply(this,arguments);
},BwM:function(E){A.ab5("%s",CK);},A1h:function(Ar){this.Ask(Ar);},UpdateScanTransponder:
function(ID,Bdk,Bdj){if(((this.O8.Id===ID)&&(this.O8.TransponderType===Bdk))&&(this.
O8.TransponderProtocol===Bdj))return;this.O8.OnSetId(ID);this.O8.AUw(Bdk);this.O8.
AUv(Bdj);A.abo([this,this.ATt,this.A1h],0);},O3:function(E){if(this.K&&this.K.O3
)return this.K.O3.apply(this,arguments);else return C.DeviceClass.Bv7.apply(this
,arguments);},Bv7:function(E){},Vg:function(Ar){this.O3(Ar);},UpdateDigitsID:function(
Bc0){if(this.A3===Bc0)return;this.A3=Bc0;A.abo([this,this.Uz,this.Vg],0);},P_:function(
E){if(this.K&&this.K.P_)return this.K.P_.apply(this,arguments);else return C.DeviceClass.
BwE.apply(this,arguments);},BwE:function(E){},Vh:function(Ar){this.P_(Ar);},UpdateOffsetID:
function(Bc$){if(this.AF===Bc$)return;this.AF=Bc$;A.abo([this,this.UA,this.Vh],0
);},AGu:function(E){if(this.K&&this.K.AGu)return this.K.AGu.apply(this,arguments
);else return C.DeviceClass.Bw$.apply(this,arguments);},Bw$:function(E){A.ab5("%s"
,Fi);},AJt:function(Ar){this.AGu(Ar);},UpdateWeightValue:function(AK){if(this.K6===
AK)return;this.K6=AK;A.abo([this,this.AFd,this.AJt],0);},Axa:function(E){if(this.
K&&this.K.Axa)return this.K.Axa.apply(this,arguments);else return C.DeviceClass.
Bwp.apply(this,arguments);},Bwp:function(E){},A0_:function(Ar){this.Axa(Ar);},UpdateMassUnit:
function(AK){if(this.MassUnit===AK)return;this.MassUnit=AK;A.abo([this,this.ATh,
this.A0_],0);},ArY:function(E){if(this.K&&this.K.ArY)return this.K.ArY.apply(this
,arguments);else return C.DeviceClass.BbK.apply(this,arguments);},BbK:function(E
){},BbZ:function(Ar){this.ArY(Ar);},ArZ:function(E){if(this.K&&this.K.ArZ)return this.
K.ArZ.apply(this,arguments);else return C.DeviceClass.BbL.apply(this,arguments);
},BbL:function(E){},A05:function(Ar){this.ArZ(Ar);},UpdateActiveActions:function(
AK){if(this.PC===AK)return;this.PC=AK;A.abo([this,this.A9i,this.BbZ],0);},UpdateActiveActionsOrder:
function(AK){if(this.AuZ===AK)return;this.AuZ=AK;A.abo([this,this.AS6,this.A05],
0);},AkE:function(E){if(this.K&&this.K.AkE)return this.K.AkE.apply(this,arguments
);else return C.DeviceClass.BbM.apply(this,arguments);},BbM:function(E){},Bb7:function(
Ar){this.AkE(Ar);},UpdateAutoActions:function(AK){if(this.AutoActions===AK)return;
this.AutoActions=AK;A.abo([this,this.A9t,this.Bb7],0);},AHg:function(){if(this.K&&
this.K.AHg)return this.K.AHg.apply(this,arguments);else return C.DeviceClass.Bxs.
apply(this,arguments);},Bxs:function(){},AsY:function(){if(this.K&&this.K.AsY)return this.
K.AsY.apply(this,arguments);else return C.DeviceClass.Bxw.apply(this,arguments);
},Bxw:function(){},EF:function(E){if(this.K&&this.K.EF)return this.K.EF.apply(this
,arguments);else return C.DeviceClass.BvT.apply(this,arguments);},BvT:function(E
){},Bxz:function(Ar){this.EF(Ar);},UpdateAnimalType:function(Er){if(this.AnimalType===
Er)return;this.AnimalType=Er;A.abo([this,this.P9,this.Bxz],0);},AxA:function(E){
if(this.K&&this.K.AxA)return this.K.AxA.apply(this,arguments);else return C.DeviceClass.
Bw9.apply(this,arguments);},Bw9:function(E){},Bcz:function(Ar){this.AxA(Ar);},UpdateWeightRecordingMode:
function(Bdp){if(this.WeightRecordingMode===Bdp)return;this.WeightRecordingMode=
Bdp;A.abo([this,this.A_q,this.Bcz],0);},AF6:function(E){if(this.K&&this.K.AF6)return this.
K.AF6.apply(this,arguments);else return C.DeviceClass.BwG.apply(this,arguments);
},BwG:function(E){A.ab5("%s",LK);},A1c:function(Ar){this.AF6(Ar);},UpdatePredictedTempValue:
function(AK){if(this.AGF===AK)return;this.AGF=AK;A.abo([this,this.ATn,this.A1c],
0);},S8:function(Ml){if(this.K&&this.K.S8)return this.K.S8.apply(this,arguments);
else return C.DeviceClass.Bxn.apply(this,arguments);},Bxn:function(Ml){},AFA:function(
E){if(this.K&&this.K.AFA)return this.K.AFA.apply(this,arguments);else return C.DeviceClass.
Bv6.apply(this,arguments);},Bv6:function(E){},AJm:function(Ar){this.AFA(Ar);},UpdateDemoMode:
function(AK){if(this.HI===AK)return;this.HI=AK;A.abo([this,this.AE6,this.AJm],0);
},AFj:function(E){if(this.K&&this.K.AFj)return this.K.AFj.apply(this,arguments);
else return C.DeviceClass.BvN.apply(this,arguments);},BvN:function(E){},Bb3:function(
Ar){this.AFj(Ar);},UpdateAgeRegistration:function(Bc_){if(this.Ad8===Bc_)return;
this.Ad8=Bc_;A.abo([this,this.A9n,this.Bb3],0);},AxB:function(E){if(this.K&&this.
K.AxB)return this.K.AxB.apply(this,arguments);else return C.DeviceClass.Bw_.apply(
this,arguments);},Bw_:function(E){},BcA:function(Ar){this.AxB(Ar);},UpdateWeightRecordingScope:
function(Bde){if(this.WeightRecordingScope===Bde)return;this.WeightRecordingScope=
Bde;A.abo([this,this.A_r,this.BcA],0);},J6:function(E){if(this.K&&this.K.J6)return this.
K.J6.apply(this,arguments);else return C.DeviceClass.Bwh.apply(this,arguments);}
,Bwh:function(E){},A09:function(Ar){this.J6(Ar);},UpdateGender:function(Mh){if(this.
Gender===Mh)return;this.Gender=Mh;A.abo([this,this.WT,this.A09],0);},Ar$:function(
E){if(this.K&&this.K.Ar$)return this.K.Ar$.apply(this,arguments);else return C.DeviceClass.
Bwj.apply(this,arguments);},Bwj:function(E){},Ay$:function(Ar){this.Ar$(Ar);},UpdateIDLastUsedMale:
function(RF){if(this.Arm===RF)return;this.Arm=RF;A.abo([this,this.Awx,this.Ay$],
0);},Ar_:function(E){if(this.K&&this.K.Ar_)return this.K.Ar_.apply(this,arguments
);else return C.DeviceClass.Bwi.apply(this,arguments);},Bwi:function(E){},Ay_:function(
Ar){this.Ar_(Ar);},UpdateIDLastUsedFemale:function(RF){if(this.Arl===RF)return;this.
Arl=RF;A.abo([this,this.Aww,this.Ay_],0);},ZE:function(E){if(this.K&&this.K.ZE)return this.
K.ZE.apply(this,arguments);else return C.DeviceClass.BvS.apply(this,arguments);}
,BvS:function(E){},AJk:function(Ar){this.ZE(Ar);},UpdateAnimalListContent:function(
AK){if(this.Kr===AK)return;this.Kr=AK;A.abo([this,this.AE3,this.AJk],0);},AFl:function(
E){if(this.K&&this.K.AFl)return this.K.AFl.apply(this,arguments);else return C.DeviceClass.
BvO.apply(this,arguments);},BvO:function(E){},Bb4:function(Ar){this.AFl(Ar);},UpdateAlarmListAction:
function(AK){if(this.AML===AK)return;this.AML=AK;A.abo([this,this.A9p,this.Bb4],
0);},AFD:function(E){if(this.K&&this.K.AFD)return this.K.AFD.apply(this,arguments
);else return C.DeviceClass.Bwc.apply(this,arguments);},Bwc:function(E){},Bcc:function(
Ar){this.AFD(Ar);},UpdateFlashLightInMeasureState:function(Bc6){if(this.Am5===Bc6
)return;this.Am5=Bc6;A.abo([this,this.A9D,this.Bcc],0);},Afb:function(E){if(this.
K&&this.K.Afb)return this.K.Afb.apply(this,arguments);else return C.DeviceClass.
BvR.apply(this,arguments);},BvR:function(E){},AJj:function(Ar){this.Afb(Ar);},UpdateAnimalInfoContent:
function(AK){if(this.Ea===AK)return;this.Ea=AK;A.abo([this,this.AE2,this.AJj],0);
},AGt:function(E){if(this.K&&this.K.AGt)return this.K.AGt.apply(this,arguments);
else return C.DeviceClass.Bw5.apply(this,arguments);},Bw5:function(E){},Bcv:function(
Ar){this.AGt(Ar);},UpdateWatchListAction:function(AK){if(this.AWw===AK)return;this.
AWw=AK;A.abo([this,this.A_m,this.Bcv],0);},AFF:function(E){if(this.K&&this.K.AFF
)return this.K.AFF.apply(this,arguments);else return C.DeviceClass.Bwe.apply(this
,arguments);},Bwe:function(E){},Bce:function(Ar){this.AFF(Ar);},UpdateFreshCowListAction:
function(AK){if(this.APc===AK)return;this.APc=AK;A.abo([this,this.A9F,this.Bce],
0);},ResetActiveActions:function(G){if(this.K&&this.K.ResetActiveActions)return this.
K.ResetActiveActions.apply(this,arguments);else return C.DeviceClass.Bxe.apply(this
,arguments);},Bxe:function(G){},BHJ:function(s){this.ResetActiveActions(s);},ResetAutoActions:
function(G){if(this.K&&this.K.ResetAutoActions)return this.K.ResetAutoActions.apply(
this,arguments);else return C.DeviceClass.Bxg.apply(this,arguments);},Bxg:function(
G){},BHL:function(s){this.ResetAutoActions(s);},AwK:function(E){if(this.K&&this.
K.AwK)return this.K.AwK.apply(this,arguments);else return C.DeviceClass.BvU.apply(
this,arguments);},BvU:function(E){},Bb5:function(Ar){this.AwK(Ar);},Asn:function(
E){if(this.K&&this.K.Asn)return this.K.Asn.apply(this,arguments);else return C.DeviceClass.
BwT.apply(this,arguments);},BwT:function(E){},Bcq:function(Ar){this.Asn(Ar);},Aso:
function(E){if(this.K&&this.K.Aso)return this.K.Aso.apply(this,arguments);else return C.
DeviceClass.BwU.apply(this,arguments);},BwU:function(E){},Bcr:function(Ar){this.
Aso(Ar);},AsJ:function(G){if(this.K&&this.K.AsJ)return this.K.AsJ.apply(this,arguments
);else return C.DeviceClass.Bxj.apply(this,arguments);},Bxj:function(G){},BHO:function(
s){this.AsJ(s);},UpdateTemperaturesLowString:function(AK){if(this.AHo===AK)return;
this.AHo=AK;A.abo([this,this.A_d,this.Bcr],0);},UpdateTemperaturesHighString:function(
AK){if(this.AHn===AK)return;this.AHn=AK;A.abo([this,this.A_c,this.Bcq],0);},UpdateAnimalTypesString:
function(AK){if(this.ACd===AK)return;this.ACd=AK;A.abo([this,this.A9r,this.Bb5],
0);},Aw6:function(E){if(this.K&&this.K.Aw6)return this.K.Aw6.apply(this,arguments
);else return C.DeviceClass.Bwg.apply(this,arguments);},Bwg:function(E){},Bcg:function(
Ar){this.Aw6(Ar);},UpdateFreshCowsHideMeasured:function(AK){if(this.Aq$===AK)return;
this.Aq$=AK;A.abo([this,this.A9H,this.Bcg],0);},Asf:function(E){if(this.K&&this.
K.Asf)return this.K.Asf.apply(this,arguments);else return C.DeviceClass.BwA.apply(
this,arguments);},BwA:function(E){},Bcm:function(Ar){this.Asf(Ar);},UpdateNaisIdLastUsedMale:
function(Mk){if(this.AEP===Mk)return;this.AEP=Mk;A.abo([this,this.A9X,this.Bcm],
0);},Ase:function(E){if(this.K&&this.K.Ase)return this.K.Ase.apply(this,arguments
);else return C.DeviceClass.Bwz.apply(this,arguments);},Bwz:function(E){},Bcl:function(
Ar){this.Ase(Ar);},UpdateNaisIdLastUsedFemale:function(Mk){if(this.AEO===Mk)return;
this.AEO=Mk;A.abo([this,this.A9W,this.Bcl],0);},Axh:function(E){if(this.K&&this.
K.Axh)return this.K.Axh.apply(this,arguments);else return C.DeviceClass.Bwx.apply(
this,arguments);},Bwx:function(E){},Azb:function(Ar){this.Axh(Ar);},UpdateNaisIdIncrementMale:
function(AlG){if(this.ASD===AlG)return;this.ASD=AlG;A.abo([this,this.AwC,this.Azb
],0);},Axg:function(E){if(this.K&&this.K.Axg)return this.K.Axg.apply(this,arguments
);else return C.DeviceClass.Bww.apply(this,arguments);},Bww:function(E){},Aza:function(
Ar){this.Axg(Ar);},UpdateNaisIdIncrementFemale:function(AlG){if(this.ASC===AlG)return;
this.ASC=AlG;A.abo([this,this.AwB,this.Aza],0);},UpdateFirmware:function(){if(this.
K&&this.K.UpdateFirmware)return this.K.UpdateFirmware.apply(this,arguments);else
return C.DeviceClass.BbR.apply(this,arguments);},BbR:function(){},AnK:function(E
){if(this.K&&this.K.AnK)return this.K.AnK.apply(this,arguments);else return C.DeviceClass.
Bv0.apply(this,arguments);},Bv0:function(E){},Bb9:function(Ar){this.AnK(Ar);},UpdateBootloaderMessage:
function(AK){if(this.AqK===AK)return;this.AqK=AK;A.abo([this,this.A9x,this.Bb9],
0);},AFg:function(E){if(this.K&&this.K.AFg)return this.K.AFg.apply(this,arguments
);else return C.DeviceClass.BvI.apply(this,arguments);},BvI:function(E){},BbX:function(
Ar){this.AFg(Ar);},UpdateActionListAction:function(AK){if(this.AB7===AK)return;this.
AB7=AK;A.abo([this,this.A9g,this.BbX],0);},AwI:function(E){if(this.K&&this.K.AwI
)return this.K.AwI.apply(this,arguments);else return C.DeviceClass.BvJ.apply(this
,arguments);},BvJ:function(E){},BbY:function(Ar){this.AwI(Ar);},UpdateActionListHideMeasured:
function(AK){if(this.Aqu===AK)return;this.Aqu=AK;A.abo([this,this.A9h,this.BbY],
0);},UC:function(E){if(this.K&&this.K.UC)return this.K.UC.apply(this,arguments);
else return C.DeviceClass.BvQ.apply(this,arguments);},BvQ:function(E){},AoN:function(
Ar){this.UC(Ar);},UpdateAnimalIdGenerationMethod:function(Bdu){if(this.Io===Bdu)
return;this.Io=Bdu;A.abo([this,this.AnC,this.AoN],0);},AwY:function(E){if(this.K&&
this.K.AwY)return this.K.AwY.apply(this,arguments);else return C.DeviceClass.Bv8.
apply(this,arguments);},Bv8:function(E){},A07:function(Ar){this.AwY(Ar);},UpdateDirectionOfCountingFemale:
function(Alz){if(this.AC4===Alz)return;this.AC4=Alz;A.abo([this,this.ATa,this.A07
],0);},AwZ:function(E){if(this.K&&this.K.AwZ)return this.K.AwZ.apply(this,arguments
);else return C.DeviceClass.Bv9.apply(this,arguments);},Bv9:function(E){},A08:function(
Ar){this.AwZ(Ar);},UpdateDirectionOfCountingMale:function(Alz){if(this.AC5===Alz
)return;this.AC5=Alz;A.abo([this,this.ATb,this.A08],0);},Aw0:function(E){if(this.
K&&this.K.Aw0)return this.K.Aw0.apply(this,arguments);else return C.DeviceClass.
Bv_.apply(this,arguments);},Bv_:function(E){},AJn:function(Ar){this.Aw0(Ar);},UpdateDirectionOfCountingUnisex:
function(Alz){if(this.Avn===Alz)return;this.Avn=Alz;A.abo([this,this.AE7,this.AJn
],0);},Asa:function(E){if(this.K&&this.K.Asa)return this.K.Asa.apply(this,arguments
);else return C.DeviceClass.Bwk.apply(this,arguments);},Bwk:function(E){},AoO:function(
Ar){this.Asa(Ar);},UpdateIDLastUsedUnisex:function(RF){if(this.Aj5===RF)return;this.
Aj5=RF;A.abo([this,this.AnF,this.AoO],0);},Asg:function(E){if(this.K&&this.K.Asg
)return this.K.Asg.apply(this,arguments);else return C.DeviceClass.BwB.apply(this
,arguments);},BwB:function(E){},A1a:function(Ar){this.Asg(Ar);},UpdateNaisIdLastUsedUnisex:
function(Mk){if(this.Awj===Mk)return;this.Awj=Mk;A.abo([this,this.ATj,this.A1a],
0);},Axi:function(E){if(this.K&&this.K.Axi)return this.K.Axi.apply(this,arguments
);else return C.DeviceClass.Bwy.apply(this,arguments);},Bwy:function(E){},Azc:function(
Ar){this.Axi(Ar);},UpdateNaisIdIncrementUnisex:function(AlG){if(this.ASE===AlG)return;
this.ASE=AlG;A.abo([this,this.AwD,this.Azc],0);},AkG:function(E){if(this.K&&this.
K.AkG)return this.K.AkG.apply(this,arguments);else return C.DeviceClass.Bwa.apply(
this,arguments);},Bwa:function(E){},Ay9:function(Ar){this.AkG(Ar);},UpdateEartagNrAssignmentMode:
function(AlA){if(this.EartagNrAssignmentMode===AlA)return;this.EartagNrAssignmentMode=
AlA;A.abo([this,this.Awv,this.Ay9],0);},Od:function(E){if(this.K&&this.K.Od)return this.
K.Od.apply(this,arguments);else return C.DeviceClass.Bv2.apply(this,arguments);}
,Bv2:function(E){},BxC:function(Ar){this.Od(Ar);},UpdateBreed:function(Adf){if(this.
Breed===Adf)return;this.Breed=Adf;A.abo([this,this.Awr,this.BxC],0);},AFZ:function(
E){if(this.K&&this.K.AFZ)return this.K.AFZ.apply(this,arguments);else return C.DeviceClass.
Bwt.apply(this,arguments);},Bwt:function(E){},BxF:function(Ar){this.AFZ(Ar);},UpdateMiddlewareVersions:
function(Qy,A1V,A1W,A13,A1K){this.SS.OnSetTimestamp(Qy);this.SS.AFU(A1V);this.SS.
AF0(A1W);this.SS.AF_(A13);this.SS.AFz(A1K);A.abo([this,this.Bmk,this.BxF],0);},AFT:
function(E){if(this.K&&this.K.AFT)return this.K.AFT.apply(this,arguments);else return C.
DeviceClass.Bwn.apply(this,arguments);},Bwn:function(E){},BxE:function(Ar){this.
AFT(Ar);},UpdateMainboardVersions:function(Qy,A1T,A1U,A1S,A19,A1_,A18){this.Re.OnSetTimestamp(
Qy);this.Re.AFR(A1T);this.Re.AFS(A1U);this.Re.AFQ(A1S);this.Re.AGm(A19);this.Re.
AGn(A1_);this.Re.AGl(A18);A.abo([this,this.Bmi,this.BxE],0);},AGo:function(E){if(
this.K&&this.K.AGo)return this.K.AGo.apply(this,arguments);else return C.DeviceClass.
BwW.apply(this,arguments);},BwW:function(E){},BxL:function(Ar){this.AGo(Ar);},UpdateTorchboardVersions:
function(Qy,A1T,A1U,A1S,A19,A1_,A18){this.Tf.OnSetTimestamp(Qy);this.Tf.AFR(A1T);
this.Tf.AFS(A1U);this.Tf.AFQ(A1S);this.Tf.AGm(A19);this.Tf.AGn(A1_);this.Tf.AGl(
A18);A.abo([this,this.BmI,this.BxL],0);},AFq:function(E){if(this.K&&this.K.AFq)return this.
K.AFq.apply(this,arguments);else return C.DeviceClass.Bv1.apply(this,arguments);
},Bv1:function(E){},BxB:function(Ar){this.AFq(Ar);},UpdateBootloaderVersions:function(
Qy,A1V,A1W,A13,A1K){this.Sf.OnSetTimestamp(Qy);this.Sf.AFU(A1V);this.Sf.AF0(A1W);
this.Sf.AF_(A13);this.Sf.AFz(A1K);A.abo([this,this.BlU,this.BxB],0);},AFB:function(
E){if(this.K&&this.K.AFB)return this.K.AFB.apply(this,arguments);else return C.DeviceClass.
Bv$.apply(this,arguments);},Bv$:function(E){},Bcb:function(Ar){this.AFB(Ar);},UpdateDryCowListAction:
function(AK){if(this.AOA===AK)return;this.AOA=AK;A.abo([this,this.A9B,this.Bcb],
0);},AKe:function(A1L){if(this.K&&this.K.AKe)return this.K.AKe.apply(this,arguments
);else return C.DeviceClass.BxY.apply(this,arguments);},BxY:function(A1L){return false;
},AFo:function(E){if(this.K&&this.K.AFo)return this.K.AFo.apply(this,arguments);
else return C.DeviceClass.BvY.apply(this,arguments);},BvY:function(E){},AJl:function(
Ar){this.AFo(Ar);},UpdateBirthListView:function(AK){if(this.AqI===AK)return;this.
AqI=AK;A.abo([this,this.AE4,this.AJl],0);},BatchResetBirthNoticePending:function(
){var O;var Ai9=0;var Ady=A._GetAutoObject(C.Device).Am.Filter;var Be=A._GetAutoObject(
C.Helper).APg();A._GetAutoObject(C.Device).Am.Bk(Be);for(O=0;O<A._GetAutoObject(
C.Device).Am.B8();O++){A._GetAutoObject(C.Helper).GW(O);A._GetAutoObject(C.Helper
).W.O4(false);A._GetAutoObject(C.Helper).W.Cj(A._GetAutoObject(C.Device).Am);Ai9++;
}A._GetAutoObject(C.Device).Am.Bk(Ady);return Ai9;},UpdateTransferProgress:function(
AK){if(this.Ayb===AK)return;this.Ayb=AK;A.abo([this,this.ATx,this.A1k],0);},AGp:
function(E){if(this.K&&this.K.AGp)return this.K.AGp.apply(this,arguments);else return C.
DeviceClass.BwX.apply(this,arguments);},BwX:function(E){A.ab5("%s",Qp);},A1k:function(
Ar){this.AGp(Ar);},UpdateTransferTarget:function(AK){if(this.AfI===AK)return;this.
AfI=AK;A.abo([this,this.A_g,this.Bcs],0);},Asp:function(E){if(this.K&&this.K.Asp
)return this.K.Asp.apply(this,arguments);else return C.DeviceClass.BwY.apply(this
,arguments);},BwY:function(E){A.ab5("%s",Kb);},Bcs:function(Ar){this.Asp(Ar);},AsX:
function(){if(this.K&&this.K.AsX)return this.K.AsX.apply(this,arguments);else return C.
DeviceClass.Bxv.apply(this,arguments);},Bxv:function(){},Axm:function(E){if(this.
K&&this.K.Axm)return this.K.Axm.apply(this,arguments);else return C.DeviceClass.
BwH.apply(this,arguments);},BwH:function(E){},A1d:function(Ar){this.Axm(Ar);},UpdatePremisesID:
function(RF){if(this.Qb===RF)return;this.Qb=RF;A.abo([this,this.ATo,this.A1d],0);
},Axf:function(E){if(this.K&&this.K.Axf)return this.K.Axf.apply(this,arguments);
else return C.DeviceClass.Bwv.apply(this,arguments);},Bwv:function(E){},AJq:function(
Ar){this.Axf(Ar);},UpdateMotherSelectionDriedOffFilter:function(AK){if(this.Acb===
AK)return;this.Acb=AK;A.abo([this,this.AE$,this.AJq],0);},AFG:function(E){if(this.
K&&this.K.AFG)return this.K.AFG.apply(this,arguments);else return C.DeviceClass.
Bwf.apply(this,arguments);},Bwf:function(E){},Bcf:function(Ar){this.AFG(Ar);},UpdateFreshCowSpan:
function(AK){if(this.Aq_===AK)return;this.Aq_=AK;A.abo([this,this.A9G,this.Bcf],
0);},UpdateUSBDevice:function(Bdl,Bdm,Bdc){if(((this.Qi.Aaf===Bdl)&&(this.Qi.As8===
Bdm))&&(this.Qi.AsB===Bdc))return;this.Qi.AUx(Bdl);this.Qi.AUz(Bdm);this.Qi.AT$(
Bdc);A.abo([this,this.UB,this.Vj],0);},Axy:function(E){if(this.K&&this.K.Axy)return this.
K.Axy.apply(this,arguments);else return C.DeviceClass.Bw1.apply(this,arguments);
},Bw1:function(E){A.ab5("%s",E_);},Vj:function(Ar){this.Axy(Ar);},Ax3:function(){
if(this.K&&this.K.Ax3)return this.K.Ax3.apply(this,arguments);else return C.DeviceClass.
Bxp.apply(this,arguments);},Bxp:function(){},ArA:function(){if(this.K&&this.K.ArA
)return this.K.ArA.apply(this,arguments);else return C.DeviceClass.BvH.apply(this
,arguments);},BvH:function(){return false;},AqU:function(){if(this.K&&this.K.AqU
)return this.K.AqU.apply(this,arguments);else return C.DeviceClass.BvC.apply(this
,arguments);},BvC:function(){},AGb:function(E){if(this.K&&this.K.AGb)return this.
K.AGb.apply(this,arguments);else return C.DeviceClass.BwN.apply(this,arguments);
},BwN:function(E){},BxI:function(Ar){this.AGb(Ar);},UpdateSerialNumber:function(
AK){if(this.AhW===AK)return;this.AhW=AK;A.abo([this,this.Bmx,this.BxI],0);},AwJ:
function(E){if(this.K&&this.K.AwJ)return this.K.AwJ.apply(this,arguments);else return C.
DeviceClass.BvP.apply(this,arguments);},BvP:function(E){},A06:function(Ar){this.
AwJ(Ar);},UpdateAnimalIdAutoGenerationMethod:function(Bdt){if(this.AgP===Bdt)return;
this.AgP=Bdt;A.abo([this,this.AS7,this.A06],0);},ACS:function(){return false;},AGU:
function(){return false;},AGd:function(E){if(this.K&&this.K.AGd)return this.K.AGd.
apply(this,arguments);else return C.DeviceClass.BwO.apply(this,arguments);},BwO:
function(E){},Bcp:function(Ar){this.AGd(Ar);},UpdateShutdownTimer:function(AK){if(
this.AVH===AK)return;this.AVH=AK;A.abo([this,this.A9$,this.Bcp],0);},AsK:function(
G){if(this.K&&this.K.AsK)return this.K.AsK.apply(this,arguments);else return C.DeviceClass.
Bxk.apply(this,arguments);},Bxk:function(G){},BHP:function(s){this.AsK(s);},Ass:
function(E){if(this.K&&this.K.Ass)return this.K.Ass.apply(this,arguments);else return C.
DeviceClass.Bw7.apply(this,arguments);},Bw7:function(E){},Bcx:function(Ar){this.
Ass(Ar);},Ast:function(E){if(this.K&&this.K.Ast)return this.K.Ast.apply(this,arguments
);else return C.DeviceClass.Bw8.apply(this,arguments);},Bw8:function(E){},Bcy:function(
Ar){this.Ast(Ar);},UpdateWeightGainsLowString:function(AK){if(this.AHK===AK)return;
this.AHK=AK;A.abo([this,this.A_p,this.Bcy],0);},UpdateWeightGainsHighString:function(
AK){if(this.AHJ===AK)return;this.AHJ=AK;A.abo([this,this.A_o,this.Bcx],0);},AwL:
function(E){if(this.K&&this.K.AwL)return this.K.AwL.apply(this,arguments);else return C.
DeviceClass.BvV.apply(this,arguments);},BvV:function(E){},Bb6:function(Ar){this.
AwL(Ar);},UpdateAnimalTypesWeightGainsString:function(AK){if(this.ACe===AK)return;
this.ACe=AK;A.abo([this,this.A9s,this.Bb6],0);},Asr:function(E){if(this.K&&this.
K.Asr)return this.K.Asr.apply(this,arguments);else return C.DeviceClass.Bw6.apply(
this,arguments);},Bw6:function(E){},Bcw:function(Ar){this.Asr(Ar);},Asu:function(
E){if(this.K&&this.K.Asu)return this.K.Asu.apply(this,arguments);else return C.DeviceClass.
Bxa.apply(this,arguments);},Bxa:function(E){},BcB:function(Ar){this.Asu(Ar);},UpdateWeightValueBirthString:
function(AK){if(this.AHN===AK)return;this.AHN=AK;A.abo([this,this.A_s,this.BcB],
0);},UpdateWeightGainsAverageString:function(AK){if(this.AHI===AK)return;this.AHI=
AK;A.abo([this,this.A_n,this.Bcw],0);},Aw1:function(E){if(this.K&&this.K.Aw1)return this.
K.Aw1.apply(this,arguments);else return C.DeviceClass.Bwb.apply(this,arguments);
},Bwb:function(E){},BxD:function(Ar){this.Aw1(Ar);},UpdateEvaluationAnimalType:function(
Er){if(this.ADa===Er)return;this.ADa=Er;A.abo([this,this.Bl4,this.BxD],0);},UpdateStartScreen:
function(AK){if(this.Ax5===AK)return;this.Ax5=AK;A.abo([this,this.Bmy,this.BxJ],
0);},Axq:function(E){if(this.K&&this.K.Axq)return this.K.Axq.apply(this,arguments
);else return C.DeviceClass.BwP.apply(this,arguments);},BwP:function(E){},BxJ:function(
Ar){this.Axq(Ar);},AEq:function(){if(this.K&&this.K.AEq)return this.K.AEq.apply(
this,arguments);else return C.DeviceClass.BvF.apply(this,arguments);},BvF:function(
){return 1;},AEr:function(){if(this.K&&this.K.AEr)return this.K.AEr.apply(this,arguments
);else return C.DeviceClass.BvG.apply(this,arguments);},BvG:function(){return 1;
},GetCommitCount:function(){return-1;},GetCommitEpoch:function(){return 0;},GetCommitHash:
function(){return A.kR.BiR;},GetVersionMajor:function(){return 1;},GetVersionMinor:
function(){return 1;},GetVersionRev:function(){return 1;},AFY:function(E){if(this.
K&&this.K.AFY)return this.K.AFY.apply(this,arguments);else return C.DeviceClass.
Bwr.apply(this,arguments);},Bwr:function(E){},Bck:function(Ar){this.AFY(Ar);},UpdateMaximumAgeNewOnFarm:
function(AK){if(this.Awf===AK)return;this.Awf=AK;A.abo([this,this.A9V,this.Bck],
0);},Axw:function(E){if(this.K&&this.K.Axw)return this.K.Axw.apply(this,arguments
);else return C.DeviceClass.BwZ.apply(this,arguments);},BwZ:function(E){},A1l:function(
Ar){this.Axw(Ar);},UpdateTransponderAssignmentIdChangeMethod:function(Azq){if(this.
Alf===Azq)return;this.Alf=Azq;A.abo([this,this.ATy,this.A1l],0);},BatchResetPurchasedNoticePending:
function(){var O;var Ai9=0;var Ady=A._GetAutoObject(C.Device).Am.Filter;var Be=A.
_GetAutoObject(C.Helper).AvM();A._GetAutoObject(C.Device).Am.Bk(Be);for(O=0;O<A.
_GetAutoObject(C.Device).Am.B8();O++){A._GetAutoObject(C.Helper).GW(O);A._GetAutoObject(
C.Helper).W.O4(false);A._GetAutoObject(C.Helper).W.Cj(A._GetAutoObject(C.Device).
Am);Ai9++;}A._GetAutoObject(C.Device).Am.Bk(Ady);return Ai9;},Bok:function(E){},
UpdateMassRecordingAutomatic:function(AK){if(this.ASp===AK)return;this.ASp=AK;A.
abo([this,this.Bmj,this.Bok],0);},NA:function(E){if(this.K&&this.K.NA)return this.
K.NA.apply(this,arguments);else return C.DeviceClass.Bxb.apply(this,arguments);}
,Bxb:function(E){},BxM:function(Ar){this.NA(Ar);},UpdateWhereAbouts:function(Af4
){if(this.WhereAbouts===Af4)return;this.WhereAbouts=Af4;A.abo([this,this.AwG,this.
BxM],0);},Ar1:function(E){if(this.K&&this.K.Ar1)return this.K.Ar1.apply(this,arguments
);else return C.DeviceClass.BvK.apply(this,arguments);},BvK:function(E){},Bb0:function(
Ar){this.Ar1(Ar);},Ar2:function(E){if(this.K&&this.K.Ar2)return this.K.Ar2.apply(
this,arguments);else return C.DeviceClass.BvL.apply(this,arguments);},BvL:function(
E){},Bb1:function(Ar){this.Ar2(Ar);},UpdateActiveMassRecordingFields:function(AK
){if(this.AB8===AK)return;this.AB8=AK;A.abo([this,this.A9j,this.Bb0],0);},UpdateActiveMassRecordingFieldsOrder:
function(AK){if(this.AB9===AK)return;this.AB9=AK;A.abo([this,this.A9k,this.Bb1],
0);},AsH:function(G){if(this.K&&this.K.AsH)return this.K.AsH.apply(this,arguments
);else return C.DeviceClass.Bxf.apply(this,arguments);},Bxf:function(G){},BHK:function(
s){this.AsH(s);},AFW:function(E){if(this.K&&this.K.AFW)return this.K.AFW.apply(this
,arguments);else return C.DeviceClass.Bwo.apply(this,arguments);},Bwo:function(E
){},AJo:function(Ar){this.AFW(Ar);},UpdateMassRecordingDateOfBirthMandatory:function(
AK){if(this.Ae5===AK)return;this.Ae5=AK;A.abo([this,this.AE8,this.AJo],0);},AFV:
function(E){this.UpdateMassRecordingCounter(E);},UpdateMassRecordingCounter:function(
AK){if(this.Awd===AK)return;this.Awd=AK;A.abo([this,this.A9T,this.AFV],0);},Ye:function(
){if(this.K&&this.K.Ye)return this.K.Ye.apply(this,arguments);else return C.DeviceClass.
Bvz.apply(this,arguments);},Bvz:function(){return false;},AqF:function(){if(this.
K&&this.K.AqF)return this.K.AqF.apply(this,arguments);else return C.DeviceClass.
Bvy.apply(this,arguments);},Bvy:function(){return false;},AqE:function(){if(this.
K&&this.K.AqE)return this.K.AqE.apply(this,arguments);else return C.DeviceClass.
Bvx.apply(this,arguments);},Bvx:function(){return false;},AqG:function(){if(this.
K&&this.K.AqG)return this.K.AqG.apply(this,arguments);else return C.DeviceClass.
BvA.apply(this,arguments);},BvA:function(){return false;},Axc:function(E){if(this.
K&&this.K.Axc)return this.K.Axc.apply(this,arguments);else return C.DeviceClass.
Bwq.apply(this,arguments);},Bwq:function(E){},Bcj:function(Ar){this.Axc(Ar);},UpdateMaxWeightValuePrecision:
function(AK){if(this.O2===AK)return;this.O2=AK;A.abo([this,this.A9U,this.Bcj],0);
},Axj:function(E){if(this.K&&this.K.Axj)return this.K.Axj.apply(this,arguments);
else return C.DeviceClass.BwC.apply(this,arguments);},BwC:function(E){},Bcn:function(
Ar){this.Axj(Ar);},UpdateNoNaisIdListActions:function(AK){if(this.ASQ===AK)return;
this.ASQ=AK;A.abo([this,this.A9Y,this.Bcn],0);},ResetNoNaisIdListActions:function(
G){if(this.K&&this.K.ResetNoNaisIdListActions)return this.K.ResetNoNaisIdListActions.
apply(this,arguments);else return C.DeviceClass.Bxh.apply(this,arguments);},Bxh:
function(G){},BHM:function(s){this.ResetNoNaisIdListActions(s);},Axk:function(E){
if(this.K&&this.K.Axk)return this.K.Axk.apply(this,arguments);else return C.DeviceClass.
BwD.apply(this,arguments);},BwD:function(E){},Bco:function(Ar){this.Axk(Ar);},UpdateNoTransponderListActions:
function(AK){if(this.ASV===AK)return;this.ASV=AK;A.abo([this,this.A9Z,this.Bco],
0);},ResetNoTransponderListActions:function(G){if(this.K&&this.K.ResetNoTransponderListActions
)return this.K.ResetNoTransponderListActions.apply(this,arguments);else return C.
DeviceClass.Bxi.apply(this,arguments);},Bxi:function(G){},BHN:function(s){this.ResetNoTransponderListActions(
s);},AxD:function(E){if(this.K&&this.K.AxD)return this.K.AxD.apply(this,arguments
);else return C.DeviceClass.Bxc.apply(this,arguments);},Bxc:function(E){},BcC:function(
Ar){this.AxD(Ar);},UpdateYoungNoTransponderListActions:function(AK){if(this.AWL===
AK)return;this.AWL=AK;A.abo([this,this.A_u,this.BcC],0);},ResetYoungNoTransponderListActions:
function(G){if(this.K&&this.K.ResetYoungNoTransponderListActions)return this.K.ResetYoungNoTransponderListActions.
apply(this,arguments);else return C.DeviceClass.Bxl.apply(this,arguments);},Bxl:
function(G){},BHQ:function(s){this.ResetYoungNoTransponderListActions(s);},Axx:function(
E){if(this.K&&this.K.Axx)return this.K.Axx.apply(this,arguments);else return C.DeviceClass.
Bw0.apply(this,arguments);},Bw0:function(E){},A1m:function(Ar){this.Axx(Ar);},UpdateTransponderUnlinkIdChangeMethod:
function(Azq){if(this.Aoh===Azq)return;this.Aoh=Azq;A.abo([this,this.ATz,this.A1m
],0);},AqQ:function(Fw,AoT,AJM){if(this.K&&this.K.AqQ)return this.K.AqQ.apply(this
,arguments);else return C.DeviceClass.BvB.apply(this,arguments);},BvB:function(Fw
,AoT,AJM){this.ER.E9();this.ER.BU=Fw;this.ER.Abw=AoT;this.ER.AVG=AJM;this.ER.EZ(
1);},BBL:function(G){var As=(C.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.
PopupState===9))A.aaS([this,this.BDo],this);},BDo:function(G){this.ER.EZ(2);this.
Ax3();A._GetAutoObject(C.Device).AW(110,false,A.jV,0,null);},AFp:function(E){if(
this.K&&this.K.AFp)return this.K.AFp.apply(this,arguments);else return C.DeviceClass.
BvZ.apply(this,arguments);},BvZ:function(E){},Bb8:function(Ar){this.AFp(Ar);},UpdateBirthRegistrationsListResetOnExport:
function(AK){if(this.ANu===AK)return;this.ANu=AK;A.abo([this,this.A9v,this.Bb8],
0);},AF7:function(E){if(this.K&&this.K.AF7)return this.K.AF7.apply(this,arguments
);else return C.DeviceClass.BwI.apply(this,arguments);},BwI:function(E){},A1e:function(
Ar){this.AF7(Ar);},UpdatePurchasedListResetOnExport:function(AK){if(this.AUU===AK
)return;this.AUU=AK;A.abo([this,this.ATp,this.A1e],0);},BpJ:function(){},AwT:function(
E){if(this.K&&this.K.AwT)return this.K.AwT.apply(this,arguments);else return C.DeviceClass.
Bv5.apply(this,arguments);},Bv5:function(E){},Bb$:function(Ar){this.AwT(Ar);},UpdateCountry:
function(Fw){if(this.BU===Fw)return;this.BU=Fw;A.abo([this,this.A9z,this.Bb$],0);
},O4:function(E){if(this.K&&this.K.O4)return this.K.O4.apply(this,arguments);else
return C.DeviceClass.Bwl.apply(this,arguments);},Bwl:function(E){},Bch:function(
Ar){this.O4(Ar);},UpdateIsRegistrationNoticePending:function(AJG){if(this.IsRegistrationNoticePending===
AJG)return;this.IsRegistrationNoticePending=AJG;A.abo([this,this.AwA,this.Bch],0
);},AsM:function(){if(this.K&&this.K.AsM)return this.K.AsM.apply(this,arguments);
else return C.DeviceClass.Bxm.apply(this,arguments);},Bxm:function(){A._GetAutoObject(
C.Device).AW(110,true,A.jV,0,[this,this.BBL]);},AE1:function(){return this.In;},
Awp:function(){return this.Abm;},Aws:function(){return this.AmR;},ATs:function(){
return this.ScanState;},AE9:function(){return this.MeasureState;},AFb:function(){
return this.LF;},A9P:function(){return this.Language;},ArV:function(){return this.
TemperatureUnit;},A9y:function(){return this.ANB;},ATi:function(){return this.AEN;
},AwF:function(){return this.OverlayMenu;},A_h:function(){return this.AcZ;},ATu:
function(){return this.SyncState;},A_i:function(){return this.As9;},AFc:function(
){return this.AWu;},ATr:function(){return this.RatingMode;},ArS:function(){return this.
Am6;},ATw:function(){return this.AV_;},Bmq:function(){return this.AUV;},BlR:function(
){return this.AutoRegistrationMode;},ATt:function(){return this.O8;},Uz:function(
){return this.A3;},UA:function(){return this.AF;},AFd:function(){return this.K6;
},ATh:function(){return this.MassUnit;},A9i:function(){return this.PC;},AS6:function(
){return this.AuZ;},A9t:function(){return this.AutoActions;},P9:function(){return this.
AnimalType;},A_q:function(){return this.WeightRecordingMode;},ATn:function(){return this.
AGF;},AE6:function(){return this.HI;},A9n:function(){return this.Ad8;},A_r:function(
){return this.WeightRecordingScope;},WT:function(){return this.Gender;},Awx:function(
){return this.Arm;},Aww:function(){return this.Arl;},AE3:function(){return this.
Kr;},A9p:function(){return this.AML;},A9D:function(){return this.Am5;},AE2:function(
){return this.Ea;},A_m:function(){return this.AWw;},A9F:function(){return this.APc;
},A9r:function(){return this.ACd;},A_c:function(){return this.AHn;},A_d:function(
){return this.AHo;},A9H:function(){return this.Aq$;},A9X:function(){return this.
AEP;},A9W:function(){return this.AEO;},AwC:function(){return this.ASD;},AwB:function(
){return this.ASC;},A9x:function(){return this.AqK;},A9g:function(){return this.
AB7;},A9h:function(){return this.Aqu;},AnC:function(){return this.Io;},ATa:function(
){return this.AC4;},ATb:function(){return this.AC5;},AE7:function(){return this.
Avn;},AnF:function(){return this.Aj5;},ATj:function(){return this.Awj;},AwD:function(
){return this.ASE;},Awv:function(){return this.EartagNrAssignmentMode;},Awr:function(
){return this.Breed;},Bmk:function(){return this.SS;},Bmi:function(){return this.
Re;},BmI:function(){return this.Tf;},BlU:function(){return this.Sf;},A9B:function(
){return this.AOA;},AE4:function(){return this.AqI;},ATx:function(){return this.
Ayb;},A_g:function(){return this.AfI;},ATo:function(){return this.Qb;},AE$:function(
){return this.Acb;},A9G:function(){return this.Aq_;},UB:function(){return this.Qi;
},Bmx:function(){return this.AhW;},AS7:function(){return this.AgP;},A9$:function(
){return this.AVH;},A_o:function(){return this.AHJ;},A_p:function(){return this.
AHK;},A9s:function(){return this.ACe;},A_n:function(){return this.AHI;},A_s:function(
){return this.AHN;},Bl4:function(){return this.ADa;},Bmy:function(){return this.
Ax5;},A9V:function(){return this.Awf;},ATy:function(){return this.Alf;},Bmj:function(
){return this.ASp;},AwG:function(){return this.WhereAbouts;},A9j:function(){return this.
AB8;},A9k:function(){return this.AB9;},AE8:function(){return this.Ae5;},A9T:function(
){return this.Awd;},A9U:function(){return this.O2;},A9Y:function(){return this.ASQ;
},A9Z:function(){return this.ASV;},A_u:function(){return this.AWL;},ATz:function(
){return this.Aoh;},A9v:function(){return this.ANu;},ATp:function(){return this.
AUU;},A9z:function(){return this.BU;},AwA:function(){return this.IsRegistrationNoticePending;
},_Init:function(aArg){C.Table._Init.call(this.Am={I:this},0);C.Table._Init.call(
this.Bt={I:this},0);C.Table._Init.call(this.AgN={I:this},0);A.Core.BaI._Init.call(
this.An1={I:this},0);C.Table._Init.call(this.PH={I:this},0);this.__proto__=C.DeviceClass;
this.Am.OnSetId(0);this.Bt.OnSetId(1);this.AgN.OnSetId(3);this.PH.OnSetId(4);this.
O8=A._NewObject(C.Transponder,0);this.SS=A._NewObject(C.Ax2,0);this.Re=A._NewObject(
C.AvP,0);this.Tf=A._NewObject(C.AvP,0);this.Sf=A._NewObject(C.Ax2,0);this.Qi=A._NewObject(
C.AWp,0);this.ER=A._NewObject(C.T3,0);var Kc=this._variants();if(Kc){this.K={};Kc.
_Init.call(this,aArg);}A.h7++;},_Done:function(){if(this.K)this.K._Done.call(this
);this.__proto__=null;this.Am._Done();this.Bt._Done();this.AgN._Done();this.An1.
_Done();this.PH._Done();A.h7--;},_ReInit:function(){this.Am._ReInit();this.Bt._ReInit(
);this.AgN._ReInit();this.An1._ReInit();this.PH._ReInit();if(this.K)this.K._ReInit.
call(this);},_Mark:function(D){var B;if((B=this.O8)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.SS)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Re)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.Tf)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Sf)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Qi)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.ER)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Am)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Bt)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AgN)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.An1)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
PH)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=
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
A4:A.jV,AbD:function(){var Av=A._NewObject(C.StringFilterCriterion,0);Av.Fc(this
);return Av;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Av=(C.StringFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Av)this.A4=Av.A4;},_Init:function(aArg){C.FilterCriterion.
_Init.call(this,aArg);this.__proto__=C.StringFilterCriterion;},_className:"Device::StringFilterCriterion"
};C.Table={CH:function(Ad,A5){if(this.K&&this.K.CH)return this.K.CH.apply(this,arguments
);else return C.ITable.CH.apply(this,arguments);},We:function(Ad,A5){if(this.K&&
this.K.We)return this.K.We.apply(this,arguments);else return C.ITable.We.apply(this
,arguments);},H7:function(Ad,A5){if(this.K&&this.K.H7)return this.K.H7.apply(this
,arguments);else return C.ITable.H7.apply(this,arguments);},OnSetId:function(E){
if(this.K&&this.K.OnSetId)return this.K.OnSetId.apply(this,arguments);else return C.
ITable.OnSetId.apply(this,arguments);},B8:function(){if(this.K&&this.K.B8)return this.
K.B8.apply(this,arguments);else return C.ITable.B8.apply(this,arguments);},Bk:function(
E){if(this.K&&this.K.Bk)return this.K.Bk.apply(this,arguments);else return C.ITable.
Bk.apply(this,arguments);},Wf:function(Ad,A5){if(this.K&&this.K.Wf)return this.K.
Wf.apply(this,arguments);else return C.ITable.Wf.apply(this,arguments);},SB:function(
Ad,A5){if(this.K&&this.K.SB)return this.K.SB.apply(this,arguments);else return C.
ITable.SB.apply(this,arguments);},OQ:function(){if(this.K&&this.K.OQ)return this.
K.OQ.apply(this,arguments);else return C.ITable.OQ.apply(this,arguments);},OS:function(
Ao5){if(this.K&&this.K.OS)return this.K.OS.apply(this,arguments);else return C.ITable.
OS.apply(this,arguments);},YV:function(){if(this.K&&this.K.YV)return this.K.YV.apply(
this,arguments);else return C.ITable.YV.apply(this,arguments);},Z0:function(Ad,A5
,C3){if(this.K&&this.K.Z0)return this.K.Z0.apply(this,arguments);else return C.ITable.
Z0.apply(this,arguments);},Hq:function(Ad,A5,C3){if(this.K&&this.K.Hq)return this.
K.Hq.apply(this,arguments);else return C.ITable.Hq.apply(this,arguments);},ZZ:function(
Ad,A5,C3){if(this.K&&this.K.ZZ)return this.K.ZZ.apply(this,arguments);else return C.
ITable.ZZ.apply(this,arguments);},Ol:function(Ad,A5,C3){if(this.K&&this.K.Ol)return this.
K.Ol.apply(this,arguments);else return C.ITable.Ol.apply(this,arguments);},ZY:function(
Ad,A5,C3){if(this.K&&this.K.ZY)return this.K.ZY.apply(this,arguments);else return C.
ITable.ZY.apply(this,arguments);},L8:function(aColumn,A8){if(this.K&&this.K.L8)return this.
K.L8.apply(this,arguments);else return C.ITable.L8.apply(this,arguments);},KZ:function(
Ad,A5){if(this.K&&this.K.KZ)return this.K.KZ.apply(this,arguments);else return C.
ITable.KZ.apply(this,arguments);},UP:function(Ad,A5,C3){if(this.K&&this.K.UP)return this.
K.UP.apply(this,arguments);else return C.ITable.UP.apply(this,arguments);},AeI:function(
aColumn,A8){if(this.K&&this.K.AeI)return this.K.AeI.apply(this,arguments);else return C.
ITable.AeI.apply(this,arguments);},E9:function(){if(this.K&&this.K.E9)return this.
K.E9.apply(this,arguments);else return C.ITable.E9.apply(this,arguments);},AjV:function(
aColumn,A8){if(this.K&&this.K.AjV)return this.K.AjV.apply(this,arguments);else return C.
ITable.AjV.apply(this,arguments);},AeB:function(aColumn,A8){if(this.K&&this.K.AeB
)return this.K.AeB.apply(this,arguments);else return C.ITable.AeB.apply(this,arguments
);},HN:function(){if(this.K&&this.K.HN)return this.K.HN.apply(this,arguments);else
return C.ITable.HN.apply(this,arguments);},AbL:function(){if(this.K&&this.K.AbL)
return this.K.AbL.apply(this,arguments);else return C.ITable.AbL.apply(this,arguments
);},QZ:function(){if(this.K&&this.K.QZ)return this.K.QZ.apply(this,arguments);else
return C.ITable.QZ.apply(this,arguments);},_Init:function(aArg){C.ITable._Init.call(
this,aArg);this.__proto__=C.Table;var Kc=this._variants();if(Kc){this.K={};Kc._Init.
call(this,aArg);}},_Done:function(){if(this.K)this.K._Done.call(this);this.__proto__=
C.ITable;C.ITable._Done.call(this);},_ReInit:function(){C.ITable._ReInit.call(this
);if(this.K)this.K._ReInit.call(this);},_Mark:function(D){C.ITable._Mark.call(this
,D);if(this.K)this.K._Mark(D);},_variants:function(){return A.acq.Table._variants(
);},K:null,_className:"Device::Table"};C.TableId={Animal:0,Rating:1,Undefined:2,
AnimalGroup:3,CalfDeregistrations:4};C.ScanState={Idle:0,Progress:1,IdScanned:2,
NotFound:3,Error:4,LAST:5};C.RatedAttribute={None:0,Feed:1,Appearance:2,Respiratory:
3,Faeces:4};C.ConverterClass={Nh:null,Alc:function(Ao3){var Bd3;var AuL=this.AV0(
Ao3/100,0,A._GetAutoObject(C.Device).TemperatureUnit);Bd3=A.abk(AuL,0,1);return Bd3;
},BaS:function(NI){if(NI<=0)return 0;else if(NI<=1)return 5;else if(NI<=2)return 3;
else if(NI<=4)return 2;else if(NI<=6)return 1;else if(NI<=8)return 4;else return 0;
},Aef:function(NI){var a=0;switch(NI){case 3:a=2;break;case 2:a=4;break;case 1:a=
6;break;case 0:a=0;break;case 4:a=8;break;case 5:a=1;break;default:A.ab5("%s",Oq
);}return a;},AsZ:function(Er,RJ){var NK=A._GetAutoObject(C.Converter).Ajy(RJ,Er
);switch(NK){case 3:return 1;case 2:return 2;case 1:return 3;case 0:return 4;default:
throw new Error(Qq+NK.toFixed());}},Ah4:function(){var B;var D$=A._NewObject(A.Core.
Bq,0).Initialize(A._GetAutoObject(C.Helper).Dt());D$.AnP(0);D$.AnS(0);D$.AnV(0);
return((B=(D$.J4()|0))<0)?B+0x100000000:B;},AN$:function(AtI){var CQ;switch(AtI){
case 36:CQ=M0;break;case 40:CQ=Tn;break;case 56:CQ=U7;break;case 70:CQ=Aak;break;
case 100:CQ=Xn;break;case 124:CQ=Iz;break;case 156:CQ=U8;break;case 158:CQ=Aal;break;
case 191:CQ=U9;break;case 196:CQ=Aam;break;case 203:CQ=Xo;break;case 208:CQ=Aan;
break;case 233:CQ=Aao;break;case 246:CQ=U_;break;case 250:CQ=Xp;break;case 276:CQ=
Pl;break;case 300:CQ=Aap;break;case 348:CQ=Or;break;case 372:CQ=RB;break;case 380:
CQ=Xq;break;case 392:CQ=Xr;break;case 428:CQ=U$;break;case 440:CQ=Xs;break;case 442:
CQ=Aaq;break;case 470:CQ=Xt;break;case 528:CQ=Xu;break;case 578:CQ=RC;break;case
616:CQ=To;break;case 620:CQ=Tp;break;case 642:CQ=Aar;break;case 643:CQ=Tq;break;
case 703:CQ=Aas;break;case 705:CQ=AfS;break;case 724:CQ=Aat;break;case 752:CQ=Xv;
break;case 756:CQ=Qr;break;case 792:CQ=Aau;break;case 804:CQ=Ah8;break;case 826:
CQ=KL;break;case 840:CQ=Ac5;break;default:CQ=AtI.toFixed();}return CQ;},Alj:function(
M5){var AaJ;if((M5<10000)&&(A._GetAutoObject(C.Device).O2===2))AaJ=2;else if((M5<
100000)&&!!A._GetAutoObject(C.Device).O2)AaJ=1;else AaJ=0;return this.Tm(M5,AaJ,
false);},Ayo:function(M5,AaJ){return this.Tm(M5,AaJ,false);},Tm:function(M5,AaJ,
BBe){var B;var AlT=A.jV;switch(A._GetAutoObject(C.Device).MassUnit){case 0:if(BBe
)AlT=A.abl(M5,0,0);else{var Bfu=M5<0;if(AaJ<3)M5=M5+(((Bfu?-1:1)*5)*(Math.pow(10
,2-AaJ)|0));AlT=(((((B=M5)>-2147483648)?Math.abs(B):B)/1000)|0).toFixed();if(AaJ>
0)AlT=AlT+(LL+A.abV(A.abl((((B=M5)>-2147483648)?Math.abs(B):B)%1000,3,10),AaJ));
if(Bfu)AlT=Ah9+AlT;}break;case 1:AlT=A.abk(M5/453.592,0,AaJ);break;default:A.ab5(
"%s%s",Aos,A._GetAutoObject(C.Device).MassUnit.toFixed());}return AlT;},Aye:function(
IE){var A5r=IE.toFixed();var BhL=A5r.length;if((BhL>=14)&&(BhL<=15)){var AAj=this.
As6(IE);var AzQ=A._GetAutoObject(C.Converter).AN$(AAj);A5r=(AzQ+NG)+A.abm(A._GetAutoObject(
C.Helper).QX(IE,0,12),12,10);}return A5r;},Am9:function(Mh){switch(Mh){case 0:return A.
aaL(A.ach.ARb);case 1:return A.aaL(A.ach.AD9);case 2:return A.aaL(A.ach.AEb);default:{
A.ab5("%s%e",Xw,Mh);return null;}}},A57:function(Bzv){switch(Bzv){case 0:return A.
aaL(A.ach.AvX);case 1:return A.aaL(A.ach.AD5);case 2:return A.aaL(A.ach.AQ6);default:
throw new Error(Alm);}},Aed:function(AJW){switch(AJW){case 0:case 14:return A.aaL(
A.ach.Aj6);case 2:return A.aaL(A.ach.Aru);case 1:return A.aaL(A.ach.Ahi);case 3:
switch(A._GetAutoObject(C.Device).MassUnit){case 0:return A.aaL(A.ach.AEh);case 1:
return A.aaL(A.ach.AEi);default:throw new Error(Ac6+A._GetAutoObject(C.Device).MassUnit.
toFixed());}break;case 4:return A.aaL(A.ach.AQs);case 5:return A.aaL(A.ach.AQt);
case 6:return A.aaL(A.ach.AQy);case 7:return A.aaL(A.ach.APQ);case 8:case 13:return A.
aaL(A.ach.APX);case 9:return A.aaL(A.ach.ADG);case 10:return A.aaL(A.ach.APW);case
12:return A.aaL(A.ach.APY);case 11:return A.aaL(A.ach.AQE);default:throw new Error(
Ah_+AJW.toFixed());}},Bil:function(Azu){switch(Azu){case 0:return A.aaL(A.ach.AQ5
);case 3:return A.aaL(A.ach.Aru);case 1:return A.aaL(A.ach.Ahi);case 2:return A.
_GetAutoObject(A.acj.DV).Bet();default:throw new Error(Ah_+Azu.toFixed());}},BiU:
function(AtI){switch(AtI){case 977:return Aav;case 978:return Va;case 980:return Aot;
case 981:return Aou;case 982:return Aov;case 983:return Aow;case 984:return AfT;
case 985:return Atd;default:return A.aaR(A.acf.Unknown);}},Bjd:function(Adg){switch(
Adg){case 1:return 0x278A;case 2:return 0x278B;case 3:return 0x278C;case 4:return 0x278D;
case 5:return 0x278E;case 6:return 0x278F;case 7:return 0x2790;case 8:return 0x2791;
case 9:return 0x2792;case 10:return 0x2793;default:return 0x20;}},Brd:function(IE
){if(!IE)return-1;return(IE%100000000)|0;},BjT:function(Ao2,aFilter){var B;if(!aFilter
)return Ayq;var Apu=Ayr;var Av=aFilter.APk();while(!!Av){Apu=Apu+A._GetAutoObject(
C.Helper).A7J(Ao2,Av);Av=aFilter.APp(Av);if(!!Av)Apu=Apu+Pm;}Apu=Apu+RD;return Apu;
},A8p:function(Bc7){var Fw=0;switch(Bc7){case 14:Fw=2;break;case 13:Fw=4;break;case
6:Fw=36;break;case 25:Fw=17;break;case 11:Fw=9;break;case 17:Fw=11;break;case 0:
Fw=39;break;case 10:Fw=26;break;case 12:Fw=12;break;case 5:Fw=14;break;case 3:Fw=
15;break;case 1:Fw=10;break;case 8:Fw=16;break;case 18:Fw=18;break;case 4:Fw=20;
break;case 19:Fw=21;break;case 20:Fw=24;break;case 26:Fw=22;break;case 15:Fw=27;
break;case 21:Fw=28;break;case 22:Fw=29;break;case 23:Fw=30;break;case 9:Fw=31;break;
case 27:Fw=33;break;case 2:Fw=13;break;case 24:Fw=32;break;case 7:Fw=35;break;case
16:Fw=37;break;default:A.ab5("%s%e",Ays,Bc7);}return Fw;},Bik:function(Azu){switch(
Azu){case 0:return 1;case 3:return 0;case 1:return 2;case 2:switch(A._GetAutoObject(
C.Device).MassUnit){case 0:return 3;case 1:return 4;default:throw new Error(Ac6+
A._GetAutoObject(C.Device).MassUnit.toFixed());}break;default:throw new Error(Ah_+
Azu.toFixed());}},AjC:function(Apb){switch(Apb){case 0:switch(A._GetAutoObject(C.
Device).MassUnit){case 0:return A.aaL(A.ach.AQp);case 1:return A.aaL(A.ach.AQo);
default:throw new Error(Ac6+A._GetAutoObject(C.Device).MassUnit.toFixed());}break;
case 1:return A.aaL(A.ach.AQ3);case 9:return A.aaL(A.ach.AQl);case 4:return A.aaL(
A.ach.ARo);case 6:return A.aaL(A.ach.ARp);case 8:return A.aaL(A.ach.AQz);case 2:
return A.aaL(A.ach.ARt);case 3:return A.aaL(A.ach.ARn);case 7:return A.aaL(A.ach.
ARu);case 5:return A.aaL(A.ach.ARv);case 10:switch(A._GetAutoObject(C.Device).MassUnit
){case 0:return A.aaL(A.ach.ARC);case 1:return A.aaL(A.ach.ARB);default:throw new
Error(Ac6+A._GetAutoObject(C.Device).MassUnit.toFixed());}break;case 11:return A.
aaL(A.ach.AQF);case 12:return A.aaL(A.ach.AQ7);case 16:return A.aaL(A.ach.AQ8);case
19:case 13:case 14:case 18:case 15:case 17:return A.aaL(A.aci.T4);default:throw new
Error(Vb+Apb.toFixed());}},AN_:function(AtI){switch(AtI){case 40:return 1;case 56:
return 3;case 70:return 2;case 100:return 4;case 124:return 5;case 156:return 7;
case 158:return 36;case 191:return 17;case 196:return 8;case 203:return 9;case 208:
return 11;case 233:return 12;case 246:return 14;case 250:return 15;case 276:return 10;
case 300:return 16;case 348:return 18;case 372:return 19;case 380:return 20;case
392:return 21;case 428:return 24;case 440:return 22;case 442:return 23;case 470:
return 25;case 528:return 26;case 578:return 27;case 616:return 28;case 620:return 29;
case 642:return 30;case 643:return 31;case 703:return 34;case 705:return 33;case
724:return 13;case 752:return 32;case 756:return 6;case 792:return 35;case 804:return 37;
case 826:return 38;case 840:return 39;default:return 0;}},Ti:function(IE){var AAj=
this.As6(IE);return this.AN_(AAj);},As6:function(IE){return A._GetAutoObject(C.Helper
).QX(IE,12,3)|0;},Ba$:function(Ao7,Er){if(Ao7<A._GetAutoObject(C.Helper).ADC(Er)
)return 1;else if(Ao7<A._GetAutoObject(C.Helper).ADB(Er))return 2;else return 3;
},ADo:function(By_){switch(By_){case 1:return 1;case 2:return 2;case 3:return 3;
case 4:return 4;case 5:return 5;case 6:return 6;case 7:return 7;case 8:return 8;
case 9:return 9;case 10:return 10;case 11:return 11;case 12:return 12;case 13:return 13;
case 14:return 14;case 15:return 15;case 16:return 16;default:return 0;}},AV0:function(
A8,AJO,AJP){if(AJO===AJP)return A8;if(!AJO&&(AJP===1)){var result=((A8*9)/5)+32;
return result;}if((AJO===1)&&!AJP){var result=((A8-32)*5)/9;return result;}throw new
Error(((Ate+AJO.toFixed())+Ayt)+AJP.toFixed());},A7s:function(Ed){switch(Ed){case
0:return Ayu;case 1:return A.jV;case 2:return Aln;case 3:return Ayv;case 4:return A.
aaR(A.acf.Contains);case 5:return AfU;default:{A.ab5("%s%e",Aox,Ed);return A.jV;
}}},A6u:function(Adf){return this.Nh.AeA(Adf);},BkB:function(Adf){return this.Nh.
AmT(Adf);},BiC:function(AtH){var AAS=0;switch(AtH){case 0:AAS=1;break;case 1:AAS=
2;break;case 2:AAS=3;break;case 3:AAS=4;break;default:A.ab5("%s%e",IA,AtH);}return AAS;
},Ajy:function(A1E,Er){if(A1E>=A._GetAutoObject(C.Helper).A7E(Er))return 3;else if(
A1E>=A._GetAutoObject(C.Helper).ADp(Er))return 2;else if(A1E<A._GetAutoObject(C.
Device).AcZ)return 0;else return 1;},AmU:function(Fw){var BJ=-1;switch(Fw){case 0:
BJ=0;break;case 1:BJ=40;break;case 2:BJ=70;break;case 3:BJ=56;break;case 4:BJ=100;
break;case 5:BJ=124;break;case 6:BJ=756;break;case 7:BJ=156;break;case 8:BJ=196;
break;case 9:BJ=203;break;case 10:BJ=276;break;case 11:BJ=208;break;case 12:BJ=233;
break;case 13:BJ=724;break;case 14:BJ=246;break;case 15:BJ=250;break;case 16:BJ=
300;break;case 17:BJ=191;break;case 18:BJ=348;break;case 19:BJ=372;break;case 20:
BJ=380;break;case 21:BJ=392;break;case 22:BJ=440;break;case 23:BJ=442;break;case
24:BJ=428;break;case 25:BJ=470;break;case 26:BJ=528;break;case 27:BJ=578;break;case
28:BJ=616;break;case 29:BJ=620;break;case 30:BJ=642;break;case 31:BJ=643;break;case
32:BJ=752;break;case 33:BJ=705;break;case 34:BJ=703;break;case 35:BJ=792;break;case
36:BJ=158;break;case 37:BJ=804;break;case 38:BJ=826;break;case 39:BJ=840;break;default:
throw new Error(Aoy+Fw.toFixed());}return BJ;},BaQ:function(IE){return A._GetAutoObject(
C.Helper).QX(IE,8,2)|0;},AWe:function(IE){var BA$=this.BaQ(IE);return this.ADo(BA$
);},AMD:function(Ek){var RL=19;switch(Ek){case 0:break;case 4:RL=7;break;case 32:
case 2048:RL=9;break;case 4096:RL=11;break;case 32768:RL=14;break;case 524288:RL=
18;break;case 65536:RL=15;break;case 128:RL=17;break;case 16:RL=1;break;case 16384:
RL=12;break;case 1024:RL=8;break;case 2:RL=3;break;case 131072:RL=16;break;case 1:
RL=2;break;case 8:RL=5;break;case 256:RL=10;break;default:throw new Error(Atf+Ek.
toFixed());}return RL;},BaP:function(IE){return A._GetAutoObject(C.Helper).QX(IE
,10,2)|0;},BiV:function(Fw){var BJ=this.AmU(Fw);return this.AN$(BJ);},Acc:function(
Mk){var A3O=Mk.toFixed();var Bfn=A3O.length;if((Bfn>=14)&&(Bfn<=15)){var IH=this.
Ti(Mk);var At6;switch(IH){case 1:At6=9;break;case 10:if(!A._GetAutoObject(C.Helper
).QX(Mk,10,2))At6=10;else At6=12;break;default:At6=12;}var AzQ=A._GetAutoObject(
C.Converter).BiV(IH);A3O=(AzQ+NG)+A.abm(A._GetAutoObject(C.Helper).QX(Mk,0,At6),
At6,10);}return A3O;},_Init:function(aArg){C.Nh._Init.call(this.Nh={I:this},0);this.
__proto__=C.ConverterClass;A.h7++;},_Done:function(){this.__proto__=null;this.Nh.
_Done();A.h7--;},_ReInit:function(){this.Nh._ReInit();},_Mark:function(D){var B;
if((B=this.Nh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::ConverterClass"
};C.Converter={_Init:function(){C.ConverterClass._Init.call(this,0);},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.MinLowTemperature=3000;C.MaxHighTemperature=
5000;C.TemperatureStep=10;C.RatingTableFields={Id:0,AnimalId:1,FeedAssessment:2,
AppearanceAssessment:3,RespiratoryAssessment:4,FaecesAssessment:5,Timestamp:6,Temperature:
7,BodyWeight:8,RatingTemperature:9};C.Animal={TransponderId:0,NaisId:0,NaisIdMother:
0,Id:0,VisualId:0,GroupId:0,DateOfBirth:0,LocationId:0,LastTemperature:0,TimestampLastControl:
0,TimestampLastWatch:0,TimestampExpirationFeverAlarm:0,TimestampAlarm:0,LastBodyWeight:
0,TimestampLastWeighing:0,FirstBodyWeight:0,TimestampFirstWeighing:0,FirstBodyWeightId:
0,DateOfLastCalving:0,LactationNumber:0,TimestampLastTemperature:0,TimestampLastAssessment:
0,ReasonOfLeaving:0,WhereAbouts:0,EaseOfDelivery:0,Breed:0,AnimalType:0,LastRatingTemperature:
0,WorstAssessment:0,BirthType:0,Gender:2,IsDry:false,IsRegistrationNoticePending:
false,IsPerished:false,IsFever:false,IsWatch:false,IsRegistered:false,IsControl:
false,IsAlarm:false,EX:function(Ad,AH){var HH=C.Row.EX.call(this,Ad,AH);if(HH&&!
!AH){this.OnSetId(AH.CH(Ad,0));this.S1(AH.CH(Ad,1));this.Acl(AH.CH(Ad,2));this.AnR(
AH.CH(Ad,3));this.Rj(AH.Hx(Ad,4));this.J6(AH.APm(Ad,7));this.AkF(AH.Bj$(Ad,6));this.
EF(AH.Am_(Ad,14));this.Nz(AH.KZ(Ad,22));this.Nx(AH.KZ(Ad,26));this.AxC(AH.Je(Ad,
13));this.Afh(AH.H7(Ad,8));this.Axt(AH.Hx(Ad,15));this.AUq(AH.Hx(Ad,31));this.Afm(
AH.A7T(Ad,5));this.ATZ(AH.Je(Ad,17));this.UG(AH.H7(Ad,11));this.AUp(AH.Hx(Ad,16)
);this.AUs(AH.Hx(Ad,30));this.AkN(AH.H7(Ad,9));this.Afk(AH.H7(Ad,12));this.AUr(AH.
Hx(Ad,20));this.Axv(AH.Hx(Ad,21));this.Afj(AH.H7(Ad,10));this.Aw9(AH.H7(Ad,27));
this.AFP(AH.ADx(Ad,18));this.AGh(AH.Hx(Ad,19));this.Aw4(AH.ADx(Ad,23));this.Axu(
AH.Hx(Ad,24));this.ATR(AH.CH(Ad,25));this.AwV(AH.Hx(Ad,28));this.Aw_(AH.CH(Ad,29
));this.Asb(AH.H7(Ad,38));this.Od(AH.Bka(Ad,32));this.AkH(AH.Bkf(Ad,33));this.AnT(
AH.KZ(Ad,35));this.NA(AH.APu(Ad,34));this.O4(AH.H7(Ad,37));this.AF8(AH.Bko(Ad,36
));}return HH;},Cj:function(AH){var HH=C.Row.Cj.call(this,AH);if(HH&&!!AH){var Jx=
AH.OQ();if(Jx<=0)A.ab5("%s",Xx);else{var AAu=this.Ani();if(AAu)this.CN=AH.YV();else
AH.Hq(this.CN,0,this.Id);AH.Hq(this.CN,1,this.VisualId);AH.Hq(this.CN,2,this.GroupId
);AH.Hq(this.CN,3,this.LocationId);AH.AcG(this.CN,4,this.DateOfBirth);AH.Bp7(this.
CN,7,this.Gender);AH.Bp3(this.CN,6,this.BirthType);AH.Bp1(this.CN,14,this.AnimalType
);AH.UP(this.CN,22,this.TransponderId);AH.UP(this.CN,26,this.NaisId);AH.Ak5(this.
CN,13,this.WorstAssessment);AH.Ol(this.CN,8,this.IsAlarm);AH.AcG(this.CN,15,this.
TimestampAlarm);AH.Ol(this.CN,11,this.IsFever);AH.AcG(this.CN,16,this.TimestampExpirationFeverAlarm
);AH.Ol(this.CN,9,this.IsControl);AH.Ol(this.CN,12,this.IsWatch);AH.AcG(this.CN,
20,this.TimestampLastControl);AH.AcG(this.CN,21,this.TimestampLastWatch);AH.Ol(this.
CN,10,this.IsRegistered);AH.Ol(this.CN,27,this.IsPerished);AH.AcG(this.CN,28,this.
DateOfLastCalving);AH.Hq(this.CN,29,this.LactationNumber);AH.Ol(this.CN,38,this.
IsDry);AH.Bp5(this.CN,32,this.Breed);AH.Bp6(this.CN,33,this.EaseOfDelivery);AH.UP(
this.CN,35,this.NaisIdMother);AH.Bqa(this.CN,34,this.WhereAbouts);AH.Ol(this.CN,
37,this.IsRegistrationNoticePending);AH.Bp$(this.CN,36,this.ReasonOfLeaving);HH=
AH.OS(Jx);if(AAu)this.OnSetId(AH.AbL());}}return HH;},Gu:function(){C.Row.Gu.call(
this);this.OnSetId(-1);this.Afj(true);},E9:function(){C.Row.E9.call(this);this.OnSetId(
0);this.S1(0);this.Acl(0);this.AnR(0);this.Rj(0);this.J6(A._GetAutoObject(C.Device
).Gender);this.AkF(0);this.EF(A._GetAutoObject(C.Device).AnimalType);this.Nz(0);
this.Nx(0);this.AxC(0);this.Afh(false);this.Axt(0);this.AUq(0);this.Afm(0);this.
ATZ(0);this.UG(false);this.AUs(0);this.AUp(0);this.AkN(false);this.Afk(false);this.
AUr(0);this.Axv(0);this.Afj(false);this.Aw9(false);this.AFP(0);this.AGh(0);this.
Aw4(0);this.Axu(0);this.ATR(-1);this.AwV(0);this.Aw_(0);this.Asb(false);this.Od(
0);this.AkH(0);this.AnT(0);this.NA(0);this.O4(false);this.AF8(0);},OnSetId:function(
E){if(this.Id===E)return;this.Id=E;A.abo([this,this.Rh,this.OnSetId],0);},S1:function(
E){if(this.VisualId===E)return;this.VisualId=E;A.abo([this,this.ArW,this.S1],0);
},Acl:function(E){if(this.GroupId===E)return;this.GroupId=E;A.abo([this,this.Bl$
,this.Acl],0);},Rj:function(E){if(this.DateOfBirth===E)return;this.DateOfBirth=E;
A.abo([this,this.Awt,this.Rj],0);},J6:function(E){if(this.Gender===E)return;this.
Gender=E;A.abo([this,this.WT,this.J6],0);},AkF:function(E){if(this.BirthType===E
)return;this.BirthType=E;A.abo([this,this.AS_,this.AkF],0);},AnR:function(E){if(
this.LocationId===E)return;this.LocationId=E;A.abo([this,this.A9S,this.AnR],0);}
,Afm:function(E){if(this.LastTemperature===E)return;this.LastTemperature=E;A.abo([
this,this.A9R,this.Afm],0);},Afh:function(E){if(this.IsAlarm===E)return;this.IsAlarm=
E;A.abo([this,this.A9J,this.Afh],0);},AkN:function(E){if(this.IsControl===E)return;
this.IsControl=E;A.abo([this,this.Bmc,this.AkN],0);},Afj:function(E){if(this.IsRegistered===
E)return;this.IsRegistered=E;A.abo([this,this.Bmf,this.Afj],0);},Afk:function(E){
if(this.IsWatch===E)return;this.IsWatch=E;A.abo([this,this.A9N,this.Afk],0);},AxC:
function(E){if(this.WorstAssessment===E)return;this.WorstAssessment=E;A.abo([this
,this.A_t,this.AxC],0);},UG:function(E){if(this.IsFever===E)return;this.IsFever=
E;A.abo([this,this.A9K,this.UG],0);},AUr:function(E){if(this.TimestampLastControl===
E)return;this.TimestampLastControl=E;A.abo([this,this.BmF,this.AUr],0);},Axv:function(
E){if(this.TimestampLastWatch===E)return;this.TimestampLastWatch=E;A.abo([this,this.
BmH,this.Axv],0);},ATZ:function(E){if(this.LastRatingTemperature===E)return;this.
LastRatingTemperature=E;A.abo([this,this.Bmh,this.ATZ],0);},AUp:function(E){if(this.
TimestampExpirationFeverAlarm===E)return;this.TimestampExpirationFeverAlarm=E;A.
abo([this,this.BmD,this.AUp],0);},Axt:function(E){if(this.TimestampAlarm===E)return;
this.TimestampAlarm=E;A.abo([this,this.BmC,this.Axt],0);},EF:function(E){if(this.
AnimalType===E)return;this.AnimalType=E;A.abo([this,this.P9,this.EF],0);},AFP:function(
E){if(this.LastBodyWeight===E)return;this.LastBodyWeight=E;A.abo([this,this.A9Q,
this.AFP],0);},AGh:function(E){if(this.TimestampLastWeighing===E)return;this.TimestampLastWeighing=
E;A.abo([this,this.A_f,this.AGh],0);},Nz:function(E){if(this.TransponderId===E)return;
this.TransponderId=E;A.abo([this,this.AnI,this.Nz],0);},R6:function(){return A._GetAutoObject(
C.Helper).Mn(this.DateOfBirth,A._GetAutoObject(C.Helper).Dt());},Aw4:function(E){
if(this.FirstBodyWeight===E)return;this.FirstBodyWeight=E;A.abo([this,this.ATd,this.
Aw4],0);},Axu:function(E){if(this.TimestampFirstWeighing===E)return;this.TimestampFirstWeighing=
E;A.abo([this,this.ATv,this.Axu],0);},Arz:function(){var Ps=A._NewObject(A.Core.
Bq,0);Ps.Initialize(this.DateOfBirth);var A24=A._NewObject(A.Core.Bq,0);A24.Initialize(
this.TimestampFirstWeighing);if(((Ps.Year===A24.Year)&&(Ps.Ach()===A24.Ach()))&&(
this.FirstBodyWeight>0))return true;else return false;},Ah7:function(AJH){var AaT;
var AuQ;if(this.TimestampLastWeighing>0){AuQ=this.TimestampLastWeighing;AaT=this.
LastBodyWeight;}else{AuQ=this.DateOfBirth;AaT=A._GetAutoObject(C.Helper).AbK(this.
AnimalType);}return A._GetAutoObject(C.Helper).Ah7(AaT,AuQ,AJH,this.AnimalType);
},ATR:function(E){if(this.FirstBodyWeightId===E)return;this.FirstBodyWeightId=E;
A.abo([this,this.Bl_,this.ATR],0);},An8:function(Bds){this.Afh(Bds);if(Bds){if(!
this.TimestampAlarm)this.Axt(A._GetAutoObject(C.Helper).Dt());}else this.Axt(0);
},Nx:function(E){if(this.NaisId===E)return;this.NaisId=E;A.abo([this,this.AnG,this.
Nx],0);},AG6:function(Bdo){this.Afk(Bdo);if(Bdo){if(!this.TimestampLastWatch)this.
Axv(A._GetAutoObject(C.Helper).Dt());}else this.Axv(0);},AwV:function(E){if(this.
DateOfLastCalving===E)return;this.DateOfLastCalving=E;A.abo([this,this.Bl0,this.
AwV],0);},Aw_:function(E){if(this.LactationNumber===E)return;this.LactationNumber=
E;A.abo([this,this.Bmg,this.Aw_],0);},Aw9:function(E){if(this.IsPerished===E)return;
this.IsPerished=E;A.abo([this,this.Bme,this.Aw9],0);},AUs:function(E){if(this.TimestampLastTemperature===
E)return;this.TimestampLastTemperature=E;A.abo([this,this.BmG,this.AUs],0);},AUq:
function(E){if(this.TimestampLastAssessment===E)return;this.TimestampLastAssessment=
E;A.abo([this,this.BmE,this.AUq],0);},Od:function(E){if(this.Breed===E)return;this.
Breed=E;A.abo([this,this.Awr,this.Od],0);},AkH:function(E){if(this.EaseOfDelivery===
E)return;this.EaseOfDelivery=E;A.abo([this,this.ATc,this.AkH],0);},NA:function(E
){if(this.WhereAbouts===E)return;this.WhereAbouts=E;A.abo([this,this.AwG,this.NA
],0);},AnT:function(E){if(this.NaisIdMother===E)return;this.NaisIdMother=E;A.abo([
this,this.ATk,this.AnT],0);},AF8:function(E){if(this.ReasonOfLeaving===E)return;
this.ReasonOfLeaving=E;A.abo([this,this.Bms,this.AF8],0);},O4:function(E){if(this.
IsRegistrationNoticePending===E)return;this.IsRegistrationNoticePending=E;A.abo([
this,this.AwA,this.O4],0);},Asb:function(E){if(this.IsDry===E)return;this.IsDry=
E;A.abo([this,this.Bmd,this.Asb],0);},Rh:function(){return this.Id;},ArW:function(
){return this.VisualId;},Bl$:function(){return this.GroupId;},Awt:function(){return this.
DateOfBirth;},WT:function(){return this.Gender;},AS_:function(){return this.BirthType;
},A9S:function(){return this.LocationId;},A9R:function(){return this.LastTemperature;
},A9J:function(){return this.IsAlarm;},Bmc:function(){return this.IsControl;},Bmf:
function(){return this.IsRegistered;},A9N:function(){return this.IsWatch;},A_t:function(
){return this.WorstAssessment;},A9K:function(){return this.IsFever;},BmF:function(
){return this.TimestampLastControl;},BmH:function(){return this.TimestampLastWatch;
},Bmh:function(){return this.LastRatingTemperature;},BmD:function(){return this.
TimestampExpirationFeverAlarm;},BmC:function(){return this.TimestampAlarm;},P9:function(
){return this.AnimalType;},A9Q:function(){return this.LastBodyWeight;},A_f:function(
){return this.TimestampLastWeighing;},AnI:function(){return this.TransponderId;}
,ATd:function(){return this.FirstBodyWeight;},ATv:function(){return this.TimestampFirstWeighing;
},Bl_:function(){return this.FirstBodyWeightId;},AnG:function(){return this.NaisId;
},Bl0:function(){return this.DateOfLastCalving;},Bmg:function(){return this.LactationNumber;
},Bme:function(){return this.IsPerished;},BmG:function(){return this.TimestampLastTemperature;
},BmE:function(){return this.TimestampLastAssessment;},Awr:function(){return this.
Breed;},ATc:function(){return this.EaseOfDelivery;},AwG:function(){return this.WhereAbouts;
},ATk:function(){return this.NaisIdMother;},Bms:function(){return this.ReasonOfLeaving;
},AwA:function(){return this.IsRegistrationNoticePending;},Bmd:function(){return this.
IsDry;},_Init:function(aArg){C.Row._Init.call(this,aArg);this.__proto__=C.Animal;
this.TableId=0;},_className:"Device::Animal"};C.Row={CN:-1,TableId:2,EX:function(
Ad,AH){if(!AH){A.ab5("%s",(Atg+this.CN.toFixed())+Ath);return false;}else if(AH.
Id!==this.TableId)throw new Error(Ati);else if((Ad<0)||(Ad>=AH.B8())){A.ab5("%s"
,(((Aoz+this.CN.toFixed())+Atj)+AH.B8().toFixed())+Alo);return false;}this.CN=Ad;
return true;},Cj:function(AH){if(!AH){A.ab5("%s",(Atg+this.CN.toFixed())+Ath);return false;
}else if(AH.Id!==this.TableId)throw new Error(Ati);else if(this.Ani()&&AH.Lq()){
A.ab5("%s",Ayw+AH.HN().toFixed());return false;}else if(!this.Ani()&&((this.CN<0
)||(this.CN>=AH.B8()))){A.ab5("%s",(((Aoz+this.CN.toFixed())+Atj)+AH.B8().toFixed(
))+Alo);return false;}return true;},Gu:function(){this.E9();this.CN=-1;},Ani:function(
){return this.CN===-1;},E9:function(){this.CN=-2;},Arf:function(){return this.CN
!==-2;},A95:function(){return this.CN;},A$t:function(E){this.CN=E;},_Init:function(
aArg){this.__proto__=C.Row;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::Row"};C.Rating={
Temperature:0,Id:0,AnimalId:0,Timestamp:0,BodyWeight:0,RatingTemperature:0,Faeces:
0,Respiratory:0,Appearance:0,Feed:0,EX:function(Ad,AH){var HH=C.Row.EX.call(this
,Ad,AH);if(HH&&!!AH){this.OnSetId(AH.CH(Ad,0));this.OnSetAnimalId(AH.CH(Ad,1));this.
OnSetTimestamp(AH.Hx(Ad,6));this.OnSetFeed(AH.Je(Ad,2));this.OnSetAppearance(AH.
Je(Ad,3));this.OnSetRespiratory(AH.Je(Ad,4));this.OnSetFaeces(AH.Je(Ad,5));this.
OnSetTemperature(AH.A7T(Ad,7));this.OnSetBodyWeight(AH.ADx(Ad,8));this.OnSetRatingTemperature(
AH.Je(Ad,9));}return HH;},Cj:function(AH){if(this.K&&this.K.Cj)return this.K.Cj.
apply(this,arguments);else return C.Rating.BbP.apply(this,arguments);},BbP:function(
AH){var HH=C.Row.Cj.call(this,AH);if((HH&&!!AH)&&(AH.Id===1)){var Jx=AH.OQ();if(
Jx<=0)A.ab5("%s",Xx);else{var AAu=this.Ani();if(AAu)this.CN=AH.YV();else AH.Hq(this.
CN,0,this.Id);AH.Hq(this.CN,1,this.AnimalId);AH.AcG(this.CN,6,this.Timestamp);AH.
Ak5(this.CN,2,this.Feed);AH.Ak5(this.CN,3,this.Appearance);AH.Ak5(this.CN,4,this.
Respiratory);AH.Ak5(this.CN,5,this.Faeces);AH.Bap(this.CN,7,this.Temperature);AH.
AVq(this.CN,8,this.BodyWeight);AH.Ak5(this.CN,9,this.RatingTemperature);AH.OS(Jx
);if(AAu)this.OnSetId(AH.AbL());var RN=A._GetAutoObject(C.Device).Am;var Ad=A._GetAutoObject(
C.Device).Am.L8(0,this.AnimalId);if(Ad>=0){var CF=A._NewObject(C.Animal,0);CF.EX(
Ad,RN);if(this.Temperature>0)CF.UG(A._GetAutoObject(C.Helper).A8j(this));if((this.
Temperature>0)&&A._GetAutoObject(C.Helper).AGN(this)){var OA=A._GetAutoObject(C.
Helper).ARQ(this);CF.AkN(OA);CF.An8(OA);}else if(this.Temperature>0){var OA=(A._GetAutoObject(
C.Helper).ARQ(this)||(CF.WorstAssessment===2))||(CF.WorstAssessment===1);CF.AkN(
OA);CF.An8(OA);}else{var OA=A._GetAutoObject(C.Helper).ARQ(this)||CF.IsFever;CF.
AkN(OA);CF.An8(OA);}CF.Cj(RN);}}}return HH;},Gu:function(){C.Row.Gu.call(this);this.
OnSetTimestamp(A._GetAutoObject(C.Helper).Dt());this.OnSetId(-1);},E9:function(){
C.Row.E9.call(this);this.OnSetTimestamp(0);this.OnSetId(0);this.OnSetAnimalId(0);
this.OnSetFeed(0);this.OnSetAppearance(0);this.OnSetRespiratory(0);this.OnSetFaeces(
0);this.OnSetTemperature(0);this.OnSetBodyWeight(0);this.OnSetRatingTemperature(
0);},OnSetTemperature:function(E){if(this.Temperature===E)return;this.Temperature=
E;A.abo([this,this.BmB,this.OnSetTemperature],0);},OnSetId:function(E){if(this.Id===
E)return;this.Id=E;A.abo([this,this.Rh,this.OnSetId],0);},OnSetAnimalId:function(
E){if(this.AnimalId===E)return;this.AnimalId=E;A.abo([this,this.BlO,this.OnSetAnimalId
],0);},OnSetFeed:function(E){if(this.Feed===E)return;this.Feed=E;A.abo([this,this.
Bl7,this.OnSetFeed],0);},OnSetAppearance:function(E){if(this.Appearance===E)return;
this.Appearance=E;A.abo([this,this.BlP,this.OnSetAppearance],0);},OnSetRespiratory:
function(E){if(this.Respiratory===E)return;this.Respiratory=E;A.abo([this,this.Bmt
,this.OnSetRespiratory],0);},OnSetFaeces:function(E){if(this.Faeces===E)return;this.
Faeces=E;A.abo([this,this.Bl5,this.OnSetFaeces],0);},OnSetTimestamp:function(E){
if(this.Timestamp===E)return;this.Timestamp=E;A.abo([this,this.A_e,this.OnSetTimestamp
],0);},Bp2:function(NJ,A8){switch(NJ){case 2:this.OnSetAppearance(A8);break;case
1:this.OnSetFeed(A8);break;case 4:this.OnSetFaeces(A8);break;case 3:this.OnSetRespiratory(
A8);break;default:;}},Bj9:function(NJ){switch(NJ){case 2:return this.Appearance;
case 1:return this.Feed;case 4:return this.Faeces;case 3:return this.Respiratory;
default:return 0;}},OnSetRatingTemperature:function(E){if(this.RatingTemperature===
E)return;this.RatingTemperature=E;A.abo([this,this.Bmr,this.OnSetRatingTemperature
],0);},OnSetBodyWeight:function(E){if(this.BodyWeight===E)return;this.BodyWeight=
E;A.abo([this,this.BlT,this.OnSetBodyWeight],0);},BmB:function(){return this.Temperature;
},Rh:function(){return this.Id;},BlO:function(){return this.AnimalId;},Bl7:function(
){return this.Feed;},BlP:function(){return this.Appearance;},Bmt:function(){return this.
Respiratory;},Bl5:function(){return this.Faeces;},A_e:function(){return this.Timestamp;
},Bmr:function(){return this.RatingTemperature;},BlT:function(){return this.BodyWeight;
},_Init:function(aArg){C.Row._Init.call(this,aArg);this.__proto__=C.Rating;this.
TableId=1;var Kc=this._variants();if(Kc){this.K={};Kc._Init.call(this,aArg);}},_Done:
function(){if(this.K)this.K._Done.call(this);this.__proto__=C.Row;C.Row._Done.call(
this);},_ReInit:function(){C.Row._ReInit.call(this);if(this.K)this.K._ReInit.call(
this);},_Mark:function(D){C.Row._Mark.call(this,D);if(this.K)this.K._Mark(D);},_variants:
function(){return A.acq.Rating._variants();},K:null,_className:"Device::Rating"};
C.HelperClass={W5:null,AhT:null,AVj:null,AVk:null,W:null,Aw:null,KT:null,S$:null
,Aee:null,UV:null,UU:null,AeD:null,AfP:null,AfO:null,AfN:null,AfQ:null,AgV:null,
AHj:0,Init:function(aArg){A.pe([this,this.AUM],this);},AkP:function(E){this.W5=E;
A.abo([this,this.ArU,this.AkP],0);},AF$:function(E){this.AhT=E;A.abo([this,this.
A96,this.AF$],0);},BCk:function(G){switch(A._GetAutoObject(C.Device).ScanState){
case 2:{var AuS=A._GetAutoObject(C.Device).O8;if(!AuS)throw new Error(Ayx);switch(
AuS.TransponderType){case 1:this.AkP(AuS);break;case 2:this.AUg(AuS);break;case 3:
this.AF$(AuS);break;case 4:this.AUh(AuS);break;case 0:break;default:throw new Error(
Ayy);}}break;case 4:A._GetAutoObject(C.Device).AW(11,true,A.jV,2000,null);break;
case 3:A._GetAutoObject(C.Device).AW(12,true,A.jV,2000,null);break;case 0:case 1:
break;default:throw new Error(Atk);}},Ak1:function(){this.AkP(null);this.AUg(null
);this.AF$(null);this.AUh(null);},AGe:function(E){if(this.K&&this.K.AGe)return this.
K.AGe.apply(this,arguments);else return C.HelperClass.BbN.apply(this,arguments);
},BbN:function(E){A.abo([this,this.Vf,this.Vi],0);A._GetAutoObject(C.Device).SetSystemTime(
E);},Vi:function(Ar){this.AGe(Ar);},Dt:function(){if(this.K&&this.K.Dt)return this.
K.Dt.apply(this,arguments);else return C.HelperClass.BbJ.apply(this,arguments);}
,BbJ:function(){var B;return((B=(this.Aw.Beq()|0))<0)?B+0x100000000:B;},Vf:function(
){return this.Dt();},AsI:function(){A._GetAutoObject(C.Device).S8(-1);this.W.E9(
);A.we(this.W,0);},A8z:function(IE){if(!IE){A.ab5("%s%U",Ayz,IE);return false;}var
Bd=A._GetAutoObject(C.Device).Am.AeI(22,IE);return this.GW(Bd);},Am$:function(Ao2
,AJF){switch(Ao2){case 0:{var Apt=AJF;switch(Apt){case 14:return A.aaR(A.acf.AfK
);case 6:return Pn;case 4:return A.aaR(A.acf.Aev);case 28:return AyA;case 7:return A.
aaR(A.acf.AfF);case 2:return A.aaR(A.acf.P);case 0:return A.aaR(A.acf.GS);case 37:
return A.aaR(A.acf.Bpp);case 8:return A.aaR(A.acf.Alarm);case 9:return A.aaR(A.acf.
ACM);case 38:return A.aaR(A.acf.AOz);case 11:return A.aaR(A.acf.Fever);case 27:return AWO;
case 10:return A.aaR(A.acf.BpD);case 12:return A.aaR(A.acf.Asv);case 29:return A.
aaR(A.acf.AR_);case 18:return A.aaR(A.acf.Weighing);case 17:return AWP;case 5:return A.
aaR(A.acf.Temperature);case 3:return AWQ;case 26:return A.aaR(A.acf.Ux);case 35:
return A.aaR(A.acf.Ux)+AWR;case 36:return AHP;case 15:return AHQ;case 24:return AfV;
case 20:return AoA;case 30:return AWS;case 21:return AHR;case 19:return Alp;case
22:return A.aaR(A.acf.Transponder);case 1:return A.aaR(A.acf.GL);case 34:return A.
aaR(A.acf.Jr);case 13:return AHS;case 31:return AHT;default:{A.ab5("%s",AWT+Apt.
toFixed());return AHU+Apt.toFixed();}}}case 1:{var Apt=AJF;switch(Apt){case 1:return A.
aaR(A.acf.Animal);case 3:return A.aaR(A.acf.AGM);case 8:return A.aaR(A.acf.AfM);
case 5:return A.aaR(A.acf.AGO);case 2:return A.aaR(A.acf.Feed);case 4:return A.aaR(
A.acf.AGP);case 7:return A.aaR(A.acf.Temperature);case 6:return A.aaR(A.acf.Bq);
default:{A.ab5("%s",AWU+Apt.toFixed());return AHU+Apt.toFixed();}}}default:A.ab5(
"%s",(AWV+Ao2.toFixed())+Ac7);}return A.jV;},A7J:function(Ao2,AI){var result=A.jV;
if(!!AI){result=this.Am$(Ao2,AI.EC);result=((result+NG)+A._GetAutoObject(C.Converter
).A7s(AI.Operator))+NG;if(!!(C.Int32FilterCriterion.isPrototypeOf(AI)?AI:null))result=
result+(C.Int32FilterCriterion.isPrototypeOf(AI)?AI:null).A4.toFixed();else if(!
!(C.UInt32FilterCriterion.isPrototypeOf(AI)?AI:null))result=result+(C.UInt32FilterCriterion.
isPrototypeOf(AI)?AI:null).A4.toFixed();else if(!!(C.StringFilterCriterion.isPrototypeOf(
AI)?AI:null))result=result+(C.StringFilterCriterion.isPrototypeOf(AI)?AI:null).A4;
else if(!!(C.BoolFilterCriterion.isPrototypeOf(AI)?AI:null)){if((C.BoolFilterCriterion.
isPrototypeOf(AI)?AI:null).A4)result=this.Am$(Ao2,AI.EC);else result=A.jV;}else if(
!!(C.GenderFilterCriterion.isPrototypeOf(AI)?AI:null)){var BAF=A._NewObject(C.GenderToString
,0);result=result+BAF.LI((C.GenderFilterCriterion.isPrototypeOf(AI)?AI:null).A4);
}else if(!!(C.AnimalTypeFilterCriterion.isPrototypeOf(AI)?AI:null)){var Bzx=A._NewObject(
C.AnimalTypeToString,0);result=result+Bzx.LI((C.AnimalTypeFilterCriterion.isPrototypeOf(
AI)?AI:null).A4);}else if(!!(C.AssessmentFilterCriterion.isPrototypeOf(AI)?AI:null
)){var BzA=A._NewObject(C.AssesmentToString,0);result=result+BzA.LI((C.AssessmentFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);}else if(!!(C.UInt64FilterCriterion.isPrototypeOf(
AI)?AI:null))result=result+(C.UInt64FilterCriterion.isPrototypeOf(AI)?AI:null).A4.
toFixed();else if(!!(C.UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null)){
var Av=(C.UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null);result=(((((result+
Av.A4)+AWW)+Av.OT.toFixed())+Pm)+Av.ZA.toFixed())+Alo;}else if(!!(C.WhereAboutsFilterCriterion.
isPrototypeOf(AI)?AI:null)){var BD6=A._NewObject(C.WhereAboutsToString,0);result=
result+BD6.LI((C.WhereAboutsFilterCriterion.isPrototypeOf(AI)?AI:null).A4);}else
A.ab5("%s",AWX);}return result;},MX:function(aString,Bda,ByM){var result=A.jV;var
Bg1=false;var index=0;var ByO=Bda.length;while(!Bg1){var A4L=aString.indexOf(Bda
,index);if(A4L!==-1){result=(result+A.abW(aString,index,A4L-index))+ByM;index=A4L+
ByO;}else{var Bdf=aString.length;if(index<Bdf)result=result+A.ab2(aString,Bdf-index
);Bg1=true;}}return result;},AUg:function(E){this.AVj=E;A.abo([this,this.Bmv,this.
AUg],0);},AUh:function(E){this.AVk=E;A.abo([this,this.Bmw,this.AUh],0);},BeS:function(
){return((A._GetAutoObject(C.Device).ScanState===2)&&!!A._GetAutoObject(C.Device
).O8)&&(A._GetAutoObject(C.Device).O8.TransponderType===1);},AaX:function(G){if(
!this.W.Ani()&&!!this.W.Id)this.Bk$(this.W.Id);},ADp:function(Er){return A._GetAutoObject(
C.Helper).UV.Get(Er);},A7E:function(Er){return A._GetAutoObject(C.Helper).UU.Get(
Er);},A7P:function(){var O=0;var min=32767;while(O<A._GetAutoObject(C.Helper).UV.
MV){if(A._GetAutoObject(C.Helper).UV.Get(O)<min)min=A._GetAutoObject(C.Helper).UV.
Get(O);O=O+1;}return min;},AUM:function(G){A.zV([this,this.AaX],A._GetAutoObject(
C.Device).Am,0);},ARQ:function(D6){if(!D6)return false;var BkM=(((this.AAq(D6.Faeces
)||this.AAq(D6.Feed))||this.AAq(D6.Appearance))||this.AAq(D6.Respiratory))||this.
AAq(D6.RatingTemperature);return BkM||this.A8j(D6);},AAq:function(BcQ){return(BcQ===
2)||(BcQ===1);},A8j:function(D6){return!!D6&&(D6.Temperature>A._GetAutoObject(C.
Helper).ADp(A._GetAutoObject(C.Helper).W.AnimalType));},GW:function(Ml){var A3E=
false;if(Ml>=0){if(Ml!==this.W.CN)A._GetAutoObject(C.Device).S8(Ml);A3E=this.W.EX(
Ml,A._GetAutoObject(C.Device).Am);if(A3E)A.we(this.W,0);}else{A._GetAutoObject(C.
Device).S8(-1);this.W.E9();A.we(this.W,0);}return A3E;},Ah2:function(Aig){var B;
return(((B=(this.Aw.Beq()|0))<0)?B+0x100000000:B)-this.AmX(Aig);},AsX:function(){
var B;A.pe([B=this.KT,B.Aoa],this);},BDv:function(G){A._GetAutoObject(C.Device).
AW(16,false,AHV,0,null);A._GetAutoObject(C.Device).AW(5,true,A.jV,0,null);},Bo7:
function(G){var As=(C.PopupContext.isPrototypeOf(G)?G:null);if(!!As&&(As.PopupState===
5))this.AsX();},BoR:function(E){if(this.AHj===E)return;this.AHj=E;A._GetAutoObject(
C.Device).AW(16,true,this.AHj.toFixed(),0,[this,this.Bo7]);},Mn:function(Byn,By2
){var D$;var Bhx=A._NewObject(A.Core.Aog,0);var GJ=A._NewObject(A.Core.Bq,0);var
Le=A._NewObject(A.Core.Bq,0);GJ.Initialize(Byn);Le.Initialize(By2);D$=Le.Bjc(GJ);
Bhx.Initialize2(0,D$.AD0,D$.AEM,D$.AGZ);if(GJ.J(Bhx).GO===GJ.GO)return D$.Kt;else
return D$.Kt+1;},BDx:function(G){A._GetAutoObject(C.Device).UpdateMeasureState(3
);},ALG:function(G){var Bim=A._GetAutoObject(C.Helper).ADp(A._GetAutoObject(C.Helper
).W.AnimalType);var Bij=A._GetAutoObject(C.Helper).A7E(A._GetAutoObject(C.Helper
).W.AnimalType);var AgG=A.abz(Bim-100,Bij+100);this.Bd4(AgG);},AmX:function(Aig){
return Aig*86400;},Aoi:function(ID){var B;if(!!ID&&(ID<(((B=Math.trunc(Math.pow(
10,A._GetAutoObject(C.Device).AF)))<0)?B+0x10000000000000000:B)))return-1;return A.
_GetAutoObject(C.Helper).QX(ID,A._GetAutoObject(C.Device).AF&0xFF,A._GetAutoObject(
C.Device).A3&0xFF)|0;},AGN:function(D6){if(!D6)return false;return((!!D6.Faeces||
!!D6.Feed)||!!D6.Appearance)||!!D6.Respiratory;},Ah7:function(A1Q,Bdh,AJH,Er){var
B;var Ap7;if((A1Q<650000)&&(Bdh<this.Dt())){var BdE=this.AgV.AvL(Er);var BdD=0;if(
BdE>=0)BdD=this.AfN.Get(BdE);Ap7=A1Q+(this.Mn(Bdh,this.Dt())*BdD);if(AJH>0){var A2M=
this.Ap6(AJH);Ap7=(Math.trunc(((((B=Ap7)<0)?B+0x10000000000000000:B)+Math.trunc(
A2M/2))/A2M)*A2M)|0;}if(Ap7>650000)Ap7=650000;}else Ap7=A1Q;return Ap7;},ADD:function(
D6){var Aqt=A._GetAutoObject(C.Converter).Aef(D6.Faeces);if(Aqt<A._GetAutoObject(
C.Converter).Aef(D6.Feed))Aqt=A._GetAutoObject(C.Converter).Aef(D6.Feed);if(Aqt<
A._GetAutoObject(C.Converter).Aef(D6.Appearance))Aqt=A._GetAutoObject(C.Converter
).Aef(D6.Appearance);if(Aqt<A._GetAutoObject(C.Converter).Aef(D6.Respiratory))Aqt=
A._GetAutoObject(C.Converter).Aef(D6.Respiratory);return A._GetAutoObject(C.Converter
).BaS(Aqt);},AxS:function(D6,NI){if(!!D6){D6.OnSetFaeces(NI);D6.OnSetFeed(NI);D6.
OnSetAppearance(NI);D6.OnSetRespiratory(NI);}},Bj7:function(AH,AJN,Adm,XE,Af0){if(
!AH)throw new Error(Atl);var Be=A._NewObject(C.Filter,0);var ApU=AH.Filter;var Ov=
A._NewObject(C.Int32FilterCriterion,0);Ov.Operator=0;Ov.EC=1;Ov.A4=Adm;Be.CX(Ov);
if(XE>0){var OI=A._NewObject(C.UInt32FilterCriterion,0);OI.Operator=2;OI.EC=6;OI.
A4=XE;Be.CX(OI);}if(Af0>0){var Oz=A._NewObject(C.UInt32FilterCriterion,0);Oz.Operator=
3;Oz.EC=6;Oz.A4=Af0;Be.CX(Oz);}AH.Bk(Be);var Mm=A._NewObject(C.Int32ArrayWrapper
,0);Mm.ZO(6);var O;for(O=0;O<Mm.MV;O=O+1)Mm.Set(O,0);var Vp;for(O=0;O<AH.B8();O=
O+1){Vp=AH.Je(O,AJN);Mm.Set(Vp,Mm.Get(Vp)+1);}AH.Bk(ApU);return Mm;},Z7:function(
Aig){var B;var GJ=A._NewObject(A.Core.Bq,0);var Bhw=A._NewObject(A.Core.Aog,0);GJ.
Initialize(A._GetAutoObject(C.Converter).Ah4());Bhw.Initialize2(Aig,0,0,0);GJ=GJ.
Bqs(Bhw);return((B=(GJ.J4()|0))<0)?B+0x100000000:B;},A7F:function(AH,Adm,Af0,XE){
if(!AH)throw new Error(Atl);var Be=A._NewObject(C.Filter,0);var ApU=AH.Filter;var
Ov=A._NewObject(C.Int32FilterCriterion,0);Ov.Operator=0;Ov.EC=1;Ov.A4=Adm;Be.CX(
Ov);if(XE>0){var OI=A._NewObject(C.UInt32FilterCriterion,0);OI.Operator=2;OI.EC=
6;OI.A4=XE;Be.CX(OI);}if(Af0>0){var Oz=A._NewObject(C.UInt32FilterCriterion,0);Oz.
Operator=3;Oz.EC=6;Oz.A4=Af0;Be.CX(Oz);}AH.Bk(Be);var Mm=A._NewObject(C.Int32ArrayWrapper
,0);Mm.ZO(6);var O;for(O=0;O<Mm.MV;O=O+1)Mm.Set(O,0);var Api=A._NewObject(C.Rating
,0);var A2E;for(O=0;O<AH.B8();O=O+1){Api.EX(O,AH);if(A._GetAutoObject(C.Helper).
AGN(Api)){A2E=A._GetAutoObject(C.Helper).ADD(Api);Mm.Set(A2E,Mm.Get(A2E)+1);}}AH.
Bk(ApU);return Mm;},A3b:function(AH,Adm,Bz8){if(!AH)throw new Error(Atl);var Be=
A._NewObject(C.Filter,0);var ApU=AH.Filter;var Ov=A._NewObject(C.Int32FilterCriterion
,0);Ov.Operator=0;Ov.EC=1;Ov.A4=Adm;Be.CX(Ov);var XE=A._GetAutoObject(C.Converter
).Ah4()+A._GetAutoObject(C.Helper).AmX(Bz8);var Af0=XE+A._GetAutoObject(C.Helper
).AmX(1);var OI=A._NewObject(C.UInt32FilterCriterion,0);OI.Operator=2;OI.EC=6;OI.
A4=XE;Be.CX(OI);var Oz=A._NewObject(C.UInt32FilterCriterion,0);Oz.Operator=3;Oz.
EC=6;Oz.A4=Af0;Be.CX(Oz);AH.Bk(Be);var Api=A._NewObject(C.Rating,0);var Vp;var L5=
0;var O;for(O=0;O<AH.B8();O=O+1){Api.EX(O,AH);if(A._GetAutoObject(C.Helper).AGN(
Api)){Vp=A._GetAutoObject(C.Helper).ADD(Api);if(A._GetAutoObject(C.Converter).Aef(
Vp)>A._GetAutoObject(C.Converter).Aef(L5))L5=Vp;}}AH.Bk(ApU);return L5;},Anh:function(
){if((A._GetAutoObject(C.Device).WeightRecordingScope===2)||(A._GetAutoObject(C.
Device).WeightRecordingScope===1))return true;else return false;},A8m:function(){
if((A._GetAutoObject(C.Device).WeightRecordingScope===2)||!A._GetAutoObject(C.Device
).WeightRecordingScope)return true;else return false;},Bj8:function(AH,AJN,Adm,XE
,Af0){if(!AH)throw new Error(Atl);var Be=A._NewObject(C.Filter,0);var ApU=AH.Filter;
var Ov=A._NewObject(C.Int32FilterCriterion,0);Ov.Operator=0;Ov.EC=1;Ov.A4=Adm;Be.
CX(Ov);if(XE>0){var OI=A._NewObject(C.UInt32FilterCriterion,0);OI.Operator=2;OI.
EC=6;OI.A4=XE;Be.CX(OI);}if(Af0>0){var Oz=A._NewObject(C.UInt32FilterCriterion,0
);Oz.Operator=3;Oz.EC=6;Oz.A4=Af0;Be.CX(Oz);}AH.Bk(Be);var Mm=A._NewObject(C.Int32ArrayWrapper
,0);Mm.ZO(6);var O;for(O=0;O<Mm.MV;O=O+1)Mm.Set(O,0);if(AH.B8()>0){var Vp=AH.Je(
0,AJN);var Aqa=AH.Hx(O,6);var Ac=A._NewObject(A.Core.Bq,0);Ac.Initialize(Aqa);var
Aqs=Vp;var AKH=A._NewObject(A.Core.Bq,0);AKH.Initialize(Ac.J4());for(O=1;O<AH.B8(
);O=O+1){Vp=AH.Je(O,AJN);Aqa=AH.Hx(O,6);Ac.Initialize(Aqa);if((Ac.Ach()!==AKH.Ach(
))||(Ac.Year!==AKH.Year)){Mm.Set(Aqs,Mm.Get(Aqs)+1);AKH.Initialize(Ac.J4());Aqs=
Vp;}else if(!!Vp&&(Vp<Aqs))Aqs=Vp;}Mm.Set(Aqs,Mm.Get(Aqs)+1);}AH.Bk(ApU);return Mm;
},AqH:function(Mg){var B;var GJ=A._NewObject(A.Core.Bq,0);GJ.Initialize(Mg);GJ.AnP(
0);GJ.AnS(0);GJ.AnV(0);return((B=(GJ.J4()|0))<0)?B+0x100000000:B;},AOM:function(
Mg){var B;Mg=Mg+86400;var GJ=A._NewObject(A.Core.Bq,0);GJ.Initialize(Mg);GJ.AnP(
0);GJ.AnS(0);GJ.AnV(0);return((B=(GJ.J4()|0))<0)?B+0x100000000:B;},Bj_:function(
BDt,BAi,Amu,AlU){var BdZ=A._GetAutoObject(C.Helper).Mn(BDt,BAi);if(BdZ>0)return((
AlU-Amu)/BdZ)|0;return 0;},Bq7:function(Byo,By3){var GJ=A._NewObject(A.Core.Bq,0
);var Le=A._NewObject(A.Core.Bq,0);GJ.Initialize(Byo);Le.Initialize(By3);return(
GJ.Year===Le.Year)&&(GJ.Ach()===Le.Ach());},A7L:function(){var Be=A._GetAutoObject(
C.Helper).MJ();var Be7=A._NewObject(C.UInt32FilterCriterion,0);var Bza=A._GetAutoObject(
C.Helper).Z7(A._GetAutoObject(C.Device).Aq_)-1;Be7.Initialize(28,2,Bza,true);Be.
CX(Be7);var Vl=A._NewObject(C.AnimalTypeFilterCriterion,0);Vl.Initialize(14,0,1,
true);Be.CX(Vl);if(A._GetAutoObject(C.Device).Aq$){var AAG=A._NewObject(C.UInt32FilterCriterion
,0);var A3y=A._GetAutoObject(C.Helper).Dt()-21600;AAG.Initialize(30,3,A3y,true);
Be.CX(AAG);}return Be;},BpK:function(){var Jx=A._GetAutoObject(C.Device).Am.OQ();
if(Jx<=0)A.ab5("%s",Xx);else{A._GetAutoObject(C.Device).Am.E9();A._GetAutoObject(
C.Device).Am.OS(Jx);}Jx=A._GetAutoObject(C.Device).AgN.OQ();if(Jx<=0)A.ab5("%s",
Xx);else{A._GetAutoObject(C.Device).AgN.E9();A._GetAutoObject(C.Device).AgN.OS(Jx
);}Jx=A._GetAutoObject(C.Device).Bt.OQ();if(Jx<=0)A.ab5("%s",Xx);else{A._GetAutoObject(
C.Device).Bt.E9();A._GetAutoObject(C.Device).Bt.OS(Jx);}Jx=A._GetAutoObject(C.Device
).PH.OQ();if(Jx<=0)A.ab5("%s",Xx);else{A._GetAutoObject(C.Device).PH.E9();A._GetAutoObject(
C.Device).PH.OS(Jx);}},Bk$:function(Adm){var Bd=A._GetAutoObject(C.Device).Am.L8(
0,Adm);return this.GW(Bd);},ARY:function(IE){var AiK=A._GetAutoObject(C.Device).
Am.AeB(22,IE);return AiK;},ADu:function(){var Be=A._GetAutoObject(C.Helper).MJ();
var Ajn=A._NewObject(C.UInt64FilterCriterion,0);Ajn.Initialize(22,0,0,true);Be.CX(
Ajn);return Be;},APj:function(Apb,BAf,Qw){var AaF=-1;switch(Apb){case 2:AaF=30;break;
case 3:AaF=31;break;case 10:AaF=19;break;default:A.ab5("%s%e",Vb,Apb);}if(AaF<0)
return null;var Adz=A._NewObject(C.UInt32FilterCriterion,0);Adz.Initialize(AaF,3
,A._GetAutoObject(C.Helper).Dt()-BAf,Qw);return Adz;},BpG:function(aFilter){var AI=
aFilter.DN(30,3);if(!!AI)aFilter.ND(AI);AI=aFilter.DN(31,3);if(!!AI)aFilter.ND(AI
);AI=aFilter.DN(19,3);if(!!AI)aFilter.ND(AI);},A2v:function(Af_,Azi,AH){if(AH.Lq(
))return 5;if(Af_.VisualId<=0)switch(Azi){case 0:if(!Af_.NaisId)return 1;break;case
1:if(!Af_.TransponderId)return 1;break;case 3:case 2:case 5:case 4:return 1;default:
throw new Error(AHW+Azi.toFixed());}if((!Af_.NaisId&&!Af_.TransponderId)&&A._GetAutoObject(
C.Device).Am.AjV(1,Af_.VisualId))return 2;if(!!Af_.NaisId&&A._GetAutoObject(C.Helper
).ARV(Af_.NaisId))return 3;if(!!Af_.TransponderId&&A._GetAutoObject(C.Helper).ARY(
Af_.TransponderId))return 4;return 0;},Aqy:function(C1){C1.EF(A._GetAutoObject(C.
Device).AnimalType);C1.Od(A._GetAutoObject(C.Device).Breed);C1.Rj(A._GetAutoObject(
C.Helper).Dt()-A._GetAutoObject(C.Helper).AmX(A._GetAutoObject(C.Device).Ad8));C1.
J6(A._GetAutoObject(C.Device).Gender);C1.NA(A._GetAutoObject(C.Device).WhereAbouts
);C1.O4(A._GetAutoObject(C.Device).IsRegistrationNoticePending);},AMV:function(RG
,C1){var FO=0;switch(RG){case 0:FO=A._GetAutoObject(C.Helper).Aoi(C1.NaisId);break;
case 1:FO=A._GetAutoObject(C.Helper).Aoi(C1.TransponderId);break;case 3:FO=A._GetAutoObject(
C.Device).Arl;break;case 2:FO=A._GetAutoObject(C.Device).Arm;break;case 4:case 5:
FO=A._GetAutoObject(C.Device).Aj5;break;default:throw new Error(AHX+RG.toFixed()
);}return FO;},BaZ:function(AlA,Mh,BcV,Bx_,ByH){var B;var QJ=null;var XP=null;switch(
AlA){case 0:{QJ=[B=A._GetAutoObject(C.Device),B.ATj,B.A1a];XP=[B=A._GetAutoObject(
C.Device),B.AwD,B.Azc];}break;case 1:switch(Mh){case 1:{QJ=[B=A._GetAutoObject(C.
Device),B.A9W,B.Bcl];XP=[B=A._GetAutoObject(C.Device),B.AwB,B.Aza];}break;case 0:{
QJ=[B=A._GetAutoObject(C.Device),B.A9X,B.Bcm];XP=[B=A._GetAutoObject(C.Device),B.
AwC,B.Azb];}break;case 2:{QJ=[B=A._GetAutoObject(C.Device),B.ATj,B.A1a];XP=[B=A.
_GetAutoObject(C.Device),B.AwD,B.Azc];}break;default:throw new Error(AyB+Mh.toFixed(
));}break;default:throw new Error(AHY+AlA.toFixed());}if(!!QJ&&!!XP){QJ[2].call(
QJ[0],BcV);if(BcV>0){if((XP[1].call(XP[0])>0)&&(Bx_<ByH))QJ[2].call(QJ[0],QJ[1].
call(QJ[0])+XP[1].call(XP[0]));else if(XP[1].call(XP[0])<0)QJ[2].call(QJ[0],QJ[1
].call(QJ[0])+XP[1].call(XP[0]));}return QJ[1].call(QJ[0]);}return 0;},AWk:function(
C1,AlA,Byg){if(!C1||(Byg===true))return;switch(AlA){case 0:C1.Nx(A._GetAutoObject(
C.Device).Awj);break;case 1:switch(C1.Gender){case 0:C1.Nx(A._GetAutoObject(C.Device
).AEP);break;case 1:C1.Nx(A._GetAutoObject(C.Device).AEO);break;case 2:C1.Nx(A._GetAutoObject(
C.Device).Awj);break;default:throw new Error(AyB+C1.Gender.toFixed());}break;default:
throw new Error(AHY+AlA.toFixed());}},BkN:function(RG,C1){var result=false;switch(
RG){case 0:result=!!C1.NaisId;break;case 1:result=!!C1.TransponderId;break;case 3:
case 2:case 4:case 5:result=false;break;default:throw new Error(AHX+RG.toFixed()
);}return result;},AKU:function(C1,BcO,Azi,AtV,Af3){switch(BcO){case 2:if(AtV<=0
)A._GetAutoObject(C.Device).AW(21,true,C1.VisualId.toFixed(),0,Af3);else A._GetAutoObject(
C.Device).AW(48,true,(C1.VisualId.toFixed()+AyC)+AtV.toFixed(),0,Af3);break;case
3:if(AtV<=0)A._GetAutoObject(C.Device).AW(21,true,A._GetAutoObject(C.Converter).
Acc(C1.NaisId),0,Af3);else A._GetAutoObject(C.Device).AW(48,true,(A._GetAutoObject(
C.Converter).Acc(C1.NaisId)+AyC)+AtV.toFixed(),0,Af3);break;case 4:if(AtV<=0)A._GetAutoObject(
C.Device).AW(25,true,A._GetAutoObject(C.Converter).Aye(C1.TransponderId),0,Af3);
else A._GetAutoObject(C.Device).AW(47,true,(A._GetAutoObject(C.Converter).Aye(C1.
TransponderId)+AyC)+AtV.toFixed(),0,Af3);break;case 1:switch(Azi){case 1:A._GetAutoObject(
C.Device).AW(42,true,A.jV,0,Af3);break;case 0:A._GetAutoObject(C.Device).AW(43,true
,A.jV,0,Af3);break;case 3:case 2:case 5:case 4:A._GetAutoObject(C.Device).AW(22,
true,A.jV,0,Af3);break;default:throw new Error(AHW+Azi.toFixed());}break;case 5:
A._GetAutoObject(C.Device).AW(41,true,A._GetAutoObject(C.Device).Am.HN().toFixed(
),0,Af3);break;case 0:break;default:throw new Error(AWY+BcO.toFixed());}},Bev:function(
Bc2,Mh){var B;var AAL=null;switch(Bc2){case 0:AAL=[B=A._GetAutoObject(C.Device),
B.AwD,B.Azc];break;case 1:switch(Mh){case 1:AAL=[B=A._GetAutoObject(C.Device),B.
AwB,B.Aza];break;case 0:AAL=[B=A._GetAutoObject(C.Device),B.AwC,B.Azb];break;case
2:AAL=[B=A._GetAutoObject(C.Device),B.AwD,B.Azc];break;default:throw new Error(AyB+
Mh.toFixed());}break;default:throw new Error(AWZ+Bc2.toFixed());}return AAL;},A7X:
function(Qy,ByU){var Aa7=A._NewObject(A.Core.Bq,0);Aa7.Initialize(Qy);var AB4=Aa7.
Year;var Bd=A._GetAutoObject(C.Device).PH.L8(0,AB4);var Vo=A._NewObject(C.CalfDeregistrations
,0);if(Bd<0){if(A._GetAutoObject(C.Device).PH.Lq())A._GetAutoObject(C.Device).AW(
51,true,A._GetAutoObject(C.Device).PH.HN().toFixed(),0,null);else{Vo.Gu();Vo.AkR(
AB4);}}else Vo.EX(Bd,A._GetAutoObject(C.Device).PH);Vo.AwX(Vo.Deregistrations+1);
if(ByU)Vo.AwW(Vo.Deaths+1);Vo.Cj(A._GetAutoObject(C.Device).PH);},AMT:function(L5
,Al4,AlV){var ALg=0;if((Al4&&(AlV===1))||(L5===1))ALg=1;else if((Al4&&(AlV===2))||(
L5===2))ALg=2;else if(!!L5&&(L5!==5))ALg=L5;return ALg;},Bd4:function(By$){var B;
if(A._GetAutoObject(C.Device).MeasureState===1){this.S$.Cy=A._GetAutoObject(C.Device
).AcZ;this.S$.B5=By$;this.S$.An_(this);}},ADr:function(){var Be=this.APi();var BeW=
A._NewObject(C.BoolFilterCriterion,0);BeW.Initialize(38,0,true,true);Be.CX(BeW);
return Be;},A7C:function(Ek){var Be=A._GetAutoObject(C.Helper).MJ();if(A._GetAutoObject(
C.Device).Aqu){var A3e=A._GetAutoObject(C.Helper).APj(Ek,21600,true);Be.CX(A3e);
}return Be;},A7R:function(){var Be=A._GetAutoObject(C.Helper).MJ();var AAK=A._NewObject(
C.UInt64FilterCriterion,0);AAK.Initialize(26,0,0,true);Be.CX(AAK);return Be;},A7U:
function(){var B;var Be=A._GetAutoObject(C.Helper).MJ();var AAR=(C.WhereAboutsFilterCriterion.
isPrototypeOf(B=Be.DN(34,3))?B:null);if(!!AAR)Be.ND(AAR);var BgI=A._NewObject(C.
BoolFilterCriterion,0);BgI.Initialize(37,0,true,true);Be.CX(BgI);var AAK=A._NewObject(
C.UInt64FilterCriterion,0);AAK.Initialize(26,5,0,true);Be.CX(AAK);return Be;},QX:
function(A8,AtO,A1R){var B;A8=Math.trunc(A8/this.Ap6(AtO));A8%=this.Ap6(A1R);return A8;
},Ap6:function(Bc3){switch(Bc3){case 0:return 1;case 1:return 10;case 2:return 100;
case 3:return 1000;case 4:return 10000;case 5:return 100000;case 6:return 1000000;
case 7:return 10000000;case 8:return 100000000;case 9:return 1000000000;case 10:
return 10000000000;case 11:return 100000000000;case 12:return 1000000000000;case
13:return 10000000000000;case 14:return 100000000000000;case 15:return 1000000000000000;
default:throw new Error(AW0+Bc3.toFixed());}},MJ:function(){var Be=A._NewObject(
C.Filter,0);var Bg5=A._NewObject(C.BoolFilterCriterion,0);Bg5.Initialize(10,0,true
,true);Be.CX(Bg5);var AAR=A._NewObject(C.WhereAboutsFilterCriterion,0);AAR.Initialize(
34,3,6,true);Be.CX(AAR);return Be;},Ary:function(aFilter){return!this.ADv(aFilter
);},ADv:function(aFilter){var Ju=0;var Av=aFilter.APk();while(!!Av){if(Av.YX===false
)Ju++;Av=aFilter.APp(Av);}return Ju;},APi:function(){var Be=this.MJ();var Vl=A._NewObject(
C.AnimalTypeFilterCriterion,0);Vl.Initialize(14,0,1,true);Be.CX(Vl);return Be;},
ADA:function(){var B;var A5i;var IH=this.Bkp();A5i=(((B=A._GetAutoObject(C.Converter
).AmU(IH))<0)?B+0x10000000000000000:B)*this.Ap6(12);if((IH===10)&&(A._GetAutoObject(
C.Device).Qb>0)){var BAG=A._GetAutoObject(C.Helper).QX(A._GetAutoObject(C.Device
).Qb,10,2)*this.Ap6(8);A5i+=BAG;}return A5i;},Bkp:function(){var IH=0;if(!!A._GetAutoObject(
C.Device).BU)IH=A._GetAutoObject(C.Device).BU;else if(A._GetAutoObject(C.Device).
Qb>0)IH=A._GetAutoObject(C.Converter).Ti(A._GetAutoObject(C.Device).Qb);if(!IH)IH=
A._GetAutoObject(C.Converter).A8p(A._GetAutoObject(C.Device).Language);return IH;
},ARV:function(Mk){var AiK=A._GetAutoObject(C.Device).Am.AeB(26,Mk);return AiK;}
,Akf:function(Af4){switch(Af4){case 0:case 1:case 2:case 3:case 4:case 5:return false;
case 6:case 7:case 8:case 9:case 10:return true;default:throw new Error(AW1+Af4.
toFixed());}},Bii:function(RG,C1){var FO=0;switch(RG){case 1:FO=A._GetAutoObject(
C.Helper).Aoi(C1.TransponderId);break;case 0:if(!A._GetAutoObject(C.Device).EartagNrAssignmentMode
)FO=A._GetAutoObject(C.Device).Aj5;else switch(C1.Gender){case 0:FO=A._GetAutoObject(
C.Device).Arm;break;case 1:FO=A._GetAutoObject(C.Device).Arl;break;case 2:FO=A._GetAutoObject(
C.Device).Aj5;break;default:throw new Error(AHZ+C1.Gender.toFixed());}break;default:
throw new Error(AW2+RG.toFixed());}return FO;},BjX:function(){var B;var AAm=(((((((
A.aaR(A.acf.AhW)+A.aaR(A.acf.Colon))+M1)+A._GetAutoObject(C.Device).AhW)+AyD)+A.
aaR(A.acf.Bpn))+A.aaR(A.acf.Colon))+M1)+A._GetAutoObject(A.acj.KX).BjV(((B=A._GetAutoObject(
C.Device).Re.Timestamp)<0)?B+0x100000000:B);return AAm;},BjY:function(){var B;var
AAm=((((((((((((((((((((((((((((AW3+A._GetAutoObject(C.Device).Sf.AEG.toFixed())+
LL)+A._GetAutoObject(C.Device).Sf.AEL.toFixed())+LL)+A._GetAutoObject(C.Device).
Sf.AGV.toFixed())+Pm)+A._GetAutoObject(C.Device).Sf.ACT)+Pm)+A._GetAutoObject(A.
acj.KX).AjX(((B=A._GetAutoObject(C.Device).Sf.Timestamp)<0)?B+0x100000000:B))+M1
)+AW4)+A._GetAutoObject(C.Device).SS.AEG.toFixed())+LL)+A._GetAutoObject(C.Device
).SS.AEL.toFixed())+LL)+A._GetAutoObject(C.Device).SS.AGV.toFixed())+Pm)+A._GetAutoObject(
C.Device).SS.ACT)+Pm)+A._GetAutoObject(A.acj.KX).AjX(((B=A._GetAutoObject(C.Device
).SS.Timestamp)<0)?B+0x100000000:B))+M1)+AW5)+A._GetAutoObject(C.Helper).Bks())+
Pm)+A._GetAutoObject(C.Device).GetCommitHash())+Pm)+A._GetAutoObject(C.Device).GetCommitCount(
).toFixed())+Pm)+A._GetAutoObject(A.acj.KX).AjX(A._GetAutoObject(C.Device).GetCommitEpoch(
));return AAm;},BjW:function(){var B;var AAm=(((((((((((((((((((((AW6+A._GetAutoObject(
C.Device).Re.ASl.toFixed())+LL)+A._GetAutoObject(C.Device).Re.ASm.toFixed())+LL)+
A._GetAutoObject(C.Device).Re.ASk.toFixed())+M1)+A.aaR(A.acf.A7v))+A.aaR(A.acf.Colon
))+NG)+A._GetAutoObject(A.acj.KX).AjX(((B=A._GetAutoObject(C.Device).Re.Timestamp
)<0)?B+0x100000000:B))+AyD)+AW7)+A._GetAutoObject(C.Device).Tf.AWa.toFixed())+LL
)+A._GetAutoObject(C.Device).Tf.AWb.toFixed())+LL)+A._GetAutoObject(C.Device).Tf.
AV$.toFixed())+M1)+A.aaR(A.acf.A7v))+A.aaR(A.acf.Colon))+NG)+A._GetAutoObject(A.
acj.KX).AjX(((B=A._GetAutoObject(C.Device).Tf.Timestamp)<0)?B+0x100000000:B);return AAm;
},A7S:function(A1R){var B;var O;var ABn=A.jV;for(O=1;O<=A1R;O=O+1)if(!!A.abz(0,2
))ABn=ABn+String.fromCharCode(A.abz(97,104)&0xFFFF);else ABn=ABn+String.fromCharCode(
A.abz(48,57)&0xFFFF);return ABn;},AbK:function(Er){var AzB=0;if(Er===1)Er=0;var BdJ=
this.AgV.AvL(Er);if(BdJ>=0)AzB=this.AfQ.Get(BdJ);return AzB;},ADC:function(Er){var
F_=0;var AB2=this.AgV.AvL(Er);if(AB2>=0)F_=this.AfP.Get(AB2);return F_;},ADB:function(
Er){var F_=0;var AB2=this.AgV.AvL(Er);if(AB2>=0)F_=this.AfO.Get(AB2);return F_;}
,A7I:function(){var Be=this.MJ();var Vl=A._NewObject(C.AnimalTypeFilterCriterion
,0);Vl.Initialize(14,0,A._GetAutoObject(C.Device).ADa,true);Be.CX(Vl);return Be;
},ARZ:function(ID){var BJ=Math.trunc(ID/1000000000000)|0;if(!BJ)return 0;else if(
BJ>=900)return 1;else if(!A._GetAutoObject(C.Converter).AN_(BJ))return 2;else return 3;
},A7W:function(BBp){var Be=A._GetAutoObject(C.Helper).ADu();var Af9=A._GetAutoObject(
C.Helper).A7D(3,BBp);Af9.YX=true;Be.CX(Af9);return Be;},A7D:function(Ed,BcN){var
Av=A._NewObject(C.UInt32FilterCriterion,0);Av.EC=4;switch(Ed){case 2:{Av.Operator=
3;Av.A4=A._GetAutoObject(C.Helper).Z7(BcN);}break;case 3:{Av.Operator=2;Av.A4=A.
_GetAutoObject(C.Helper).Z7(BcN-1);}break;default:A.ab5("%s%e",AW8,Ed);}return Av;
},Bks:function(){return(((A._GetAutoObject(C.Device).GetVersionMajor().toFixed()+
LL)+A._GetAutoObject(C.Device).GetVersionMinor().toFixed())+LL)+A._GetAutoObject(
C.Device).GetVersionRev().toFixed();},A54:function(RG,C1){var FO=0;switch(RG){case
0:FO=C1.VisualId;break;case 2:FO=A._GetAutoObject(C.Helper).Aoi(C1.TransponderId
);break;case 3:if(C1.NaisId>0)FO=A._GetAutoObject(C.Helper).Aoi(C1.NaisId);else FO=
C1.VisualId;break;case 1:if(!A._GetAutoObject(C.Device).EartagNrAssignmentMode)FO=
A._GetAutoObject(C.Device).Aj5;else switch(C1.Gender){case 0:FO=A._GetAutoObject(
C.Device).Arm;break;case 1:FO=A._GetAutoObject(C.Device).Arl;break;case 2:FO=A._GetAutoObject(
C.Device).Aj5;break;default:throw new Error(AHZ+C1.Gender.toFixed());}break;default:
throw new Error(AH0+RG.toFixed());}return FO;},Ba0:function(){var B;var I7=null;
var Ty=0;if(!A._GetAutoObject(C.Device).EartagNrAssignmentMode){I7=[B=A._GetAutoObject(
C.Device),B.AnF,B.AoO];Ty=A._GetAutoObject(C.Device).Avn;}else switch(A._GetAutoObject(
C.Helper).W.Gender){case 1:{I7=[B=A._GetAutoObject(C.Device),B.Aww,B.Ay_];Ty=A._GetAutoObject(
C.Device).AC4;}break;case 0:{I7=[B=A._GetAutoObject(C.Device),B.Awx,B.Ay$];Ty=A.
_GetAutoObject(C.Device).AC5;}break;case 2:{I7=[B=A._GetAutoObject(C.Device),B.AnF
,B.AoO];Ty=A._GetAutoObject(C.Device).Avn;}break;default:;}if(!!I7)switch(Ty){case
1:I7[2].call(I7[0],A._GetAutoObject(C.Helper).W.VisualId-1);break;case 0:I7[2].call(
I7[0],A._GetAutoObject(C.Helper).W.VisualId+1);break;default:;}},A8n:function(Mk
,C1){return(C1.NaisId!==Mk)&&this.ARV(Mk);},BkW:function(IE,C1){return(C1.TransponderId
!==IE)&&this.ARY(IE);},APg:function(){var Be=A._GetAutoObject(C.Helper).A7U();var
AAI=A._NewObject(C.UInt64FilterCriterion,0);AAI.Initialize(35,5,0,true);Be.CX(AAI
);return Be;},AvM:function(){var Be=A._GetAutoObject(C.Helper).A7U();var AAI=A._NewObject(
C.UInt64FilterCriterion,0);AAI.Initialize(35,0,0,true);Be.CX(AAI);return Be;},JH:
function(A1I,Aif){A1I.Af(Aif);A1I.Aq(Aif);A1I.Y(Aif);},AN4:function(Aih){var B;var
Aa;var A3U=false;var XJ=Aih.T5(null,0x1);while(!!XJ&&(((B=XJ)?B.__proto__:null)!==
A.Core.Z)){Aa=(A.kR.Cn.isPrototypeOf(XJ)?XJ:null);if(!!Aa){Aa.Bi(A3U);A3U=!A3U;}
XJ=Aih.T5(XJ,0x1);}},BpI:function(IE){var XG=A._GetAutoObject(C.Device).Am.Filter;
A._GetAutoObject(C.Device).Am.Bk(null);var A40=A._GetAutoObject(C.Device).Am.AeI(
22,IE);var CF=A._NewObject(C.Animal,0);CF.EX(A40,A._GetAutoObject(C.Device).Am);
CF.Nz(0);CF.Cj(A._GetAutoObject(C.Device).Am);A._GetAutoObject(C.Device).Am.Bk(XG
);},A7G:function(AtN,AoS){var Be=null;switch(AtN){case 0:Be=this.Bkd(AoS);break;
case 1:Be=this.ADu();break;default:throw new Error(AH1+AtN.toFixed());}return Be;
},Bkd:function(Bx4){var Be=A._GetAutoObject(C.Helper).MJ();var Af9=this.A7D(2,Bx4
);Be.CX(Af9);return Be;},Bzz:function(AtN,AoS){var XG=A._GetAutoObject(C.Device).
Am.Filter;A._GetAutoObject(C.Device).Am.Bk(this.A7G(AtN,AoS));var CB=A._GetAutoObject(
C.Device).Am.B8();var O;for(O=CB-1;O>=0;O--){A._GetAutoObject(C.Helper).GW(O);A.
_GetAutoObject(C.Helper).W.Afj(false);A._GetAutoObject(C.Helper).W.Cj(A._GetAutoObject(
C.Device).Am);}A._GetAutoObject(C.Device).Am.Bk(XG);},Bke:function(AtN,AoS){var XG=
A._GetAutoObject(C.Device).Am.Filter;A._GetAutoObject(C.Device).Am.Bk(this.A7G(AtN
,AoS));var Gl=A._GetAutoObject(C.Device).Am.B8();A._GetAutoObject(C.Device).Am.Bk(
XG);return Gl;},A7O:function(AH){var XG=AH.Filter;AH.Bk(this.AvM());var O;var A3J=
4294967295;for(O=0;O<AH.B8();O++){var Ps=AH.Hx(O,4);if(Ps<A3J)A3J=Ps;}AH.Bk(XG);
return A._GetAutoObject(C.Helper).Mn(A3J,A._GetAutoObject(C.Helper).Dt());},ARX:
function(){if(A._GetAutoObject(C.Device).Qi.Aaf!==6)return false;if((A._GetAutoObject(
C.Device).Qi.As8===1529)&&(A._GetAutoObject(C.Device).Qi.AsB===16900))return true;
return false;},Bla:function(Mk){if(!Mk){A.ab5("%s%U",AH2,Mk);return false;}var Bd=
A._GetAutoObject(C.Device).Am.AeI(26,Mk);return this.GW(Bd);},ArU:function(){return this.
W5;},A96:function(){return this.AhT;},Bmv:function(){return this.AVj;},Bmw:function(
){return this.AVk;},Bmz:function(){return this.AHj;},_Init:function(aArg){C.Am2.
_Init.call(this,aArg);C.Animal._Init.call(this.W={I:this},0);A.Core.Bq._Init.call(
this.Aw={I:this},0);A.acl.Gp._Init.call(this.KT={I:this},0);A.acl.Gp._Init.call(
this.S$={I:this},0);C.ANd._Init.call(this.Aee={I:this},0);C.AV2._Init.call(this.
UV={I:this},0);C.AV1._Init.call(this.UU={I:this},0);C.TY._Init.call(this.AeD={I:
this},0);C.AWG._Init.call(this.AfP={I:this},0);C.AWF._Init.call(this.AfO={I:this
},0);C.AWE._Init.call(this.AfN={I:this},0);C.AWI._Init.call(this.AfQ={I:this},0);
C.ANe._Init.call(this.AgV={I:this},0);this.__proto__=C.HelperClass;var B;this.KT.
HR(1);this.KT.Fu(3000);this.KT.B5=100;this.S$.Aw2(10);this.S$.WZ(5);this.S$.HR(1
);this.S$.Fu(4000);this.AeD.B5=false;this.AeD.Cy=true;this.AeD.HR(1);this.AeD.Fu(
100);this.KT.SU=[this,this.BDv];this.KT.Q=[this,this.Bmz,this.BoR];this.S$.SU=[this
,this.BDx];this.S$.Q=[B=A._GetAutoObject(C.Device),B.AFb,B.AJr];this.AeD.Q=[B=A.
_GetAutoObject(C.Device),B.AFc,B.AJs];this.Init(aArg);var Kc=this._variants();if(
Kc){this.K={};Kc._Init.call(this,aArg);}},_Done:function(){if(this.K)this.K._Done.
call(this);this.__proto__=C.Am2;this.W._Done();this.Aw._Done();this.KT._Done();this.
S$._Done();this.Aee._Done();this.UV._Done();this.UU._Done();this.AeD._Done();this.
AfP._Done();this.AfO._Done();this.AfN._Done();this.AfQ._Done();this.AgV._Done();
C.Am2._Done.call(this);},_ReInit:function(){C.Am2._ReInit.call(this);this.W._ReInit(
);this.Aw._ReInit();this.KT._ReInit();this.S$._ReInit();this.Aee._ReInit();this.
UV._ReInit();this.UU._ReInit();this.AeD._ReInit();this.AfP._ReInit();this.AfO._ReInit(
);this.AfN._ReInit();this.AfQ._ReInit();this.AgV._ReInit();if(this.K)this.K._ReInit.
call(this);},_Mark:function(D){var B;C.Am2._Mark.call(this,D);if((B=this.W5)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.AhT)&&(B._cycle!=D))B._Mark(B._cycle=D
);if((B=this.AVj)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AVk)&&(B._cycle!=
D))B._Mark(B._cycle=D);if((B=this.W)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aw
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.KT)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.S$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aee)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.UV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.UU)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AeD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfP)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AfO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AfN)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AfQ)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.AgV)._cycle!=D)B._Mark(B._cycle=D);if(this.K)this.K._Mark(D);},_variants:
function(){return A.acq.HelperClass._variants();},K:null,_className:"Device::HelperClass"
};C.Helper={_Init:function(){C.HelperClass._Init.call(this,0);},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.BoolFilterCriterion={A4:false
,AbD:function(){var Av=A._NewObject(C.BoolFilterCriterion,0);Av.Fc(this);return Av;
},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Av=(C.BoolFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Av)this.A4=Av.A4;},Initialize:function(A5,Ed,A8,
Qw){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YX=Qw;return this;},_Init:function(
aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.BoolFilterCriterion;
},_className:"Device::BoolFilterCriterion"};C.UInt32FilterCriterion={A4:0,AbD:function(
){var Av=A._NewObject(C.UInt32FilterCriterion,0);Av.Fc(this);return Av;},Fc:function(
AI){C.FilterCriterion.Fc.call(this,AI);var Av=(C.UInt32FilterCriterion.isPrototypeOf(
AI)?AI:null);if(!!Av)this.A4=Av.A4;},Initialize:function(A5,Ed,A8,Qw){this.EC=A5;
this.Operator=Ed;this.A4=A8;this.YX=Qw;return this;},_Init:function(aArg){C.FilterCriterion.
_Init.call(this,aArg);this.__proto__=C.UInt32FilterCriterion;},_className:"Device::UInt32FilterCriterion"
};C.OverlayMenu={None:0,Home:1,AutoAction:2,MenuItemSettings:3,RatingSettings:4,
WeighingSettings:5,Options:6,AnimalSearch:7,ActionSettings:8,MeasurementReady:9,
AnimalMultiInfoMenu:10,AnimalSearchUnfiltered:11,AnimalSearchDriedOff:12,MassRecordingMenu:
13,MassRecordingDefaults:14,MassRecordingFields:15,BirthRegistrationsListMenu:16
,PurchasedAnimalsListMenu:17,LAST:18};C.EnumToString={BT:function(A9){throw new Error(
Atm+A9.toFixed());},LI:function(A9){return this.BT(A9);},_Init:function(aArg){this.
__proto__=C.EnumToString;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},
_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::EnumToString"};
C.ScreenTypeToString={BT:function(A9){var AKw=A9;var BF;switch(AKw){case 3:BF=A.
aaR(A.acf.AvS);break;case 34:BF=A.aaR(A.acf.TM);break;case 35:BF=A.aaR(A.acf.VM);
break;case 43:BF=A.aaR(A.acf.APf);break;default:BF=this.Bq8(A9);}return BF;},Bq8:
function(A9){var AKw=A9;var BF=A.jV;switch(AKw){case 0:BF=AyE;break;case 2:BF=AW9;
break;case 4:BF=AW_;break;case 39:BF=AH3;break;case 38:BF=AW$;break;case 63:BF=AH4;
break;case 64:BF=AH5;break;case 82:BF=AH6;break;case 83:BF=AXa;break;case 92:BF=
AH7;break;case 93:BF=AXb;break;case 65:BF=AXc;break;case 3:BF=Qs;break;case 6:BF=
Vc;break;case 16:BF=AXd;break;case 22:BF=AXe;break;case 42:BF=AXf;break;case 88:
BF=AXg;break;case 87:BF=AXh;break;case 89:BF=AXi;break;case 95:BF=AXj;break;case
17:BF=Ah$;break;case 23:BF=AH8;break;case 18:BF=AXk;break;case 19:BF=AXl;break;case
37:BF=AH9;break;case 76:BF=AH_;break;case 1:BF=Atn;break;case 5:BF=Qt;break;case
7:BF=AXm;break;case 81:BF=AXn;break;case 8:BF=AXo;break;case 9:BF=Ato;break;case
40:BF=AXp;break;case 41:BF=AXq;break;case 24:BF=AXr;break;case 10:BF=AXs;break;case
60:BF=AXt;break;case 21:BF=AXu;break;case 11:BF=Atp;break;case 29:BF=AXv;break;case
48:BF=AXw;break;case 30:BF=AXx;break;case 12:BF=AXy;break;case 13:BF=AXz;break;case
14:BF=AXA;break;case 15:BF=AXB;break;case 69:BF=AXC;break;case 70:BF=AXD;break;case
20:BF=AXE;break;case 25:BF=AH$;break;case 66:BF=Alq;break;case 59:BF=AXF;break;case
58:BF=AXG;break;case 56:BF=AXH;break;case 57:BF=AyF;break;case 68:BF=Alr;break;case
67:BF=Als;break;case 84:BF=AyG;break;case 77:BF=AoB;break;case 26:BF=Aia;break;case
28:BF=AXI;break;case 27:BF=AIa;break;case 31:BF=AyH;break;case 78:BF=AIb;break;case
34:BF=AfW;break;case 35:BF=AIc;break;case 32:BF=Aaw;break;case 45:BF=Alt;break;case
49:BF=AoC;break;case 55:BF=AXJ;break;case 54:BF=AXK;break;case 33:BF=AXL;break;case
36:BF=AXM;break;case 50:BF=AXN;break;case 75:BF=AoD;break;case 43:BF=AId;break;case
44:BF=AIe;break;case 61:BF=AXO;break;case 62:BF=AXP;break;case 46:BF=AXQ;break;case
47:BF=AXR;break;case 85:BF=AXS;break;case 86:BF=AXT;break;case 71:BF=AXU;break;case
72:BF=AXV;break;case 74:BF=AXW;break;case 73:BF=AXX;break;case 51:BF=AXY;break;case
52:BF=AyI;break;case 53:BF=AIf;break;case 79:BF=AIg;break;case 80:BF=AIh;break;case
90:BF=AIi;break;case 91:BF=AIj;break;case 94:BF=AIk;break;default:throw new Error(
AXZ+AKw.toFixed());}return BF;},_Init:function(aArg){C.EnumToString._Init.call(this
,aArg);this.__proto__=C.ScreenTypeToString;},_className:"Device::ScreenTypeToString"
};C.OverlayMenuToString={BT:function(A9){var BgC=A9;var OE=A.jV;switch(BgC){case
0:OE=AX0;break;case 1:OE=Qs;break;case 8:OE=AX1;break;case 2:OE=AX2;break;case 3:
OE=AX3;break;case 4:OE=AX4;break;case 5:OE=AX5;break;case 6:OE=AyJ;break;case 7:
OE=AIl;break;case 11:OE=AX6;break;case 12:OE=AIm;break;case 9:OE=Aib;break;case 10:
OE=Vd;break;case 14:OE=AX7;break;case 15:OE=Aax;break;case 13:OE=AX8;break;case 16:
OE=AX9;break;case 17:OE=Alu;break;default:throw new Error(AfX+BgC.toFixed());}return OE;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.OverlayMenuToString;
},_className:"Device::OverlayMenuToString"};C.ScanStateToString={BT:function(A9){
var Bhb=A9;var Bp=A.jV;switch(Bhb){case 4:Bp=Ac8;break;case 0:Bp=AoE;break;case 2:
Bp=AX_;break;case 3:Bp=Po;break;case 1:Bp=AIn;break;default:throw new Error(AIo+
Bhb.toFixed());}return Bp;},_Init:function(aArg){C.EnumToString._Init.call(this,
aArg);this.__proto__=C.ScanStateToString;},_className:"Device::ScanStateToString"
};C.MeasureStateToString={BT:function(A9){var Bfg=A9;var Bp=A.jV;switch(Bfg){case
4:Bp=Ac8;break;case 0:Bp=AoE;break;case 2:Bp=AX$;break;case 1:Bp=AIn;break;case 3:
Bp=AIp;break;default:throw new Error(AIq+Bfg.toFixed());}return Bp;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.MeasureStateToString;
},_className:"Device::MeasureStateToString"};C.TemperatureUnit={Celsius:0,Fahrenheit:
1,LAST:2};C.TemperatureUnitToString={BT:function(A9){var BhB=A9;var Aql=A.jV;switch(
BhB){case 0:Aql=A.aaR(A.acf.Brn);break;case 1:Aql=A.aaR(A.acf.Bro);break;default:
throw new Error(AIr+BhB.toFixed());}return Aql;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.TemperatureUnitToString;},_className:"Device::TemperatureUnitToString"
};C.AnimalType={DairyCalf:0,DairyCow:1,SheepLamb:2,LAST:3};C.AnimalTypeToString={
BT:function(A9){var ALH=A9;var type=A.jV;switch(ALH){case 0:type=A.aaR(A.acf.BiI
);break;case 1:type=A.aaR(A.acf.BiW);break;case 2:type=A.aaR(A.acf.Bk4);break;default:
throw new Error(AYa+ALH.toFixed());}return type;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.AnimalTypeToString;},_className:"Device::AnimalTypeToString"
};C.Language={Default:0,German:1,Spanish:2,French:3,Italian:4,Finnish:5,Chinese_TW:
6,Turkish:7,Greek:8,Russian:9,Dutch:10,Czech:11,Estonian:12,Bulgarian:13,Bosnian:
14,Norwegian:15,Ukrainian:16,Danish:17,Hungarian:18,Japanese:19,Latvian:20,Polish:
21,Portuguese:22,Romanian:23,Swedish:24,Croatian:25,Lithuanian:26,Slovenian:27,LAST:
28};C.LanguageToString={BT:function(A9){var AAB=A9;var I8=A.jV;switch(AAB){case 14:
I8=AYb;break;case 13:I8=AYc;break;case 6:I8=AYd;break;case 25:I8=AYe;break;case 11:
I8=AYf;break;case 17:I8=AYg;break;case 0:I8=AYh;break;case 10:I8=AIs;break;case 12:
I8=AYi;break;case 5:I8=AIt;break;case 3:I8=AIu;break;case 1:I8=AyK;break;case 8:
I8=AYj;break;case 18:I8=AYk;break;case 4:I8=AYl;break;case 19:I8=AYm;break;case 20:
I8=AYn;break;case 26:I8=AYo;break;case 15:I8=AYp;break;case 21:I8=AYq;break;case
22:I8=AoF;break;case 23:I8=Atq;break;case 9:I8=AIv;break;case 27:I8=AYr;break;case
2:I8=AYs;break;case 24:I8=AYt;break;case 7:I8=AYu;break;case 16:I8=AYv;break;default:
throw new Error(AIw+AAB.toFixed());}return I8;},LI:function(A9){var AAB=A9;var CQ=
A.jV;switch(AAB){case 14:CQ=AYw;break;case 13:CQ=Xn;break;case 6:CQ=AYx;break;case
25:CQ=U9;break;case 11:CQ=AYy;break;case 17:CQ=AYz;break;case 0:CQ=AYA;break;case
10:CQ=Xu;break;case 12:CQ=AYB;break;case 5:CQ=U_;break;case 3:CQ=Xp;break;case 1:
CQ=Pl;break;case 8:CQ=AYC;break;case 18:CQ=Or;break;case 4:CQ=Xq;break;case 19:CQ=
AYD;break;case 20:CQ=U$;break;case 26:CQ=Xs;break;case 15:CQ=RC;break;case 21:CQ=
To;break;case 22:CQ=Tp;break;case 23:CQ=Aar;break;case 9:CQ=Tq;break;case 27:CQ=
AIx;break;case 2:CQ=Aat;break;case 24:CQ=AYE;break;case 7:CQ=Aau;break;case 16:CQ=
KL;break;default:throw new Error(AIw+AAB.toFixed());}return CQ;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.LanguageToString;},_className:
"Device::LanguageToString"};C.Gender={Male:0,Female:1,Unknown:2,LAST:3};C.BirthType={
Single:0,Twins:1,Triplets:2,Quadruplets:3,LAST:4};C.GenderToString={BT:function(
A9){var Auc=A9;var AKN=A.jV;switch(Auc){case 0:AKN=A.aaR(A.acf.Male);break;case 1:
AKN=A.aaR(A.acf.Female);break;case 2:AKN=A.aaR(A.acf.Unknown);break;default:throw new
Error(AYF+Auc.toFixed());}return AKN;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.GenderToString;},_className:"Device::GenderToString"
};C.BirthTypeToString={BT:function(A9){var type=A9;var Agb=A.jV;switch(type){case
0:Agb=A.aaR(A.acf.Bqj);break;case 1:Agb=A.aaR(A.acf.Brj);break;case 2:Agb=A.aaR(
A.acf.Triplets);break;case 3:Agb=A.aaR(A.acf.Quadruplets);break;default:throw new
Error(AYG+type.toFixed());}return Agb;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.BirthTypeToString;},_className:"Device::BirthTypeToString"
};C.SyncState={Idle:0,Init:1,Exporting:2,ImportStart:3,Importing:4,ImportFinish:
5,Ready:6,Error:7,LAST:8};C.SyncStateToString={BT:function(A9){var Bhv=A9;var Bp=
A.jV;switch(Bhv){case 7:Bp=Ac8;break;case 0:Bp=AoE;break;case 6:Bp=AIp;break;case
2:Bp=AIy;break;case 5:Bp=AIz;break;case 3:Bp=AIA;break;case 4:Bp=AIB;break;case 1:
Bp=AyL;break;default:throw new Error(AyM+Bhv.toFixed());}return Bp;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.SyncStateToString;},
_className:"Device::SyncStateToString"};C.RatedAttributeToString={BT:function(A9
){var ABo=A9;switch(ABo){case 0:return A.jV;case 1:return A.aaR(A.acf.Bpv);case 4:
return A.aaR(A.acf.Bpu);case 3:return A.aaR(A.acf.Bpw);case 2:return A.aaR(A.acf.
Bpt);default:throw new Error(AyN+ABo.toFixed());}},LI:function(A9){var ABo=A9;switch(
ABo){case 0:return A.jV;case 1:return A.aaR(A.acf.Feed);case 4:return A.aaR(A.acf.
AGO);case 3:return A.aaR(A.acf.AGP);case 2:return A.aaR(A.acf.AGM);default:throw new
Error(AyN+ABo.toFixed());}},_Init:function(aArg){C.EnumToString._Init.call(this,
aArg);this.__proto__=C.RatedAttributeToString;},_className:"Device::RatedAttributeToString"
};C.AssesmentToString={BT:function(A9){var AlK=A9;var AzI=A.jV;switch(AlK){case 0:
case 5:AzI=A.jV;break;case 3:AzI=A.aaR(A.acj.Bqp);break;case 2:AzI=A.aaR(A.acj.Bqr
);break;case 1:AzI=A.aaR(A.acj.Bqq);break;default:throw new Error(AYH+AlK.toFixed(
));}return AzI;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.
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
119,SuccessDataExportLeavings:120,WarningDataExportLeavingsFailed:121,LAST:122};
C.PopupState={Queued:0,Unknown:1,Displayed:2,ClosedAfterTimeOut:3,ClosedWithOk:4
,ClosedWithCancel:5,ClosedByMiddleware:6,ClosedWithYes:7,ClosedWithNo:8,Opened:9
};C.PopupContext={AGy:null,AkT:A.jV,Ale:0,PopupState:1,Id:0,Show:false,Boz:function(
E){var B;if(this.PopupState===E)return;this.PopupState=E;if(!!this.AGy)(B=this.AGy
)?B[1].call(B[0],this):null;},_Init:function(aArg){this.__proto__=C.PopupContext;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.AGy)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::PopupContext"};C.Boolean={No:0,Yes:1,LAST:2};C.BooleanToYesNo={BT:function(
A9){switch(A9){case 0:return A.aaR(A.acf.No);case 1:return A.aaR(A.acf.Yes);default:
return Atr+A9.toFixed();}},_Init:function(aArg){C.EnumToString._Init.call(this,aArg
);this.__proto__=C.BooleanToYesNo;},_className:"Device::BooleanToYesNo"};C.AnimalGroupTableFields={
Id:0,GroupName:1};C.AnimalGroup={GroupName:AHV,Id:0,EX:function(Ad,AH){var HH=C.
Row.EX.call(this,Ad,AH);if(HH&&!!AH){this.OnSetId(AH.CH(Ad,0));this.AFI(AH.We(Ad
,1));}return HH;},Cj:function(AH){var HH=C.Row.Cj.call(this,AH);if(HH&&!!AH){var
Jx=AH.OQ();if(Jx<=0)A.ab5("%s",Xx);else{if(this.Ani())this.CN=AH.YV();AH.Hq(this.
CN,0,this.Id);AH.ZY(this.CN,1,this.GroupName);AH.OS(Jx);}}return HH;},Gu:function(
){C.Row.Gu.call(this);this.OnSetId(-1);},E9:function(){C.Row.E9.call(this);this.
OnSetId(0);this.AFI(A.jV);},OnSetId:function(E){if(this.Id===E)return;this.Id=E;
A.abo([this,this.Rh,this.OnSetId],0);},AFI:function(E){if(this.GroupName===E)return;
this.GroupName=E;A.abo([this,this.Bma,this.AFI],0);},Rh:function(){return this.Id;
},Bma:function(){return this.GroupName;},_Init:function(aArg){C.Row._Init.call(this
,aArg);this.__proto__=C.AnimalGroup;this.TableId=3;},_className:"Device::AnimalGroup"
};C.PopupIdToString={BT:function(A9){var AdS=A9;var At=A.jV;var AKu;AKu=A.aaR(A.
acf.BrH)+M1;switch(AdS){case 0:At=A.aaR(A.acf.Unknown);break;case 1:At=A.aaR(A.acf.
SevereError);break;case 58:At=A.aaR(A.acf.BjJ);break;case 2:At=A.aaR(A.acf.BjH);
break;case 3:At=A.aaR(A.acf.Brt);break;case 77:At=A._GetAutoObject(C.Helper).BjY(
);break;case 78:At=A._GetAutoObject(C.Helper).BjW();break;case 79:At=A._GetAutoObject(
C.Helper).BjX();break;case 9:At=A.aaR(A.acf.BrV);break;case 5:At=A.aaR(A.acf.SuccessDataSync
);break;case 8:At=A.aaR(A.acf.SuccessResetFactorySettings);break;case 116:At=A.aaR(
A.acf.BqJ);break;case 34:At=A.aaR(A.acf.SuccessResetAnimalData);break;case 10:At=
A._GetAutoObject(C.Device).ADz();break;case 82:At=A.aaR(A.acf.BjL);break;case 83:
At=A.aaR(A.acf.BjM);break;case 80:At=A.aaR(A.acf.BqB);break;case 81:At=A.aaR(A.acf.
SuccessRestoreBackup);break;case 91:At=A.aaR(A.acf.Biv);break;case 92:At=A.aaR(A.
acf.BpM);break;case 4:At=A.aaR(A.acf.WarningDataSync);break;case 7:At=A.aaR(A.acf.
BrT);break;case 33:At=A.aaR(A.acf.WarningResetAnimalData);break;case 115:At=A.aaR(
A.acf.WarningResetDeviceData);break;case 6:At=A.aaR(A.acf.WarningRestart);break;
case 27:At=A.aaR(A.acf.WarningNoActionDefined);break;case 64:At=A.aaR(A.acf.WarningActionNotApplicable
);break;case 28:At=A.aaR(A.acf.WarningNoMenuItemVisible);break;case 29:At=A.aaR(
A.acf.WarningEnterPresentationMode);break;case 30:At=A.aaR(A.acf.WarningNoAnimalsRegistered
);break;case 41:At=((AKu+A.aaR(A.acf.ASt))+M1)+A.aaR(A.acf.Blg);break;case 50:At=((
AKu+A.aaR(A.acf.ASt))+M1)+A.aaR(A.acf.Bli);break;case 51:At=((AKu+A.aaR(A.acf.ASt
))+M1)+A.aaR(A.acf.Blh);break;case 42:At=A.aaR(A.acf.BrR);break;case 45:At=A.aaR(
A.acf.BrL);break;case 46:At=A.aaR(A.acf.WarningNoValidCountryCode);break;case 57:
At=A.aaR(A.acf.WarningOutdatedAnimalWeight);break;case 52:At=A.aaR(A.acf.WarningOutdatedAnimalWeights
);break;case 53:At=A.aaR(A.acf.WarningWeightEvaluationSingular);break;case 56:At=
A.aaR(A.acf.WarningWeightEvaluationPlural);break;case 11:At=A.aaR(A.acf.ScanError
);break;case 12:At=A.aaR(A.acf.ScanNotFound);break;case 13:At=A.aaR(A.acf.Bin);break;
case 36:At=A.aaR(A.acf.Bre);break;case 117:At=A.aaR(A.acf.BrX);break;case 14:At=
A.aaR(A.acf.AnimalNotFound);break;case 15:At=A.aaR(A.acf.SuccessUnregister);break;
case 35:At=A.aaR(A.acf.SuccessUnregisterPerished);break;case 26:At=A.aaR(A.acf.SuccessCreationNewAnimal
);break;case 23:At=A.aaR(A.acf.SuccessCreationNewAnimals);break;case 24:At=A.aaR(
A.acf.BiZ);break;case 49:At=A.aaR(A.acf.EvaluationInProgress);break;case 16:At=A.
aaR(A.acf.Bi4);break;case 17:At=A.aaR(A.acf.Bqt);break;case 18:At=A.aaR(A.acf.BqH
);break;case 19:At=A.aaR(A.acf.Bqu);break;case 20:At=A.aaR(A.acf.BqI);break;case
54:At=A.aaR(A.acf.BqC);break;case 55:At=A.aaR(A.acf.BqF);break;case 21:At=A.aaR(
A.acf.Ba4);break;case 48:At=(A.aaR(A.acf.Ba4)+M1)+A.aaR(A.acf.A6M);break;case 22:
At=A.aaR(A.acf.BrN);break;case 63:At=A.aaR(A.acf.BrO);break;case 85:At=A.aaR(A.acf.
BrQ);break;case 43:At=A.aaR(A.acf.BrP);break;case 25:At=A.aaR(A.acf.BaN);break;case
47:At=(A.aaR(A.acf.BaN)+M1)+A.aaR(A.acf.A6M);break;case 107:At=A.aaR(A.acf.Brp);
break;case 31:{var BA_=(((((((((((((((((((A.aaR(A.acf.BiQ)+AyD)+A.aaR(A.acf.AN6)
)+A.aaR(A.acf.Colon))+NG)+A.aaR(A.acf.BiS))+M1)+A.aaR(A.acf.AO7))+A.aaR(A.acf.Colon
))+NG)+A.aaR(A.acf.BjS))+M1)+A.aaR(A.acf.AU5))+A.aaR(A.acf.Colon))+NG)+A.aaR(A.acf.
Bpy))+M1)+A.aaR(A.acf.AU4))+A.aaR(A.acf.Colon))+NG)+A.aaR(A.acf.Bpx);At=BA_;}break;
case 32:At=A.aaR(A.acf.Brf);break;case 69:At=A.aaR(A.acf.Blt);break;case 44:At=A.
aaR(A.acf.BrU);break;case 37:At=A.aaR(A.acf.WarningResetWeightSettings);break;case
38:At=A.aaR(A.acf.WarningResetTempThresholds);break;case 39:At=A.aaR(A.acf.Bpo);
break;case 76:At=(A.aaR(A.acf.A6n)+M1)+A.aaR(A.acf.AU7);break;case 40:At=A.aaR(A.
acf.BqD);break;case 75:At=A.aaR(A.acf.Bqv);break;case 59:At=A.aaR(A.acf.QuestionAddAnotherCalfMultiples
);break;case 62:At=A.aaR(A.acf.Bqx);break;case 96:At=A.aaR(A.acf.Bqy);break;case
60:At=A.aaR(A.acf.Bqz);break;case 98:At=A.aaR(A.acf.BqA);break;case 61:At=A.aaR(
A.acf.BqK);break;case 104:At=A.aaR(A.acf.BqL);break;case 65:At=A.aaR(A.acf.SuccessClearAnimalLoss
);break;case 66:At=A.aaR(A.acf.WarningNoActionsForAnimalLoss);break;case 67:At=A.
aaR(A.acf.SuccessLinkTransponder);break;case 106:At=A.aaR(A.acf.Bqw);break;case 86:
At=A.aaR(A.acf.SuccessUnlinkTransponder);break;case 68:At=A.aaR(A.acf.BqE);break;
case 70:At=A.aaR(A.acf.BjN);break;case 71:At=A.aaR(A.acf.BaF);break;case 72:At=A.
aaR(A.acf.BqO);break;case 113:At=(A.aaR(A.acf.BaF)+M1)+A.aaR(A.acf.A8D);break;case
97:At=A.aaR(A.acf.BjQ);break;case 100:At=(A.aaR(A.acf.BaG)+M1)+A.aaR(A.acf.A$3);
break;case 114:At=(A.aaR(A.acf.BaG)+M1)+A.aaR(A.acf.A8D);break;case 99:At=A.aaR(
A.acf.BqR);break;case 121:At=A.aaR(A.acf.BjP);break;case 120:At=A.aaR(A.acf.BqP);
break;case 119:At=A.aaR(A.acf.BqQ);break;case 88:At=A.aaR(A.acf.BjO);break;case 89:
At=A.aaR(A.acf.BqM);break;case 90:At=A.aaR(A.acf.BqN);break;case 73:At=A.aaR(A.acf.
WarningNoPremisesID);break;case 118:At=A.aaR(A.acf.WarningNoPremisesCountry);break;
case 74:At=A.aaR(A.acf.WarningNoFlashDrivePresent);break;case 94:At=A.aaR(A.acf.
WarningNoBackupPathPresent);break;case 93:At=A.aaR(A.acf.WarningNoBackupFilePresent
);break;case 84:At=A.aaR(A.acf.Bj5);break;case 87:At=A.aaR(A.acf.BrY);break;case
95:At=A.aaR(A.acf.BrK);break;case 108:At=A.aaR(A.acf.BrM);break;case 109:At=A.aaR(
A.acf.SuccessMassDeregistration);break;case 102:At=A.aaR(A.acf.WarningParsedDateInFutureInvalid
);break;case 101:At=A.aaR(A.acf.WarningParsingDateFailed);break;case 103:At=A.aaR(
A.acf.WarningParsingNaisIdFailed);break;case 105:At=A.aaR(A.acf.BrS);break;case 110:
At=A.aaR(A.acf.BiH);break;case 111:At=A.aaR(A.acf.BpX);break;case 112:At=A.aaR(A.
acf.BpY);break;default:throw new Error(AIC+AdS.toFixed());}return At;},LI:function(
A9){var AdS=A9;var At=A.jV;switch(AdS){case 0:At=AID;break;case 1:At=AYI;break;case
58:At=AYJ;break;case 2:At=AYK;break;case 3:At=AYL;break;case 77:At=AYM;break;case
78:At=AYN;break;case 79:At=AYO;break;case 9:At=AYP;break;case 5:At=AYQ;break;case
8:At=AYR;break;case 116:At=AYS;break;case 34:At=AYT;break;case 80:At=AyO;break;case
81:At=AYU;break;case 91:At=AYV;break;case 92:At=AyP;break;case 82:At=Ats;break;case
83:At=Ve;break;case 10:At=Att;break;case 4:At=AYW;break;case 7:At=AYX;break;case
33:At=AYY;break;case 115:At=AIE;break;case 6:At=AYZ;break;case 27:At=AIF;break;case
64:At=AY0;break;case 28:At=AY1;break;case 29:At=Atu;break;case 30:At=AY2;break;case
41:At=AY3;break;case 50:At=AIG;break;case 51:At=AY4;break;case 42:At=AY5;break;case
45:At=AY6;break;case 46:At=AY7;break;case 57:At=Ac9;break;case 52:At=AY8;break;case
53:At=AY9;break;case 56:At=AY_;break;case 11:At=AY$;break;case 12:At=AIH;break;case
13:At=AZa;break;case 36:At=AZb;break;case 117:At=AZc;break;case 14:At=AZd;break;
case 15:At=AZe;break;case 35:At=AZf;break;case 26:At=AII;break;case 23:At=AZg;break;
case 24:At=AZh;break;case 49:At=AZi;break;case 16:At=AIJ;break;case 17:At=AIK;break;
case 18:At=AZj;break;case 19:At=AZk;break;case 20:At=AZl;break;case 54:At=AZm;break;
case 55:At=RE;break;case 21:At=Atv;break;case 48:At=AIL;break;case 22:At=AIM;break;
case 63:At=AoG;break;case 43:At=AoH;break;case 85:At=AyQ;break;case 25:At=AZn;break;
case 47:At=AIN;break;case 107:At=AZo;break;case 31:At=AZp;break;case 32:At=AZq;break;
case 69:At=AZr;break;case 44:At=AZs;break;case 37:At=AZt;break;case 38:At=AZu;break;
case 39:At=AZv;break;case 76:At=AZw;break;case 40:At=AZx;break;case 75:At=AZy;break;
case 59:At=AZz;break;case 62:At=AZA;break;case 96:At=AZB;break;case 60:At=AZC;break;
case 98:At=AZD;break;case 65:At=AZE;break;case 61:At=AoI;break;case 104:At=AIO;break;
case 66:At=AZF;break;case 67:At=AIP;break;case 106:At=AIQ;break;case 86:At=Ac_;break;
case 68:At=AIR;break;case 70:At=AZG;break;case 71:At=AIS;break;case 72:At=AZH;break;
case 113:At=AyR;break;case 97:At=AZI;break;case 100:At=AZJ;break;case 99:At=AyS;
break;case 121:At=AZK;break;case 120:At=AZL;break;case 119:At=AZM;break;case 114:
At=AIT;break;case 88:At=AoJ;break;case 89:At=AIU;break;case 90:At=AZN;break;case
73:At=AIV;break;case 118:At=AIW;break;case 74:At=Alv;break;case 94:At=AZO;break;
case 93:At=AoK;break;case 84:At=AZP;break;case 87:At=AIX;break;case 95:At=AIY;break;
case 108:At=AZQ;break;case 109:At=AZR;break;case 102:At=AIZ;break;case 101:At=AZS;
break;case 103:At=AZT;break;case 105:At=AZU;break;case 110:At=AZV;break;case 111:
At=AZW;break;case 112:At=AZX;break;default:throw new Error(AIC+AdS.toFixed());}return At;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.PopupIdToString;
},_className:"Device::PopupIdToString"};C.PopupParamSeparator=";";C.RatingMode={
Basic:0,Extended:1,LAST:2};C.TransponderType={UNDEFINED:0,AnimalId:1,FarmId:2,GroupId:
3,PersonId:4,LAST:5};C.TransponderProtocol={UNDEFINED:0,FDX:1,HDX:2,HDX_URBAN:3,
LAST:4};C.TransponderTypeToString={BT:function(A9){var BhO=A9;var type=A.jV;switch(
BhO){case 1:type=AZY;break;case 2:type=AZZ;break;case 3:type=AZ0;break;case 4:type=
AZ1;break;case 0:type=AyE;break;default:throw new Error(AZ2+BhO.toFixed());}return type;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.TransponderTypeToString;
},_className:"Device::TransponderTypeToString"};C.TransponderProtocolToString={BT:
function(A9){var BhM=A9;var ABl=A.jV;switch(BhM){case 1:ABl=AZ3;break;case 2:ABl=
AZ4;break;case 3:ABl=AZ5;break;case 0:ABl=AyE;break;default:throw new Error(AI0+
BhM.toFixed());}return ABl;},_Init:function(aArg){C.EnumToString._Init.call(this
,aArg);this.__proto__=C.TransponderProtocolToString;},_className:"Device::TransponderProtocolToString"
};C.Transponder={Id:0,TransponderProtocol:0,TransponderType:0,AUw:function(E){if(
this.TransponderType===E)return;this.TransponderType=E;A.abo([this,this.BmL,this.
AUw],0);},AUv:function(E){if(this.TransponderProtocol===E)return;this.TransponderProtocol=
E;A.abo([this,this.BmK,this.AUv],0);},OnSetId:function(E){if(this.Id===E)return;
this.Id=E;A.abo([this,this.Rh,this.OnSetId],0);},APs:function(){return A._GetAutoObject(
C.Converter).Brd(this.Id);},Bkb:function(){return A._GetAutoObject(C.Converter).
As6(this.Id);},BmL:function(){return this.TransponderType;},BmK:function(){return this.
TransponderProtocol;},Rh:function(){return this.Id;},_Init:function(aArg){this.__proto__=
C.Transponder;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Device::Transponder"};C.RatingModeToString={
BT:function(A9){var Vw=A9;var NN=A.jV;switch(Vw){case 0:NN=A.aaR(A.acf.Basic);break;
case 1:NN=A.aaR(A.acf.Extended);break;default:throw new Error(Aay+Vw.toFixed());
}return NN;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=
C.RatingModeToString;},_className:"Device::RatingModeToString"};C.TableRowsCount={
_Init:function(aArg){this.__proto__=C.TableRowsCount;A.h7++;},_Done:function(){this.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.
I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::TableRowsCount"};C.MassUnit={Kilogramm:0,Pound:1,LAST:2};C.MassUnitToString={
BT:function(A9){var Bfc=A9;var Aql=A.jV;switch(Bfc){case 0:Aql=A.aaR(A.acf.Bk2);
break;case 1:Aql=A.aaR(A.acf.Pound);break;default:throw new Error(AZ6+Bfc.toFixed(
));}return Aql;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.
__proto__=C.MassUnitToString;},_className:"Device::MassUnitToString"};C.MinWeightGain=
20;C.MaxWeightGain=2000;C.WeightGainStep=10;C.Int32ArrayWrapper={MV:10,Array:A.abi(
10,0,null),ZO:function(E){if(this.MV===E)return;if(E>10)throw new Error(AyT);this.
MV=E;},Set:function(aIndex,AK){if((aIndex<0)||(aIndex>=this.MV))throw new Error(
AI1);this.Array.Set(aIndex,AK);},Get:function(aIndex){if((aIndex<0)||(aIndex>=this.
MV))throw new Error(AI1);return this.Array.Get(aIndex);},Ana:function(){var QP=0;
var O;for(O=0;O<this.MV;O=O+1)QP=QP+this.Get(O);return QP;},toString:function(){
var A3S=this.Array.Get(0).toFixed();var O;for(O=1;O<this.MV;O=O+1)A3S=(A3S+Pm)+this.
Array.Get(O).toFixed();return A3S;},EX:function(aString){var HC=aString.indexOf(
String.fromCharCode(0x2C),0);var A2D=A.jV;var O=0;while(O<10){if(aString===A.jV)
this.Array.Set(O,0);else{if(HC===-1){A2D=aString;aString=A.jV;}else{A2D=A.abV(aString
,HC);aString=A.ab1(aString,0,HC+1);}this.Array.Set(O,A.wz(A2D,0,10));HC=aString.
indexOf(String.fromCharCode(0x2C),0);}O=O+1;}if(aString!==A.jV)A.ab5("%s",AZ7);}
,Cj:function(){},E9:function(){var O;for(O=0;O<this.MV;O=O+1)this.Set(O,0);},AvL:
function(A8){var O=0;while(O<this.MV){if(this.Array.Get(O)===A8)return O;O=O+1;}
return-1;},H8:function(){var O=0;var max=-1;while(O<this.MV){if(this.Array.Get(O
)>max)max=this.Array.Get(O);O=O+1;}return max;},_Init:function(aArg){(this.Array=[
]).__proto__=C.Int32ArrayWrapper.Array;this.__proto__=C.Int32ArrayWrapper;A.h7++;
},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"Device::Int32ArrayWrapper"};C.ActionToString={BT:function(A9){var
Az4=A9;var Fa=A.jV;switch(Az4){case 4:Fa=A.aaR(A.acf.Alarm);break;case 256:Fa=A.
aaR(A.acf.Weighing);break;case 128:Fa=A.aaR(A.acf.A7h);break;case 16:Fa=A.aaR(A.
acf.AMW);break;case 1:Fa=A.aaR(A.acf.Temperature);break;case 32:Fa=A.aaR(A.acf.AnimalLoss
);break;case 2:Fa=A.aaR(A.acf.Rating);break;case 8:Fa=A.aaR(A.acf.Asv);break;case
64:Fa=A.aaR(A.acf.Unregister);break;case 512:Fa=A.aaR(A.acf.ASN);break;case 1024:
Fa=A.aaR(A.acf.LinkTransponder);break;case 262144:Fa=A.aaR(A.acf.UnlinkTransponder
);break;case 2048:Fa=A.aaR(A.acf.TM);break;case 4096:Fa=A.aaR(A.acf.Calving);break;
case 8192:Fa=A.aaR(A.acf.DryOff);break;case 16384:Fa=A.aaR(A.acf.A8w);break;case
32768:Fa=A.aaR(A.acf.ACE);break;case 524288:Fa=A.aaR(A.acf.ACG);break;case 65536:
Fa=A.aaR(A.acf.Delete);break;case 131072:Fa=A.aaR(A.acf.A8x);break;case 0:Fa=A.aaR(
A.acf.A8V);break;default:throw new Error(AI2+Az4.toFixed());}return Fa;},LI:function(
A9){var Az4=A9;var Fa=A.jV;switch(Az4){case 4:Fa=A.aaR(A.acf.Alarm);break;case 256:
Fa=A.aaR(A.acf.Weighing);break;case 128:Fa=A.aaR(A.acf.A7h);break;case 16:Fa=A.aaR(
A.acf.AMW);break;case 1:Fa=A.aaR(A.acf.Temperature);break;case 32:Fa=A.aaR(A.acf.
AnimalLoss);break;case 2:Fa=A.aaR(A.acf.Rating);break;case 8:Fa=A.aaR(A.acf.Asv);
break;case 64:Fa=A.aaR(A.acf.Unregister);break;case 512:Fa=A.aaR(A.acf.ASN);break;
case 1024:Fa=A.aaR(A.acf.LinkTransponder);break;case 262144:Fa=A.aaR(A.acf.UnlinkTransponder
);break;case 2048:Fa=A.aaR(A.acf.TM);break;case 4096:Fa=A.aaR(A.acf.Calving);break;
case 8192:Fa=A.aaR(A.acf.DryOff);break;case 32768:Fa=A.aaR(A.acf.ACE);break;case
524288:Fa=A.aaR(A.acf.ACG);break;case 65536:Fa=A.aaR(A.acf.Delete);break;case 16384:
case 131072:Fa=A.aaR(A.acf.Bk9);break;case 0:Fa=A.aaR(A.acf.A8V);break;default:throw new
Error(AI2+Az4.toFixed());}return Fa;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.ActionToString;},_className:"Device::ActionToString"
};C.ACTIONS_COUNT=19;C.PopupTimeout=2000;C.ITable={Filter:null,Id:2,CH:function(
Ad,A5){return 0;},We:function(Ad,A5){return A.jV;},Akx:function(G){A.we(this,0);
A.pe([this,this.DY],this);},H7:function(Ad,A5){return false;},Hx:function(Ad,A5){
return this.SB(Ad,A5);},OnSetId:function(E){if(this.Id===E)return;this.Id=E;},B8:
function(){return 0;},Bk:function(E){if(this.Filter===E)return;this.Filter=E;A.abo([
this,this.Ff,this.Fj],0);},Fj:function(Ar){this.Bk(Ar);},Je:function(Ad,A5){var BCM=
this.Wf(Ad,A5);return A._GetAutoObject(C.Converter).BaS(BCM);},Wf:function(Ad,A5
){return 0;},SB:function(Ad,A5){return 0;},A7T:function(Ad,A5){return this.CH(Ad
,A5);},OQ:function(){var Jx=0;var BDw=this.Id;return Jx;},OS:function(Ao5){var HH=
0;var BDw=this.Id;return HH===1;},YV:function(){return-1;},Z0:function(Ad,A5,C3){
return false;},Hq:function(Ad,A5,C3){return false;},ZZ:function(Ad,A5,C3){return false;
},Ol:function(Ad,A5,C3){return false;},ZY:function(Ad,A5,C3){return false;},AcG:
function(Ad,A5,C3){return this.ZZ(Ad,A5,C3);},Ak5:function(Ad,A5,C3){var BCN=A._GetAutoObject(
C.Converter).Aef(C3);return this.Z0(Ad,A5,BCN);},Bap:function(Ad,A5,C3){return this.
Hq(Ad,A5,C3);},APm:function(Ad,A5){return this.CH(Ad,A5);},Bj$:function(Ad,A5){return this.
CH(Ad,A5);},Bp7:function(Ad,A5,C3){return this.Hq(Ad,A5,C3);},Bp3:function(Ad,A5
,C3){return this.Hq(Ad,A5,C3);},L8:function(aColumn,A8){return-1;},Am_:function(
Ad,A5){return this.CH(Ad,A5);},Bp1:function(Ad,A5,C3){return this.Hq(Ad,A5,C3);}
,ADx:function(Ad,A5){return this.CH(Ad,A5);},AVq:function(Ad,A5,M5){return this.
Hq(Ad,A5,M5);},DY:function(G){this.BzI();},BzI:function(){return-1;},KZ:function(
Ad,A5){return 0;},UP:function(Ad,A5,C3){return false;},AeI:function(aColumn,A8){
return-1;},E9:function(){return false;},Bka:function(Ad,A5){var BCO=this.CH(Ad,A5
);return A._GetAutoObject(C.Converter).BkB(BCO);},Bkf:function(Ad,A5){return this.
CH(Ad,A5);},APu:function(Ad,A5){return this.CH(Ad,A5);},Bp5:function(Ad,A5,C3){var
BCP=A._GetAutoObject(C.Converter).A6u(C3);return this.Hq(Ad,A5,BCP);},Bp6:function(
Ad,A5,C3){return this.Hq(Ad,A5,C3);},Bqa:function(Ad,A5,C3){return this.Hq(Ad,A5
,C3);},AjV:function(aColumn,A8){return false;},AeB:function(aColumn,A8){return false;
},Bko:function(Ad,A5){return this.CH(Ad,A5);},Bp$:function(Ad,A5,C3){return this.
Hq(Ad,A5,C3);},Lq:function(){return this.QZ()>=this.HN();},HN:function(){return 0;
},AbL:function(){return-1;},QZ:function(){return 0;},Ff:function(){return this.Filter;
},_Init:function(aArg){this.__proto__=C.ITable;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.Filter)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D
);},I:null,_cycle:0,_observers:null,_className:"Device::ITable"};C.MaxAutoActionsCount=
4;C.WeightRecordingMode={Automatic:0,Manual:1,LAST:2};C.WeightRecordingModeToString={
BT:function(A9){var Vw=A9;var NN=A.jV;switch(Vw){case 0:NN=A.aaR(A.acf.Automatic
);break;case 1:NN=A.aaR(A.acf.Manual);break;default:throw new Error(AZ8+Vw.toFixed(
));}return NN;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=
C.WeightRecordingModeToString;},_className:"Device::WeightRecordingModeToString"
};C.BooleanToAutoOnOff={BT:function(A9){switch(A9){case 0:return A.aaR(A.acf.Off
);case 1:return A.aaR(A.acf.Abk);default:return Atr+A9.toFixed();}},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.BooleanToAutoOnOff;}
,_className:"Device::BooleanToAutoOnOff"};C.WeightStep=100;C.WeightRecordingScope={
CurrentWeightOnly:0,BirthWeightOnly:1,BirthAndCurrentWeight:2,NoWeightRecording:
3,LAST:4};C.WeightRecordingScopeToString={BT:function(A9){var Bhc=A9;var ABA=A.jV;
switch(Bhc){case 0:ABA=A.aaR(A.acf.Bi1);break;case 1:ABA=A.aaR(A.acf.BiD);break;
case 2:ABA=A.aaR(A.acf.Biz);break;case 3:ABA=A.aaR(A.acf.BlA);break;default:throw new
Error(AZ9+Bhc.toFixed());}return ABA;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.WeightRecordingScopeToString;},_className:"Device::WeightRecordingScopeToString"
};C.BodyTemperature={Undertemperature:0,Normal:1,Elevated:2,Fever:3,LAST:4};C.Kr={
A53:0,Temperature:1,Rating:2,AfM:3,BD$:4,BER:5,BHC:6,BFv:7,BGg:8,BE5:9,BGe:10,BGI:
11,BGJ:12,BHH:13,BEk:14,LAST:15};C.AnimalListContentToString={BT:function(A9){var
Bdy=A9;var RM=A.jV;switch(Bdy){case 0:RM=AZ_;break;case 14:RM=Atw;break;case 2:RM=
Atx;break;case 1:RM=Aty;break;case 3:RM=Atz;break;case 4:RM=AyU;break;case 5:RM=
AoL;break;case 6:RM=AZ$;break;case 7:RM=A0a;break;case 8:RM=A0b;break;case 9:RM=
A0c;break;case 10:RM=A0d;break;case 11:RM=A0e;break;case 12:RM=A0f;break;case 13:
RM=A0g;break;default:throw new Error(A0h+Bdy.toFixed());}return RM;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.AnimalListContentToString;
},_className:"Device::AnimalListContentToString"};C.GenderFilterCriterion={A4:0,
AbD:function(){var Av=A._NewObject(C.GenderFilterCriterion,0);Av.Fc(this);return Av;
},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Av=(C.GenderFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Av)this.A4=Av.A4;},_Init:function(aArg){C.FilterCriterion.
_Init.call(this,aArg);this.__proto__=C.GenderFilterCriterion;},_className:"Device::GenderFilterCriterion"
};C.AnimalTypeFilterCriterion={A4:0,AbD:function(){var Av=A._NewObject(C.AnimalTypeFilterCriterion
,0);Av.Fc(this);return Av;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Av=(C.AnimalTypeFilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Av)this.A4=Av.A4;
},Initialize:function(A5,Ed,A8,Qw){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YX=
Qw;return this;},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.
__proto__=C.AnimalTypeFilterCriterion;},_className:"Device::AnimalTypeFilterCriterion"
};C.BEm={AuY:0,BEl:1,BF2:2,A$8:3,A6E:4,BHi:5,BEP:6,BHh:7,LinkTransponder:8,TM:9,
Weighing:10,Calving:11,LinkNaisId:12,BGH:13,ClearBirthNoticePending:14,DeleteAnimal:
15,ScanNaisId:16,Edit:17,ClearPurchaseNoticePending:18,UNDEFINED:19};C.AutoRegistrationModeToString={
BT:function(A9){var Vw=A9;var NN=A.jV;switch(Vw){case 0:NN=A.aaR(A.acf.BiT);break;
case 1:NN=A.aaR(A.acf.BkF);break;case 2:NN=A.aaR(A.acf.Off);break;default:throw new
Error(A0i+Vw.toFixed());}return NN;},_Init:function(aArg){C.EnumToString._Init.call(
this,aArg);this.__proto__=C.AutoRegistrationModeToString;},_className:"Device::AutoRegistrationModeToString"
};C.AutoRegistrationMode={UserConfirmed:0,Background:1,Off:2,LAST:3};C.AssessmentFilterCriterion={
A4:0,AbD:function(){var Av=A._NewObject(C.AssessmentFilterCriterion,0);Av.Fc(this
);return Av;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Av=(C.AssessmentFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Av)this.A4=Av.A4;},Initialize:function(A5,Ed,A8,
Qw){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YX=Qw;return this;},_Init:function(
aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.AssessmentFilterCriterion;
},_className:"Device::AssessmentFilterCriterion"};C.Ea={Ad_:0,Temperature:1,AfM:
2,Rating:3,LAST:4};C.FactoryResetScope={DeviceAndAnimalData:0,AnimalDataOnly:1,DeviceDataOnly:
2,LAST:3};C.FactoryResetScopeToString={BT:function(A9){switch(A9){case 0:return A.
aaR(A.acf.DeviceAndAnimalData);case 1:return A.aaR(A.acf.AnimalDataOnly);case 2:
return A.aaR(A.acf.DeviceDataOnly);default:return A0j+A9.toFixed();}},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.FactoryResetScopeToString;
},_className:"Device::FactoryResetScopeToString"};C.AV2={Cj:function(){A._GetAutoObject(
C.Device).Aso(this.toString());},Init:function(aArg){var B;A.zX([this,this.Bgj],[
B=A._GetAutoObject(C.Device),B.A_d,B.Bcr],0);this.Bgj(this);},Bgj:function(G){this.
EX(A._GetAutoObject(C.Device).AHo);A.we(this,0);},_Init:function(aArg){C.Int32ArrayWrapper.
_Init.call(this,aArg);this.__proto__=C.AV2;this.ZO(3);this.Init(aArg);},_className:
"Device::TemperaturesLowClass"};C.AV1={Init:function(aArg){var B;A.zX([this,this.
Bgh],[B=A._GetAutoObject(C.Device),B.A_c,B.Bcq],0);this.Bgh(this);},Cj:function(
){A._GetAutoObject(C.Device).Asn(this.toString());},Bgh:function(G){this.EX(A._GetAutoObject(
C.Device).AHn);A.we(this,0);},_Init:function(aArg){C.Int32ArrayWrapper._Init.call(
this,aArg);this.__proto__=C.AV1;this.ZO(3);this.Init(aArg);},_className:"Device::TemperaturesHighClass"
};C.ANd={Init:function(aArg){var B;A.zX([this,this.BfO],[B=A._GetAutoObject(C.Device
),B.A9r,B.Bb5],0);this.BfO(this);},BfO:function(G){this.EX(A._GetAutoObject(C.Device
).ACd);A.we(this,0);},_Init:function(aArg){C.Int32ArrayWrapper._Init.call(this,aArg
);this.__proto__=C.ANd;this.ZO(3);this.Init(aArg);},_className:"Device::AnimalTypesClass"
};C.UInt64FilterCriterion={A4:0,AbD:function(){var Av=A._NewObject(C.UInt64FilterCriterion
,0);Av.Fc(this);return Av;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Av=(C.UInt64FilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Av)this.A4=Av.A4;},Initialize:
function(A5,Ed,A8,Qw){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YX=Qw;return this;
},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.
UInt64FilterCriterion;},_className:"Device::UInt64FilterCriterion"};C.BooleanToAssignedUnassignedString={
BT:function(A9){switch(A9){case 0:return A.aaR(A.acf.Afa);case 1:return A.aaR(A.
acf.Big);default:return Atr+A9.toFixed();}},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.BooleanToAssignedUnassignedString;},_className:
"Device::BooleanToAssignedUnassignedString"};C.BU={UNDEFINED:0,AT:1,BA:2,BE:3,BEr:
4,BEG:5,BEH:6,BEI:7,BEJ:8,BEK:9,BEV:10,BEW:11,BE6:12,BE7:13,BFk:14,FR:15,GR:16,BFw:
17,BFx:18,BFE:19,BFF:20,BFK:21,BFL:22,BFM:23,BFN:24,BFU:25,BF8:26,BF9:27,BGm:28,
BGn:29,BGF:30,BGG:31,BGX:32,BGY:33,BGZ:34,BHb:35,BHc:36,BHv:37,BaT:38,BHw:39,LAST:
40};C.CountryToString={BT:function(A9){var IH=A9;var FK=A.jV;switch(IH){case 1:FK=
A.aaR(A.acm.Bir);break;case 2:FK=A.aaR(A.acm.BiE);break;case 3:FK=A.aaR(A.acm.Biy
);break;case 4:FK=A.aaR(A.acm.BiG);break;case 5:FK=A.aaR(A.acm.BiJ);break;case 6:
FK=A.aaR(A.acm.BqV);break;case 7:FK=A.aaR(A.acm.BiM);break;case 8:FK=A.aaR(A.acm.
Bi2);break;case 9:FK=A.aaR(A.acm.Bi3);break;case 10:FK=A.aaR(A.acm.Bj6);break;case
11:FK=A.aaR(A.acm.Bi_);break;case 12:FK=A.aaR(A.acm.BjK);break;case 13:FK=A.aaR(
A.acm.Bqm);break;case 14:FK=A.aaR(A.acm.BjU);break;case 15:FK=A.aaR(A.acm.Bj2);break;
case 16:FK=A.aaR(A.acm.Bkw);break;case 17:FK=A.aaR(A.acm.Bi0);break;case 18:FK=A.
aaR(A.acm.BkC);break;case 19:FK=A.aaR(A.acm.BkL);break;case 20:FK=A.aaR(A.acm.BkX
);break;case 21:FK=A.aaR(A.acm.BkZ);break;case 22:FK=A.aaR(A.acm.Bk_);break;case
23:FK=A.aaR(A.acm.Blc);break;case 24:FK=A.aaR(A.acm.Bk7);break;case 25:FK=A.aaR(
A.acm.Ble);break;case 26:FK=A.aaR(A.acm.Blu);break;case 27:FK=A.aaR(A.acm.BlB);break;
case 28:FK=A.aaR(A.acm.Bph);break;case 29:FK=A.aaR(A.acm.Bpi);break;case 30:FK=A.
aaR(A.acm.BpN);break;case 31:FK=A.aaR(A.acm.BpP);break;case 32:FK=A.aaR(A.acm.BqU
);break;case 33:FK=A.aaR(A.acm.Bql);break;case 34:FK=A.aaR(A.acm.Bqk);break;case
35:FK=A.aaR(A.acm.Bri);break;case 36:FK=A.aaR(A.acm.Bq4);break;case 37:FK=A.aaR(
A.acm.Brm);break;case 38:FK=A.aaR(A.acm.BaT);break;case 39:FK=A.aaR(A.acm.Brl);break;
case 0:FK=A.aaR(A.acf.Unknown);break;default:throw new Error(Aoy+IH.toFixed());}
return FK;},LI:function(A9){var IH=A9;var BJ=A.jV;switch(IH){case 1:BJ=Tn;break;
case 2:BJ=Aak;break;case 3:BJ=U7;break;case 4:BJ=Xn;break;case 5:BJ=Iz;break;case
6:BJ=Qr;break;case 7:BJ=U8;break;case 8:BJ=Aam;break;case 9:BJ=Xo;break;case 10:
BJ=Pl;break;case 11:BJ=Aan;break;case 12:BJ=Aao;break;case 13:BJ=Aat;break;case 14:
BJ=U_;break;case 15:BJ=Xp;break;case 16:BJ=Aap;break;case 17:BJ=U9;break;case 18:
BJ=Or;break;case 19:BJ=RB;break;case 20:BJ=Xq;break;case 21:BJ=Xr;break;case 22:
BJ=Xs;break;case 23:BJ=Aaq;break;case 24:BJ=U$;break;case 25:BJ=Xt;break;case 26:
BJ=Xu;break;case 27:BJ=RC;break;case 28:BJ=To;break;case 29:BJ=Tp;break;case 30:
BJ=Aar;break;case 31:BJ=Tq;break;case 32:BJ=Xv;break;case 33:BJ=AfS;break;case 34:
BJ=Aas;break;case 35:BJ=Aau;break;case 36:BJ=Aal;break;case 37:BJ=Ah8;break;case
38:BJ=KL;break;case 39:BJ=Ac5;break;case 0:BJ=AI3;break;default:throw new Error(
Aoy+IH.toFixed());}return BJ;},_Init:function(aArg){C.EnumToString._Init.call(this
,aArg);this.__proto__=C.CountryToString;},_className:"Device::CountryToString"};
C.EaseOfDelivery={Unspecified:0,Easy:1,Moderate:2,Difficult:3,Surgery:4,LAST:5};
C.EaseOfDeliveryToString={BT:function(A9){var Bd8=A9;var At8=A.jV;switch(Bd8){case
0:At8=A.aaR(A.acf.Unspecified);break;case 1:At8=A.aaR(A.acf.Easy);break;case 2:At8=
A.aaR(A.acf.Moderate);break;case 3:At8=A.aaR(A.acf.Difficult);break;case 4:At8=A.
aaR(A.acf.Surgery);break;default:throw new Error(A0k+Bd8.toFixed());}return At8;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.EaseOfDeliveryToString;
},_className:"Device::EaseOfDeliveryToString"};C.WhereAbouts={UNB:0,EZU:1,EMA:2,
VZU:3,VMA:4,VIV:5,TOT:6,V48:7,V3T:8,MGE:9,VKB:10,LAST:11};C.WhereAboutsToString={
BT:function(A9){var Bh7=A9;var Aa_=A.jV;switch(Bh7){case 0:Aa_=A.aaR(A.acf.Unknown
);break;case 1:Aa_=A.aaR(A.acf.Brv);break;case 2:Aa_=A.aaR(A.acf.Bru);break;case
3:Aa_=A.aaR(A.acf.BrD);break;case 4:Aa_=A.aaR(A.acf.BrC);break;case 5:Aa_=A.aaR(
A.acf.BrA);break;case 6:Aa_=A.aaR(A.acf.Brx);break;case 7:Aa_=A.aaR(A.acf.Brz);break;
case 8:Aa_=A.aaR(A.acf.Bry);break;case 9:Aa_=A.aaR(A.acf.Brw);break;case 10:Aa_=
A.aaR(A.acf.BrB);break;default:throw new Error(A0l+Bh7.toFixed());}return Aa_;},
_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.WhereAboutsToString;
},_className:"Device::WhereAboutsToString"};C.Breed={UNKNOWN:0,SBT:1,RBT:2,JER:3
,BV:4,RVA:5,RV:6,RDN:7,DSN:8,FL:9,GV:10,PIN:11,HIN:12,MW:13,VW:14,LMP:15,DBV:16,
AS:17,VR:18,CHA:19,LIM:20,WBB:21,BA:22,MA:23,SAL:24,MON:25,AU:26,PIE:27,CHI:28,ROM:
29,MAR:30,WP:31,BB:32,DA:33,AA:34,HE:35,SH:36,HLD:37,WB:38,GAL:39,LR:40,BGA:41,LG:
42,BRA:43,NOR:44,UST:45,ZEB:46,GRV:47,DEX:48,WGA:49,LH:50,SD:51,FR:52,TUX:53,TLM:
54,FLF:55,UCK:56,BLA:57,WIT:58,LAK:59,RHV:60,AT:61,GR:62,PIF:63,PS:64,GVF:65,BVF:
66,RBF:67,HWF:68,MWF:69,VWF:70,LPF:71,BRN:72,BAZ:73,AO:74,BE:75,WL:76,BIS:77,YAK:
78,SON:79,TAU:80,IND:81,TIN:82,WAG:83,XFF:84,XFM:85,XMM:86,EVO:87,BLH:88,TLH:89,
MGR:90,WSH:91,MUR:92,EBS:93,ERI:94,PAR:95,XZF:96,XZM:97,XZZ:98,LAST:99};C.BreedToString={
BT:function(A9){var Bv=A9;var BM=A.jV;switch(Bv){case 0:BM=A.aaR(A.acf.Unknown);
break;case 1:BM=A.aaR(A.ack.SBT);break;case 2:BM=A.aaR(A.ack.RBT);break;case 3:BM=
A.aaR(A.ack.JER);break;case 4:BM=A.aaR(A.ack.BV);break;case 5:BM=A.aaR(A.ack.RVA
);break;case 6:BM=A.aaR(A.ack.RV);break;case 7:BM=A.aaR(A.ack.RDN);break;case 8:
BM=A.aaR(A.ack.DSN);break;case 9:BM=A.aaR(A.ack.FL);break;case 10:BM=A.aaR(A.ack.
GV);break;case 11:BM=A.aaR(A.ack.PIN);break;case 12:BM=A.aaR(A.ack.HIN);break;case
13:BM=A.aaR(A.ack.MW);break;case 14:BM=A.aaR(A.ack.VW);break;case 15:BM=A.aaR(A.
ack.LMP);break;case 16:BM=A.aaR(A.ack.DBV);break;case 17:BM=A.aaR(A.ack.AS);break;
case 18:BM=A.aaR(A.ack.VR);break;case 19:BM=A.aaR(A.ack.CHA);break;case 20:BM=A.
aaR(A.ack.LIM);break;case 21:BM=A.aaR(A.ack.WBB);break;case 22:BM=A.aaR(A.ack.BA
);break;case 23:BM=A.aaR(A.ack.MA);break;case 24:BM=A.aaR(A.ack.SAL);break;case 25:
BM=A.aaR(A.ack.MON);break;case 26:BM=A.aaR(A.ack.AU);break;case 27:BM=A.aaR(A.ack.
PIE);break;case 28:BM=A.aaR(A.ack.CHI);break;case 29:BM=A.aaR(A.ack.ROM);break;case
30:BM=A.aaR(A.ack.MAR);break;case 31:BM=A.aaR(A.ack.WP);break;case 32:BM=A.aaR(A.
ack.BB);break;case 33:BM=A.aaR(A.ack.DA);break;case 34:BM=A.aaR(A.ack.AA);break;
case 35:BM=A.aaR(A.ack.HE);break;case 36:BM=A.aaR(A.ack.SH);break;case 37:BM=A.aaR(
A.ack.HLD);break;case 38:BM=A.aaR(A.ack.WB);break;case 39:BM=A.aaR(A.ack.GAL);break;
case 40:BM=A.aaR(A.ack.LR);break;case 41:BM=A.aaR(A.ack.BGA);break;case 42:BM=A.
aaR(A.ack.LG);break;case 43:BM=A.aaR(A.ack.BRA);break;case 44:BM=A.aaR(A.ack.NOR
);break;case 45:BM=A.aaR(A.ack.UST);break;case 46:BM=A.aaR(A.ack.ZEB);break;case
47:BM=A.aaR(A.ack.GRV);break;case 48:BM=A.aaR(A.ack.DEX);break;case 49:BM=A.aaR(
A.ack.WGA);break;case 50:BM=A.aaR(A.ack.LH);break;case 51:BM=A.aaR(A.ack.SD);break;
case 52:BM=A.aaR(A.ack.FR);break;case 53:BM=A.aaR(A.ack.TUX);break;case 54:BM=A.
aaR(A.ack.TLM);break;case 55:BM=A.aaR(A.ack.FLF);break;case 56:BM=A.aaR(A.ack.UCK
);break;case 57:BM=A.aaR(A.ack.BLA);break;case 58:BM=A.aaR(A.ack.WIT);break;case
59:BM=A.aaR(A.ack.LAK);break;case 60:BM=A.aaR(A.ack.RHV);break;case 61:BM=A.aaR(
A.ack.AT);break;case 62:BM=A.aaR(A.ack.GR);break;case 63:BM=A.aaR(A.ack.PIF);break;
case 64:BM=A.aaR(A.ack.PS);break;case 65:BM=A.aaR(A.ack.GVF);break;case 66:BM=A.
aaR(A.ack.BVF);break;case 67:BM=A.aaR(A.ack.RBF);break;case 68:BM=A.aaR(A.ack.HWF
);break;case 69:BM=A.aaR(A.ack.MWF);break;case 70:BM=A.aaR(A.ack.VWF);break;case
71:BM=A.aaR(A.ack.LPF);break;case 72:BM=A.aaR(A.ack.BRN);break;case 73:BM=A.aaR(
A.ack.BAZ);break;case 74:BM=A.aaR(A.ack.AO);break;case 75:BM=A.aaR(A.ack.BE);break;
case 76:BM=A.aaR(A.ack.WL);break;case 77:BM=A.aaR(A.ack.BIS);break;case 78:BM=A.
aaR(A.ack.YAK);break;case 79:BM=A.aaR(A.ack.SON);break;case 80:BM=A.aaR(A.ack.TAU
);break;case 81:BM=A.aaR(A.ack.IND);break;case 82:BM=A.aaR(A.ack.TIN);break;case
83:BM=A.aaR(A.ack.WAG);break;case 84:BM=A.aaR(A.ack.XFF);break;case 85:BM=A.aaR(
A.ack.XFM);break;case 86:BM=A.aaR(A.ack.XMM);break;case 87:BM=A.aaR(A.ack.EVO);break;
case 88:BM=A.aaR(A.ack.BLH);break;case 89:BM=A.aaR(A.ack.TLH);break;case 90:BM=A.
aaR(A.ack.MGR);break;case 91:BM=A.aaR(A.ack.WSH);break;case 92:BM=A.aaR(A.ack.MUR
);break;case 93:BM=A.aaR(A.ack.EBS);break;case 94:BM=A.aaR(A.ack.ERI);break;case
95:BM=A.aaR(A.ack.PAR);break;case 96:BM=A.aaR(A.ack.XZF);break;case 97:BM=A.aaR(
A.ack.XZM);break;case 98:BM=A.aaR(A.ack.XZZ);break;default:throw new Error(A0m+Bv.
toFixed());}return BM;},_Init:function(aArg){C.EnumToString._Init.call(this,aArg
);this.__proto__=C.BreedToString;},_className:"Device::BreedToString"};C.TY={timer:
null,Q:null,Ee:0,Dy:0,J3:0,PL:1000,PV:1000,Bw:false,Cy:false,B5:true,Mu:function(
G){var F;if(!this.timer)return;if(this.Ee<0){this.Dy=this.timer.Bq;this.Ee=0;}var
Aw=(this.timer.Bq-this.Dy)|0;var OG=this.PL;var Hi=this.PV+this.PL;var LU=0;var Ju=
this.Ee;if(!Ju&&(Aw>=OG)){Ju=1;Aw=Aw-OG;}if((Ju>0)&&(Aw>=Hi)){var Ij=(Aw/Hi)|0;Aw=
Aw-(Ij*Hi);Ju=Ju+Ij;}if((Ju>2)&&!this.J3)Ju=1;if(Ju!==this.Ee){this.Dy=this.timer.
Bq-(((B=Aw)<0)?B+0x100000000:B);this.Ee=Ju;}if(Ju>0)LU=this.PV;var KP=(Ju>=this.
J3)&&(this.J3>0);if(!!this.Q){if((!KP&&(Aw>=LU))&&((F=this.Q,F[1].call(F[0]))!==
this.Cy))(F=this.Q,F[2].call(F[0],this.Cy));if((KP||((Aw<LU)&&(Ju>0)))&&((F=this.
Q,F[1].call(F[0]))!==this.B5))(F=this.Q,F[2].call(F[0],this.B5));}if(KP)this.Aq(
false);},HR:function(E){if(E<0)E=0;this.J3=E;},Fu:function(E){if(E<100)E=100;this.
PL=E;},UF:function(E){if(E<0)E=0;this.PV=E;},Aq:function(E){if(this.Bw===E)return;
this.Bw=E;if(!E&&!!this.timer){A.z9([this,this.Mu],this.timer,0);this.timer=null;
}if(E){this.timer=A._GetAutoObject(A.acl.Aey);A.zV([this,this.Mu],this.timer,0);
this.Ee=-1;}},_Init:function(aArg){this.__proto__=C.TY;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.timer)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle!=
D))B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Device::BoolEffect"};C.Io={AnimalId:0,TransponderId:
1,BFX:2,BFW:3,BF0:4,BFZ:5};C.Avm={BEp:0,BEZ:1};C.AnimalIdGenerationMethodToString={
BT:function(A9){var AlI=A9;var Apc=A.jV;switch(AlI){case 0:Apc=A.aaR(A.acf.Ux);break;
case 1:Apc=A.aaR(A.acf.Transponder);break;case 3:Apc=(A.aaR(A.acf.Manual)+NG)+A.
aaR(A.acf.Male);break;case 2:Apc=(A.aaR(A.acf.Manual)+NG)+A.aaR(A.acf.Female);break;
case 4:Apc=(A.aaR(A.acf.Manual)+NG)+A.aaR(A.acf.Unknown);break;case 5:Apc=(A.aaR(
A.acf.Manual)+NG)+AyV;break;default:throw new Error(A0n+AlI.toFixed());}return Apc;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.AnimalIdGenerationMethodToString;
},_className:"Device::AnimalIdGenerationMethodToString"};C.DirectionOfCountingToString={
BT:function(A9){var Az3=A9;var A2K=A.jV;switch(Az3){case 0:A2K=AyW;break;case 1:
A2K=AyX;break;default:throw new Error(A0o+Az3.toFixed());}return A2K;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.DirectionOfCountingToString;
},_className:"Device::DirectionOfCountingToString"};C.EnumToIcon={As1:function(A9
){throw new Error(Atm+A9.toFixed());},As2:function(A9){throw new Error(Atm+A9.toFixed(
));},_Init:function(aArg){this.__proto__=C.EnumToIcon;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::EnumToIcon"};C.Aex={As1:function(A9){return A.aaL(A.ach.AVP);},As2:function(
A9){var Az3=A9;var RX=-1;switch(Az3){case 0:RX=3;break;case 1:RX=2;break;default:
throw new Error(AI4+Az3.toFixed());}return RX;},_Init:function(aArg){C.EnumToIcon.
_Init.call(this,aArg);this.__proto__=C.Aex;},_className:"Device::DirectionOfCountingToIcon"
};C.Aec={As1:function(A9){return A.aaL(A.ach.AVN);},As2:function(A9){var AlI=A9;
var RX=-1;switch(AlI){case 0:RX=0;break;case 1:RX=6;break;case 3:RX=4;break;case
2:RX=5;break;case 4:RX=2;break;case 5:RX=3;break;default:throw new Error(AI4+AlI.
toFixed());}return RX;},_Init:function(aArg){C.EnumToIcon._Init.call(this,aArg);
this.__proto__=C.Aec;},_className:"Device::AnimalIdGenerationMethodToIcon"};C.PQ={
UNDEFINED:0,SH:1,APx:2,ASx:3,APw:4,A8Q:5,HE:6,A$6:7,A6i:8,ANo:9,AVf:10,BE:11,BB:
12,A8C:13,AVg:14,AVh:15,AVU:16};C.GermanStateToString={BT:function(A9){var Bp=A9;
var GI=A.jV;switch(Bp){case 1:GI=A.aaR(A.acp.SH);break;case 2:GI=A.aaR(A.acp.APx
);break;case 3:GI=A.aaR(A.acp.ASx);break;case 4:GI=A.aaR(A.acp.APw);break;case 5:
GI=A.aaR(A.acp.A8Q);break;case 6:GI=A.aaR(A.acp.HE);break;case 7:GI=A.aaR(A.acp.
A$6);break;case 8:GI=A.aaR(A.acp.A6i);break;case 9:GI=A.aaR(A.acp.ANo);break;case
10:GI=A.aaR(A.acp.AVf);break;case 11:GI=A.aaR(A.acp.BE);break;case 12:GI=A.aaR(A.
acp.BB);break;case 13:GI=A.aaR(A.acp.A8C);break;case 14:GI=A.aaR(A.acp.AVg);break;
case 15:GI=A.aaR(A.acp.AVh);break;case 16:GI=A.aaR(A.acp.AVU);break;case 0:GI=A.
aaR(A.acf.Unknown);break;default:throw new Error(AtA+Bp.toFixed());}return GI;},
LI:function(A9){var Bp=A9;var GI=A.jV;switch(Bp){case 1:GI=A.aaR(A.acp.BpQ);break;
case 2:GI=A.aaR(A.acp.APx);break;case 3:GI=A.aaR(A.acp.ASx);break;case 4:GI=A.aaR(
A.acp.APw);break;case 5:GI=A.aaR(A.acp.Blr);break;case 6:GI=A.aaR(A.acp.HE);break;
case 7:GI=A.aaR(A.acp.Bps);break;case 8:GI=A.aaR(A.acp.Biu);break;case 9:GI=A.aaR(
A.acp.ANo);break;case 10:GI=A.aaR(A.acp.AVf);break;case 11:GI=A.aaR(A.acp.BE);break;
case 12:GI=A.aaR(A.acp.BB);break;case 13:GI=A.aaR(A.acp.Bld);break;case 14:GI=A.
aaR(A.acp.AVg);break;case 15:GI=A.aaR(A.acp.AVh);break;case 16:GI=A.aaR(A.acp.AVU
);break;case 0:GI=A.aaR(A.acf.Unknown);break;default:throw new Error(AtA+Bp.toFixed(
));}return GI;},Bq9:function(A9){var Bp=A9;var Gm=-1;switch(Bp){case 0:Gm=0;break;
case 1:Gm=1;break;case 2:Gm=2;break;case 3:Gm=3;break;case 4:Gm=4;break;case 5:Gm=
5;break;case 6:Gm=6;break;case 7:Gm=7;break;case 8:Gm=8;break;case 9:Gm=9;break;
case 10:Gm=10;break;case 11:Gm=11;break;case 12:Gm=12;break;case 13:Gm=13;break;
case 14:Gm=14;break;case 15:Gm=15;break;case 16:Gm=16;break;default:throw new Error(
AtA+Bp.toFixed());}return Gm;},Bq_:function(A9){var Bp=A9;var Gm=A.jV;switch(Bp){
case 1:Gm=AI5;break;case 2:Gm=A0p;break;case 3:Gm=A0q;break;case 4:Gm=A0r;break;
case 5:Gm=A0s;break;case 6:Gm=A0t;break;case 7:Gm=A0u;break;case 8:Gm=A0v;break;
case 9:Gm=A0w;break;case 10:Gm=AIx;break;case 11:Gm=U7;break;case 12:Gm=AI6;break;
case 13:Gm=A0x;break;case 14:Gm=A0y;break;case 15:Gm=A0z;break;case 16:Gm=A0A;break;
case 0:Gm=AI3;break;default:throw new Error(AtA+Bp.toFixed());}return Gm;},_Init:
function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.GermanStateToString;
},_className:"Device::GermanStateToString"};C.EartagNrAssignmentMode={OneSingleRange:
0,TwoNumberRanges:1,LAST:2};C.EartagNrAssignmentModeToString={LI:function(A9){var
Vw=A9;var NN=A.jV;switch(Vw){case 0:NN=A0B;break;case 1:NN=A0C;break;default:throw new
Error(AI7+Vw.toFixed());}return NN;},BT:function(A9){var Vw=A9;var NN=A.jV;switch(
Vw){case 0:NN=A.aaR(A.acf.Bpa);break;case 1:NN=A.aaR(A.acf.Brk);break;default:throw new
Error(AI7+Vw.toFixed());}return NN;},_Init:function(aArg){C.EnumToString._Init.call(
this,aArg);this.__proto__=C.EartagNrAssignmentModeToString;},_className:"Device::EartagNrAssignmentModeToString"
};C.BEi={BGc:0,BF4:1,BFe:2,BFf:3,BFg:4,BHd:5};C.EnumToCodeset={AmT:function(Aie){
throw new Error(AI8+Aie.toFixed());},AeA:function(A9){throw new Error(Atm+A9.toFixed(
));},Arb:function(){A.ab5("%s",AI9);return 0;},H8:function(){A.ab5("%s",AI9);return 0;
},_Init:function(aArg){this.__proto__=C.EnumToCodeset;A.h7++;},_Done:function(){
this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=
this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::EnumToCodeset"};C.Nh={AmT:function(Aie){var Bv;switch(Aie){case 1:Bv=1;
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
Bv=98;break;default:Bv=0;}return Bv;},AeA:function(A9){var Bv=A9;var BO=0;switch(
Bv){case 0:BO=0;break;case 1:BO=1;break;case 2:BO=2;break;case 3:BO=3;break;case
4:BO=4;break;case 5:BO=5;break;case 6:BO=6;break;case 7:BO=9;break;case 8:BO=10;
break;case 9:BO=11;break;case 10:BO=12;break;case 11:BO=13;break;case 12:BO=14;break;
case 13:BO=15;break;case 14:BO=16;break;case 15:BO=17;break;case 16:BO=18;break;
case 17:BO=19;break;case 18:BO=20;break;case 19:BO=21;break;case 20:BO=22;break;
case 21:BO=23;break;case 22:BO=24;break;case 23:BO=25;break;case 24:BO=26;break;
case 25:BO=27;break;case 26:BO=28;break;case 27:BO=31;break;case 28:BO=32;break;
case 29:BO=33;break;case 30:BO=34;break;case 31:BO=35;break;case 32:BO=36;break;
case 33:BO=41;break;case 34:BO=42;break;case 35:BO=43;break;case 36:BO=44;break;
case 37:BO=45;break;case 38:BO=46;break;case 39:BO=47;break;case 40:BO=48;break;
case 41:BO=49;break;case 42:BO=50;break;case 43:BO=51;break;case 44:BO=52;break;
case 45:BO=53;break;case 46:BO=54;break;case 47:BO=55;break;case 48:BO=56;break;
case 49:BO=57;break;case 50:BO=58;break;case 51:BO=59;break;case 52:BO=60;break;
case 53:BO=61;break;case 54:BO=65;break;case 55:BO=66;break;case 56:BO=67;break;
case 57:BO=68;break;case 58:BO=69;break;case 59:BO=70;break;case 60:BO=71;break;
case 61:BO=72;break;case 62:BO=73;break;case 63:BO=74;break;case 64:BO=75;break;
case 65:BO=76;break;case 66:BO=77;break;case 67:BO=78;break;case 68:BO=79;break;
case 69:BO=80;break;case 70:BO=81;break;case 71:BO=82;break;case 72:BO=83;break;
case 73:BO=84;break;case 74:BO=85;break;case 75:BO=86;break;case 76:BO=87;break;
case 77:BO=88;break;case 78:BO=89;break;case 79:BO=90;break;case 80:BO=91;break;
case 81:BO=92;break;case 82:BO=93;break;case 83:BO=94;break;case 84:BO=97;break;
case 85:BO=98;break;case 86:BO=99;break;case 87:BO=100;break;case 88:BO=101;break;
case 89:BO=102;break;case 90:BO=103;break;case 91:BO=104;break;case 92:BO=105;break;
case 93:BO=106;break;case 94:BO=107;break;case 95:BO=108;break;case 96:BO=109;break;
case 97:BO=110;break;case 98:BO=111;break;default:throw new Error(AtB+Bv.toFixed(
));}return BO;},Arb:function(){return 0;},H8:function(){return 111;},_Init:function(
aArg){C.EnumToCodeset._Init.call(this,aArg);this.__proto__=C.Nh;},_className:"Device::BreedToHitCodeset"
};C.ReasonOfLeaving={Unknown:0,BaB:1,R6:2,A$Z:3,A8e:4,BGl:5,BaU:6,A8M:7,A6D:8,A$V:
9,A8K:10,A6H:11,BGC:12,BGD:13,LAST:14};C.ReasonOfLeavingToString={BT:function(A9
){var AdT=A9;var TG=A.jV;switch(AdT){case 0:TG=A.aaR(A.acf.Unknown);break;case 1:
TG=A.aaR(A.acf.BaB);break;case 2:TG=A.aaR(A.acf.R6);break;case 3:TG=A.aaR(A.acf.
A$Z);break;case 4:TG=A.aaR(A.acf.A8e);break;case 5:TG=A.aaR(A.acf.Bpb);break;case
6:TG=A.aaR(A.acf.BaU);break;case 7:TG=A.aaR(A.acf.A8M);break;case 8:TG=A.aaR(A.acf.
A6D);break;case 9:TG=A.aaR(A.acf.A$V);break;case 10:TG=A.aaR(A.acf.A8K);break;case
11:TG=A.aaR(A.acf.A6H);break;case 12:TG=A.aaR(A.acf.Bpm);break;case 13:TG=A.aaR(
A.acf.Bpl);break;default:throw new Error(A0D+AdT.toFixed());}return TG;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.ReasonOfLeavingToString;
},_className:"Device::ReasonOfLeavingToString"};C.AhO={AmT:function(Aie){var Px;
switch(Aie){case 1:Px=1;break;case 2:Px=2;break;case 3:Px=3;break;case 4:Px=4;break;
case 5:Px=5;break;case 6:Px=6;break;case 7:Px=7;break;case 8:Px=8;break;case 9:Px=
9;break;case 10:Px=10;break;case 11:Px=11;break;case 12:Px=12;break;case 13:Px=13;
break;default:Px=0;}return Px;},AeA:function(A9){var Px=A9;var Jt=0;switch(Px){case
0:Jt=0;break;case 2:Jt=2;break;case 8:Jt=8;break;case 11:Jt=11;break;case 4:Jt=4;
break;case 10:Jt=10;break;case 7:Jt=7;break;case 5:Jt=5;break;case 9:Jt=9;break;
case 3:Jt=3;break;case 12:Jt=12;break;case 13:Jt=13;break;case 1:Jt=1;break;case
6:Jt=6;break;default:throw new Error(AI_+Px.toFixed());}return Jt;},Arb:function(
){return 0;},H8:function(){return 13;},_Init:function(aArg){C.EnumToCodeset._Init.
call(this,aArg);this.__proto__=C.AhO;},_className:"Device::ReasonOfLeavingToCodeset"
};C.K7={AmT:function(Aie){var Lh;switch(Aie){case 1:Lh=1;break;case 2:Lh=2;break;
case 3:Lh=3;break;case 4:Lh=4;break;case 5:Lh=5;break;case 6:Lh=6;break;case 7:Lh=
7;break;case 8:Lh=8;break;case 9:Lh=9;break;case 10:Lh=10;break;default:Lh=0;}return Lh;
},AeA:function(A9){var Lh=A9;var Jt=0;switch(Lh){case 0:Jt=0;break;case 2:Jt=2;break;
case 1:Jt=1;break;case 9:Jt=9;break;case 6:Jt=6;break;case 8:Jt=8;break;case 7:Jt=
7;break;case 5:Jt=5;break;case 10:Jt=10;break;case 4:Jt=4;break;case 3:Jt=3;break;
default:throw new Error(AI_+Lh.toFixed());}return Jt;},Arb:function(){return 0;}
,H8:function(){return 10;},_Init:function(aArg){C.EnumToCodeset._Init.call(this,
aArg);this.__proto__=C.K7;},_className:"Device::WhereAboutsToCodeset"};C.Am2={_Init:
function(aArg){this.__proto__=C.Am2;A.h7++;},_Done:function(){this.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=
D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::EmptyClass"
};C.CalfDeregistrationsTableFields={Year:0,Deregistrations:1,Deaths:2};C.CalfDeregistrations={
Deregistrations:0,Deaths:0,Year:0,EX:function(Ad,AH){var HH=C.Row.EX.call(this,Ad
,AH);if(HH&&!!AH){this.AkR(AH.CH(Ad,0));this.AwX(AH.CH(Ad,1));this.AwW(AH.CH(Ad,
2));}return HH;},Cj:function(AH){var HH=C.Row.Cj.call(this,AH);if(HH&&!!AH){var Jx=
AH.OQ();if(Jx<=0)A.ab5("%s",Xx);else{if(this.Ani())this.CN=AH.YV();AH.Hq(this.CN
,0,this.Year);AH.Hq(this.CN,1,this.Deregistrations);AH.Hq(this.CN,2,this.Deaths);
AH.OS(Jx);}}return HH;},Gu:function(){C.Row.Gu.call(this);this.AkR(-1);},E9:function(
){C.Row.E9.call(this);this.AkR(0);this.AwX(0);this.AwW(0);},AwX:function(E){if(this.
Deregistrations===E)return;this.Deregistrations=E;A.abo([this,this.Bl3,this.AwX]
,0);},AwW:function(E){if(this.Deaths===E)return;this.Deaths=E;A.abo([this,this.Bl1
,this.AwW],0);},AkR:function(E){if(this.Year===E)return;this.Year=E;A.abo([this,
this.ArX,this.AkR],0);},Bl3:function(){return this.Deregistrations;},Bl1:function(
){return this.Deaths;},ArX:function(){return this.Year;},_Init:function(aArg){C.
Row._Init.call(this,aArg);this.__proto__=C.CalfDeregistrations;this.TableId=4;},
_className:"Device::CalfDeregistrations"};C.Avk={Undefined:0,Display:1,A$5:2,Bag:
3,Bbb:4,BFy:5,BGO:6,BHo:7,BFV:8,BEL:9,BD9:10,A7B:11,A$7:12,BHy:13,A8P:14,BHB:15};
C.DeviceComponentToString={BT:function(A9){var Bd1=A9;var QD=A.jV;switch(Bd1){case
0:QD=AtC;break;case 10:QD=A.aaR(A.acf.Bh8);break;case 9:QD=A.aaR(A.acf.BiL);break;
case 1:QD=A.aaR(A.acf.Bjz);break;case 11:QD=A.aaR(A.acf.A7B);break;case 5:QD=A.aaR(
A.acf.BrE);break;case 8:QD=A.aaR(A.acf.BjB);break;case 14:QD=A.aaR(A.acf.A8P);break;
case 2:QD=A.aaR(A.acf.A$5);break;case 12:QD=A.aaR(A.acf.A$7);break;case 6:QD=A.aaR(
A.acf.Bpr);break;case 3:QD=A.aaR(A.acf.Bag);break;case 7:QD=A.aaR(A.acf.BjC);break;
case 13:QD=A.aaR(A.acf.Bjb);break;case 15:QD=A.aaR(A.acf.BrI);break;case 4:QD=A.
aaR(A.acf.Bbb);break;default:throw new Error(AyY+Bd1.toFixed());}return QD;},_Init:
function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.DeviceComponentToString;
},_className:"Device::DeviceComponentToString"};C.Ag7={AmT:function(Aie){return Aie;
},AeA:function(A9){return A9;},Arb:function(){return 0;},H8:function(){return 4;
},_Init:function(aArg){C.EnumToCodeset._Init.call(this,aArg);this.__proto__=C.Ag7;
},_className:"Device::EaseOfDeliveryToCodeset"};C.Ae_={As1:function(A9){return A.
aaL(A.ach.AQJ);},As2:function(A9){var Beb=A9;var RX=-1;switch(Beb){case 0:RX=0;break;
case 1:RX=1;break;case 2:RX=2;break;default:throw new Error(AyZ+Beb.toFixed());}
return RX;},_Init:function(aArg){C.EnumToIcon._Init.call(this,aArg);this.__proto__=
C.Ae_;},_className:"Device::MotherSelectionFilterModeToIcon"};C.WhereAboutsFilterCriterion={
A4:0,AbD:function(){var Av=A._NewObject(C.WhereAboutsFilterCriterion,0);Av.Fc(this
);return Av;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var Av=(C.WhereAboutsFilterCriterion.
isPrototypeOf(AI)?AI:null);if(!!Av)this.A4=Av.A4;},Initialize:function(A5,Ed,A8,
Qw){this.EC=A5;this.Operator=Ed;this.A4=A8;this.YX=Qw;return this;},_Init:function(
aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.WhereAboutsFilterCriterion;
},_className:"Device::WhereAboutsFilterCriterion"};C.BF7={AOz:0,BET:1,AQi:2,LAST:
3};C.BHf={GO:0,AWz:1,Hm:2,Year:3,LAST:4};C.TimespanDaysToString={BT:function(A9){
var BhE=A9;var ABN=A.jV;switch(BhE){case 0:ABN=A.aaR(A.acf.A6V);break;case 1:ABN=
A.aaR(A.acf.AWz);break;case 2:ABN=A.aaR(A.acf.Hm);break;case 3:ABN=A.aaR(A.acf.Year
);break;default:throw new Error(A0E+BhE.toFixed());}return ABN;},_Init:function(
aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.TimespanDaysToString;
},_className:"Device::TimespanDaysToString"};C.Aaf={BGi:0,BE0:1,BFA:2,BFD:3,BFC:
4,BE1:5,BFB:6,LAST:7};C.USBStateToString={BT:function(A9){var Bh2=A9;var Bp=A.jV;
switch(Bh2){case 0:Bp=A0F;break;case 2:Bp=A0G;break;case 1:Bp=AI$;break;case 5:Bp=
AJa;break;case 3:Bp=Alw;break;case 4:Bp=A0H;break;case 6:Bp=A0I;break;default:throw new
Error(AIo+Bh2.toFixed());}return Bp;},_Init:function(aArg){C.EnumToString._Init.
call(this,aArg);this.__proto__=C.USBStateToString;},_className:"Device::USBStateToString"
};C.Abw={Undefined:0,BFz:1,BEj:2,BGE:3,BFO:4};C.Ax2={ACT:A.jV,Timestamp:0,AEG:0,
AEL:0,AGV:0,OnSetTimestamp:function(E){if(this.Timestamp===E)return;this.Timestamp=
E;},AFU:function(E){if(this.AEG===E)return;this.AEG=E;},AF0:function(E){if(this.
AEL===E)return;this.AEL=E;},AF_:function(E){if(this.AGV===E)return;this.AGV=E;},
AFz:function(E){if(this.ACT===E)return;this.ACT=E;},_Init:function(aArg){this.__proto__=
C.Ax2;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"Device::SoftwareVersionInformation"};C.AvP={
Timestamp:0,ASl:0,ASm:0,AWa:0,AWb:0,AV$:0,ASk:0,OnSetTimestamp:function(E){if(this.
Timestamp===E)return;this.Timestamp=E;},AFR:function(E){if(this.ASl===E)return;this.
ASl=E;},AFS:function(E){if(this.ASm===E)return;this.ASm=E;},AGm:function(E){if(this.
AWa===E)return;this.AWa=E;},AGn:function(E){if(this.AWb===E)return;this.AWb=E;},
AGl:function(E){if(this.AV$===E)return;this.AV$=E;},AFQ:function(E){if(this.ASk===
E)return;this.ASk=E;},_Init:function(aArg){this.__proto__=C.AvP;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"Device::HardwareVersionInformation"};C.AqK={Undefined:0,BFp:1,BEx:2};C.AgP={Manual:
0,TransponderId:1,LAST:2};C.AnimalIdAutoGenerationMethodToString={BT:function(A9
){var Bdw=A9;var A2e=A.jV;switch(Bdw){case 0:A2e=A.aaR(A.acf.A6L);break;case 1:A2e=
A.aaR(A.acf.A62);break;default:throw new Error(A0J+Bdw.toFixed());}return A2e;},
_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.AnimalIdAutoGenerationMethodToString;
},_className:"Device::AnimalIdAutoGenerationMethodToString"};C.Hm={A6s:0,AEv:1,ADe:
2,AEH:3,ACf:4,AEJ:5,AEx:6,AEw:7,ACm:8,AG2:9,AEW:10,AEU:11,AC1:12,LAST:13};C.MonthToString={
BT:function(A9){var Bfi=A9;var XT=A.jV;switch(Bfi){case 1:XT=A.aaR(A.act.AEv);break;
case 2:XT=A.aaR(A.act.ADe);break;case 3:XT=A.aaR(A.act.AEH);break;case 4:XT=A.aaR(
A.act.ACf);break;case 5:XT=A.aaR(A.act.AEJ);break;case 6:XT=A.aaR(A.act.AEx);break;
case 7:XT=A.aaR(A.act.AEw);break;case 8:XT=A.aaR(A.act.ACm);break;case 9:XT=A.aaR(
A.act.AG2);break;case 10:XT=A.aaR(A.act.AEW);break;case 11:XT=A.aaR(A.act.AEU);break;
case 12:XT=A.aaR(A.act.AC1);break;default:throw new Error(A0K+Bfi.toFixed());}return XT;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.MonthToString;
},_className:"Device::MonthToString"};C.T3={FileName:A.jV,AxR:0,BU:0,EH:0,Abw:0,
AVG:false,E9:function(){this.EZ(0);this.Abw=2;this.FileName=A.jV;this.AxR=0;this.
AVG=false;this.BU=0;},EZ:function(E){if(this.EH===E)return;this.EH=E;A.abo([this
,this.SW,this.EZ],0);},SW:function(){return this.EH;},_Init:function(aArg){this.
__proto__=C.T3;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"Device::DataExportContext"};C.AWG={Init:
function(aArg){var B;A.zX([this,this.Bgw],[B=A._GetAutoObject(C.Device),B.A_p,B.
Bcy],0);this.Bgw(this);},Cj:function(){A._GetAutoObject(C.Device).Ast(this.toString(
));},Bgw:function(G){this.EX(A._GetAutoObject(C.Device).AHK);A.we(this,0);},_Init:
function(aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWG;this.
ZO(3);this.Init(aArg);},_className:"Device::WeightGainsLowClass"};C.AWF={Init:function(
aArg){var B;A.zX([this,this.Bgu],[B=A._GetAutoObject(C.Device),B.A_o,B.Bcx],0);this.
Bgu(this);},Cj:function(){A._GetAutoObject(C.Device).Ass(this.toString());},Bgu:
function(G){this.EX(A._GetAutoObject(C.Device).AHJ);A.we(this,0);},_Init:function(
aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWF;this.ZO(3);
this.Init(aArg);},_className:"Device::WeightGainsHighClass"};C.AWI={Init:function(
aArg){var B;A.zX([this,this.Bgy],[B=A._GetAutoObject(C.Device),B.A_s,B.BcB],0);this.
Bgy(this);},Cj:function(){A._GetAutoObject(C.Device).Asu(this.toString());},Bgy:
function(G){this.EX(A._GetAutoObject(C.Device).AHN);A.we(this,0);},_Init:function(
aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWI;this.ZO(3);
this.Init(aArg);},_className:"Device::WeightValuesBirthClass"};C.AWE={Init:function(
aArg){var B;A.zX([this,this.Bgs],[B=A._GetAutoObject(C.Device),B.A_n,B.Bcw],0);this.
Bgs(this);},Cj:function(){A._GetAutoObject(C.Device).Asr(this.toString());},Bgs:
function(G){this.EX(A._GetAutoObject(C.Device).AHI);A.we(this,0);},_Init:function(
aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=C.AWE;this.ZO(3);
this.Init(aArg);},_className:"Device::WeightGainsAverageClass"};C.ANe={Init:function(
aArg){var B;A.zX([this,this.BfP],[B=A._GetAutoObject(C.Device),B.A9s,B.Bb6],0);this.
BfP(this);},BfP:function(G){this.EX(A._GetAutoObject(C.Device).ACe);A.we(this,0);
},_Init:function(aArg){C.Int32ArrayWrapper._Init.call(this,aArg);this.__proto__=
C.ANe;this.ZO(3);this.Init(aArg);},_className:"Device::AnimalTypesWeightGainsClass"
};C.BF_={BGb:0,BF1:1,BES:2,BHz:3,Unknown:4};C.BEv={None:0,BGj:1,BGd:2,BF$:3,BGa:
4};C.BHt={A84:0,Manual:1,TransponderId:2,NaisId:3,LAST:4};C.TransponderLinkageIdChangeMethodToString={
BT:function(A9){var BhJ=A9;var ABP=A.jV;switch(BhJ){case 0:ABP=A.aaR(A.acf.A84);
break;case 1:ABP=A.aaR(A.acf.A6L);break;case 2:ABP=A.aaR(A.acf.A62);break;case 3:
ABP=A.aaR(A.acf.Bi$);break;default:throw new Error(Ay0+BhJ.toFixed());}return ABP;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.TransponderLinkageIdChangeMethodToString;
},_className:"Device::TransponderLinkageIdChangeMethodToString"};C.A$W={BgH:function(
AlB){var Kl=A.ab0(A.abV(AlB,15),0,10);var IH=A._GetAutoObject(C.Converter).Ti(Kl
);if(!!IH){if(IH===10){if((((AlB.length!==16)||!A._GetAutoObject(A.acj.VY).AWq(AlB
))||!!A._GetAutoObject(C.Converter).BaP(Kl))||!A._GetAutoObject(C.Converter).AWe(
Kl))return 0;else return Kl;}else return Kl;}else{IH=A._GetAutoObject(C.Converter
).Ti(A._GetAutoObject(C.Device).Qb);if(!!IH&&(IH===10)){if(!A._GetAutoObject(A.acj.
VY).AWq(AlB))return 0;if((AlB.length===14)||(AlB.length===12)){var A2d=A.ab0(A.abV(
AlB,AlB.length-2),0,10);var AKO=A._GetAutoObject(C.Converter).AWe(A2d);if((A2d>0
)&&!!AKO)return(A._GetAutoObject(C.Converter).AmU(IH)*1000000000000)+A2d;}}}return 0;
},BgG:function(JN){if(!((JN.length===8)||((JN.length===10)&&A._GetAutoObject(A.acj.
VY).AWq(JN))))return 0;var ABf=A._NewObject(A.Core.Bq,0);var A4W=false;var A41=A.
abW(JN,4,4);var Aud=A.wz(A41,0,10);if((Aud<2000)||(Aud>2100)){A41=A.abV(JN,4);Aud=
A.wz(A41,0,10);A4W=true;}if((Aud<2000)||(Aud>2100))return 0;ABf.Year=Aud;var ALz;
var AAl;if(A4W){ALz=A.abW(JN,4,2);AAl=A.wz(ALz,0,10);}else{ALz=A.abW(JN,2,2);AAl=
A.wz(ALz,0,10);}if((AAl<1)||(AAl>12))return 0;ABf.UH(AAl);var ALy;var AAk;if(A4W
){ALy=A.abW(JN,6,2);AAk=A.wz(ALy,0,10);}else{ALy=A.abV(JN,2);AAk=A.wz(ALy,0,10);
}if((AAk<1)||(AAk>ABf.ZC()))return 0;ABf.LA(AAk);return ABf.J4();},_Init:function(
aArg){this.__proto__=C.A$W;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::ParserClass"};
C.AkU={_Init:function(){C.A$W._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AnimalTableFieldsToString={BT:function(A9
){var AaF=A9;var M7=A.jV;switch(AaF){case 14:M7=A.aaR(A.acf.AfK);break;case 32:M7=
A.aaR(A.acf.Breed);break;case 4:M7=A.aaR(A.acf.Aev);break;case 28:M7=A.aaR(A.acf.
A6z);break;case 33:M7=A.aaR(A.acf.AgZ);break;case 23:M7=A.aaR(A.acf.KV);break;case
7:M7=A.aaR(A.acf.AfF);break;case 2:M7=A.aaR(A.acf.P);break;case 0:M7=A.aaR(A.acf.
GS);break;case 8:M7=A.aaR(A.acf.Alarm);break;case 9:M7=A.aaR(A.acf.ACM);break;case
38:M7=A.aaR(A.acf.BjA);break;case 11:M7=A.aaR(A.acf.Fever);break;case 29:M7=A.aaR(
A.acf.AR_);break;case 18:M7=A.aaR(A.acf.Nj);break;case 26:M7=A.aaR(A.acf.Ux);break;
case 22:M7=A.aaR(A.acf.AcV);break;case 1:M7=A.aaR(A.acf.GL);break;case 34:M7=A.aaR(
A.acf.Jr);break;case 6:case 25:case 27:case 10:case 37:case 12:case 17:case 5:case
3:case 35:case 36:case 15:case 16:case 24:case 31:case 20:case 30:case 21:case 19:
case 13:M7=A.jV;break;default:throw new Error(AtD+A9.toFixed());}return M7;},_Init:
function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.AnimalTableFieldsToString;
},_className:"Device::AnimalTableFieldsToString"};C.AEE={Bg:0,BG9:1,LAST:2};C.ListViewScopeToString={
BT:function(A9){var BBl=A9;var A3D=A.jV;switch(BBl){case 0:A3D=A.aaR(A.acf.Bg);break;
case 1:A3D=A.aaR(A.acf.Bqi);break;default:throw new Error(AJb+A9.toFixed());}return A3D;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.ListViewScopeToString;
},_className:"Device::ListViewScopeToString"};C.AHM={BH2:0,BH1:1,BH0:2,LAST:3};C.
WeightValuePrecisionToString={BT:function(A9){var BD5=A9;var AL$=A.jV;switch(BD5
){case 0:AL$=AJc+A.aaR(A.acf.AAz);break;case 1:AL$=A0L+A.aaR(A.acf.AiP);break;case
2:AL$=A0M+A.aaR(A.acf.AiP);break;default:throw new Error(A0N+A9.toFixed());}return AL$;
},_Init:function(aArg){C.EnumToString._Init.call(this,aArg);this.__proto__=C.WeightValuePrecisionToString;
},_className:"Device::WeightValuePrecisionToString"};C.AgU={BT:function(A9){var ALH=
A9;if(ALH===1)return A.aaR(A.acf.Bky);else return C.AnimalTypeToString.BT.call(this
,A9);},_Init:function(aArg){C.AnimalTypeToString._Init.call(this,aArg);this.__proto__=
C.AgU;},_className:"Device::AnimalTypeToStringHeifer"};C.WC={R6:0,BGf:1,LAST:2};
C.MassDeregistrationCriterionToString={BT:function(A9){var BBo=A9;var A3I=A.jV;switch(
BBo){case 0:A3I=A.aaR(A.acf.BlE);break;case 1:A3I=A.aaR(A.acf.ASU);break;default:
throw new Error(AH1+A9.toFixed());}return A3I;},_Init:function(aArg){C.EnumToString.
_Init.call(this,aArg);this.__proto__=C.MassDeregistrationCriterionToString;},_className:
"Device::MassDeregistrationCriterionToString"};C.UInt64PartialFilterCriterion={A4:
A.jV,ZA:0,OT:0,AbD:function(){var Av=A._NewObject(C.UInt64PartialFilterCriterion
,0);Av.Fc(this);return Av;},Fc:function(AI){C.FilterCriterion.Fc.call(this,AI);var
Av=(C.UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null);if(!!Av){this.A4=Av.
A4;this.ZA=Av.ZA;this.OT=Av.OT;}},Initialize:function(A5,Ed,A8,AtO,AJD,Qw){this.
EC=A5;this.Operator=Ed;this.A4=A8;this.YX=Qw;this.ZA=AtO;this.OT=AJD;return this;
},_Init:function(aArg){C.FilterCriterion._Init.call(this,aArg);this.__proto__=C.
UInt64PartialFilterCriterion;},_className:"Device::UInt64PartialFilterCriterion"
};C.BEX={Idle:0,BEQ:1,BGV:2,BHa:3,Error:4};C.AWp={AsB:0,As8:0,Aaf:0,AUx:function(
E){if(this.Aaf===E)return;this.Aaf=E;A.abo([this,this.BmM,this.AUx],0);},AUz:function(
E){if(this.As8===E)return;this.As8=E;A.abo([this,this.BmO,this.AUz],0);},AT$:function(
E){if(this.AsB===E)return;this.AsB=E;A.abo([this,this.Bmo,this.AT$],0);},BmM:function(
){return this.Aaf;},BmO:function(){return this.As8;},Bmo:function(){return this.
AsB;},_Init:function(aArg){this.__proto__=C.AWp;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"Device::UsbDevice"
};
C._Init=function(){C.Int32FilterCriterion.__proto__=C.FilterCriterion;C.StringFilterCriterion.
__proto__=C.FilterCriterion;C.Table.__proto__=C.ITable;C.Animal.__proto__=C.Row;
C.Rating.__proto__=C.Row;C.HelperClass.__proto__=C.Am2;C.BoolFilterCriterion.__proto__=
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
C.AV2.__proto__=C.Int32ArrayWrapper;C.AV1.__proto__=C.Int32ArrayWrapper;C.ANd.__proto__=
C.Int32ArrayWrapper;C.UInt64FilterCriterion.__proto__=C.FilterCriterion;C.BooleanToAssignedUnassignedString.
__proto__=C.EnumToString;C.CountryToString.__proto__=C.EnumToString;C.EaseOfDeliveryToString.
__proto__=C.EnumToString;C.WhereAboutsToString.__proto__=C.EnumToString;C.BreedToString.
__proto__=C.EnumToString;C.AnimalIdGenerationMethodToString.__proto__=C.EnumToString;
C.DirectionOfCountingToString.__proto__=C.EnumToString;C.Aex.__proto__=C.EnumToIcon;
C.Aec.__proto__=C.EnumToIcon;C.GermanStateToString.__proto__=C.EnumToString;C.EartagNrAssignmentModeToString.
__proto__=C.EnumToString;C.Nh.__proto__=C.EnumToCodeset;C.ReasonOfLeavingToString.
__proto__=C.EnumToString;C.AhO.__proto__=C.EnumToCodeset;C.K7.__proto__=C.EnumToCodeset;
C.CalfDeregistrations.__proto__=C.Row;C.DeviceComponentToString.__proto__=C.EnumToString;
C.Ag7.__proto__=C.EnumToCodeset;C.Ae_.__proto__=C.EnumToIcon;C.WhereAboutsFilterCriterion.
__proto__=C.FilterCriterion;C.TimespanDaysToString.__proto__=C.EnumToString;C.USBStateToString.
__proto__=C.EnumToString;C.AnimalIdAutoGenerationMethodToString.__proto__=C.EnumToString;
C.MonthToString.__proto__=C.EnumToString;C.AWG.__proto__=C.Int32ArrayWrapper;C.AWF.
__proto__=C.Int32ArrayWrapper;C.AWI.__proto__=C.Int32ArrayWrapper;C.AWE.__proto__=
C.Int32ArrayWrapper;C.ANe.__proto__=C.Int32ArrayWrapper;C.TransponderLinkageIdChangeMethodToString.
__proto__=C.EnumToString;C.AnimalTableFieldsToString.__proto__=C.EnumToString;C.
ListViewScopeToString.__proto__=C.EnumToString;C.WeightValuePrecisionToString.__proto__=
C.EnumToString;C.AgU.__proto__=C.AnimalTypeToString;C.MassDeregistrationCriterionToString.
__proto__=C.EnumToString;C.UInt64PartialFilterCriterion.__proto__=C.FilterCriterion;
};C._ReInit=function(){var B;if((B=C.Device._this))B._ReInit(),C.Device._ReInit.
call(B);if((B=C.Converter._this))B._ReInit(),C.Converter._ReInit.call(B);if((B=C.
Helper._this))B._ReInit(),C.Helper._ReInit.call(B);if((B=C.AkU._this))B._ReInit(
),C.AkU._ReInit.call(B);};C.DJ=function(D){var B;if((B=C.Device._this)&&(B._cycle
!=D))B._Done(C.Device._this=null);if((B=C.Converter._this)&&(B._cycle!=D))B._Done(
C.Converter._this=null);if((B=C.Helper._this)&&(B._cycle!=D))B._Done(C.Helper._this=
null);if((B=C.AkU._this)&&(B._cycle!=D))B._Done(C.AkU._this=null);};return C;})(
);

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
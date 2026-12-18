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
);if(index.acq)throw new Error("The unit file 'DeviceSimulation.js' included twice!"
);index.acq=(function(){var A=index;var C={};
var Cg="ERROR: access to null Bool data in column [";var BC="]";var E_="Access to inexistent column index: ";
var Ht=", or not enough indexes for store column. You can increase the \'data\' "+
"array size to hold this column.";var I6="Unsupported filter criterion class";var
IB="Operator not handled:";var Po="1,8";var Qr="INFO: Device.StartScan() called.";
var Qs="INFO: Device.StopScan() called.";var CK="V0.";var Fi=".";var LL="\n";var
Qt="Temp: ";var Kc="Battery: ";var Ot="%%";var Qu="Selected animal with row index";
var M1="1,256,2,2048,4096,8192,4,8,16,128,64,32,1024,262144,16384,131072,512";var
RE="1,2";var Vc="0,1,2";var Aan="3900,3950,4050";var Xq="4000,4050,4150";var IC=
"Read only";var Vd="Unknown data export type: ";var Aao="Unhandled Device::DataExportType: ";
var Ve="0,2,1";var Aap="650,150,700";var Xr="800,200,900";var Aaq="800,200,850";
var Aar="40000,4000,0";var Vf="32,7,34,18,23,14,22";var Xs="16384";var Pp="1,1024";
var Aas="Simulate Scan";var Ou="text/csv";var RF="hit-geburt-%d-%m-%Y_%H-%M.csv";
var Xt="animals-%d-%m-%Y_%H-%M.csv";var Xu="zugang-%d-%m-%Y_%H-%M.csv";var Vg="abgang-%d-%m-%Y_%H-%M.csv";
var Xv="lieferschein-%d-%m-%Y_%H-%M.xml";var Aat="ERROR: Cannot start transaction";
var Xw="Nested transactions are not allowed.";var Xx="Transaction not opened.";var
Ts="Wrong transaction ID.";var RG="Unhandled TableId:";var Tt="Maximum number of rows reached.";
var Aau="Animal row not found in DeviceSimulation::AnimalTableData. NaisId";var Tu=
"10";var Aav="20";var AfW="30";var Aaw="31";var Xy="32";var Aax="Severe: filter set when inserting row into table: ";
var Qv="Warning: DeviceSimulation::TableData not in transaction";var Aif="ERROR: Row not found with index [";
var KN="] while Rows Count = ";var Ac_="ERROR: trying to access an inexistent row with Index=";
var LM="Invalid Device::SyncState";var Aig="Forwarding to home screen after 500 milliseconds ...";
var AoH="Forwarding to home screen canceled...";var NH=[0,58,240,208];var Xz="VitalControl\nstarting up \u2026";
var AoI="BNR15;LOM;GEB_DATR;RASSE;GESCHL_R;GEB_VERL;VERBLEIB;MEHRLADR;LOM_MUT\n";
var Aay="%d.%m.%Y";var AfX="1";var Ac$="2";var Tv="Unknown gender: ";var AoJ="M";
var AoK="F";var AoL="?";var AoM="%Y-%m-%d";var AfY="LOM;ZUGA_DAT;Geburtsdatum;Geschlecht;Nutzung;Rasse;BNR15\n";
var Aly="LOM;ABGA_DAT;Geburtsdatum;Geschlecht;Nutzung;Rasse;BNR15\n";var AoN="      <tier nr=\"";
var Aih="\">\n";var NI="        <kz_upd>J</kz_upd>\n";var Pq="        <om_landtext>";
var AoO="</om_landtext>\n";var RH="        <om>";var Alz="</om>\n";var AoP="      </tier>\n";
var AoQ="<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<erf_daten bnr=\"";var AfZ=
"  <kz_upd>J</kz_upd>\n";var AoR="  <transport_grund>L</transport_grund>\n";var Aaz=
"  <ersteller_art>\n";var Af0="    <kz_upd>J</kz_upd>\n";var HC="    <arten>\n";
var Af1="      <art art_nr=\"1\">\n";var AlA="        LW\n";var RI="        <kz_selected>J</kz_selected>\n";
var Aii="      </art>\n";var Aij="    </arten>\n";var AlB="  </ersteller_art>\n";
var Aik="  <layout_art>\n";var AlC="        BOS\n";var Af2="  </layout_art>\n";var
AoS="  <kz_pauschal>J</kz_pauschal>\n";var AoT="  <lieferdatum>";var AoU="</lieferdatum>\n";
var AlD="  <kz_verpfl>N</kz_verpfl>\n";var AoV="  <kz_datenschutz>N</kz_datenschutz>\n";
var NJ="  <tierliste bnr=\"";var AoW="    <tiere>\n";var AyF="    </tiere>\n  </tierliste>\n</erf_daten>\n";
C.Table={GQ:null,Init:function(aArg){var K=this.K;A.zV([this,this.AkJ],K.GQ,0);},
CH:function(Ad,A5){var K=this.K;return K.GQ.CH(Ad,A5);},Wh:function(Ad,A5){var K=
this.K;return K.GQ.Wh(Ad,A5);},H9:function(Ad,A5){var K=this.K;return K.GQ.H9(Ad
,A5);},OnSetId:function(E){var K=this.K;if(this.Id===E)return;this.Id=E;K.GQ.OnSetId(
E);},B8:function(){var K=this.K;return K.GQ.B8();},Bk:function(E){var K=this.K;A.
Device.ITable.Bk.call(this,E);K.GQ.Bk(E);},Wi:function(Ad,A5){var K=this.K;return K.
GQ.Wi(Ad,A5);},SI:function(Ad,A5){var K=this.K;return K.GQ.SI(Ad,A5);},OT:function(
){var K=this.K;return K.GQ.OT();},OV:function(Apq){var K=this.K;return K.GQ.OV(Apq
);},YX:function(){var K=this.K;return K.GQ.YX();},Z3:function(Ad,A5,C3){var K=this.
K;return K.GQ.Z3(Ad,A5,C3);},Hq:function(Ad,A5,C3){var K=this.K;return K.GQ.Hq(Ad
,A5,C3);},Z2:function(Ad,A5,C3){var K=this.K;return K.GQ.Z2(Ad,A5,C3);},Oo:function(
Ad,A5,C3){var K=this.K;return K.GQ.Oo(Ad,A5,C3);},Z1:function(Ad,A5,C3){var K=this.
K;return K.GQ.Z1(Ad,A5,C3);},L9:function(aColumn,A8){var K=this.K;return K.GQ.L9(
aColumn,A8);},K2:function(Ad,A5){var K=this.K;return K.GQ.K2(Ad,A5);},UW:function(
Ad,A5,C3){var K=this.K;return K.GQ.UW(Ad,A5,C3);},AeM:function(aColumn,A8){var K=
this.K;return K.GQ.AeM(aColumn,A8);},E9:function(){var K=this.K;return K.GQ.E9();
},Aj7:function(aColumn,A8){var K=this.K;return K.GQ.Aj7(aColumn,A8);},AeF:function(
aColumn,A8){var K=this.K;return K.GQ.AeF(aColumn,A8);},HO:function(){var K=this.
K;return K.GQ.HO();},AbQ:function(){var K=this.K;return K.GQ.AbQ();},Q2:function(
){var K=this.K;return K.GQ.Q2();},_Init:function(aArg){var K=this.K;C.GQ._Init.call(
K.GQ={I:this},0);K.__proto__=C.Table;K.Init.call(this,aArg);A.h7++;},_Done:function(
){var K=this.K;K.__proto__=null;K.GQ._Done();A.h7--;},_ReInit:function(){var K=this.
K;K.GQ._ReInit();},_Mark:function(D){var B;if((B=this.GQ)._cycle!=D)B._Mark(B._cycle=
D);},_variants:function(){return this;},_className:"DeviceSimulation::Table"};C.
AG3={TC:A.abi(42,null,null),CH:function(aColumn){var B;this.AaL(aColumn);var Ar=(
C.AEt.isPrototypeOf(B=this.TC.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;return 0;
},Wh:function(aColumn){var B;this.AaL(aColumn);var Ar=(C.String.isPrototypeOf(B=
this.TC.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;return A.jV;},H9:function(aColumn
){var B;this.AaL(aColumn);var Ar=(C.ACy.isPrototypeOf(B=this.TC.Get(aColumn))?B:
null);if(!!Ar)return Ar.A4;else A.ab5("%s",(Cg+aColumn.toFixed())+BC);return false;
},Hq:function(aColumn,A8){this.AaL(aColumn);var Ar=A._NewObject(C.AEt,0);Ar.A4=A8;
this.TC.Set(aColumn,Ar);return true;},Z1:function(aColumn,A8){this.AaL(aColumn);
var Ar=A._NewObject(C.String,0);Ar.A4=A8;this.TC.Set(aColumn,Ar);return true;},Oo:
function(aColumn,A8){this.AaL(aColumn);var Ar=A._NewObject(C.ACy,0);Ar.A4=A8;this.
TC.Set(aColumn,Ar);return true;},AaL:function(aColumn){if((aColumn<0)||(aColumn>=
42))throw new Error((E_+aColumn.toFixed())+Ht);},Bk1:function(AI){if(!!(A.Device.
Int32FilterCriterion.isPrototypeOf(AI)?AI:null))return this.AKp(this.CH(AI.EC),AI.
Operator,(A.Device.Int32FilterCriterion.isPrototypeOf(AI)?AI:null).A4);else if(!
!(A.Device.UInt32FilterCriterion.isPrototypeOf(AI)?AI:null))return this.Bz2(this.
SI(AI.EC),AI.Operator,(A.Device.UInt32FilterCriterion.isPrototypeOf(AI)?AI:null).
A4);else if(!!(A.Device.StringFilterCriterion.isPrototypeOf(AI)?AI:null))return this.
Bz1(this.Wh(AI.EC),AI.Operator,(A.Device.StringFilterCriterion.isPrototypeOf(AI)?
AI:null).A4);else if(!!(A.Device.BoolFilterCriterion.isPrototypeOf(AI)?AI:null))
return this.Bz0(this.H9(AI.EC),AI.Operator,(A.Device.BoolFilterCriterion.isPrototypeOf(
AI)?AI:null).A4);else if(!!(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(AI)?
AI:null))return this.AKp(this.CH(AI.EC),AI.Operator,(A.Device.AnimalTypeFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);else if(!!(A.Device.GenderFilterCriterion.isPrototypeOf(
AI)?AI:null))return this.AKp(this.CH(AI.EC),AI.Operator,(A.Device.GenderFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);else if(!!(A.Device.AssessmentFilterCriterion.isPrototypeOf(
AI)?AI:null))return this.Bz5(this.Wi(AI.EC),AI.Operator,(((B=(A.Device.AssessmentFilterCriterion.
isPrototypeOf(AI)?AI:null).A4)<0)?B+0x100000000:B)&0xFF);else if(!!(A.Device.UInt64FilterCriterion.
isPrototypeOf(AI)?AI:null))return this.Bz3(this.K2(AI.EC),AI.Operator,(A.Device.
UInt64FilterCriterion.isPrototypeOf(AI)?AI:null).A4);else if(!!(A.Device.UInt64PartialFilterCriterion.
isPrototypeOf(AI)?AI:null))return this.Bz4(this.K2(AI.EC),AI.Operator,(A.Device.
UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null).A4,(A.Device.UInt64PartialFilterCriterion.
isPrototypeOf(AI)?AI:null).ZD&0xFF,(A.Device.UInt64PartialFilterCriterion.isPrototypeOf(
AI)?AI:null).OW&0xFF);else if(!!(A.Device.WhereAboutsFilterCriterion.isPrototypeOf(
AI)?AI:null))return this.AKp(this.CH(AI.EC),AI.Operator,(A.Device.WhereAboutsFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);else throw new Error(I6);},AKp:function(Fx,Ed,GE){
switch(Ed){case 0:return Fx===GE;case 2:return Fx>GE;case 3:return Fx<GE;case 4:
return Fx.toFixed().indexOf(GE.toFixed(),0)>=0;case 5:return Fx!==GE;default:throw new
Error(IB+Ed.toFixed());}},Bz1:function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;
case 2:return Fx>GE;case 3:return Fx<GE;case 4:{A.ab5("%s%e%s%i",Fx,Ed,GE,Fx.indexOf(
GE,0));return Fx.indexOf(GE,0)>=0;}case 5:return Fx!==GE;default:throw new Error(
IB+Ed.toFixed());}},Bz0:function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;case
2:case 3:case 4:return false;case 5:return Fx!==GE;default:throw new Error(IB+Ed.
toFixed());}},Wi:function(aColumn){var B;this.AaL(aColumn);var Ar=(C.AHF.isPrototypeOf(
B=this.TC.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;return 0;},Z3:function(aColumn
,A8){this.AaL(aColumn);var Ar=A._NewObject(C.AHF,0);Ar.A4=A8;this.TC.Set(aColumn
,Ar);return true;},Bz5:function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;case 2:
return Fx>GE;case 3:return Fx<GE;case 4:return Fx.toFixed().indexOf(GE.toFixed()
,0)>=0;case 5:return Fx!==GE;default:throw new Error(IB+Ed.toFixed());}},SI:function(
aColumn){var B;this.AaL(aColumn);var Ar=(C.AHD.isPrototypeOf(B=this.TC.Get(aColumn
))?B:null);if(!!Ar)return Ar.A4;return 0;},Z2:function(aColumn,A8){this.AaL(aColumn
);var Ar=A._NewObject(C.AHD,0);Ar.A4=A8;this.TC.Set(aColumn,Ar);return true;},Bz2:
function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;case 2:return Fx>GE;case 3:return Fx<
GE;case 4:return Fx.toFixed().indexOf(GE.toFixed(),0)>=0;case 5:return Fx!==GE;default:
throw new Error(IB+Ed.toFixed());}},K2:function(aColumn){var B;this.AaL(aColumn);
var Ar=(C.AHE.isPrototypeOf(B=this.TC.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;
return 0;},UW:function(aColumn,A8){this.AaL(aColumn);var Ar=A._NewObject(C.AHE,0
);Ar.A4=A8;this.TC.Set(aColumn,Ar);return true;},Bz3:function(Fx,Ed,GE){switch(Ed
){case 0:return Fx===GE;case 2:return Fx>GE;case 3:return Fx<GE;case 4:return Fx.
toFixed().indexOf(GE.toFixed(),0)>=0;case 5:return Fx!==GE;default:throw new Error(
IB+Ed.toFixed());}},Bz4:function(Fx,Ed,GE,At3,AJL){var ALG=Fx.toFixed();ALG=A.ab2(
A.abV(ALG,ALG.length-At3),AJL);Fx=Math.trunc(Fx/A._GetAutoObject(A.Device.Helper
).Aqs(At3))%A._GetAutoObject(A.Device.Helper).Aqs(AJL);var AL9=A.ab0(GE,0,10);switch(
Ed){case 0:return Fx===AL9;case 2:return Fx>AL9;case 3:return Fx<AL9;case 4:return ALG.
indexOf(GE,0)>=0;case 5:return Fx!==AL9;default:throw new Error(IB+Ed.toFixed());
}},_Init:function(aArg){(this.TC=[]).__proto__=C.AG3.TC;this.__proto__=C.AG3;A.h7++;
},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;A.aa6(this.TC,D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"DeviceSimulation::RowData"};C.WR={_Init:function(
aArg){this.__proto__=C.WR;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;}
,_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceSimulation::NativeType"
};C.AEt={A4:0,_Init:function(aArg){C.WR._Init.call(this,aArg);this.__proto__=C.AEt;
},_className:"DeviceSimulation::Int32"};C.String={A4:A.jV,_Init:function(aArg){C.
WR._Init.call(this,aArg);this.__proto__=C.String;},_className:"DeviceSimulation::String"
};C.ACy={A4:false,_Init:function(aArg){C.WR._Init.call(this,aArg);this.__proto__=
C.ACy;},_className:"DeviceSimulation::Bool"};C.DeviceClass={AuX:null,Ajo:null,Abb:
null,CS:function(){var K=this.K;K.Bax.call(this,this);},Init:function(aArg){var K=
this.K;var B;this.ZG(3);A.zX([this,K.Bhu],[B=K.AuX,B.A_g,B.AUp],0);this.UpdateAutoActions(
Po);K.Bax.call(this,this);this.As6(this);this.As7(this);this.ResetActiveActions(
this);this.ResetAutoActions(this);this.As4(this);this.ResetNoNaisIdListActions(this
);this.ResetNoTransponderListActions(this);this.ResetYoungNoTransponderListActions(
this);var languageMin=0;var languageMax=28;var languageValue=-1;{if(typeof ewLanguage===
'number'&&Number.isInteger(ewLanguage)&&ewLanguage>=languageMin&&ewLanguage<languageMax
){languageValue=ewLanguage;}}if(languageValue>=0)this.An4(languageValue);A.pe([this
,K.AUS],this);},ZG:function(E){this.UpdateActiveScreen(E);},Aw4:function(E){this.
UpdateBatteryChargeState(E);},AFD:function(E){this.UpdateChargeActive(E);},AsG:function(
E){this.UpdateScanState(E);},Axt:function(E){this.UpdateMeasureState(E);},AxH:function(
E){this.UpdateTempValue(E);},An4:function(E){this.UpdateLanguage(E);},AxI:function(
E){this.UpdateTemperatureUnit(E);},AFB:function(E){this.UpdateBrightness(E);},AF8:
function(E){this.UpdateMonitoring(E);},Ayh:function(){var B;if(A._GetAutoObject(
C.UX).Ayb){this.UpdateMeasureState(1);A._GetAutoObject(A.Device.Helper).ALM(this
);}},Ah9:function(){var B;A._GetAutoObject(A.Device.Helper).Te.Aoo(this);this.UpdateMeasureState(
0);},Ah6:function(){var K=this.K;A.ab5("%s",Qr);this.UpdateScanState(1);A.pe([this
,K.Bhu],this);},Aop:function(){var K=this.K;var B;A.ab5("%s",Qs);K.Ajo.Aoo(this);
this.UpdateScanState(0);},SetSystemTime:function(Aiv){},Aya:function(){A.Device.
DeviceClass.BbV.call(this);this.ZG(1);},AG0:function(){A.Device.DeviceClass.BbT.
call(this);this.ZG(2);},Dr:function(E){this.UpdateOverlayMenu(E);},AxP:function(
E){this.UpdateUnderTemp(E);},Acv:function(E){this.UpdateSyncState(E);},ADG:function(
){var aString;aString=((((((((((CK+A.abz(0,9).toFixed())+Fi)+A.abz(0,9).toFixed(
))+LL)+Qt)+A.abz(30,90).toFixed())+A.aaR(A.acf.AHr))+LL)+Kc)+A.abz(1,100).toFixed(
))+Ot;return aString;},PopupStateChanged:function(IF,Ae){var AgM=A._NewObject(C.
PopupContext,0);AgM.Id=IF;AgM.EH=Ae;this.Aod.Trigger(AgM,false);},AGx:function(E
){this.UpdateVibrationOnKeypressEnabled(E);},Afv:function(E){this.UpdateVibrationOn(
E);},AxD:function(E){this.UpdateRatingMode(E);},Afk:function(E){this.UpdateFlashLightOn(
E);},UP:function(E){this.UpdateTopLightOn(E);},W1:function(E){this.UpdateRGBTopLight(
E);},Aw2:function(E){this.UpdateAutoRegistrationMode(E);},AsH:function(E){this.UpdateScanTransponder(
E.Id,E.TransponderType,E.TransponderProtocol);},O6:function(E){this.UpdateDigitsID(
E);},Qd:function(E){this.UpdateOffsetID(E);},AGB:function(E){this.UpdateWeightValue(
E);},Axq:function(E){this.UpdateMassUnit(E);},Asj:function(E){A.Device.DeviceClass.
BbP.call(this,E);this.UpdateActiveActions(E);},Ask:function(E){A.Device.DeviceClass.
BbQ.call(this,E);this.UpdateActiveActionsOrder(E);},AkQ:function(E){A.Device.DeviceClass.
BbR.call(this,E);this.UpdateAutoActions(E);},AHn:function(){var K=this.K;this.UpdateMeasureState(
1);K.BDw.call(this,this);},Atk:function(){var K=this.K;var B;K.Abb.Aoo(this);this.
UpdateMeasureState(0);},EF:function(E){this.UpdateAnimalType(E);},AxQ:function(E
){this.UpdateWeightRecordingMode(E);},AGb:function(E){this.UpdatePredictedTempValue(
E);},Tb:function(Mm){A.ab5("%s%i",Qu,Mm);},AFH:function(E){this.UpdateDemoMode(E
);},AFq:function(E){this.UpdateAgeRegistration(E);},AxR:function(E){this.UpdateWeightRecordingScope(
E);},J7:function(E){this.UpdateGender(E);},Asw:function(E){this.UpdateIDLastUsedMale(
E);},Asv:function(E){this.UpdateIDLastUsedFemale(E);},ZH:function(E){this.UpdateAnimalListContent(
E);},AFs:function(E){this.UpdateAlarmListAction(E);},AFK:function(E){this.UpdateFlashLightInMeasureState(
E);},Aff:function(E){this.UpdateAnimalInfoContent(E);},AGA:function(E){this.UpdateWatchListAction(
E);},AFM:function(E){this.UpdateFreshCowListAction(E);},ResetActiveActions:function(
G){this.Asj(15359);this.Ask(M1);},ResetAutoActions:function(G){this.AkQ(RE);},Aw0:
function(E){this.UpdateAnimalTypesString(E);},AsK:function(E){this.UpdateTemperaturesHighString(
E);},AsL:function(E){this.UpdateTemperaturesLowString(E);},As6:function(G){this.
Aw0(Vc);this.AsL(Aan);this.AsK(Xq);this.AxP(3800);},Axk:function(E){this.UpdateFreshCowsHideMeasured(
E);},AsC:function(E){this.UpdateNaisIdLastUsedMale(E);},AsB:function(E){this.UpdateNaisIdLastUsedFemale(
E);},Axx:function(E){this.UpdateNaisIdIncrementMale(E);},Axw:function(E){this.UpdateNaisIdIncrementFemale(
E);},UpdateFirmware:function(){A.Device.DeviceClass.BbW.call(this);A._GetAutoObject(
A.kR.A7).Cc(53);},AnY:function(E){this.UpdateBootloaderMessage(E);},AFn:function(
E){this.UpdateActionListAction(E);},AwY:function(E){this.UpdateActionListHideMeasured(
E);},UJ:function(E){this.UpdateAnimalIdGenerationMethod(E);},Axc:function(E){this.
UpdateDirectionOfCountingFemale(E);},Axd:function(E){this.UpdateDirectionOfCountingMale(
E);},Axe:function(E){this.UpdateDirectionOfCountingUnisex(E);},Asx:function(E){this.
UpdateIDLastUsedUnisex(E);},AsD:function(E){this.UpdateNaisIdLastUsedUnisex(E);}
,Axy:function(E){this.UpdateNaisIdIncrementUnisex(E);},AkS:function(E){this.UpdateEartagNrAssignmentMode(
E);},Og:function(E){this.UpdateBreed(E);},AF6:function(E){throw new Error(IC);},
AF0:function(E){throw new Error(IC);},AGv:function(E){throw new Error(IC);},AFx:
function(E){throw new Error(IC);},AFI:function(E){this.UpdateDryCowListAction(E);
},AKm:function(A1S){var QS;switch(A1S){case 15:QS=false;break;default:QS=true;}return QS;
},AFv:function(E){this.UpdateBirthListView(E);},AGw:function(E){this.UpdateTransferProgress(
E);},AsM:function(E){this.UpdateTransferTarget(E);},Atj:function(){var B;A.pe([B=
A._GetAutoObject(C.Xa),B.Bhy],this);},AxC:function(E){this.UpdatePremisesID(E);}
,Axv:function(E){this.UpdateMotherSelectionDriedOffFilter(E);},AFN:function(E){this.
UpdateFreshCowSpan(E);},AxO:function(E){this.UpdateUSBDevice(E.Aai,E.Att,E.AsY);
},Ayg:function(){var K=this.K;var B;var AKr=A._NewObject(C.A6W,0);this.EI.FileName=
K.Bkl.call(this,this.EI.AbB);switch(this.EI.AbB){case 1:AKr.BAc((C.Sx.isPrototypeOf(
B=this.EI)?B:null));break;case 2:AKr.Bz_((C.Sx.isPrototypeOf(B=this.EI)?B:null));
break;case 3:AKr.BAf((C.Sx.isPrototypeOf(B=this.EI)?B:null));break;case 4:AKr.BAd((
C.Sx.isPrototypeOf(B=this.EI)?B:null));break;case 5:{var BEi=A._NewObject(C.Bbi,
0);BEi.BAa((C.Sx.isPrototypeOf(B=this.EI)?B:null));}break;default:throw new Error(
Vd+this.EI.AbB.toFixed());}},ArX:function(){return true;},Arg:function(){var K=this.
K;switch(this.EI.AbB){case 1:A._GetAutoObject(A.Device.Device).AV(72,true,A.jV,0
,[this,K.AA8]);break;case 2:A._GetAutoObject(A.Device.Device).AV(90,true,A.jV,0,[
this,K.AA8]);break;case 3:A._GetAutoObject(A.Device.Device).AV(99,true,A.jV,0,[this
,K.AA8]);break;case 4:A._GetAutoObject(A.Device.Device).AV(119,true,A.jV,0,[this
,K.AA8]);break;case 5:A._GetAutoObject(A.Device.Device).AV(122,true,A.jV,0,[this
,K.AA8]);break;default:throw new Error(Aao+this.EI.AbB.toFixed());}},AGi:function(
E){throw new Error(IC);},AwZ:function(E){this.UpdateAnimalIdAutoGenerationMethod(
E);},AGk:function(E){this.UpdateShutdownTimer(E);},As7:function(G){this.Aw1(Ve);
this.AsQ(Aap);this.AsP(Xr);this.AsO(Aaq);this.AsR(Aar);},AsP:function(E){this.UpdateWeightGainsHighString(
E);},AsQ:function(E){this.UpdateWeightGainsLowString(E);},Aw1:function(E){this.UpdateAnimalTypesWeightGainsString(
E);},AsO:function(E){this.UpdateWeightGainsAverageString(E);},AsR:function(E){this.
UpdateWeightValueBirthString(E);},Axf:function(E){this.UpdateEvaluationAnimalType(
E);},AxG:function(E){this.UpdateStartScreen(E);},AEx:function(){return 1;},AEy:function(
){return 1;},AF5:function(E){this.UpdateMaximumAgeNewOnFarm(E);},AxM:function(E){
this.UpdateTransponderAssignmentIdChangeMethod(E);},NB:function(E){this.UpdateWhereAbouts(
E);},Asm:function(E){this.UpdateActiveMassRecordingFields(E);},Asn:function(E){this.
UpdateActiveMassRecordingFieldsOrder(E);},As4:function(G){this.Asm(A.jV);this.Asn(
Vf);},AF3:function(E){this.UpdateMassRecordingDateOfBirthMandatory(E);},Yg:function(
){A._GetAutoObject(C.Xa).Aw3(true);return true;},Aq3:function(){var B;A._GetAutoObject(
C.Xa).Aq3(this);return true;},Aq2:function(){var B;A.pe([B=A._GetAutoObject(C.Xa
),B.Aq2],this);return true;},Aq4:function(){var B;A.pe([B=A._GetAutoObject(C.Xa)
,B.BiC],this);return true;},Axs:function(E){this.UpdateMaxWeightValuePrecision(E
);},Axz:function(E){this.UpdateNoNaisIdListActions(E);},ResetNoNaisIdListActions:
function(G){this.Axz(Xs);},AxA:function(E){this.UpdateNoTransponderListActions(E
);},ResetNoTransponderListActions:function(G){this.AxA(Pp);},AxT:function(E){this.
UpdateYoungNoTransponderListActions(E);},ResetYoungNoTransponderListActions:function(
G){this.AxT(Pp);},AxN:function(E){this.UpdateTransponderUnlinkIdChangeMethod(E);
},Arc:function(Fw,Apf,AJU){this.EI.E9();this.EI.BK=Fw;this.EI.AbB=Apf;this.EI.AVM=
AJU;this.EI.EQ(1);},AFw:function(E){this.UpdateBirthRegistrationsListResetOnExport(
E);},AGc:function(E){this.UpdatePurchasedListResetOnExport(E);},Aw9:function(E){
this.UpdateCountry(E);},O7:function(E){this.UpdateIsRegistrationNoticePending(E);
},As_:function(){this.EI.EQ(2);this.Ayg();},BDg:function(G){switch(this.Iq){case
34:case 35:case 32:case 45:case 49:case 55:case 80:{this.UpdateScanTransponder(12310020
,1,0);this.UpdateScanState(2);}break;case 15:break;default:this.UpdateScanState(
4);}},Bhu:function(G){var K=this.K;var B;if((this.ScanState===1)&&K.AuX.AHi)K.Ajo.
Aom(this);A.ab5("%s",Aas);},BDw:function(G){var K=this.K;var B;if((this.MeasureState===
1)&&K.AuX.Ayb)K.Abb.Aom(this);},BEd:function(G){this.UpdateMeasureState(3);},AUS:
function(G){var K=this.K;var B;A.zX([B=A._GetAutoObject(A.Device.Helper),B.ALM],[
B=K.AuX,B.A_h,B.AUq],0);this.Sj.AFG(A._GetAutoObject(A.Device.Helper).A7Y(8));this.
SX.AFG(A._GetAutoObject(A.Device.Helper).A7Y(8));},Bax:function(G){var AAe=A._NewObject(
A.Device.Ayf,0);AAe.OnSetTimestamp(0);AAe.AF1(1);AAe.AF7(0);AAe.AGf(0);this.SX=AAe;
var AzJ=A._NewObject(A.Device.Ayf,0);AzJ.OnSetTimestamp(0);AzJ.AF1(1);AzJ.AF7(0);
AzJ.AGf(6);this.Sj=AzJ;var Aml=A._NewObject(A.Device.Av5,0);Aml.AFY(1);Aml.AFZ(0
);Aml.AFX(0);Aml.AGt(1);Aml.AGu(0);Aml.AGs(0);Aml.OnSetTimestamp(0);this.Rh=Aml;
var AmN=A._NewObject(A.Device.Av5,0);AmN.AFY(1);AmN.AFZ(0);AmN.AFX(0);AmN.AGt(1);
AmN.AGu(0);AmN.AGs(0);AmN.OnSetTimestamp(0);this.Tk=AmN;this.Ah5=A.aaR(A.acf.Unknown
);},AA8:function(G){var K=this.K;var B;var At=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!At)return;if(At.PopupState===7){K.BAz.call(this,this.EI.FileName,
Ou,(C.Sx.isPrototypeOf(B=this.EI)?B:null).Anf);this.EI.E9();}else if(At.PopupState===
8)this.EI.E9();},Bkl:function(Apf){var Auo=A.jV;var Ac=A._NewObject(A.Core.Bp,0);
Ac.Initialize(A._GetAutoObject(A.Device.Helper).Dq());switch(Apf){case 1:Auo=Ac.
Format(RF);break;case 2:Auo=Ac.Format(Xt);break;case 3:Auo=Ac.Format(Xu);break;case
4:Auo=Ac.Format(Vg);break;case 5:Auo=Ac.Format(Xv);break;default:throw new Error(
Vd+Apf.toFixed());}return Auo;},BAz:function(aFilename,aMimeType,aContent){{var bb=
new Blob([aContent],{type:aMimeType});var a=document.createElement('a');a.download=
aFilename;a.href=window.URL.createObjectURL(bb);a.click();}},_Init:function(aArg
){var K=this.K;A.acl.Gp._Init.call(K.Ajo={I:this},0);A.acl.Gp._Init.call(K.Abb={
I:this},0);K.__proto__=C.DeviceClass;this.Aw4(100);this.An4(1);this.Asw(200);this.
Asv(100);this.AsC(276000912345678);this.AsB(276000923456789);this.Asx(500);this.
AsD(276000901234567);this.Og(1);K.Ajo.HS(1);K.Ajo.Fu(1000);K.Abb.W2(0);K.Abb.HS(
1);K.Abb.Fu(750);K.Abb.B5=50000;this.EI=A._NewObject(C.Sx,0);K.Ajo.SZ=[this,K.BDg
];K.AuX=A._GetAutoObject(C.UX);K.Abb.SZ=[this,K.BEd];K.Abb.Q=[this,this.AFk,this.
AJB];K.Init.call(this,aArg);A.h7++;},_Done:function(){var K=this.K;K.__proto__=null;
K.Ajo._Done();K.Abb._Done();A.h7--;},_ReInit:function(){var K=this.K;K.Ajo._ReInit(
);K.Abb._ReInit();K.CS.call(this);},_Mark:function(D){var B;if((B=this.AuX)&&(B.
_cycle!=D))B._Mark(B._cycle=D);if((B=this.Ajo)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Abb)._cycle!=D)B._Mark(B._cycle=D);},_variants:function(){return A.aco.DeviceClass.
_variants();},_className:"DeviceSimulation::DeviceClass"};C.AHF={A4:0,_Init:function(
aArg){C.WR._Init.call(this,aArg);this.__proto__=C.AHF;},_className:"DeviceSimulation::UInt8"
};C.AHD={A4:0,_Init:function(aArg){C.WR._Init.call(this,aArg);this.__proto__=C.AHD;
},_className:"DeviceSimulation::UInt32"};C.HelperClass={A5r:0,AGl:function(E){var
K=this.K;K.A5r=K.A5r+(E-this.Dq());A.Device.HelperClass.BbS.call(this,E);},Dq:function(
){var K=this.K;return A.Device.HelperClass.BbO.call(this)+K.A5r;},_Init:function(
aArg){var K=this.K;K.__proto__=C.HelperClass;A.h7++;},_Done:function(){var K=this.
K;K.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){},_variants:function(
){return this;},_className:"DeviceSimulation::HelperClass"};C.BaD={Ayb:true,AHi:
false,AUp:function(E){if(this.AHi===E)return;this.AHi=E;A.abo([this,this.A_g,this.
AUp],0);},A_g:function(){return this.AHi;},AUq:function(E){if(this.Ayb===E)return;
this.Ayb=E;A.abo([this,this.A_h,this.AUq],0);},A_h:function(){return this.Ayb;},
_Init:function(aArg){this.__proto__=C.BaD;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceSimulation::SimulationConfigClass"
};C.UX={_Init:function(){C.BaD._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return A.aco.UX._variants();},_this:null};C.PopupContext={EH:1,Id:0,_Init:
function(aArg){this.__proto__=C.PopupContext;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceSimulation::PopupContext"
};C.Rating={Cj:function(AH){var HI=A.Device.Rating.BbU.call(this,AH);if(HI){var RR=
A._GetAutoObject(A.Device.Device).Am;var Ad=A._GetAutoObject(A.Device.Device).Am.
L9(0,this.AnimalId);if(Ad!==-1){var Jy=RR.OT();if(Jy<=0)A.ab5("%s",Aat);else{var
Cz=A._NewObject(A.Device.Animal,0);Cz.EP(Ad,RR);if((this.Temperature>0)&&(Cz.TimestampLastTemperature<
this.Timestamp)){RR.Bav(Ad,5,this.Temperature);RR.Alf(Ad,17,this.RatingTemperature
);RR.AcL(Ad,30,this.Timestamp);}if(this.BodyWeight>0){if(Cz.TimestampLastWeighing<=
this.Timestamp){RR.AVw(Ad,18,this.BodyWeight);RR.AcL(Ad,19,this.Timestamp);}if(!
Cz.TimestampFirstWeighing||(Cz.TimestampFirstWeighing>=this.Timestamp)){RR.AVw(Ad
,23,this.BodyWeight);RR.AcL(Ad,24,this.Timestamp);RR.Hq(Ad,25,this.Id);}}if(A._GetAutoObject(
A.Device.Helper).AGU(this)){var L6=A._GetAutoObject(A.Device.Helper).ADK(this);RR.
Alf(Ad,13,L6);RR.AcL(Ad,31,this.Timestamp);}RR.OV(Jy);}}}return HI;},_Init:function(
aArg){var K=this.K;K.__proto__=C.Rating;A.h7++;},_Done:function(){var K=this.K;K.
__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){},_variants:function(
){return this;},_className:"DeviceSimulation::Rating"};C.Qh={Gl:A.abi(512,null,null
),PE:0,AKb:0,ALU:0,A5u:A.abi(10,0,{0:3600,1:3750,2:3900,3:4200,4:3780,5:3600,6:3900
,7:4010,8:4020,9:4030}),ALr:0,A4X:A.abi(10,0,{0:5,1:4,2:3,3:1,4:2,5:1,6:1,7:1,8:
1,9:1}),Bfk:512,AAJ:-1,A2r:A.abi(15,0,{0:2,1:2,2:2,3:2,4:2,5:3,6:3,7:3,8:3,9:3,10:
1,11:1,12:1,13:1,14:1}),Ags:false,CH:function(Ad,A5){var Bd=this.Uf(Ad);if(!!Bd)
return Bd.CH(A5);return 0;},Wh:function(Ad,A5){var Bd=this.Uf(Ad);if(!!Bd)return Bd.
Wh(A5);return A.jV;},H9:function(Ad,A5){var Bd=this.Uf(Ad);if(!!Bd)return Bd.H9(
A5);return false;},Wi:function(Ad,A5){var Bd=this.Uf(Ad);if(!!Bd)return Bd.Wi(A5
);return 0;},SI:function(Ad,A5){var Bd=this.Uf(Ad);if(!!Bd)return Bd.SI(A5);return 0;
},OT:function(){if(this.Ags)throw new Error(Xw);this.Ags=true;return 12345;},OV:
function(Apq){if(!this.Ags)throw new Error(Xx);if(Apq!==12345)throw new Error(Ts
);this.Ags=false;return true;},YX:function(){return this.A51(A._NewObject(C.AG3,
0));},Z3:function(Ad,A5,C3){var Bd=this.Uf(Ad);if(!!Bd)return Bd.Z3(A5,C3);return false;
},Hq:function(Ad,A5,C3){var Bd=this.Uf(Ad);if(!!Bd)return Bd.Hq(A5,C3);return false;
},Z2:function(Ad,A5,C3){var Bd=this.Uf(Ad);if(!!Bd)return Bd.Z2(A5,C3);return false;
},Oo:function(Ad,A5,C3){var Bd=this.Uf(Ad);if(!!Bd)return Bd.Oo(A5,C3);return false;
},Z1:function(Ad,A5,C3){var Bd=this.Uf(Ad);if(!!Bd)return Bd.Z1(A5,C3);return false;
},OnSetId:function(E){if(this.Id===E)return;this.Id=E;this.BdY();switch(this.Id){
case 0:{this.Bfk=256;A.pe([this,this.Bx2],this);}break;case 1:A.pe([this,this.Bx4
],this);break;case 3:A.pe([this,this.Bx1],this);break;case 4:A.pe([this,this.Bx3
],this);break;case 2:break;default:throw new Error(RG+this.Id.toFixed());}},B8:function(
){return this.PE;},K2:function(Ad,A5){var Bd=this.Uf(Ad);if(!!Bd)return Bd.K2(A5
);return 0;},UW:function(Ad,A5,C3){var Bd=this.Uf(Ad);if(!!Bd)return Bd.UW(A5,C3
);return false;},E9:function(){this.BdY();return true;},HO:function(){return this.
Bfk;},A51:function(Ad){if(this.PE>=512)throw new Error(Tt);this.Gl.Set(this.PE,Ad
);this.PE=this.PE+1;switch(this.Id){case 0:{this.AAJ=this.PE;this.Hq(this.PE-1,0
,this.AAJ);}break;case 1:{this.AAJ=this.PE-1;this.Hq(this.PE-1,0,this.AAJ);}break;
default:;}A.pe([this,this.AkJ],this);return this.PE-1;},Uf:function(aIndex){if((
aIndex<0)||(aIndex>=512))return null;return this.Gl.Get(aIndex);},BdY:function(){
var O;for(O=0;O<512;O=O+1)this.Gl.Set(O,null);this.PE=0;this.AKb=0;this.ALr=0;this.
ALU=0;A.pe([this,this.AkJ],this);},AKX:function(){this.AKb=(this.AKb+1)%15;return this.
A2r.Get(this.AKb);},A3g:function(){this.ALU=(this.ALU+1)%10;return this.A5u.Get(
this.ALU);},AKJ:function(G){if(this.K&&this.K.AKJ)return this.K.AKJ.apply(this,arguments
);else return C.Qh.Bx$.apply(this,arguments);},Bx$:function(G){var B;var OD=true;
this.A2(276000312310001,10,1,A._GetAutoObject(A.Device.Helper).Ah$(12),0,1,true,
true,false,true,39000,0,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(A.Device.
Device).A3,A._GetAutoObject(A.Device.Device).AF);this.A2(12310020,20,12,A._GetAutoObject(
A.Device.Helper).Ah$(12),0,0,false,false,true,true,36500,0,0,false,0,false,0,0,0
,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(A.Device.Device
).AF);this.A2(276000312310021,10,1,A._GetAutoObject(A.Device.Helper).Ah$(9),0,0,
true,false,false,true,37200,0,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(
A.Device.Device).A3,A._GetAutoObject(A.Device.Device).AF);this.A2(276000312310022
,20,2,A._GetAutoObject(A.Device.Helper).Ah$(830),0,1,false,false,false,true,41200
,A._GetAutoObject(A.Device.Helper).Ah$(1),1,true,1,false,0,0,0,0,true,true,A._GetAutoObject(
A.Device.Device).A3,A._GetAutoObject(A.Device.Device).AF);this.A2(276000312310023
,20,2,A._GetAutoObject(A.Device.Helper).Ah$(1200),0,1,false,false,false,true,43500
,A._GetAutoObject(A.Device.Helper).Ah$(8),2,false,1,false,0,0,0,0,true,true,A._GetAutoObject(
A.Device.Device).A3,A._GetAutoObject(A.Device.Device).AF);this.A2(276000312310026
,20,2,A._GetAutoObject(A.Device.Helper).Ah$(8),0,0,true,false,false,true,34000,0
,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(
A.Device.Device).AF);var O;var BhG=0;for(O=1;O<=7;O=O+1){BhG=3680+(20*O);OD=BhG>
3800;this.A2(276000312310050+(((B=O)<0)?B+0x10000000000000000:B),30+(O%3),3,A._GetAutoObject(
A.Device.Helper).Ah$(7-O),0,1,OD,false,false,true,36000+(O*900),0,0,false,0,true
,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(A.Device.
Device).AF);}},Bx2:function(s){this.AKJ(s);},AKL:function(G){if(this.K&&this.K.AKL
)return this.K.AKL.apply(this,arguments);else return C.Qh.Byb.apply(this,arguments
);},Byb:function(G){var Ac=A._GetAutoObject(A.Device.Helper).Dq();var O;Ac=Ac-2678400;
var AiY;var Bee;for(O=0;O<32;O=O+1){var A21=this.BAX();for(;A21>0;A21=A21-1){AiY=
this.A3g();Bee=A._GetAutoObject(A.Device.Converter).Atl(0,AiY);this.AG(Ac,12310020
,AiY,Bee,this.AKX(),this.AKX(),this.AKX(),this.AKX(),0);}Ac=Ac+86400;}Ac=Ac-86400;
this.AG(Ac,12310020,0,0,0,0,0,0,43700);this.AG(Ac-86400,276000312310001,0,0,0,0,
0,0,49800);this.AG(Ac,276000312310001,0,0,0,0,0,0,51000);AiY=this.A3g();this.AG(
Ac,276000312310001,AiY,A._GetAutoObject(A.Device.Converter).Atl(0,AiY),1,3,3,3,0
);AiY=this.A3g();this.AG(Ac-86400,276000312310022,3800,A._GetAutoObject(A.Device.
Converter).Atl(1,3800),2,3,3,3,0);this.AG(Ac,276000312310022,AiY,A._GetAutoObject(
A.Device.Converter).Atl(1,AiY),2,3,3,3,0);},Bx4:function(s){this.AKL(s);},A2:function(
IF,ByB,ByR,Bc2,AtW,Mi,ByJ,ByN,ByL,ByM,M6,Byl,ByP,ByK,Er,AJO,Adj,AJM,Aga,ByW,BBj,
BBk,Byq,ByY){var Cz=A._NewObject(A.Device.Animal,0);Cz.Gu();Cz.AxS(0);Cz.Afq(0);
Cz.UN(false);Cz.AkZ(false);if(BBk)Cz.NA(IF);if(BBj)Cz.Ny(IF);Cz.S6(A._GetAutoObject(
A.Device.Helper).Q0(IF,ByY&0xFF,Byq&0xFF)|0);Cz.Acq(ByB);Cz.An5(ByR);Cz.Rm(Bc2);
Cz.AkR(AtW);Cz.J7(Mi);Cz.Aok(ByJ);Cz.AHb(ByN);Cz.Afn(ByM);Cz.UN(ByL);Cz.Asy(ByK);
Cz.Axo(ByP);Cz.Aw$(Byl);Cz.EF(Er);Cz.O7(AJO);Cz.Og(Adj);Cz.AkT(AJM);Cz.NB(Aga);Cz.
An7(ByW);Cz.Cj(this);if(M6>0)A._GetAutoObject(C.AsZ).AG(Bc2,IF,0,0,0,0,0,0,M6);}
,AG:function(Mh,Adh,Apo,By7,Byv,Byw,Bye,By9,Byg){var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();var BdG=A._GetAutoObject(C.AmZ).APd(26,Adh);if(BdG>=0)B3.OnSetAnimalId(
A._GetAutoObject(C.AmZ).CH(BdG,0));else A.ab5("%s%U",Aau,Adh);B3.OnSetTimestamp(
Mh);B3.OnSetTemperature(Apo);B3.OnSetRatingTemperature(By7);B3.OnSetFaeces(Byv);
B3.OnSetFeed(Byw);B3.OnSetAppearance(Bye);B3.OnSetRespiratory(By9);B3.OnSetBodyWeight(
Byg);B3.Cj(this);},A7z:function(aColumn,A8){var O;for(O=0;O<this.PE;O=O+1)if(this.
Gl.Get(O).CH(aColumn)===A8)return O;return-1;},BAX:function(){this.ALr=(this.ALr+
1)%10;return this.A4X.Get(this.ALr);},AKI:function(G){if(this.K&&this.K.AKI)return this.
K.AKI.apply(this,arguments);else return C.Qh.Bx_.apply(this,arguments);},Bx_:function(
G){this.Amf(10,Tu);this.Amf(20,Aav);this.Amf(30,AfW);this.Amf(31,Aaw);this.Amf(32
,Xy);},Bx1:function(s){this.AKI(s);},Amf:function(IF,ByC){var AJ7=A._NewObject(A.
Device.AnimalGroup,0);AJ7.Gu();AJ7.OnSetId(IF);AJ7.AFP(ByC);AJ7.Cj(this);},AbQ:function(
){return this.AAJ;},APd:function(aColumn,A8){var O;for(O=0;O<this.PE;O=O+1)if(this.
Gl.Get(O).K2(aColumn)===A8)return O;return-1;},AKK:function(G){if(this.K&&this.K.
AKK)return this.K.AKK.apply(this,arguments);else return C.Qh.Bya.apply(this,arguments
);},Bya:function(G){this.AaV(2016,216,6);this.AaV(2017,217,7);this.AaV(2018,218,
8);this.AaV(2019,219,9);this.AaV(2020,220,10);this.AaV(2021,221,11);},Bx3:function(
s){this.AKK(s);},AaV:function(Adq,Byp,Byo){var Vt=A._NewObject(A.Device.CalfDeregistrations
,0);Vt.Gu();Vt.Ak3(Adq);Vt.Axb(Byp);Vt.Axa(Byo);Vt.Cj(this);},_Init:function(aArg
){A.Device.ITable._Init.call(this,aArg);(this.Gl=[]).__proto__=C.Qh.Gl;(this.A5u=[
]).__proto__=C.Qh.A5u;(this.A4X=[]).__proto__=C.Qh.A4X;(this.A2r=[]).__proto__=C.
Qh.A2r;this.__proto__=C.Qh;var Kd=this._variants();if(Kd){this.K={};Kd._Init.call(
this,aArg);}},_Done:function(){if(this.K)this.K._Done.call(this);this.__proto__=
A.Device.ITable;A.Device.ITable._Done.call(this);},_ReInit:function(){A.Device.ITable.
_ReInit.call(this);if(this.K)this.K._ReInit.call(this);},_Mark:function(D){var B;
A.Device.ITable._Mark.call(this,D);A.aa6(this.Gl,D);if(this.K)this.K._Mark(D);},
_variants:function(){return A.aco.Qh._variants();},K:null,_className:"DeviceSimulation::TableData"
};C.AmZ={_Init:function(){C.Qh._Init.call(this,0);this.OnSetId(0);},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.Avk={_Init:function(){C.Qh.
_Init.call(this,0);this.OnSetId(3);},_ReInit:function(){},_variants:function(){return this;
},_this:null};C.AsZ={_Init:function(){C.Qh._Init.call(this,0);this.OnSetId(1);},
_ReInit:function(){},_variants:function(){return this;},_this:null};C.GQ={Al$:A.
abi(512,null,null),Fb:null,ApT:0,CH:function(Ad,A5){var Bd=this.AaT(Ad);if(!!Bd)
return Bd.CH(A5);return 0;},Wh:function(Ad,A5){var Bd=this.AaT(Ad);if(!!Bd)return Bd.
Wh(A5);return A.jV;},H9:function(Ad,A5){var Bd=this.AaT(Ad);if(!!Bd)return Bd.H9(
A5);return false;},OnSetId:function(E){if(this.Id===E)return;this.Id=E;switch(this.
Id){case 0:this.AGD(A._GetAutoObject(C.AmZ));break;case 1:this.AGD(A._GetAutoObject(
C.AsZ));break;case 3:this.AGD(A._GetAutoObject(C.Avk));break;case 4:this.AGD(A._GetAutoObject(
C.Avu));break;case 2:break;default:throw new Error(RG+this.Id.toFixed());}},B8:function(
){if(!!this.Filter)return this.ApT;else if(!!this.Fb)return this.Fb.PE;return 0;
},Bk:function(E){A.Device.ITable.Bk.call(this,E);this.A2p(this);},Wi:function(Ad
,A5){var Bd=this.AaT(Ad);if(!!Bd)return Bd.Wi(A5);return 0;},SI:function(Ad,A5){
var Bd=this.AaT(Ad);if(!!Bd)return Bd.SI(A5);return 0;},OT:function(){if(!!this.
Fb)return this.Fb.OT();return-1;},OV:function(Apq){var HI=false;if(!!this.Fb)HI=
this.Fb.OV(Apq);if(HI)A.pe([this,this.A2p],this);return HI;},YX:function(){if(!!
this.Filter)throw new Error(Aax+A._GetAutoObject(A.Device.Converter).Bj2(this.Id
,this.Filter));if(!!this.Fb)return this.Fb.A51(A._NewObject(C.AG3,0));return-1;}
,Z3:function(Ad,A5,C3){if(!this.Fb.Ags)throw new Error(Qv);var Bd=this.AaT(Ad);if(
!!Bd)return Bd.Z3(A5,C3);return false;},Hq:function(Ad,A5,C3){if(!this.Fb.Ags)throw new
Error(Qv);var Bd=this.AaT(Ad);if(!!Bd)return Bd.Hq(A5,C3);return false;},Z2:function(
Ad,A5,C3){if(!this.Fb.Ags)throw new Error(Qv);var Bd=this.AaT(Ad);if(!!Bd)return Bd.
Z2(A5,C3);return false;},Oo:function(Ad,A5,C3){if(!this.Fb.Ags)throw new Error(Qv
);var Bd=this.AaT(Ad);if(!!Bd)return Bd.Oo(A5,C3);return false;},Z1:function(Ad,
A5,C3){if(!this.Fb.Ags)throw new Error(Qv);var Bd=this.AaT(Ad);if(!!Bd)return Bd.
Z1(A5,C3);return false;},L9:function(aColumn,A8){if(!!this.Filter){var O;for(O=0;
O<this.ApT;O=O+1)if(this.Al$.Get(O).CH(aColumn)===A8)return O;return-1;}else if(
!!this.Fb)return this.Fb.A7z(aColumn,A8);return-1;},K2:function(Ad,A5){var Bd=this.
AaT(Ad);if(!!Bd)return Bd.K2(A5);return 0;},UW:function(Ad,A5,C3){if(!this.Fb.Ags
)throw new Error(Qv);var Bd=this.AaT(Ad);if(!!Bd)return Bd.UW(A5,C3);return false;
},AeM:function(aColumn,A8){if(!!this.Filter){var O;for(O=0;O<this.ApT;O=O+1)if(this.
Al$.Get(O).K2(aColumn)===A8)return O;return-1;}else if(!!this.Fb)return this.Fb.
APd(aColumn,A8);return-1;},E9:function(){if(!!this.Fb)return this.Fb.E9();return false;
},Aj7:function(aColumn,A8){if(!!this.Fb)return this.Fb.A7z(aColumn,A8)>=0;return false;
},AeF:function(aColumn,A8){if(!!this.Fb)return this.Fb.APd(aColumn,A8)>=0;return false;
},HO:function(){if(!!this.Fb)return this.Fb.HO();return 0;},AbQ:function(){if(!!
this.Fb)return this.Fb.AbQ();return-1;},Q2:function(){if(!!this.Fb)return this.Fb.
PE;return 0;},A2p:function(G){this.A2D();if(!!this.Filter&&!!this.Fb){var O;for(
O=0;O<this.Fb.B8();O=O+1){var A25=true;var Aw=this.Filter.APq();var Bd=this.Fb.Uf(
O);if(!!Bd)while(A25&&!!Aw){A25=Bd.Bk1(Aw);Aw=this.Filter.APv(Aw);}else A.ab5("%s"
,((Aif+O.toFixed())+KN)+this.Fb.B8().toFixed());if(A25){this.Al$.Set(this.ApT,this.
Fb.Gl.Get(O));this.ApT=this.ApT+1;}}}A.pe([this,this.AkJ],this);},A2D:function(){
var O;for(O=0;O<512;O=O+1)this.Al$.Set(O,null);this.ApT=0;},AGD:function(E){if(this.
Fb===E)return;if(!!this.Fb)A.z9([this,this.A5s],this.Fb,0);this.Fb=E;if(!!this.Fb
){A.zV([this,this.A5s],this.Fb,0);A.pe([this,this.A5s],this);}},A5s:function(G){
A.pe([this,this.A2p],this);},AaT:function(aIndex){if(!!this.Filter){if((aIndex<0
)||(aIndex>=512))return null;else return this.Al$.Get(aIndex);}else if(!!this.Fb
)return this.Fb.Uf(aIndex);A.ab5("%s",Ac_+aIndex.toFixed());return null;},_Init:
function(aArg){A.Device.ITable._Init.call(this,aArg);(this.Al$=[]).__proto__=C.GQ.
Al$;this.__proto__=C.GQ;},_Mark:function(D){var B;A.Device.ITable._Mark.call(this
,D);A.aa6(this.Al$,D);if((B=this.Fb)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:
"DeviceSimulation::FilteredTable"};C.BaE={KV:null,Ad2:null,OR:null,ANv:false,ACv:
true,A5l:function(G){switch(A._GetAutoObject(A.Device.Device).SyncState){case 0:{
A._GetAutoObject(A.Device.Device).Acv(1);this.Ad2.Aq(true);}break;case 1:{A._GetAutoObject(
A.Device.Device).Acv(2);A._GetAutoObject(A.Device.Device).AsM(A._GetAutoObject(A.
Device.Device).Am.Q2());this.KV.Fu(A._GetAutoObject(A.Device.Device).AfM*50);this.
KV.B5=A._GetAutoObject(A.Device.Device).AfM;this.KV.Aq(true);}break;case 2:{A._GetAutoObject(
A.Device.Device).Acv(3);this.Ad2.Aq(true);}break;case 3:{A._GetAutoObject(A.Device.
Device).Acv(4);A._GetAutoObject(A.Device.Device).AsM(A._GetAutoObject(A.Device.Device
).Am.Q2());this.KV.Fu(A._GetAutoObject(A.Device.Device).AfM*50);this.KV.B5=A._GetAutoObject(
A.Device.Device).AfM;this.KV.Aq(true);}break;case 4:{A._GetAutoObject(A.Device.Device
).Acv(5);this.Ad2.Aq(true);}break;case 5:A.pe([this,this.Bhy],this);break;case 7:
case 6:break;default:A.ab5("%s%e",LM,A._GetAutoObject(A.Device.Device).SyncState
);}},BCC:function(G){this.Ad2.Aq(false);A.pe([this,this.A5l],this);},BDF:function(
G){switch(A._GetAutoObject(A.Device.Device).SyncState){case 0:case 6:case 7:{A._GetAutoObject(
A.Device.Device).Acv(0);A.pe([this,this.A5l],this);}break;default:;}},Bhy:function(
G){this.Ad2.Aq(false);this.KV.Aq(false);A._GetAutoObject(A.Device.Device).Acv(0);
},Aw3:function(E){if(this.ACv===E)return;this.ACv=E;A.abo([this,this.Bl1,this.Aw3
],0);},Aq2:function(G){var B;this.OR.Cy=true;this.OR.B5=false;this.OR.Fu(100);this.
OR.HS(1);this.OR.Q=[this,this.ATd,this.ATN];A.pe([B=this.OR,B.Aom],this);},BiC:function(
G){var B;this.OR.Cy=true;this.OR.B5=false;this.OR.Fu(400);this.OR.UM(200);this.OR.
HS(3);this.OR.Q=[this,this.ATd,this.ATN];this.Aw3(false);A.pe([B=this.OR,B.Aom],
this);},ATN:function(E){if(this.ANv===E)return;this.ANv=E;A.abo([this,this.ATd,this.
ATN],0);},Aq3:function(G){var B;this.OR.Aoo(this);this.Aw3(false);},Bzq:function(
XT){var AL7=A._NewObject(A.Device.AWv,0);if(XT){AL7.AUD(6);AL7.AUf(16900);AL7.AUF(
1529);}A._GetAutoObject(A.Device.Device).AxO(AL7);this.Aw3(XT);},Bl1:function(){
return this.ACv;},ATd:function(){return this.ANv;},_Init:function(aArg){A.acl.Gp.
_Init.call(this.KV={I:this},0);A.Core.Timer._Init.call(this.Ad2={I:this},0);A.acl.
T6._Init.call(this.OR={I:this},0);this.__proto__=C.BaE;var B;this.KV.HS(1);this.
Ad2.Qe(2000);this.KV.SZ=[this,this.A5l];this.KV.Q=[B=A._GetAutoObject(A.Device.Device
),B.ATD,B.A1r];this.Ad2.MT=[this,this.BCC];A.h7++;},_Done:function(){this.__proto__=
null;this.KV._Done();this.Ad2._Done();this.OR._Done();A.h7--;},_ReInit:function(
){this.KV._ReInit();this.Ad2._ReInit();this.OR._ReInit();},_Mark:function(D){var
B;if((B=this.KV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ad2)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.OR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceSimulation::SimulationHelperClass"
};C.Xa={_Init:function(){C.BaE._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AHE={A4:0,_Init:function(aArg){C.WR._Init.
call(this,aArg);this.__proto__=C.AHE;},_className:"DeviceSimulation::UInt64"};C.
Avu={_Init:function(){C.Qh._Init.call(this,0);this.OnSetId(4);},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.FactoryResetScope={Dx:function(
){return 1;},_Init:function(aArg){var K=this.K;K.__proto__=C.FactoryResetScope;this.
BL.Set(0,1);A.h7++;},_Done:function(){var K=this.K;K.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){},_variants:function(){return this;},_className:"DeviceSimulation::FactoryResetScope"
};C.Yh={Aep:null,CD:function(G){var K=this.K;A.ab5("%s",Aig);K.Aep.Aq(true);},E7:
function(G){var K=this.K;if(K.Aep.Bw===true){K.Aep.Aq(false);A.ab5("%s",AoH);}},
BlS:function(G){var K=this.K;K.Aep.Aq(false);A._GetAutoObject(A.kR.A7).Acw(A._GetAutoObject(
A.Device.Device).Ayi);},_Init:function(aArg){var K=this.K;A.Core.Timer._Init.call(
K.Aep={I:this},0);K.__proto__=C.Yh;this.Ae8.H(NH);K.Aep.Qe(1500);this.UY.R(Xz);this.
UY.Y(true);this.Ae8.Ax(A.aaL(A.ach.ASo));K.Aep.MT=[this,K.BlS];A.h7++;},_Done:function(
){var K=this.K;K.__proto__=null;K.Aep._Done();A.h7--;},_ReInit:function(){var K=
this.K;K.Aep._ReInit();},_Mark:function(D){var B;if((B=this.Aep)._cycle!=D)B._Mark(
B._cycle=D);},_variants:function(){return this;},_className:"DeviceSimulation::BootScreen"
};C.Sx={Anf:A.jV,E9:function(){A.Device.Sx.E9.call(this);this.Anf=A.jV;},_Init:function(
aArg){A.Device.Sx._Init.call(this,aArg);this.__proto__=C.Sx;},_className:"DeviceSimulation::DataExportContext"
};C.A6W={BAc:function(Ke){var B;var Ik;var Cz=A._NewObject(A.Device.Animal,0);var
O;var TN=0;Ik=AoI;for(O=0;O<A._GetAutoObject(A.Device.Device).Am.B8();O++){Cz.EP(
O,A._GetAutoObject(A.Device.Device).Am);if(Cz.IsRegistrationNoticePending&&(Cz.NaisId>
0)){Ik=Ik+this.BAE(Cz);TN++;}}Ke.Anf=Ik;Ke.As9=TN;Ke.EQ(3);},ApW:function(Ov){if(
!Ov)return A.jV;return Ov.toFixed();},A3c:function(Adk){var Av=A._NewObject(A.Core.
Bp,0);Av.Initialize(Adk);return Av.Format(Aay);},Bep:function(Adj){if(!Adj)return A.
jV;return A._GetAutoObject(A.Device.Converter).A6B(Adj).toFixed();},Ben:function(
Mi){var result=A.jV;switch(Mi){case 0:result=AfX;break;case 1:result=Ac$;break;case
2:result=A.jV;break;default:A.ab5("%s",Tv+Mi.toFixed());}return result;},BAG:function(
AJM){if(!AJM)return A.jV;return AJM.toFixed();},Beq:function(Aga){if(!Aga)return A.
jV;return Aga.toFixed();},BAJ:function(AtW){return(AtW+1).toFixed();},Bz_:function(
Ke){var B;var Ik=A.jV;var Cz=A._NewObject(A.Device.Animal,0);var O;var TN=0;for(
O=0;O<A._GetAutoObject(A.Device.Device).Am.B8();O++){var AzF=A.jV;if(Cz.ArW())AzF=
this.BAL(Cz.FirstBodyWeight);Cz.EP(O,A._GetAutoObject(A.Device.Device).Am);Ik=Ik+(((((((((((
this.ApW(Cz.NaisId)+String.fromCharCode(0x3B))+this.BAH(Cz.VisualId))+String.fromCharCode(
0x3B))+this.ApW(Cz.TransponderId))+String.fromCharCode(0x3B))+this.A3b(Cz.DateOfBirth
))+String.fromCharCode(0x3B))+this.BAK(Cz.Gender))+String.fromCharCode(0x3B))+AzF
)+LL);TN++;}Ke.Anf=Ik;Ke.As9=TN;Ke.EQ(3);},BAH:function(Ov){return Ov.toFixed();
},BAK:function(Mi){var result=A.jV;switch(Mi){case 0:result=AoJ;break;case 1:result=
AoK;break;case 2:result=AoL;break;default:A.ab5("%s",Tv+Mi.toFixed());}return result;
},BAL:function(M6){if(M6<=0)return A.jV;return A._GetAutoObject(A.Device.Converter
).Alv(M6);},A3b:function(Adk){var Av=A._NewObject(A.Core.Bp,0);Av.Initialize(Adk
);return Av.Format(AoM);},BAf:function(Ke){var B;var Ik;var Cz=A._NewObject(A.Device.
Animal,0);var O;var TN=0;switch(Ke.BK){case 1:Ik=this.Bey();break;default:Ik=this.
BA0();}for(O=0;O<A._GetAutoObject(A.Device.Device).Am.B8();O++){Cz.EP(O,A._GetAutoObject(
A.Device.Device).Am);if(Cz.IsRegistrationNoticePending&&(Cz.NaisId>0)){switch(Ke.
BK){case 1:Ik=Ik+this.Bem(Cz,2);break;default:Ik=Ik+this.Beo(Cz);}TN++;}}Ke.Anf=
Ik;Ke.As9=TN;Ke.EQ(3);},Beo:function(CV){return((((((((((((this.ApW(CV.NaisId)+String.
fromCharCode(0x3B))+this.A3c(A._GetAutoObject(A.Device.Helper).Dq()))+String.fromCharCode(
0x3B))+this.A3c(CV.DateOfBirth))+String.fromCharCode(0x3B))+this.Ben(CV.Gender))+
String.fromCharCode(0x3B))+this.Beq(CV.WhereAbouts))+String.fromCharCode(0x3B))+
this.Bep(CV.Breed))+String.fromCharCode(0x3B))+this.ApW(A._GetAutoObject(A.Device.
Device).O$))+LL;},BAE:function(CV){return((((((((((((((((this.ApW(A._GetAutoObject(
A.Device.Device).O$)+String.fromCharCode(0x3B))+this.ApW(CV.NaisId))+String.fromCharCode(
0x3B))+this.A3c(CV.DateOfBirth))+String.fromCharCode(0x3B))+this.Bep(CV.Breed))+
String.fromCharCode(0x3B))+this.Ben(CV.Gender))+String.fromCharCode(0x3B))+this.
BAG(CV.EaseOfDelivery))+String.fromCharCode(0x3B))+this.Beq(CV.WhereAbouts))+String.
fromCharCode(0x3B))+this.BAJ(CV.BirthType))+String.fromCharCode(0x3B))+this.ApW(
CV.NaisIdMother))+LL;},Bem:function(CV,Byu){return((((((Byu.toFixed()+String.fromCharCode(
0x3B))+AfX)+String.fromCharCode(0x3B))+this.AAh(CV.NaisId))+String.fromCharCode(
0x3B))+this.BAF(A._GetAutoObject(A.Device.Helper).Dq()))+LL;},BAF:function(Adk){
var Av=A._NewObject(A.Core.Bp,0);Av.Initialize(Adk);return Av.Format(Aay);},AAh:
function(IF){var A3n=IF.toFixed();var BeS=A3n.length;if((BeS>=14)&&(BeS<=15)){var
AAo=A._GetAutoObject(A.Device.Converter).Aov(IF);var AzU=A._GetAutoObject(A.Device.
Converter).ACY(AAo);A3n=AzU+A._GetAutoObject(A.Device.Helper).Q0(IF,0,12).toFixed(
);}return A3n;},BA0:function(){return AfY;},Bey:function(){return A.jV;},BAd:function(
Ke){var B;var Ik;var Cz=A._NewObject(A.Device.Animal,0);var O;var TN=0;switch(Ke.
BK){case 1:Ik=this.Bey();break;default:Ik=this.BAY();}for(O=0;O<A._GetAutoObject(
A.Device.Device).Am.B8();O++){Cz.EP(O,A._GetAutoObject(A.Device.Device).Am);if(Cz.
IsRegistrationNoticePending&&(Cz.NaisId>0)){switch(Ke.BK){case 1:Ik=Ik+this.Bem(
Cz,3);break;default:Ik=Ik+this.Beo(Cz);}TN++;}}Ke.Anf=Ik;Ke.As9=TN;Ke.EQ(3);},BAY:
function(){return Aly;},_Init:function(aArg){this.__proto__=C.A6W;A.h7++;},_Done:
function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var
B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"DeviceSimulation::CsvDataExporter"};C.Bbi={BAa:function(Ke){var
B;var Ik=A.jV;var Cz=A._NewObject(A.Device.Animal,0);var O;var TN=0;switch(Ke.BK
){case 1:Ik=this.BBa(A._GetAutoObject(A.Device.Device).O$,A._GetAutoObject(A.Device.
Helper).Dq());break;default:;}for(O=0;O<A._GetAutoObject(A.Device.Device).Am.B8(
);O++){Cz.EP(O,A._GetAutoObject(A.Device.Device).Am);if(Cz.IsRegistrationNoticePending&&(
Cz.NaisId>0)){switch(Ke.BK){case 1:Ik=Ik+this.BAD(Cz,TN+1);break;default:;}TN++;
}}switch(Ke.BK){case 1:Ik=Ik+this.BBd();break;default:;}Ke.Anf=Ik;Ke.As9=TN;Ke.EQ(
3);},BAD:function(CV,aCount){return(((((((((AoN+aCount.toFixed())+Aih)+NI)+Pq)+A.
_GetAutoObject(A.Device.Converter).Brr(CV.NaisId))+AoO)+RH)+this.AAh(CV.NaisId))+
Alz)+AoP;},BBa:function(Bdh,Adk){return(((((((((((((((((((((((((((((((AoQ+this.AAh(
Bdh))+Aih)+AfZ)+AoR)+Aaz)+Af0)+HC)+Af1)+AlA)+RI)+Aii)+Aij)+AlB)+Aik)+Af0)+HC)+Af1
)+AlC)+RI)+Aii)+Aij)+Af2)+AoS)+AoT)+this.A3b(Adk))+AoU)+AlD)+AoV)+NJ)+this.AAh(Bdh
))+Aih)+AoW;},BBd:function(){return AyF;},A3b:function(Adk){var Av=A._NewObject(
A.Core.Bp,0);Av.Initialize(Adk);return Av.Format(Aay);},AAh:function(Ov){if(!Ov)
return A.jV;return(Ov%100000000000).toFixed();},_Init:function(aArg){this.__proto__=
C.Bbi;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){
},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"DeviceSimulation::XmlDataExporter"};
C._Init=function(){C.AEt.__proto__=C.WR;C.String.__proto__=C.WR;C.ACy.__proto__=C.
WR;C.AHF.__proto__=C.WR;C.AHD.__proto__=C.WR;C.Qh.__proto__=A.Device.ITable;C.GQ.
__proto__=A.Device.ITable;C.AHE.__proto__=C.WR;C.Sx.__proto__=A.Device.Sx;};C._ReInit=
function(){var B;if((B=C.UX._this))B._ReInit(),C.UX._ReInit.call(B);if((B=C.AmZ.
_this))B._ReInit(),C.AmZ._ReInit.call(B);if((B=C.Avk._this))B._ReInit(),C.Avk._ReInit.
call(B);if((B=C.AsZ._this))B._ReInit(),C.AsZ._ReInit.call(B);if((B=C.Xa._this))B.
_ReInit(),C.Xa._ReInit.call(B);if((B=C.Avu._this))B._ReInit(),C.Avu._ReInit.call(
B);};C.DJ=function(D){var B;if((B=C.UX._this)&&(B._cycle!=D))B._Done(C.UX._this=
null);if((B=C.AmZ._this)&&(B._cycle!=D))B._Done(C.AmZ._this=null);if((B=C.Avk._this
)&&(B._cycle!=D))B._Done(C.Avk._this=null);if((B=C.AsZ._this)&&(B._cycle!=D))B._Done(
C.AsZ._this=null);if((B=C.Xa._this)&&(B._cycle!=D))B._Done(C.Xa._this=null);if((
B=C.Avu._this)&&(B._cycle!=D))B._Done(C.Avu._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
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
var Hu=", or not enough indexes for store column. You can increase the \'data\' "+
"array size to hold this column.";var I6="Unsupported filter criterion class";var
IC="Operator not handled:";var Po="1,8";var Qr="INFO: Device.StartScan() called.";
var Qs="INFO: Device.StopScan() called.";var CK="V0.";var Fi=".";var LL="\n";var
Qt="Temp: ";var Kc="Battery: ";var Ou="%%";var Qu="Selected animal with row index";
var M4="1,256,2,2048,4096,8192,4,8,16,128,64,32,1024,262144,16384,131072,512";var
RD="1,2";var Vc="0,1,2";var Aap="3900,3950,4050";var Xt="4000,4050,4150";var ID=
"Read only";var Tr="Unknown data export type: ";var Aaq="Unhandled Device::DataExportType: ";
var Vd="0,2,1";var Aar="650,150,700";var Xu="800,200,900";var Aas="800,200,850";
var Aat="40000,4000,0";var Ve="32,7,34,18,23,14,22";var Xv="16384";var Pp="1,1024";
var Aau="Simulate Scan";var Ov="text/csv";var RE="text/xml";var Xw="hit-geburt-%d-%m-%Y_%H-%M.csv";
var Xx="animals-%d-%m-%Y_%H-%M.csv";var Vf="zugang-%d-%m-%Y_%H-%M.csv";var Xy="abgang-%d-%m-%Y_%H-%M.csv";
var Aav="lieferschein-%d-%m-%Y_%H-%M.xml";var Xz="ERROR: Cannot start transaction";
var XA="Nested transactions are not allowed.";var Ts="Transaction not opened.";var
Tt="Wrong transaction ID.";var RF="Unhandled TableId:";var Aaw="Maximum number of rows reached.";
var Tu="Animal row not found in DeviceSimulation::AnimalTableData. NaisId";var Aax=
"10";var AfY="20";var Aay="30";var XB="31";var Aaz="32";var AaA="Severe: filter set when inserting row into table: ";
var Vg="Warning: DeviceSimulation::TableData not in transaction";var KN="ERROR: Row not found with index [";
var Ada="] while Rows Count = ";var LM="ERROR: trying to access an inexistent row with Index=";
var Aif="Invalid Device::SyncState";var AoJ="Forwarding to home screen after 500 milliseconds ...";
var NJ="Forwarding to home screen canceled...";var XC=[0,58,240,208];var AoK="VitalControl\nstarting up \u2026";
var AfZ="BNR15;LOM;GEB_DATR;RASSE;GESCHL_R;GEB_VERL;VERBLEIB;MEHRLADR;LOM_MUT\n";
var Adb="%d.%m.%Y";var AaB="1";var Vh="2";var Alz="Unknown gender: ";var AoL="M";
var AoM="F";var AoN="?";var Af0="%Y-%m-%d";var AlA="LOM;ZUGA_DAT;Geburtsdatum;Geschlecht;Nutzung;Rasse;BNR15\n";
var AoO="LOM;ABGA_DAT;Geburtsdatum;Geschlecht;Nutzung;Rasse;BNR15\n";var AoP="      <tier nr=\"";
var Mh="\">\n";var Pq="        <kz_upd>J</kz_upd>\n";var AoQ="        <om_landtext>";
var RG="</om_landtext>\n";var AlB="        <om>";var AoR="</om>\n";var AoS="      </tier>\n";
var Af1="<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<erf_daten bnr=\"";var AoT=
"  <kz_upd>J</kz_upd>\n";var AaC="  <transport_grund>L</transport_grund>\n";var Aig=
"  <ersteller_art>\n";var HD="    <kz_upd>J</kz_upd>\n";var Af2="    <arten>\n";
var Aih="      <art art_nr=\"1\">\n";var Tv="        <code>LW</code>\n";var Aii=
"        <kz_selected>J</kz_selected>\n";var Aij="      </art>\n";var Aik="    </arten>\n";
var Ail="  </ersteller_art>\n";var AlC="  <layout_art>\n";var Af3="        <code>BOS</code>\n";
var AoU="  </layout_art>\n";var AoV="  <kz_pauschal>J</kz_pauschal>\n";var AoW="  <lieferdatum>";
var AlD="</lieferdatum>\n";var AoX="  <kz_verpfl>N</kz_verpfl>\n";var NK="  <kz_datenschutz>N</kz_datenschutz>\n";
var AoY="  <tierliste bnr=\"";var AyH="    <tiere>\n";var AyI="    </tiere>\n  </tierliste>\n</erf_daten>\n";
C.Table={GQ:null,Init:function(aArg){var K=this.K;A.zV([this,this.AkK],K.GQ,0);},
CH:function(Ad,A5){var K=this.K;return K.GQ.CH(Ad,A5);},Wj:function(Ad,A5){var K=
this.K;return K.GQ.Wj(Ad,A5);},H_:function(Ad,A5){var K=this.K;return K.GQ.H_(Ad
,A5);},OnSetId:function(E){var K=this.K;if(this.Id===E)return;this.Id=E;K.GQ.OnSetId(
E);},B8:function(){var K=this.K;return K.GQ.B8();},Bk:function(E){var K=this.K;A.
Device.ITable.Bk.call(this,E);K.GQ.Bk(E);},Wk:function(Ad,A5){var K=this.K;return K.
GQ.Wk(Ad,A5);},SF:function(Ad,A5){var K=this.K;return K.GQ.SF(Ad,A5);},OT:function(
){var K=this.K;return K.GQ.OT();},OV:function(Aps){var K=this.K;return K.GQ.OV(Aps
);},Y1:function(){var K=this.K;return K.GQ.Y1();},Z5:function(Ad,A5,C3){var K=this.
K;return K.GQ.Z5(Ad,A5,C3);},Hr:function(Ad,A5,C3){var K=this.K;return K.GQ.Hr(Ad
,A5,C3);},Z4:function(Ad,A5,C3){var K=this.K;return K.GQ.Z4(Ad,A5,C3);},Op:function(
Ad,A5,C3){var K=this.K;return K.GQ.Op(Ad,A5,C3);},Z3:function(Ad,A5,C3){var K=this.
K;return K.GQ.Z3(Ad,A5,C3);},L9:function(aColumn,A8){var K=this.K;return K.GQ.L9(
aColumn,A8);},K2:function(Ad,A5){var K=this.K;return K.GQ.K2(Ad,A5);},UW:function(
Ad,A5,C3){var K=this.K;return K.GQ.UW(Ad,A5,C3);},AeO:function(aColumn,A8){var K=
this.K;return K.GQ.AeO(aColumn,A8);},E9:function(){var K=this.K;return K.GQ.E9();
},Aj8:function(aColumn,A8){var K=this.K;return K.GQ.Aj8(aColumn,A8);},AeH:function(
aColumn,A8){var K=this.K;return K.GQ.AeH(aColumn,A8);},HP:function(){var K=this.
K;return K.GQ.HP();},AbS:function(){var K=this.K;return K.GQ.AbS();},Q1:function(
){var K=this.K;return K.GQ.Q1();},_Init:function(aArg){var K=this.K;C.GQ._Init.call(
K.GQ={I:this},0);K.__proto__=C.Table;K.Init.call(this,aArg);A.h7++;},_Done:function(
){var K=this.K;K.__proto__=null;K.GQ._Done();A.h7--;},_ReInit:function(){var K=this.
K;K.GQ._ReInit();},_Mark:function(D){var B;if((B=this.GQ)._cycle!=D)B._Mark(B._cycle=
D);},_variants:function(){return this;},_className:"DeviceSimulation::Table"};C.
AG4={TC:A.abi(42,null,null),CH:function(aColumn){var B;this.AaO(aColumn);var Ar=(
C.AEu.isPrototypeOf(B=this.TC.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;return 0;
},Wj:function(aColumn){var B;this.AaO(aColumn);var Ar=(C.String.isPrototypeOf(B=
this.TC.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;return A.jV;},H_:function(aColumn
){var B;this.AaO(aColumn);var Ar=(C.ACz.isPrototypeOf(B=this.TC.Get(aColumn))?B:
null);if(!!Ar)return Ar.A4;else A.ab5("%s",(Cg+aColumn.toFixed())+BC);return false;
},Hr:function(aColumn,A8){this.AaO(aColumn);var Ar=A._NewObject(C.AEu,0);Ar.A4=A8;
this.TC.Set(aColumn,Ar);return true;},Z3:function(aColumn,A8){this.AaO(aColumn);
var Ar=A._NewObject(C.String,0);Ar.A4=A8;this.TC.Set(aColumn,Ar);return true;},Op:
function(aColumn,A8){this.AaO(aColumn);var Ar=A._NewObject(C.ACz,0);Ar.A4=A8;this.
TC.Set(aColumn,Ar);return true;},AaO:function(aColumn){if((aColumn<0)||(aColumn>=
42))throw new Error((E_+aColumn.toFixed())+Hu);},Bk4:function(AI){if(!!(A.Device.
Int32FilterCriterion.isPrototypeOf(AI)?AI:null))return this.AKq(this.CH(AI.ED),AI.
Operator,(A.Device.Int32FilterCriterion.isPrototypeOf(AI)?AI:null).A4);else if(!
!(A.Device.UInt32FilterCriterion.isPrototypeOf(AI)?AI:null))return this.Bz5(this.
SF(AI.ED),AI.Operator,(A.Device.UInt32FilterCriterion.isPrototypeOf(AI)?AI:null).
A4);else if(!!(A.Device.StringFilterCriterion.isPrototypeOf(AI)?AI:null))return this.
Bz4(this.Wj(AI.ED),AI.Operator,(A.Device.StringFilterCriterion.isPrototypeOf(AI)?
AI:null).A4);else if(!!(A.Device.BoolFilterCriterion.isPrototypeOf(AI)?AI:null))
return this.Bz3(this.H_(AI.ED),AI.Operator,(A.Device.BoolFilterCriterion.isPrototypeOf(
AI)?AI:null).A4);else if(!!(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(AI)?
AI:null))return this.AKq(this.CH(AI.ED),AI.Operator,(A.Device.AnimalTypeFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);else if(!!(A.Device.GenderFilterCriterion.isPrototypeOf(
AI)?AI:null))return this.AKq(this.CH(AI.ED),AI.Operator,(A.Device.GenderFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);else if(!!(A.Device.AssessmentFilterCriterion.isPrototypeOf(
AI)?AI:null))return this.Bz8(this.Wk(AI.ED),AI.Operator,(((B=(A.Device.AssessmentFilterCriterion.
isPrototypeOf(AI)?AI:null).A4)<0)?B+0x100000000:B)&0xFF);else if(!!(A.Device.UInt64FilterCriterion.
isPrototypeOf(AI)?AI:null))return this.Bz6(this.K2(AI.ED),AI.Operator,(A.Device.
UInt64FilterCriterion.isPrototypeOf(AI)?AI:null).A4);else if(!!(A.Device.UInt64PartialFilterCriterion.
isPrototypeOf(AI)?AI:null))return this.Bz7(this.K2(AI.ED),AI.Operator,(A.Device.
UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null).A4,(A.Device.UInt64PartialFilterCriterion.
isPrototypeOf(AI)?AI:null).ZF&0xFF,(A.Device.UInt64PartialFilterCriterion.isPrototypeOf(
AI)?AI:null).OW&0xFF);else if(!!(A.Device.WhereAboutsFilterCriterion.isPrototypeOf(
AI)?AI:null))return this.AKq(this.CH(AI.ED),AI.Operator,(A.Device.WhereAboutsFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);else throw new Error(I6);},AKq:function(Fx,Ed,GE){
switch(Ed){case 0:return Fx===GE;case 2:return Fx>GE;case 3:return Fx<GE;case 4:
return Fx.toFixed().indexOf(GE.toFixed(),0)>=0;case 5:return Fx!==GE;default:throw new
Error(IC+Ed.toFixed());}},Bz4:function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;
case 2:return Fx>GE;case 3:return Fx<GE;case 4:{A.ab5("%s%e%s%i",Fx,Ed,GE,Fx.indexOf(
GE,0));return Fx.indexOf(GE,0)>=0;}case 5:return Fx!==GE;default:throw new Error(
IC+Ed.toFixed());}},Bz3:function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;case
2:case 3:case 4:return false;case 5:return Fx!==GE;default:throw new Error(IC+Ed.
toFixed());}},Wk:function(aColumn){var B;this.AaO(aColumn);var Ar=(C.AHG.isPrototypeOf(
B=this.TC.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;return 0;},Z5:function(aColumn
,A8){this.AaO(aColumn);var Ar=A._NewObject(C.AHG,0);Ar.A4=A8;this.TC.Set(aColumn
,Ar);return true;},Bz8:function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;case 2:
return Fx>GE;case 3:return Fx<GE;case 4:return Fx.toFixed().indexOf(GE.toFixed()
,0)>=0;case 5:return Fx!==GE;default:throw new Error(IC+Ed.toFixed());}},SF:function(
aColumn){var B;this.AaO(aColumn);var Ar=(C.AHE.isPrototypeOf(B=this.TC.Get(aColumn
))?B:null);if(!!Ar)return Ar.A4;return 0;},Z4:function(aColumn,A8){this.AaO(aColumn
);var Ar=A._NewObject(C.AHE,0);Ar.A4=A8;this.TC.Set(aColumn,Ar);return true;},Bz5:
function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;case 2:return Fx>GE;case 3:return Fx<
GE;case 4:return Fx.toFixed().indexOf(GE.toFixed(),0)>=0;case 5:return Fx!==GE;default:
throw new Error(IC+Ed.toFixed());}},K2:function(aColumn){var B;this.AaO(aColumn);
var Ar=(C.AHF.isPrototypeOf(B=this.TC.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;
return 0;},UW:function(aColumn,A8){this.AaO(aColumn);var Ar=A._NewObject(C.AHF,0
);Ar.A4=A8;this.TC.Set(aColumn,Ar);return true;},Bz6:function(Fx,Ed,GE){switch(Ed
){case 0:return Fx===GE;case 2:return Fx>GE;case 3:return Fx<GE;case 4:return Fx.
toFixed().indexOf(GE.toFixed(),0)>=0;case 5:return Fx!==GE;default:throw new Error(
IC+Ed.toFixed());}},Bz7:function(Fx,Ed,GE,At5,AJM){var ALH=Fx.toFixed();ALH=A.ab2(
A.abV(ALH,ALH.length-At5),AJM);Fx=Math.trunc(Fx/A._GetAutoObject(A.Device.Helper
).Aqu(At5))%A._GetAutoObject(A.Device.Helper).Aqu(AJM);var AL_=A.ab0(GE,0,10);switch(
Ed){case 0:return Fx===AL_;case 2:return Fx>AL_;case 3:return Fx<AL_;case 4:return ALH.
indexOf(GE,0)>=0;case 5:return Fx!==AL_;default:throw new Error(IC+Ed.toFixed());
}},_Init:function(aArg){(this.TC=[]).__proto__=C.AG4.TC;this.__proto__=C.AG4;A.h7++;
},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;A.aa6(this.TC,D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"DeviceSimulation::RowData"};C.WU={_Init:function(
aArg){this.__proto__=C.WU;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;}
,_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceSimulation::NativeType"
};C.AEu={A4:0,_Init:function(aArg){C.WU._Init.call(this,aArg);this.__proto__=C.AEu;
},_className:"DeviceSimulation::Int32"};C.String={A4:A.jV,_Init:function(aArg){C.
WU._Init.call(this,aArg);this.__proto__=C.String;},_className:"DeviceSimulation::String"
};C.ACz={A4:false,_Init:function(aArg){C.WU._Init.call(this,aArg);this.__proto__=
C.ACz;},_className:"DeviceSimulation::Bool"};C.DeviceClass={AuZ:null,Ajp:null,Abe:
null,CT:function(){var K=this.K;K.Baz.call(this,this);},Init:function(aArg){var K=
this.K;var B;this.ZI(3);A.zX([this,K.Bhx],[B=K.AuZ,B.A_i,B.AUs],0);this.UpdateAutoActions(
Po);K.Baz.call(this,this);this.As8(this);this.As9(this);this.ResetActiveActions(
this);this.ResetAutoActions(this);this.As6(this);this.ResetNoNaisIdListActions(this
);this.ResetNoTransponderListActions(this);this.ResetYoungNoTransponderListActions(
this);var languageMin=0;var languageMax=28;var languageValue=-1;{if(typeof ewLanguage===
'number'&&Number.isInteger(ewLanguage)&&ewLanguage>=languageMin&&ewLanguage<languageMax
){languageValue=ewLanguage;}}if(languageValue>=0)this.An6(languageValue);A.pe([this
,K.AUV],this);},ZI:function(E){this.UpdateActiveScreen(E);},Aw6:function(E){this.
UpdateBatteryChargeState(E);},AFE:function(E){this.UpdateChargeActive(E);},AsI:function(
E){this.UpdateScanState(E);},Axv:function(E){this.UpdateMeasureState(E);},AxJ:function(
E){this.UpdateTempValue(E);},An6:function(E){this.UpdateLanguage(E);},AxK:function(
E){this.UpdateTemperatureUnit(E);},AFC:function(E){this.UpdateBrightness(E);},AF9:
function(E){this.UpdateMonitoring(E);},Ayj:function(){var B;if(A._GetAutoObject(
C.UX).Ayd){this.UpdateMeasureState(1);A._GetAutoObject(A.Device.Helper).ALN(this
);}},Ah9:function(){var B;A._GetAutoObject(A.Device.Helper).Td.Aoq(this);this.UpdateMeasureState(
0);},Ah6:function(){var K=this.K;A.ab5("%s",Qr);this.UpdateScanState(1);A.pe([this
,K.Bhx],this);},Aor:function(){var K=this.K;var B;A.ab5("%s",Qs);K.Ajp.Aoq(this);
this.UpdateScanState(0);},SetSystemTime:function(Aiw){},Ayc:function(){A.Device.
DeviceClass.BbX.call(this);this.ZI(1);},AG1:function(){A.Device.DeviceClass.BbV.
call(this);this.ZI(2);},Dr:function(E){this.UpdateOverlayMenu(E);},AxR:function(
E){this.UpdateUnderTemp(E);},Acx:function(E){this.UpdateSyncState(E);},ADH:function(
){var aString;aString=((((((((((CK+A.abz(0,9).toFixed())+Fi)+A.abz(0,9).toFixed(
))+LL)+Qt)+A.abz(30,90).toFixed())+A.aaR(A.acf.AHs))+LL)+Kc)+A.abz(1,100).toFixed(
))+Ou;return aString;},PopupStateChanged:function(IG,Ae){var AgM=A._NewObject(C.
PopupContext,0);AgM.Id=IG;AgM.EI=Ae;this.Aof.Trigger(AgM,false);},AGy:function(E
){this.UpdateVibrationOnKeypressEnabled(E);},Afx:function(E){this.UpdateVibrationOn(
E);},AxF:function(E){this.UpdateRatingMode(E);},Afm:function(E){this.UpdateFlashLightOn(
E);},UP:function(E){this.UpdateTopLightOn(E);},W4:function(E){this.UpdateRGBTopLight(
E);},Aw4:function(E){this.UpdateAutoRegistrationMode(E);},AsJ:function(E){this.UpdateScanTransponder(
E.Id,E.TransponderType,E.TransponderProtocol);},O6:function(E){this.UpdateDigitsID(
E);},Qd:function(E){this.UpdateOffsetID(E);},AGC:function(E){this.UpdateWeightValue(
E);},Axs:function(E){this.UpdateMassUnit(E);},Asl:function(E){A.Device.DeviceClass.
BbR.call(this,E);this.UpdateActiveActions(E);},Asm:function(E){A.Device.DeviceClass.
BbS.call(this,E);this.UpdateActiveActionsOrder(E);},AkR:function(E){A.Device.DeviceClass.
BbT.call(this,E);this.UpdateAutoActions(E);},AHo:function(){var K=this.K;this.UpdateMeasureState(
1);K.BDz.call(this,this);},Atm:function(){var K=this.K;var B;K.Abe.Aoq(this);this.
UpdateMeasureState(0);},EG:function(E){this.UpdateAnimalType(E);},AxS:function(E
){this.UpdateWeightRecordingMode(E);},AGc:function(E){this.UpdatePredictedTempValue(
E);},Ta:function(Mp){A.ab5("%s%i",Qu,Mp);},AFI:function(E){this.UpdateDemoMode(E
);},AFr:function(E){this.UpdateAgeRegistration(E);},AxT:function(E){this.UpdateWeightRecordingScope(
E);},J7:function(E){this.UpdateGender(E);},Asy:function(E){this.UpdateIDLastUsedMale(
E);},Asx:function(E){this.UpdateIDLastUsedFemale(E);},ZJ:function(E){this.UpdateAnimalListContent(
E);},AFt:function(E){this.UpdateAlarmListAction(E);},AFL:function(E){this.UpdateFlashLightInMeasureState(
E);},Afh:function(E){this.UpdateAnimalInfoContent(E);},AGB:function(E){this.UpdateWatchListAction(
E);},AFN:function(E){this.UpdateFreshCowListAction(E);},ResetActiveActions:function(
G){this.Asl(15359);this.Asm(M4);},ResetAutoActions:function(G){this.AkR(RD);},Aw2:
function(E){this.UpdateAnimalTypesString(E);},AsM:function(E){this.UpdateTemperaturesHighString(
E);},AsN:function(E){this.UpdateTemperaturesLowString(E);},As8:function(G){this.
Aw2(Vc);this.AsN(Aap);this.AsM(Xt);this.AxR(3800);},Axm:function(E){this.UpdateFreshCowsHideMeasured(
E);},AsE:function(E){this.UpdateNaisIdLastUsedMale(E);},AsD:function(E){this.UpdateNaisIdLastUsedFemale(
E);},Axz:function(E){this.UpdateNaisIdIncrementMale(E);},Axy:function(E){this.UpdateNaisIdIncrementFemale(
E);},UpdateFirmware:function(){A.Device.DeviceClass.BbY.call(this);A._GetAutoObject(
A.kR.A7).Cc(53);},An0:function(E){this.UpdateBootloaderMessage(E);},AFo:function(
E){this.UpdateActionListAction(E);},Aw0:function(E){this.UpdateActionListHideMeasured(
E);},UJ:function(E){this.UpdateAnimalIdGenerationMethod(E);},Axe:function(E){this.
UpdateDirectionOfCountingFemale(E);},Axf:function(E){this.UpdateDirectionOfCountingMale(
E);},Axg:function(E){this.UpdateDirectionOfCountingUnisex(E);},Asz:function(E){this.
UpdateIDLastUsedUnisex(E);},AsF:function(E){this.UpdateNaisIdLastUsedUnisex(E);}
,AxA:function(E){this.UpdateNaisIdIncrementUnisex(E);},AkT:function(E){this.UpdateEartagNrAssignmentMode(
E);},Oh:function(E){this.UpdateBreed(E);},AF7:function(E){throw new Error(ID);},
AF1:function(E){throw new Error(ID);},AGw:function(E){throw new Error(ID);},AFy:
function(E){throw new Error(ID);},AFJ:function(E){this.UpdateDryCowListAction(E);
},AKn:function(A1V){var QR;switch(A1V){case 15:QR=false;break;default:QR=true;}return QR;
},AFw:function(E){this.UpdateBirthListView(E);},AGx:function(E){this.UpdateTransferProgress(
E);},AsO:function(E){this.UpdateTransferTarget(E);},Atl:function(){var B;A.pe([B=
A._GetAutoObject(C.Xd),B.BhB],this);},AxE:function(E){this.UpdatePremisesID(E);}
,Axx:function(E){this.UpdateMotherSelectionDriedOffFilter(E);},AFO:function(E){this.
UpdateFreshCowSpan(E);},AxQ:function(E){this.UpdateUSBDevice(E.Aak,E.Atv,E.As0);
},Ayi:function(){var K=this.K;var B;var AKs=A._NewObject(C.A61,0);this.Es.FileName=
K.Bko.call(this,this.Es.Wc);switch(this.Es.Wc){case 1:AKs.BAf((C.Sv.isPrototypeOf(
B=this.Es)?B:null));break;case 2:AKs.BAb((C.Sv.isPrototypeOf(B=this.Es)?B:null));
break;case 3:AKs.BAi((C.Sv.isPrototypeOf(B=this.Es)?B:null));break;case 4:AKs.BAg((
C.Sv.isPrototypeOf(B=this.Es)?B:null));break;case 5:{var BEl=A._NewObject(C.Bbk,
0);BEl.BAd((C.Sv.isPrototypeOf(B=this.Es)?B:null));}break;default:throw new Error(
Tr+this.Es.Wc.toFixed());}},ArZ:function(){return true;},Ari:function(){var K=this.
K;switch(this.Es.Wc){case 1:A._GetAutoObject(A.Device.Device).AV(72,true,A.jV,0,[
this,K.AA8]);break;case 2:A._GetAutoObject(A.Device.Device).AV(90,true,A.jV,0,[this
,K.AA8]);break;case 3:A._GetAutoObject(A.Device.Device).AV(99,true,A.jV,0,[this,
K.AA8]);break;case 4:A._GetAutoObject(A.Device.Device).AV(119,true,A.jV,0,[this,
K.AA8]);break;case 5:A._GetAutoObject(A.Device.Device).AV(122,true,A.jV,0,[this,
K.AA8]);break;default:throw new Error(Aaq+this.Es.Wc.toFixed());}},AGj:function(
E){throw new Error(ID);},Aw1:function(E){this.UpdateAnimalIdAutoGenerationMethod(
E);},AGl:function(E){this.UpdateShutdownTimer(E);},As9:function(G){this.Aw3(Vd);
this.AsS(Aar);this.AsR(Xu);this.AsQ(Aas);this.AsT(Aat);},AsR:function(E){this.UpdateWeightGainsHighString(
E);},AsS:function(E){this.UpdateWeightGainsLowString(E);},Aw3:function(E){this.UpdateAnimalTypesWeightGainsString(
E);},AsQ:function(E){this.UpdateWeightGainsAverageString(E);},AsT:function(E){this.
UpdateWeightValueBirthString(E);},Axh:function(E){this.UpdateEvaluationAnimalType(
E);},AxI:function(E){this.UpdateStartScreen(E);},AEy:function(){return 1;},AEz:function(
){return 1;},AF6:function(E){this.UpdateMaximumAgeNewOnFarm(E);},AxO:function(E){
this.UpdateTransponderAssignmentIdChangeMethod(E);},NE:function(E){this.UpdateWhereAbouts(
E);},Aso:function(E){this.UpdateActiveMassRecordingFields(E);},Asp:function(E){this.
UpdateActiveMassRecordingFieldsOrder(E);},As6:function(G){this.Aso(A.jV);this.Asp(
Ve);},AF4:function(E){this.UpdateMassRecordingDateOfBirthMandatory(E);},Yk:function(
){A._GetAutoObject(C.Xd).Aw5(true);return true;},Aq5:function(){var B;A._GetAutoObject(
C.Xd).Aq5(this);return true;},Aq4:function(){var B;A.pe([B=A._GetAutoObject(C.Xd
),B.Aq4],this);return true;},Aq6:function(){var B;A.pe([B=A._GetAutoObject(C.Xd)
,B.BiF],this);return true;},Axu:function(E){this.UpdateMaxWeightValuePrecision(E
);},AxB:function(E){this.UpdateNoNaisIdListActions(E);},ResetNoNaisIdListActions:
function(G){this.AxB(Xv);},AxC:function(E){this.UpdateNoTransponderListActions(E
);},ResetNoTransponderListActions:function(G){this.AxC(Pp);},AxV:function(E){this.
UpdateYoungNoTransponderListActions(E);},ResetYoungNoTransponderListActions:function(
G){this.AxV(Pp);},AxP:function(E){this.UpdateTransponderUnlinkIdChangeMethod(E);
},Are:function(Fw,Aph,AJV){this.Es.E9();this.Es.BH=Fw;this.Es.Wc=Aph;this.Es.AVP=
AJV;this.Es.EQ(1);},AFx:function(E){this.UpdateBirthRegistrationsListResetOnExport(
E);},AGd:function(E){this.UpdatePurchasedListResetOnExport(E);},Aw$:function(E){
this.UpdateCountry(E);},O7:function(E){this.UpdateIsRegistrationNoticePending(E);
},Ata:function(){this.Es.EQ(2);this.Ayi();},BDj:function(G){switch(this.Ir){case
34:case 35:case 32:case 45:case 49:case 55:case 80:{this.UpdateScanTransponder(12310020
,1,0);this.UpdateScanState(2);}break;case 15:break;default:this.UpdateScanState(
4);}},Bhx:function(G){var K=this.K;var B;if((this.ScanState===1)&&K.AuZ.AHj)K.Ajp.
Aoo(this);A.ab5("%s",Aau);},BDz:function(G){var K=this.K;var B;if((this.MeasureState===
1)&&K.AuZ.Ayd)K.Abe.Aoo(this);},BEg:function(G){this.UpdateMeasureState(3);},AUV:
function(G){var K=this.K;var B;A.zX([B=A._GetAutoObject(A.Device.Helper),B.ALN],[
B=K.AuZ,B.A_j,B.AUt],0);this.Sh.AFH(A._GetAutoObject(A.Device.Helper).A72(8));this.
SW.AFH(A._GetAutoObject(A.Device.Helper).A72(8));},Baz:function(G){var AAh=A._NewObject(
A.Device.Ayh,0);AAh.OnSetTimestamp(0);AAh.AF2(1);AAh.AF8(0);AAh.AGg(0);this.SW=AAh;
var AzM=A._NewObject(A.Device.Ayh,0);AzM.OnSetTimestamp(0);AzM.AF2(1);AzM.AF8(0);
AzM.AGg(6);this.Sh=AzM;var Aml=A._NewObject(A.Device.Av7,0);Aml.AFZ(1);Aml.AF0(0
);Aml.AFY(0);Aml.AGu(1);Aml.AGv(0);Aml.AGt(0);Aml.OnSetTimestamp(0);this.Rg=Aml;
var AmP=A._NewObject(A.Device.Av7,0);AmP.AFZ(1);AmP.AF0(0);AmP.AFY(0);AmP.AGu(1);
AmP.AGv(0);AmP.AGt(0);AmP.OnSetTimestamp(0);this.Tj=AmP;this.Ah5=A.aaR(A.acf.Unknown
);},AA8:function(G){var K=this.K;var B;var At=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!At)return;if(At.PopupState===7){var A3U=A.jV;switch(this.Es.Wc){case
2:case 1:case 4:case 3:A3U=Ov;break;case 5:A3U=RE;break;default:throw new Error(
Tr+this.Es.Wc.toFixed());}K.BAC.call(this,this.Es.FileName,A3U,(C.Sv.isPrototypeOf(
B=this.Es)?B:null).Anh);this.Es.E9();}else if(At.PopupState===8)this.Es.E9();},Bko:
function(Aph){var Auq=A.jV;var Ac=A._NewObject(A.Core.Bp,0);Ac.Initialize(A._GetAutoObject(
A.Device.Helper).Dq());switch(Aph){case 1:Auq=Ac.Format(Xw);break;case 2:Auq=Ac.
Format(Xx);break;case 3:Auq=Ac.Format(Vf);break;case 4:Auq=Ac.Format(Xy);break;case
5:Auq=Ac.Format(Aav);break;default:throw new Error(Tr+Aph.toFixed());}return Auq;
},BAC:function(aFilename,aMimeType,aContent){{var bb=new Blob([aContent],{type:aMimeType
});var a=document.createElement('a');a.download=aFilename;a.href=window.URL.createObjectURL(
bb);a.click();}},_Init:function(aArg){var K=this.K;A.acl.Gp._Init.call(K.Ajp={I:
this},0);A.acl.Gp._Init.call(K.Abe={I:this},0);K.__proto__=C.DeviceClass;this.Aw6(
100);this.An6(1);this.Asy(200);this.Asx(100);this.AsE(276000912345678);this.AsD(
276000923456789);this.Asz(500);this.AsF(276000901234567);this.Oh(1);K.Ajp.HT(1);
K.Ajp.Fu(1000);K.Abe.W5(0);K.Abe.HT(1);K.Abe.Fu(750);K.Abe.B5=50000;this.Es=A._NewObject(
C.Sv,0);K.Ajp.SY=[this,K.BDj];K.AuZ=A._GetAutoObject(C.UX);K.Abe.SY=[this,K.BEg];
K.Abe.Q=[this,this.AFl,this.AJC];K.Init.call(this,aArg);A.h7++;},_Done:function(
){var K=this.K;K.__proto__=null;K.Ajp._Done();K.Abe._Done();A.h7--;},_ReInit:function(
){var K=this.K;K.Ajp._ReInit();K.Abe._ReInit();K.CT.call(this);},_Mark:function(
D){var B;if((B=this.AuZ)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ajp)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Abe)._cycle!=D)B._Mark(B._cycle=D);},_variants:
function(){return A.aco.DeviceClass._variants();},_className:"DeviceSimulation::DeviceClass"
};C.AHG={A4:0,_Init:function(aArg){C.WU._Init.call(this,aArg);this.__proto__=C.AHG;
},_className:"DeviceSimulation::UInt8"};C.AHE={A4:0,_Init:function(aArg){C.WU._Init.
call(this,aArg);this.__proto__=C.AHE;},_className:"DeviceSimulation::UInt32"};C.
HelperClass={A5w:0,AGm:function(E){var K=this.K;K.A5w=K.A5w+(E-this.Dq());A.Device.
HelperClass.BbU.call(this,E);},Dq:function(){var K=this.K;return A.Device.HelperClass.
BbQ.call(this)+K.A5w;},_Init:function(aArg){var K=this.K;K.__proto__=C.HelperClass;
A.h7++;},_Done:function(){var K=this.K;K.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){},_variants:function(){return this;},_className:"DeviceSimulation::HelperClass"
};C.BaF={Ayd:true,AHj:false,AUs:function(E){if(this.AHj===E)return;this.AHj=E;A.
abo([this,this.A_i,this.AUs],0);},A_i:function(){return this.AHj;},AUt:function(
E){if(this.Ayd===E)return;this.Ayd=E;A.abo([this,this.A_j,this.AUt],0);},A_j:function(
){return this.Ayd;},_Init:function(aArg){this.__proto__=C.BaF;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"DeviceSimulation::SimulationConfigClass"};C.UX={_Init:function(){C.BaF._Init.call(
this,0);},_ReInit:function(){},_variants:function(){return A.aco.UX._variants();
},_this:null};C.PopupContext={EI:1,Id:0,_Init:function(aArg){this.__proto__=C.PopupContext;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:
0,_observers:null,_className:"DeviceSimulation::PopupContext"};C.Rating={Cj:function(
AH){var HJ=A.Device.Rating.BbW.call(this,AH);if(HJ){var RP=A._GetAutoObject(A.Device.
Device).Am;var Ad=A._GetAutoObject(A.Device.Device).Am.L9(0,this.AnimalId);if(Ad
!==-1){var Jy=RP.OT();if(Jy<=0)A.ab5("%s",Xz);else{var Cz=A._NewObject(A.Device.
Animal,0);Cz.EP(Ad,RP);if((this.Temperature>0)&&(Cz.TimestampLastTemperature<this.
Timestamp)){RP.Bax(Ad,5,this.Temperature);RP.Alg(Ad,17,this.RatingTemperature);RP.
AcN(Ad,30,this.Timestamp);}if(this.BodyWeight>0){if(Cz.TimestampLastWeighing<=this.
Timestamp){RP.AVz(Ad,18,this.BodyWeight);RP.AcN(Ad,19,this.Timestamp);}if(!Cz.TimestampFirstWeighing||(
Cz.TimestampFirstWeighing>=this.Timestamp)){RP.AVz(Ad,23,this.BodyWeight);RP.AcN(
Ad,24,this.Timestamp);RP.Hr(Ad,25,this.Id);}}if(A._GetAutoObject(A.Device.Helper
).AGV(this)){var L6=A._GetAutoObject(A.Device.Helper).ADL(this);RP.Alg(Ad,13,L6);
RP.AcN(Ad,31,this.Timestamp);}RP.OV(Jy);}}}return HJ;},_Init:function(aArg){var K=
this.K;K.__proto__=C.Rating;A.h7++;},_Done:function(){var K=this.K;K.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){},_variants:function(){return this;
},_className:"DeviceSimulation::Rating"};C.Qh={Gl:A.abi(512,null,null),PE:0,AKc:
0,ALV:0,A5z:A.abi(10,0,{0:3600,1:3750,2:3900,3:4200,4:3780,5:3600,6:3900,7:4010,
8:4020,9:4030}),ALs:0,A42:A.abi(10,0,{0:5,1:4,2:3,3:1,4:2,5:1,6:1,7:1,8:1,9:1}),
Bfn:512,AAL:-1,A2u:A.abi(15,0,{0:2,1:2,2:2,3:2,4:2,5:3,6:3,7:3,8:3,9:3,10:1,11:1
,12:1,13:1,14:1}),Ags:false,CH:function(Ad,A5){var Be=this.Uf(Ad);if(!!Be)return Be.
CH(A5);return 0;},Wj:function(Ad,A5){var Be=this.Uf(Ad);if(!!Be)return Be.Wj(A5);
return A.jV;},H_:function(Ad,A5){var Be=this.Uf(Ad);if(!!Be)return Be.H_(A5);return false;
},Wk:function(Ad,A5){var Be=this.Uf(Ad);if(!!Be)return Be.Wk(A5);return 0;},SF:function(
Ad,A5){var Be=this.Uf(Ad);if(!!Be)return Be.SF(A5);return 0;},OT:function(){if(this.
Ags)throw new Error(XA);this.Ags=true;return 12345;},OV:function(Aps){if(!this.Ags
)throw new Error(Ts);if(Aps!==12345)throw new Error(Tt);this.Ags=false;return true;
},Y1:function(){return this.A56(A._NewObject(C.AG4,0));},Z5:function(Ad,A5,C3){var
Be=this.Uf(Ad);if(!!Be)return Be.Z5(A5,C3);return false;},Hr:function(Ad,A5,C3){
var Be=this.Uf(Ad);if(!!Be)return Be.Hr(A5,C3);return false;},Z4:function(Ad,A5,
C3){var Be=this.Uf(Ad);if(!!Be)return Be.Z4(A5,C3);return false;},Op:function(Ad
,A5,C3){var Be=this.Uf(Ad);if(!!Be)return Be.Op(A5,C3);return false;},Z3:function(
Ad,A5,C3){var Be=this.Uf(Ad);if(!!Be)return Be.Z3(A5,C3);return false;},OnSetId:
function(E){if(this.Id===E)return;this.Id=E;this.BdZ();switch(this.Id){case 0:{this.
Bfn=256;A.pe([this,this.Bx5],this);}break;case 1:A.pe([this,this.Bx7],this);break;
case 3:A.pe([this,this.Bx4],this);break;case 4:A.pe([this,this.Bx6],this);break;
case 2:break;default:throw new Error(RF+this.Id.toFixed());}},B8:function(){return this.
PE;},K2:function(Ad,A5){var Be=this.Uf(Ad);if(!!Be)return Be.K2(A5);return 0;},UW:
function(Ad,A5,C3){var Be=this.Uf(Ad);if(!!Be)return Be.UW(A5,C3);return false;}
,E9:function(){this.BdZ();return true;},HP:function(){return this.Bfn;},A56:function(
Ad){if(this.PE>=512)throw new Error(Aaw);this.Gl.Set(this.PE,Ad);this.PE=this.PE+
1;switch(this.Id){case 0:{this.AAL=this.PE;this.Hr(this.PE-1,0,this.AAL);}break;
case 1:{this.AAL=this.PE-1;this.Hr(this.PE-1,0,this.AAL);}break;default:;}A.pe([
this,this.AkK],this);return this.PE-1;},Uf:function(aIndex){if((aIndex<0)||(aIndex>=
512))return null;return this.Gl.Get(aIndex);},BdZ:function(){var O;for(O=0;O<512;
O=O+1)this.Gl.Set(O,null);this.PE=0;this.AKc=0;this.ALs=0;this.ALV=0;A.pe([this,
this.AkK],this);},AKY:function(){this.AKc=(this.AKc+1)%15;return this.A2u.Get(this.
AKc);},A3k:function(){this.ALV=(this.ALV+1)%10;return this.A5z.Get(this.ALV);},AKK:
function(G){if(this.K&&this.K.AKK)return this.K.AKK.apply(this,arguments);else return C.
Qh.Byc.apply(this,arguments);},Byc:function(G){var B;var OD=true;this.A2(276000312310001
,10,1,A._GetAutoObject(A.Device.Helper).Ah$(12),0,1,true,true,false,true,39000,0
,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(
A.Device.Device).AF);this.A2(12310020,20,12,A._GetAutoObject(A.Device.Helper).Ah$(
12),0,0,false,false,true,true,36500,0,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(
A.Device.Device).A3,A._GetAutoObject(A.Device.Device).AF);this.A2(276000312310021
,10,1,A._GetAutoObject(A.Device.Helper).Ah$(9),0,0,true,false,false,true,37200,0
,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(
A.Device.Device).AF);this.A2(276000312310022,20,2,A._GetAutoObject(A.Device.Helper
).Ah$(830),0,1,false,false,false,true,41200,A._GetAutoObject(A.Device.Helper).Ah$(
1),1,true,1,false,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(
A.Device.Device).AF);this.A2(276000312310023,20,2,A._GetAutoObject(A.Device.Helper
).Ah$(1200),0,1,false,false,false,true,43500,A._GetAutoObject(A.Device.Helper).Ah$(
8),2,false,1,false,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(
A.Device.Device).AF);this.A2(276000312310026,20,2,A._GetAutoObject(A.Device.Helper
).Ah$(8),0,0,true,false,false,true,34000,0,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(
A.Device.Device).A3,A._GetAutoObject(A.Device.Device).AF);var O;var BhJ=0;for(O=
1;O<=7;O=O+1){BhJ=3680+(20*O);OD=BhJ>3800;this.A2(276000312310050+(((B=O)<0)?B+0x10000000000000000:
B),30+(O%3),3,A._GetAutoObject(A.Device.Helper).Ah$(7-O),0,1,OD,false,false,true
,36000+(O*900),0,0,false,0,true,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device
).A3,A._GetAutoObject(A.Device.Device).AF);}},Bx5:function(s){this.AKK(s);},AKM:
function(G){if(this.K&&this.K.AKM)return this.K.AKM.apply(this,arguments);else return C.
Qh.Bye.apply(this,arguments);},Bye:function(G){var Ac=A._GetAutoObject(A.Device.
Helper).Dq();var O;Ac=Ac-2678400;var AiZ;var Beg;for(O=0;O<32;O=O+1){var A24=this.
BA1();for(;A24>0;A24=A24-1){AiZ=this.A3k();Beg=A._GetAutoObject(A.Device.Converter
).Atn(0,AiZ);this.AG(Ac,12310020,AiZ,Beg,this.AKY(),this.AKY(),this.AKY(),this.AKY(
),0);}Ac=Ac+86400;}Ac=Ac-86400;this.AG(Ac,12310020,0,0,0,0,0,0,43700);this.AG(Ac-
86400,276000312310001,0,0,0,0,0,0,49800);this.AG(Ac,276000312310001,0,0,0,0,0,0,
51000);AiZ=this.A3k();this.AG(Ac,276000312310001,AiZ,A._GetAutoObject(A.Device.Converter
).Atn(0,AiZ),1,3,3,3,0);AiZ=this.A3k();this.AG(Ac-86400,276000312310022,3800,A._GetAutoObject(
A.Device.Converter).Atn(1,3800),2,3,3,3,0);this.AG(Ac,276000312310022,AiZ,A._GetAutoObject(
A.Device.Converter).Atn(1,AiZ),2,3,3,3,0);},Bx7:function(s){this.AKM(s);},A2:function(
IG,ByE,ByU,Bc3,AtY,Mk,ByM,ByQ,ByO,ByP,M9,Byo,ByS,ByN,Er,AJP,Adl,AJN,Agb,ByZ,BBm,
BBn,Byt,By1){var Cz=A._NewObject(A.Device.Animal,0);Cz.Gu();Cz.AxU(0);Cz.Afs(0);
Cz.UN(false);Cz.Ak0(false);if(BBn)Cz.ND(IG);if(BBm)Cz.NB(IG);Cz.S5(A._GetAutoObject(
A.Device.Helper).QZ(IG,By1&0xFF,Byt&0xFF)|0);Cz.Acs(ByE);Cz.An7(ByU);Cz.Rl(Bc3);
Cz.AkS(AtY);Cz.J7(Mk);Cz.Aom(ByM);Cz.AHc(ByQ);Cz.Afp(ByP);Cz.UN(ByO);Cz.AsA(ByN);
Cz.Axq(ByS);Cz.Axb(Byo);Cz.EG(Er);Cz.O7(AJP);Cz.Oh(Adl);Cz.AkU(AJN);Cz.NE(Agb);Cz.
An9(ByZ);Cz.Cj(this);if(M9>0)A._GetAutoObject(C.As1).AG(Bc3,IG,0,0,0,0,0,0,M9);}
,AG:function(Mj,Adj,Apq,By_,Byy,Byz,Byh,Bza,Byj){var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();var BdH=A._GetAutoObject(C.Am1).APe(26,Adj);if(BdH>=0)B3.OnSetAnimalId(
A._GetAutoObject(C.Am1).CH(BdH,0));else A.ab5("%s%U",Tu,Adj);B3.OnSetTimestamp(Mj
);B3.OnSetTemperature(Apq);B3.OnSetRatingTemperature(By_);B3.OnSetFaeces(Byy);B3.
OnSetFeed(Byz);B3.OnSetAppearance(Byh);B3.OnSetRespiratory(Bza);B3.OnSetBodyWeight(
Byj);B3.Cj(this);},A7E:function(aColumn,A8){var O;for(O=0;O<this.PE;O=O+1)if(this.
Gl.Get(O).CH(aColumn)===A8)return O;return-1;},BA1:function(){this.ALs=(this.ALs+
1)%10;return this.A42.Get(this.ALs);},AKJ:function(G){if(this.K&&this.K.AKJ)return this.
K.AKJ.apply(this,arguments);else return C.Qh.Byb.apply(this,arguments);},Byb:function(
G){this.Amf(10,Aax);this.Amf(20,AfY);this.Amf(30,Aay);this.Amf(31,XB);this.Amf(32
,Aaz);},Bx4:function(s){this.AKJ(s);},Amf:function(IG,ByF){var AJ8=A._NewObject(
A.Device.AnimalGroup,0);AJ8.Gu();AJ8.OnSetId(IG);AJ8.AFQ(ByF);AJ8.Cj(this);},AbS:
function(){return this.AAL;},APe:function(aColumn,A8){var O;for(O=0;O<this.PE;O=
O+1)if(this.Gl.Get(O).K2(aColumn)===A8)return O;return-1;},AKL:function(G){if(this.
K&&this.K.AKL)return this.K.AKL.apply(this,arguments);else return C.Qh.Byd.apply(
this,arguments);},Byd:function(G){this.AaY(2016,216,6);this.AaY(2017,217,7);this.
AaY(2018,218,8);this.AaY(2019,219,9);this.AaY(2020,220,10);this.AaY(2021,221,11);
},Bx6:function(s){this.AKL(s);},AaY:function(Ads,Bys,Byr){var Vu=A._NewObject(A.
Device.CalfDeregistrations,0);Vu.Gu();Vu.Ak4(Ads);Vu.Axd(Bys);Vu.Axc(Byr);Vu.Cj(
this);},_Init:function(aArg){A.Device.ITable._Init.call(this,aArg);(this.Gl=[]).
__proto__=C.Qh.Gl;(this.A5z=[]).__proto__=C.Qh.A5z;(this.A42=[]).__proto__=C.Qh.
A42;(this.A2u=[]).__proto__=C.Qh.A2u;this.__proto__=C.Qh;var Kd=this._variants();
if(Kd){this.K={};Kd._Init.call(this,aArg);}},_Done:function(){if(this.K)this.K._Done.
call(this);this.__proto__=A.Device.ITable;A.Device.ITable._Done.call(this);},_ReInit:
function(){A.Device.ITable._ReInit.call(this);if(this.K)this.K._ReInit.call(this
);},_Mark:function(D){var B;A.Device.ITable._Mark.call(this,D);A.aa6(this.Gl,D);
if(this.K)this.K._Mark(D);},_variants:function(){return A.aco.Qh._variants();},K:
null,_className:"DeviceSimulation::TableData"};C.Am1={_Init:function(){C.Qh._Init.
call(this,0);this.OnSetId(0);},_ReInit:function(){},_variants:function(){return this;
},_this:null};C.Avm={_Init:function(){C.Qh._Init.call(this,0);this.OnSetId(3);},
_ReInit:function(){},_variants:function(){return this;},_this:null};C.As1={_Init:
function(){C.Qh._Init.call(this,0);this.OnSetId(1);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.GQ={Al$:A.abi(512,null,null),Fb:null,ApV:
0,CH:function(Ad,A5){var Be=this.AaW(Ad);if(!!Be)return Be.CH(A5);return 0;},Wj:
function(Ad,A5){var Be=this.AaW(Ad);if(!!Be)return Be.Wj(A5);return A.jV;},H_:function(
Ad,A5){var Be=this.AaW(Ad);if(!!Be)return Be.H_(A5);return false;},OnSetId:function(
E){if(this.Id===E)return;this.Id=E;switch(this.Id){case 0:this.AGE(A._GetAutoObject(
C.Am1));break;case 1:this.AGE(A._GetAutoObject(C.As1));break;case 3:this.AGE(A._GetAutoObject(
C.Avm));break;case 4:this.AGE(A._GetAutoObject(C.Avw));break;case 2:break;default:
throw new Error(RF+this.Id.toFixed());}},B8:function(){if(!!this.Filter)return this.
ApV;else if(!!this.Fb)return this.Fb.PE;return 0;},Bk:function(E){A.Device.ITable.
Bk.call(this,E);this.A2s(this);},Wk:function(Ad,A5){var Be=this.AaW(Ad);if(!!Be)
return Be.Wk(A5);return 0;},SF:function(Ad,A5){var Be=this.AaW(Ad);if(!!Be)return Be.
SF(A5);return 0;},OT:function(){if(!!this.Fb)return this.Fb.OT();return-1;},OV:function(
Aps){var HJ=false;if(!!this.Fb)HJ=this.Fb.OV(Aps);if(HJ)A.pe([this,this.A2s],this
);return HJ;},Y1:function(){if(!!this.Filter)throw new Error(AaA+A._GetAutoObject(
A.Device.Converter).Bj5(this.Id,this.Filter));if(!!this.Fb)return this.Fb.A56(A.
_NewObject(C.AG4,0));return-1;},Z5:function(Ad,A5,C3){if(!this.Fb.Ags)throw new Error(
Vg);var Be=this.AaW(Ad);if(!!Be)return Be.Z5(A5,C3);return false;},Hr:function(Ad
,A5,C3){if(!this.Fb.Ags)throw new Error(Vg);var Be=this.AaW(Ad);if(!!Be)return Be.
Hr(A5,C3);return false;},Z4:function(Ad,A5,C3){if(!this.Fb.Ags)throw new Error(Vg
);var Be=this.AaW(Ad);if(!!Be)return Be.Z4(A5,C3);return false;},Op:function(Ad,
A5,C3){if(!this.Fb.Ags)throw new Error(Vg);var Be=this.AaW(Ad);if(!!Be)return Be.
Op(A5,C3);return false;},Z3:function(Ad,A5,C3){if(!this.Fb.Ags)throw new Error(Vg
);var Be=this.AaW(Ad);if(!!Be)return Be.Z3(A5,C3);return false;},L9:function(aColumn
,A8){if(!!this.Filter){var O;for(O=0;O<this.ApV;O=O+1)if(this.Al$.Get(O).CH(aColumn
)===A8)return O;return-1;}else if(!!this.Fb)return this.Fb.A7E(aColumn,A8);return-
1;},K2:function(Ad,A5){var Be=this.AaW(Ad);if(!!Be)return Be.K2(A5);return 0;},UW:
function(Ad,A5,C3){if(!this.Fb.Ags)throw new Error(Vg);var Be=this.AaW(Ad);if(!!
Be)return Be.UW(A5,C3);return false;},AeO:function(aColumn,A8){if(!!this.Filter){
var O;for(O=0;O<this.ApV;O=O+1)if(this.Al$.Get(O).K2(aColumn)===A8)return O;return-
1;}else if(!!this.Fb)return this.Fb.APe(aColumn,A8);return-1;},E9:function(){if(
!!this.Fb)return this.Fb.E9();return false;},Aj8:function(aColumn,A8){if(!!this.
Fb)return this.Fb.A7E(aColumn,A8)>=0;return false;},AeH:function(aColumn,A8){if(
!!this.Fb)return this.Fb.APe(aColumn,A8)>=0;return false;},HP:function(){if(!!this.
Fb)return this.Fb.HP();return 0;},AbS:function(){if(!!this.Fb)return this.Fb.AbS(
);return-1;},Q1:function(){if(!!this.Fb)return this.Fb.PE;return 0;},A2s:function(
G){this.A2G();if(!!this.Filter&&!!this.Fb){var O;for(O=0;O<this.Fb.B8();O=O+1){var
A28=true;var Aw=this.Filter.APs();var Be=this.Fb.Uf(O);if(!!Be)while(A28&&!!Aw){
A28=Be.Bk4(Aw);Aw=this.Filter.APx(Aw);}else A.ab5("%s",((KN+O.toFixed())+Ada)+this.
Fb.B8().toFixed());if(A28){this.Al$.Set(this.ApV,this.Fb.Gl.Get(O));this.ApV=this.
ApV+1;}}}A.pe([this,this.AkK],this);},A2G:function(){var O;for(O=0;O<512;O=O+1)this.
Al$.Set(O,null);this.ApV=0;},AGE:function(E){if(this.Fb===E)return;if(!!this.Fb)
A.z9([this,this.A5x],this.Fb,0);this.Fb=E;if(!!this.Fb){A.zV([this,this.A5x],this.
Fb,0);A.pe([this,this.A5x],this);}},A5x:function(G){A.pe([this,this.A2s],this);}
,AaW:function(aIndex){if(!!this.Filter){if((aIndex<0)||(aIndex>=512))return null;
else return this.Al$.Get(aIndex);}else if(!!this.Fb)return this.Fb.Uf(aIndex);A.
ab5("%s",LM+aIndex.toFixed());return null;},_Init:function(aArg){A.Device.ITable.
_Init.call(this,aArg);(this.Al$=[]).__proto__=C.GQ.Al$;this.__proto__=C.GQ;},_Mark:
function(D){var B;A.Device.ITable._Mark.call(this,D);A.aa6(this.Al$,D);if((B=this.
Fb)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"DeviceSimulation::FilteredTable"
};C.BaG={KV:null,Ad4:null,OR:null,ANw:false,ACw:true,A5q:function(G){switch(A._GetAutoObject(
A.Device.Device).SyncState){case 0:{A._GetAutoObject(A.Device.Device).Acx(1);this.
Ad4.Aq(true);}break;case 1:{A._GetAutoObject(A.Device.Device).Acx(2);A._GetAutoObject(
A.Device.Device).AsO(A._GetAutoObject(A.Device.Device).Am.Q1());this.KV.Fu(A._GetAutoObject(
A.Device.Device).AfO*50);this.KV.B5=A._GetAutoObject(A.Device.Device).AfO;this.KV.
Aq(true);}break;case 2:{A._GetAutoObject(A.Device.Device).Acx(3);this.Ad4.Aq(true
);}break;case 3:{A._GetAutoObject(A.Device.Device).Acx(4);A._GetAutoObject(A.Device.
Device).AsO(A._GetAutoObject(A.Device.Device).Am.Q1());this.KV.Fu(A._GetAutoObject(
A.Device.Device).AfO*50);this.KV.B5=A._GetAutoObject(A.Device.Device).AfO;this.KV.
Aq(true);}break;case 4:{A._GetAutoObject(A.Device.Device).Acx(5);this.Ad4.Aq(true
);}break;case 5:A.pe([this,this.BhB],this);break;case 7:case 6:break;default:A.ab5(
"%s%e",Aif,A._GetAutoObject(A.Device.Device).SyncState);}},BCF:function(G){this.
Ad4.Aq(false);A.pe([this,this.A5q],this);},BDI:function(G){switch(A._GetAutoObject(
A.Device.Device).SyncState){case 0:case 6:case 7:{A._GetAutoObject(A.Device.Device
).Acx(0);A.pe([this,this.A5q],this);}break;default:;}},BhB:function(G){this.Ad4.
Aq(false);this.KV.Aq(false);A._GetAutoObject(A.Device.Device).Acx(0);},Aw5:function(
E){if(this.ACw===E)return;this.ACw=E;A.abo([this,this.Bl4,this.Aw5],0);},Aq4:function(
G){var B;this.OR.Cy=true;this.OR.B5=false;this.OR.Fu(100);this.OR.HT(1);this.OR.
Q=[this,this.ATf,this.ATQ];A.pe([B=this.OR,B.Aoo],this);},BiF:function(G){var B;
this.OR.Cy=true;this.OR.B5=false;this.OR.Fu(400);this.OR.UM(200);this.OR.HT(3);this.
OR.Q=[this,this.ATf,this.ATQ];this.Aw5(false);A.pe([B=this.OR,B.Aoo],this);},ATQ:
function(E){if(this.ANw===E)return;this.ANw=E;A.abo([this,this.ATf,this.ATQ],0);
},Aq5:function(G){var B;this.OR.Aoq(this);this.Aw5(false);},Bzt:function(XX){var
AL8=A._NewObject(A.Device.AWy,0);if(XX){AL8.AUG(6);AL8.AUi(16900);AL8.AUI(1529);
}A._GetAutoObject(A.Device.Device).AxQ(AL8);this.Aw5(XX);},Bl4:function(){return this.
ACw;},ATf:function(){return this.ANw;},_Init:function(aArg){A.acl.Gp._Init.call(
this.KV={I:this},0);A.Core.Timer._Init.call(this.Ad4={I:this},0);A.acl.T6._Init.
call(this.OR={I:this},0);this.__proto__=C.BaG;var B;this.KV.HT(1);this.Ad4.Qe(2000
);this.KV.SY=[this,this.A5q];this.KV.Q=[B=A._GetAutoObject(A.Device.Device),B.ATG
,B.A1u];this.Ad4.MV=[this,this.BCF];A.h7++;},_Done:function(){this.__proto__=null;
this.KV._Done();this.Ad4._Done();this.OR._Done();A.h7--;},_ReInit:function(){this.
KV._ReInit();this.Ad4._ReInit();this.OR._ReInit();},_Mark:function(D){var B;if((
B=this.KV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ad4)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.OR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceSimulation::SimulationHelperClass"
};C.Xd={_Init:function(){C.BaG._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AHF={A4:0,_Init:function(aArg){C.WU._Init.
call(this,aArg);this.__proto__=C.AHF;},_className:"DeviceSimulation::UInt64"};C.
Avw={_Init:function(){C.Qh._Init.call(this,0);this.OnSetId(4);},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.FactoryResetScope={Dx:function(
){return 1;},_Init:function(aArg){var K=this.K;K.__proto__=C.FactoryResetScope;this.
BL.Set(0,1);A.h7++;},_Done:function(){var K=this.K;K.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){},_variants:function(){return this;},_className:"DeviceSimulation::FactoryResetScope"
};C.Yl={Aer:null,CD:function(G){var K=this.K;A.ab5("%s",AoJ);K.Aer.Aq(true);},E7:
function(G){var K=this.K;if(K.Aer.Bw===true){K.Aer.Aq(false);A.ab5("%s",NJ);}},BlV:
function(G){var K=this.K;K.Aer.Aq(false);A._GetAutoObject(A.kR.A7).Acy(A._GetAutoObject(
A.Device.Device).Ayk);},_Init:function(aArg){var K=this.K;A.Core.Timer._Init.call(
K.Aer={I:this},0);K.__proto__=C.Yl;this.Ae_.H(XC);K.Aer.Qe(1500);this.UY.R(AoK);
this.UY.Y(true);this.Ae_.Ax(A.aaL(A.ach.ASq));K.Aer.MV=[this,K.BlV];A.h7++;},_Done:
function(){var K=this.K;K.__proto__=null;K.Aer._Done();A.h7--;},_ReInit:function(
){var K=this.K;K.Aer._ReInit();},_Mark:function(D){var B;if((B=this.Aer)._cycle!=
D)B._Mark(B._cycle=D);},_variants:function(){return this;},_className:"DeviceSimulation::BootScreen"
};C.Sv={Anh:A.jV,E9:function(){A.Device.Sv.E9.call(this);this.Anh=A.jV;},_Init:function(
aArg){A.Device.Sv._Init.call(this,aArg);this.__proto__=C.Sv;},_className:"DeviceSimulation::DataExportContext"
};C.A61={BAf:function(Ke){var B;var Il;var Cz=A._NewObject(A.Device.Animal,0);var
O;var TN=0;Il=AfZ;for(O=0;O<A._GetAutoObject(A.Device.Device).Am.B8();O++){Cz.EP(
O,A._GetAutoObject(A.Device.Device).Am);if(Cz.IsRegistrationNoticePending&&(Cz.NaisId>
0)){Il=Il+this.BAH(Cz);TN++;}}Ke.Anh=Il;Ke.As$=TN;Ke.EQ(3);},ApY:function(Ml){if(
!Ml)return A.jV;return Ml.toFixed();},A3f:function(Adm){var Av=A._NewObject(A.Core.
Bp,0);Av.Initialize(Adm);return Av.Format(Adb);},Bes:function(Adl){if(!Adl)return A.
jV;return A._GetAutoObject(A.Device.Converter).A6G(Adl).toFixed();},Bep:function(
Mk){var result=A.jV;switch(Mk){case 0:result=AaB;break;case 1:result=Vh;break;case
2:result=A.jV;break;default:A.ab5("%s",Alz+Mk.toFixed());}return result;},BAJ:function(
AJN){if(!AJN)return A.jV;return AJN.toFixed();},Bet:function(Agb){if(!Agb)return A.
jV;return Agb.toFixed();},BAM:function(AtY){return(AtY+1).toFixed();},BAb:function(
Ke){var B;var Il=A.jV;var Cz=A._NewObject(A.Device.Animal,0);var O;var TN=0;for(
O=0;O<A._GetAutoObject(A.Device.Device).Am.B8();O++){var AzI=A.jV;if(Cz.ArY())AzI=
this.BAO(Cz.FirstBodyWeight);Cz.EP(O,A._GetAutoObject(A.Device.Device).Am);Il=Il+(((((((((((
this.ApY(Cz.NaisId)+String.fromCharCode(0x3B))+this.BAK(Cz.VisualId))+String.fromCharCode(
0x3B))+this.ApY(Cz.TransponderId))+String.fromCharCode(0x3B))+this.A3e(Cz.DateOfBirth
))+String.fromCharCode(0x3B))+this.BAN(Cz.Gender))+String.fromCharCode(0x3B))+AzI
)+LL);TN++;}Ke.Anh=Il;Ke.As$=TN;Ke.EQ(3);},BAK:function(Ml){return Ml.toFixed();
},BAN:function(Mk){var result=A.jV;switch(Mk){case 0:result=AoL;break;case 1:result=
AoM;break;case 2:result=AoN;break;default:A.ab5("%s",Alz+Mk.toFixed());}return result;
},BAO:function(M9){if(M9<=0)return A.jV;return A._GetAutoObject(A.Device.Converter
).Alw(M9);},A3e:function(Adm){var Av=A._NewObject(A.Core.Bp,0);Av.Initialize(Adm
);return Av.Format(Af0);},BAi:function(Ke){var B;var Il;var Cz=A._NewObject(A.Device.
Animal,0);var O;var TN=0;switch(Ke.BH){case 1:Il=this.BeB();break;default:Il=this.
BA3();}for(O=0;O<A._GetAutoObject(A.Device.Device).Am.B8();O++){Cz.EP(O,A._GetAutoObject(
A.Device.Device).Am);if(Cz.IsRegistrationNoticePending&&(Cz.NaisId>0)){switch(Ke.
BH){case 1:Il=Il+this.Beo(Cz,2);break;default:Il=Il+this.Ber(Cz);}TN++;}}Ke.Anh=
Il;Ke.As$=TN;Ke.EQ(3);},Ber:function(CW){return((((((((((((this.ApY(CW.NaisId)+String.
fromCharCode(0x3B))+this.A3f(A._GetAutoObject(A.Device.Helper).Dq()))+String.fromCharCode(
0x3B))+this.A3f(CW.DateOfBirth))+String.fromCharCode(0x3B))+this.Bep(CW.Gender))+
String.fromCharCode(0x3B))+this.Bet(CW.WhereAbouts))+String.fromCharCode(0x3B))+
this.Bes(CW.Breed))+String.fromCharCode(0x3B))+this.ApY(A._GetAutoObject(A.Device.
Device).O$))+LL;},BAH:function(CW){return((((((((((((((((this.ApY(A._GetAutoObject(
A.Device.Device).O$)+String.fromCharCode(0x3B))+this.ApY(CW.NaisId))+String.fromCharCode(
0x3B))+this.A3f(CW.DateOfBirth))+String.fromCharCode(0x3B))+this.Bes(CW.Breed))+
String.fromCharCode(0x3B))+this.Bep(CW.Gender))+String.fromCharCode(0x3B))+this.
BAJ(CW.EaseOfDelivery))+String.fromCharCode(0x3B))+this.Bet(CW.WhereAbouts))+String.
fromCharCode(0x3B))+this.BAM(CW.BirthType))+String.fromCharCode(0x3B))+this.ApY(
CW.NaisIdMother))+LL;},Beo:function(CW,Byx){return((((((Byx.toFixed()+String.fromCharCode(
0x3B))+AaB)+String.fromCharCode(0x3B))+this.A3g(CW.NaisId))+String.fromCharCode(
0x3B))+this.BAI(A._GetAutoObject(A.Device.Helper).Dq()))+LL;},BAI:function(Adm){
var Av=A._NewObject(A.Core.Bp,0);Av.Initialize(Adm);return Av.Format(Adb);},A3g:
function(IG){var A3r=IG.toFixed();var BeV=A3r.length;if((BeV>=14)&&(BeV<=15)){var
AAq=A._GetAutoObject(A.Device.Converter).Aox(IG);var AzX=A._GetAutoObject(A.Device.
Converter).ACZ(AAq);A3r=AzX+A._GetAutoObject(A.Device.Helper).QZ(IG,0,12).toFixed(
);}return A3r;},BA3:function(){return AlA;},BeB:function(){return A.jV;},BAg:function(
Ke){var B;var Il;var Cz=A._NewObject(A.Device.Animal,0);var O;var TN=0;switch(Ke.
BH){case 1:Il=this.BeB();break;default:Il=this.BA2();}for(O=0;O<A._GetAutoObject(
A.Device.Device).Am.B8();O++){Cz.EP(O,A._GetAutoObject(A.Device.Device).Am);if(Cz.
IsRegistrationNoticePending&&(Cz.NaisId>0)){switch(Ke.BH){case 1:Il=Il+this.Beo(
Cz,3);break;default:Il=Il+this.Ber(Cz);}TN++;}}Ke.Anh=Il;Ke.As$=TN;Ke.EQ(3);},BA2:
function(){return AoO;},_Init:function(aArg){this.__proto__=C.A61;A.h7++;},_Done:
function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var
B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:
null,_className:"DeviceSimulation::CsvDataExporter"};C.Bbk={BAd:function(Ke){var
B;var Il=A.jV;var Cz=A._NewObject(A.Device.Animal,0);var O;var TN=0;switch(Ke.BH
){case 1:Il=this.BBd(A._GetAutoObject(A.Device.Device).O$,A._GetAutoObject(A.Device.
Helper).Dq());break;default:;}for(O=0;O<A._GetAutoObject(A.Device.Device).Am.B8(
);O++){Cz.EP(O,A._GetAutoObject(A.Device.Device).Am);if(Cz.IsRegistrationNoticePending&&(
Cz.NaisId>0)){switch(Ke.BH){case 1:Il=Il+this.BAG(Cz,TN+1);break;default:;}TN++;
}}switch(Ke.BH){case 1:Il=Il+this.BBg();break;default:;}Ke.Anh=Il;Ke.As$=TN;Ke.EQ(
3);},BAG:function(CW,aCount){return(((((((((AoP+aCount.toFixed())+Mh)+Pq)+AoQ)+A.
_GetAutoObject(A.Device.Converter).Bru(CW.NaisId))+RG)+AlB)+this.A3g(CW.NaisId))+
AoR)+AoS;},BBd:function(Bdi,Adm){return(((((((((((((((((((((((((((((((Af1+this.Beq(
Bdi))+Mh)+AoT)+AaC)+Aig)+HD)+Af2)+Aih)+Tv)+Aii)+Aij)+Aik)+Ail)+AlC)+HD)+Af2)+Aih
)+Af3)+Aii)+Aij)+Aik)+AoU)+AoV)+AoW)+this.A3e(Adm))+AlD)+AoX)+NK)+AoY)+this.Beq(
Bdi))+Mh)+AyH;},BBg:function(){return AyI;},A3e:function(Adm){var Av=A._NewObject(
A.Core.Bp,0);Av.Initialize(Adm);return Av.Format(Adb);},A3g:function(Ml){if(!Ml)
return A.jV;return(Ml%100000000000).toFixed();},Beq:function(Ml){var G2;if(!Ml)return A.
jV;G2=(Ml%100000000000).toFixed();while(G2.length<7)G2=String.fromCharCode(0x30)+
G2;return G2;},_Init:function(aArg){this.__proto__=C.Bbk;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"DeviceSimulation::XmlDataExporter"};
C._Init=function(){C.AEu.__proto__=C.WU;C.String.__proto__=C.WU;C.ACz.__proto__=C.
WU;C.AHG.__proto__=C.WU;C.AHE.__proto__=C.WU;C.Qh.__proto__=A.Device.ITable;C.GQ.
__proto__=A.Device.ITable;C.AHF.__proto__=C.WU;C.Sv.__proto__=A.Device.Sv;};C._ReInit=
function(){var B;if((B=C.UX._this))B._ReInit(),C.UX._ReInit.call(B);if((B=C.Am1.
_this))B._ReInit(),C.Am1._ReInit.call(B);if((B=C.Avm._this))B._ReInit(),C.Avm._ReInit.
call(B);if((B=C.As1._this))B._ReInit(),C.As1._ReInit.call(B);if((B=C.Xd._this))B.
_ReInit(),C.Xd._ReInit.call(B);if((B=C.Avw._this))B._ReInit(),C.Avw._ReInit.call(
B);};C.DK=function(D){var B;if((B=C.UX._this)&&(B._cycle!=D))B._Done(C.UX._this=
null);if((B=C.Am1._this)&&(B._cycle!=D))B._Done(C.Am1._this=null);if((B=C.Avm._this
)&&(B._cycle!=D))B._Done(C.Avm._this=null);if((B=C.As1._this)&&(B._cycle!=D))B._Done(
C.As1._this=null);if((B=C.Xd._this)&&(B._cycle!=D))B._Done(C.Xd._this=null);if((
B=C.Avw._this)&&(B._cycle!=D))B._Done(C.Avw._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
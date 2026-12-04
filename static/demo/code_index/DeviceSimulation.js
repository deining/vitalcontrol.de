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
"array size to hold this column.";var I5="Unsupported filter criterion class";var
Iy="Operator not handled:";var Pk="1,8";var Qn="INFO: Device.StartScan() called.";
var Qo="INFO: Device.StopScan() called.";var CK="V0.";var Fi=".";var LK="\n";var
Qp="Temp: ";var Kb="Battery: ";var Oq="%%";var Qq="Selected animal with row index";
var M0="1,256,2,2048,4096,8192,4,8,16,128,64,32,1024,262144,16384,131072,512";var
Tn="1,2";var U7="0,1,2";var Aak="3900,3950,4050";var Xn="4000,4050,4150";var Iz=
"Read only";var U8="Unknown data export type: ";var Aal="Unhandled Device::DataExportType: ";
var U9="0,2,1";var Aam="650,150,700";var Xo="800,200,900";var Aan="800,200,850";
var Aao="40000,4000,0";var U_="32,7,34,18,23,14,22";var Xp="16384";var Pl="1,1024";
var Aap="Simulate Scan";var Or="text/csv";var RB="hit-geburt-%d-%m-%Y_%H-%M.csv";
var Xq="animals-%d-%m-%Y_%H-%M.csv";var Xr="zugang-%d-%m-%Y_%H-%M.csv";var U$="abgang-%d-%m-%Y_%H-%M.csv";
var Xs="ERROR: Cannot start transaction";var Aaq="Nested transactions are not allowed.";
var Xt="Transaction not opened.";var Xu="Wrong transaction ID.";var RC="Unhandled TableId:";
var To="Maximum number of rows reached.";var Tp="Animal row not found in DeviceSimulation::AnimalTableData. NaisId";
var Aar="10";var Tq="20";var Aas="30";var AfS="31";var Aat="32";var Xv="Severe: filter set when inserting row into table: ";
var Qr="Warning: DeviceSimulation::TableData not in transaction";var Aau="ERROR: Row not found with index [";
var Ah8="] while Rows Count = ";var KL="ERROR: trying to access an inexistent row with Index=";
var Ac5="Invalid Device::SyncState";var LL="Forwarding to home screen after 500 milliseconds ...";
var Ah9="Forwarding to home screen canceled...";var Aos=[0,58,240,208];var NG="VitalControl\nstarting up \u2026";
var Xw="BNR15;LOM;GEB_DATR;RASSE;GESCHL_R;GEB_VERL;VERBLEIB;MEHRLADR;LOM_MUT\n";
var Alm="%d.%m.%Y";var Ac6="1";var Ah_="2";var Aav="Unknown gender: ";var Va="M";
var Aot="F";var Aou="?";var Aov="%Y-%m-%d";var Aow="LOM;ZUGA_DAT;Geburtsdatum;Geschlecht;Nutzung;Rasse;BNR15\n";
var AfT="LOM;ABGA_DAT;Geburtsdatum;Geschlecht;Nutzung;Rasse;BNR15\n";
C.Table={GQ:null,Init:function(aArg){var K=this.K;A.zV([this,this.Akx],K.GQ,0);},
CH:function(Ad,A5){var K=this.K;return K.GQ.CH(Ad,A5);},We:function(Ad,A5){var K=
this.K;return K.GQ.We(Ad,A5);},H7:function(Ad,A5){var K=this.K;return K.GQ.H7(Ad
,A5);},OnSetId:function(E){var K=this.K;if(this.Id===E)return;this.Id=E;K.GQ.OnSetId(
E);},B8:function(){var K=this.K;return K.GQ.B8();},Bk:function(E){var K=this.K;A.
Device.ITable.Bk.call(this,E);K.GQ.Bk(E);},Wf:function(Ad,A5){var K=this.K;return K.
GQ.Wf(Ad,A5);},SB:function(Ad,A5){var K=this.K;return K.GQ.SB(Ad,A5);},OQ:function(
){var K=this.K;return K.GQ.OQ();},OS:function(Ao5){var K=this.K;return K.GQ.OS(Ao5
);},YV:function(){var K=this.K;return K.GQ.YV();},Z0:function(Ad,A5,C3){var K=this.
K;return K.GQ.Z0(Ad,A5,C3);},Hq:function(Ad,A5,C3){var K=this.K;return K.GQ.Hq(Ad
,A5,C3);},ZZ:function(Ad,A5,C3){var K=this.K;return K.GQ.ZZ(Ad,A5,C3);},Ol:function(
Ad,A5,C3){var K=this.K;return K.GQ.Ol(Ad,A5,C3);},ZY:function(Ad,A5,C3){var K=this.
K;return K.GQ.ZY(Ad,A5,C3);},L8:function(aColumn,A8){var K=this.K;return K.GQ.L8(
aColumn,A8);},KZ:function(Ad,A5){var K=this.K;return K.GQ.KZ(Ad,A5);},UP:function(
Ad,A5,C3){var K=this.K;return K.GQ.UP(Ad,A5,C3);},AeI:function(aColumn,A8){var K=
this.K;return K.GQ.AeI(aColumn,A8);},E9:function(){var K=this.K;return K.GQ.E9();
},AjV:function(aColumn,A8){var K=this.K;return K.GQ.AjV(aColumn,A8);},AeB:function(
aColumn,A8){var K=this.K;return K.GQ.AeB(aColumn,A8);},HN:function(){var K=this.
K;return K.GQ.HN();},AbL:function(){var K=this.K;return K.GQ.AbL();},QZ:function(
){var K=this.K;return K.GQ.QZ();},_Init:function(aArg){var K=this.K;C.GQ._Init.call(
K.GQ={I:this},0);K.__proto__=C.Table;K.Init.call(this,aArg);A.h7++;},_Done:function(
){var K=this.K;K.__proto__=null;K.GQ._Done();A.h7--;},_ReInit:function(){var K=this.
K;K.GQ._ReInit();},_Mark:function(D){var B;if((B=this.GQ)._cycle!=D)B._Mark(B._cycle=
D);},_variants:function(){return this;},_className:"DeviceSimulation::Table"};C.
AGW={Tx:A.abi(42,null,null),CH:function(aColumn){var B;this.AaG(aColumn);var Ar=(
C.AEm.isPrototypeOf(B=this.Tx.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;return 0;
},We:function(aColumn){var B;this.AaG(aColumn);var Ar=(C.String.isPrototypeOf(B=
this.Tx.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;return A.jV;},H7:function(aColumn
){var B;this.AaG(aColumn);var Ar=(C.ACs.isPrototypeOf(B=this.Tx.Get(aColumn))?B:
null);if(!!Ar)return Ar.A4;else A.ab5("%s",(Cg+aColumn.toFixed())+BC);return false;
},Hq:function(aColumn,A8){this.AaG(aColumn);var Ar=A._NewObject(C.AEm,0);Ar.A4=A8;
this.Tx.Set(aColumn,Ar);return true;},ZY:function(aColumn,A8){this.AaG(aColumn);
var Ar=A._NewObject(C.String,0);Ar.A4=A8;this.Tx.Set(aColumn,Ar);return true;},Ol:
function(aColumn,A8){this.AaG(aColumn);var Ar=A._NewObject(C.ACs,0);Ar.A4=A8;this.
Tx.Set(aColumn,Ar);return true;},AaG:function(aColumn){if((aColumn<0)||(aColumn>=
42))throw new Error((E_+aColumn.toFixed())+Ht);},BkS:function(AI){if(!!(A.Device.
Int32FilterCriterion.isPrototypeOf(AI)?AI:null))return this.AKh(this.CH(AI.EC),AI.
Operator,(A.Device.Int32FilterCriterion.isPrototypeOf(AI)?AI:null).A4);else if(!
!(A.Device.UInt32FilterCriterion.isPrototypeOf(AI)?AI:null))return this.BzR(this.
SB(AI.EC),AI.Operator,(A.Device.UInt32FilterCriterion.isPrototypeOf(AI)?AI:null).
A4);else if(!!(A.Device.StringFilterCriterion.isPrototypeOf(AI)?AI:null))return this.
BzQ(this.We(AI.EC),AI.Operator,(A.Device.StringFilterCriterion.isPrototypeOf(AI)?
AI:null).A4);else if(!!(A.Device.BoolFilterCriterion.isPrototypeOf(AI)?AI:null))
return this.BzP(this.H7(AI.EC),AI.Operator,(A.Device.BoolFilterCriterion.isPrototypeOf(
AI)?AI:null).A4);else if(!!(A.Device.AnimalTypeFilterCriterion.isPrototypeOf(AI)?
AI:null))return this.AKh(this.CH(AI.EC),AI.Operator,(A.Device.AnimalTypeFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);else if(!!(A.Device.GenderFilterCriterion.isPrototypeOf(
AI)?AI:null))return this.AKh(this.CH(AI.EC),AI.Operator,(A.Device.GenderFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);else if(!!(A.Device.AssessmentFilterCriterion.isPrototypeOf(
AI)?AI:null))return this.BzU(this.Wf(AI.EC),AI.Operator,(((B=(A.Device.AssessmentFilterCriterion.
isPrototypeOf(AI)?AI:null).A4)<0)?B+0x100000000:B)&0xFF);else if(!!(A.Device.UInt64FilterCriterion.
isPrototypeOf(AI)?AI:null))return this.BzS(this.KZ(AI.EC),AI.Operator,(A.Device.
UInt64FilterCriterion.isPrototypeOf(AI)?AI:null).A4);else if(!!(A.Device.UInt64PartialFilterCriterion.
isPrototypeOf(AI)?AI:null))return this.BzT(this.KZ(AI.EC),AI.Operator,(A.Device.
UInt64PartialFilterCriterion.isPrototypeOf(AI)?AI:null).A4,(A.Device.UInt64PartialFilterCriterion.
isPrototypeOf(AI)?AI:null).ZA&0xFF,(A.Device.UInt64PartialFilterCriterion.isPrototypeOf(
AI)?AI:null).OT&0xFF);else if(!!(A.Device.WhereAboutsFilterCriterion.isPrototypeOf(
AI)?AI:null))return this.AKh(this.CH(AI.EC),AI.Operator,(A.Device.WhereAboutsFilterCriterion.
isPrototypeOf(AI)?AI:null).A4);else throw new Error(I5);},AKh:function(Fx,Ed,GE){
switch(Ed){case 0:return Fx===GE;case 2:return Fx>GE;case 3:return Fx<GE;case 4:
return Fx.toFixed().indexOf(GE.toFixed(),0)>=0;case 5:return Fx!==GE;default:throw new
Error(Iy+Ed.toFixed());}},BzQ:function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;
case 2:return Fx>GE;case 3:return Fx<GE;case 4:{A.ab5("%s%e%s%i",Fx,Ed,GE,Fx.indexOf(
GE,0));return Fx.indexOf(GE,0)>=0;}case 5:return Fx!==GE;default:throw new Error(
Iy+Ed.toFixed());}},BzP:function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;case
2:case 3:case 4:return false;case 5:return Fx!==GE;default:throw new Error(Iy+Ed.
toFixed());}},Wf:function(aColumn){var B;this.AaG(aColumn);var Ar=(C.AHy.isPrototypeOf(
B=this.Tx.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;return 0;},Z0:function(aColumn
,A8){this.AaG(aColumn);var Ar=A._NewObject(C.AHy,0);Ar.A4=A8;this.Tx.Set(aColumn
,Ar);return true;},BzU:function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;case 2:
return Fx>GE;case 3:return Fx<GE;case 4:return Fx.toFixed().indexOf(GE.toFixed()
,0)>=0;case 5:return Fx!==GE;default:throw new Error(Iy+Ed.toFixed());}},SB:function(
aColumn){var B;this.AaG(aColumn);var Ar=(C.AHw.isPrototypeOf(B=this.Tx.Get(aColumn
))?B:null);if(!!Ar)return Ar.A4;return 0;},ZZ:function(aColumn,A8){this.AaG(aColumn
);var Ar=A._NewObject(C.AHw,0);Ar.A4=A8;this.Tx.Set(aColumn,Ar);return true;},BzR:
function(Fx,Ed,GE){switch(Ed){case 0:return Fx===GE;case 2:return Fx>GE;case 3:return Fx<
GE;case 4:return Fx.toFixed().indexOf(GE.toFixed(),0)>=0;case 5:return Fx!==GE;default:
throw new Error(Iy+Ed.toFixed());}},KZ:function(aColumn){var B;this.AaG(aColumn);
var Ar=(C.AHx.isPrototypeOf(B=this.Tx.Get(aColumn))?B:null);if(!!Ar)return Ar.A4;
return 0;},UP:function(aColumn,A8){this.AaG(aColumn);var Ar=A._NewObject(C.AHx,0
);Ar.A4=A8;this.Tx.Set(aColumn,Ar);return true;},BzS:function(Fx,Ed,GE){switch(Ed
){case 0:return Fx===GE;case 2:return Fx>GE;case 3:return Fx<GE;case 4:return Fx.
toFixed().indexOf(GE.toFixed(),0)>=0;case 5:return Fx!==GE;default:throw new Error(
Iy+Ed.toFixed());}},BzT:function(Fx,Ed,GE,AtO,AJD){var ALA=Fx.toFixed();ALA=A.ab2(
A.abV(ALA,ALA.length-AtO),AJD);Fx=Math.trunc(Fx/A._GetAutoObject(A.Device.Helper
).Ap6(AtO))%A._GetAutoObject(A.Device.Helper).Ap6(AJD);var AL3=A.ab0(GE,0,10);switch(
Ed){case 0:return Fx===AL3;case 2:return Fx>AL3;case 3:return Fx<AL3;case 4:return ALA.
indexOf(GE,0)>=0;case 5:return Fx!==AL3;default:throw new Error(Iy+Ed.toFixed());
}},_Init:function(aArg){(this.Tx=[]).__proto__=C.AGW.Tx;this.__proto__=C.AGW;A.h7++;
},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(
D){var B;A.aa6(this.Tx,D);if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"DeviceSimulation::RowData"};C.WN={_Init:function(
aArg){this.__proto__=C.WN;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;}
,_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceSimulation::NativeType"
};C.AEm={A4:0,_Init:function(aArg){C.WN._Init.call(this,aArg);this.__proto__=C.AEm;
},_className:"DeviceSimulation::Int32"};C.String={A4:A.jV,_Init:function(aArg){C.
WN._Init.call(this,aArg);this.__proto__=C.String;},_className:"DeviceSimulation::String"
};C.ACs={A4:false,_Init:function(aArg){C.WN._Init.call(this,aArg);this.__proto__=
C.ACs;},_className:"DeviceSimulation::Bool"};C.DeviceClass={AuH:null,Ajc:null,Aa8:
null,CS:function(){var K=this.K;K.Bar.call(this,this);},Init:function(aArg){var K=
this.K;var B;this.ZD(3);A.zX([this,K.Bho],[B=K.AuH,B.A_a,B.AUj],0);this.UpdateAutoActions(
Pk);K.Bar.call(this,this);this.AsJ(this);this.AsK(this);this.ResetActiveActions(
this);this.ResetAutoActions(this);this.AsH(this);this.ResetNoNaisIdListActions(this
);this.ResetNoTransponderListActions(this);this.ResetYoungNoTransponderListActions(
this);var languageMin=0;var languageMax=28;var languageValue=-1;{if(typeof ewLanguage===
'number'&&Number.isInteger(ewLanguage)&&ewLanguage>=languageMin&&ewLanguage<languageMax
){languageValue=ewLanguage;}}if(languageValue>=0)this.AnQ(languageValue);A.pe([this
,K.AUM],this);},ZD:function(E){this.UpdateActiveScreen(E);},AwO:function(E){this.
UpdateBatteryChargeState(E);},AFw:function(E){this.UpdateChargeActive(E);},Asj:function(
E){this.UpdateScanState(E);},Axd:function(E){this.UpdateMeasureState(E);},Axr:function(
E){this.UpdateTempValue(E);},AnQ:function(E){this.UpdateLanguage(E);},Axs:function(
E){this.UpdateTemperatureUnit(E);},AFu:function(E){this.UpdateBrightness(E);},AF1:
function(E){this.UpdateMonitoring(E);},Ax4:function(){var B;if(A._GetAutoObject(
C.UQ).AxY){this.UpdateMeasureState(1);A._GetAutoObject(A.Device.Helper).ALG(this
);}},Ah0:function(){var B;A._GetAutoObject(A.Device.Helper).S$.Aoa(this);this.UpdateMeasureState(
0);},AhX:function(){var K=this.K;A.ab5("%s",Qn);this.UpdateScanState(1);A.pe([this
,K.Bho],this);},Aob:function(){var K=this.K;var B;A.ab5("%s",Qo);K.Ajc.Aoa(this);
this.UpdateScanState(0);},SetSystemTime:function(Aij){},AxX:function(){A.Device.
DeviceClass.BbQ.call(this);this.ZD(1);},AGT:function(){A.Device.DeviceClass.BbO.
call(this);this.ZD(2);},Dq:function(E){this.UpdateOverlayMenu(E);},Axz:function(
E){this.UpdateUnderTemp(E);},Acq:function(E){this.UpdateSyncState(E);},ADz:function(
){var aString;aString=((((((((((CK+A.abz(0,9).toFixed())+Fi)+A.abz(0,9).toFixed(
))+LK)+Qp)+A.abz(30,90).toFixed())+A.aaR(A.acf.AHk))+LK)+Kb)+A.abz(1,100).toFixed(
))+Oq;return aString;},PopupStateChanged:function(ID,Ae){var AgE=A._NewObject(C.
PopupContext,0);AgE.Id=ID;AgE.EH=Ae;this.An1.Trigger(AgE,false);},AGq:function(E
){this.UpdateVibrationOnKeypressEnabled(E);},Afr:function(E){this.UpdateVibrationOn(
E);},Axn:function(E){this.UpdateRatingMode(E);},Afg:function(E){this.UpdateFlashLightOn(
E);},UI:function(E){this.UpdateTopLightOn(E);},WY:function(E){this.UpdateRGBTopLight(
E);},AwM:function(E){this.UpdateAutoRegistrationMode(E);},Ask:function(E){this.UpdateScanTransponder(
E.Id,E.TransponderType,E.TransponderProtocol);},O3:function(E){this.UpdateDigitsID(
E);},P_:function(E){this.UpdateOffsetID(E);},AGu:function(E){this.UpdateWeightValue(
E);},Axa:function(E){this.UpdateMassUnit(E);},ArY:function(E){A.Device.DeviceClass.
BbK.call(this,E);this.UpdateActiveActions(E);},ArZ:function(E){A.Device.DeviceClass.
BbL.call(this,E);this.UpdateActiveActionsOrder(E);},AkE:function(E){A.Device.DeviceClass.
BbM.call(this,E);this.UpdateAutoActions(E);},AHg:function(){var K=this.K;this.UpdateMeasureState(
1);K.BDj.call(this,this);},AsY:function(){var K=this.K;var B;K.Aa8.Aoa(this);this.
UpdateMeasureState(0);},EF:function(E){this.UpdateAnimalType(E);},AxA:function(E
){this.UpdateWeightRecordingMode(E);},AF6:function(E){this.UpdatePredictedTempValue(
E);},S8:function(Ml){A.ab5("%s%i",Qq,Ml);},AFA:function(E){this.UpdateDemoMode(E
);},AFj:function(E){this.UpdateAgeRegistration(E);},AxB:function(E){this.UpdateWeightRecordingScope(
E);},J6:function(E){this.UpdateGender(E);},Ar$:function(E){this.UpdateIDLastUsedMale(
E);},Ar_:function(E){this.UpdateIDLastUsedFemale(E);},ZE:function(E){this.UpdateAnimalListContent(
E);},AFl:function(E){this.UpdateAlarmListAction(E);},AFD:function(E){this.UpdateFlashLightInMeasureState(
E);},Afb:function(E){this.UpdateAnimalInfoContent(E);},AGt:function(E){this.UpdateWatchListAction(
E);},AFF:function(E){this.UpdateFreshCowListAction(E);},ResetActiveActions:function(
G){this.ArY(15359);this.ArZ(M0);},ResetAutoActions:function(G){this.AkE(Tn);},AwK:
function(E){this.UpdateAnimalTypesString(E);},Asn:function(E){this.UpdateTemperaturesHighString(
E);},Aso:function(E){this.UpdateTemperaturesLowString(E);},AsJ:function(G){this.
AwK(U7);this.Aso(Aak);this.Asn(Xn);this.Axz(3800);},Aw6:function(E){this.UpdateFreshCowsHideMeasured(
E);},Asf:function(E){this.UpdateNaisIdLastUsedMale(E);},Ase:function(E){this.UpdateNaisIdLastUsedFemale(
E);},Axh:function(E){this.UpdateNaisIdIncrementMale(E);},Axg:function(E){this.UpdateNaisIdIncrementFemale(
E);},UpdateFirmware:function(){A.Device.DeviceClass.BbR.call(this);A._GetAutoObject(
A.kR.A7).Cc(53);},AnK:function(E){this.UpdateBootloaderMessage(E);},AFg:function(
E){this.UpdateActionListAction(E);},AwI:function(E){this.UpdateActionListHideMeasured(
E);},UC:function(E){this.UpdateAnimalIdGenerationMethod(E);},AwY:function(E){this.
UpdateDirectionOfCountingFemale(E);},AwZ:function(E){this.UpdateDirectionOfCountingMale(
E);},Aw0:function(E){this.UpdateDirectionOfCountingUnisex(E);},Asa:function(E){this.
UpdateIDLastUsedUnisex(E);},Asg:function(E){this.UpdateNaisIdLastUsedUnisex(E);}
,Axi:function(E){this.UpdateNaisIdIncrementUnisex(E);},AkG:function(E){this.UpdateEartagNrAssignmentMode(
E);},Od:function(E){this.UpdateBreed(E);},AFZ:function(E){throw new Error(Iz);},
AFT:function(E){throw new Error(Iz);},AGo:function(E){throw new Error(Iz);},AFq:
function(E){throw new Error(Iz);},AFB:function(E){this.UpdateDryCowListAction(E);
},AKe:function(A1L){var QP;switch(A1L){case 15:QP=false;break;default:QP=true;}return QP;
},AFo:function(E){this.UpdateBirthListView(E);},AGp:function(E){this.UpdateTransferProgress(
E);},Asp:function(E){this.UpdateTransferTarget(E);},AsX:function(){var B;A.pe([B=
A._GetAutoObject(C.W9),B.Bhs],this);},Axm:function(E){this.UpdatePremisesID(E);}
,Axf:function(E){this.UpdateMotherSelectionDriedOffFilter(E);},AFG:function(E){this.
UpdateFreshCowSpan(E);},Axy:function(E){this.UpdateUSBDevice(E.Aaf,E.As8,E.AsB);
},Ax3:function(){var K=this.K;var B;var AKj=A._NewObject(C.A6Q,0);this.ER.FileName=
K.Bkc.call(this,this.ER.Abw);switch(this.ER.Abw){case 1:AKj.Bz2((C.T3.isPrototypeOf(
B=this.ER)?B:null));break;case 2:AKj.BzZ((C.T3.isPrototypeOf(B=this.ER)?B:null));
break;case 3:AKj.Bz5((C.T3.isPrototypeOf(B=this.ER)?B:null));break;case 4:AKj.Bz3((
C.T3.isPrototypeOf(B=this.ER)?B:null));break;default:throw new Error(U8+this.ER.
Abw.toFixed());}},ArA:function(){return true;},AqU:function(){var K=this.K;switch(
this.ER.Abw){case 1:A._GetAutoObject(A.Device.Device).AW(72,true,A.jV,0,[this,K.
ALa]);break;case 2:A._GetAutoObject(A.Device.Device).AW(90,true,A.jV,0,[this,K.ALa
]);break;case 3:A._GetAutoObject(A.Device.Device).AW(99,true,A.jV,0,[this,K.ALa]
);break;case 4:A._GetAutoObject(A.Device.Device).AW(119,true,A.jV,0,[this,K.ALa]
);break;default:throw new Error(Aal+this.ER.Abw.toFixed());}},AGb:function(E){throw new
Error(Iz);},AwJ:function(E){this.UpdateAnimalIdAutoGenerationMethod(E);},AGd:function(
E){this.UpdateShutdownTimer(E);},AsK:function(G){this.AwL(U9);this.Ast(Aam);this.
Ass(Xo);this.Asr(Aan);this.Asu(Aao);},Ass:function(E){this.UpdateWeightGainsHighString(
E);},Ast:function(E){this.UpdateWeightGainsLowString(E);},AwL:function(E){this.UpdateAnimalTypesWeightGainsString(
E);},Asr:function(E){this.UpdateWeightGainsAverageString(E);},Asu:function(E){this.
UpdateWeightValueBirthString(E);},Aw1:function(E){this.UpdateEvaluationAnimalType(
E);},Axq:function(E){this.UpdateStartScreen(E);},AEq:function(){return 1;},AEr:function(
){return 1;},AFY:function(E){this.UpdateMaximumAgeNewOnFarm(E);},Axw:function(E){
this.UpdateTransponderAssignmentIdChangeMethod(E);},NA:function(E){this.UpdateWhereAbouts(
E);},Ar1:function(E){this.UpdateActiveMassRecordingFields(E);},Ar2:function(E){this.
UpdateActiveMassRecordingFieldsOrder(E);},AsH:function(G){this.Ar1(A.jV);this.Ar2(
U_);},AFW:function(E){this.UpdateMassRecordingDateOfBirthMandatory(E);},Ye:function(
){A._GetAutoObject(C.W9).AwN(true);return true;},AqF:function(){var B;A._GetAutoObject(
C.W9).AqF(this);return true;},AqE:function(){var B;A.pe([B=A._GetAutoObject(C.W9
),B.AqE],this);return true;},AqG:function(){var B;A.pe([B=A._GetAutoObject(C.W9)
,B.Biw],this);return true;},Axc:function(E){this.UpdateMaxWeightValuePrecision(E
);},Axj:function(E){this.UpdateNoNaisIdListActions(E);},ResetNoNaisIdListActions:
function(G){this.Axj(Xp);},Axk:function(E){this.UpdateNoTransponderListActions(E
);},ResetNoTransponderListActions:function(G){this.Axk(Pl);},AxD:function(E){this.
UpdateYoungNoTransponderListActions(E);},ResetYoungNoTransponderListActions:function(
G){this.AxD(Pl);},Axx:function(E){this.UpdateTransponderUnlinkIdChangeMethod(E);
},AqQ:function(Fw,AoT,AJM){this.ER.E9();this.ER.BU=Fw;this.ER.Abw=AoT;this.ER.AVG=
AJM;this.ER.EZ(1);},AFp:function(E){this.UpdateBirthRegistrationsListResetOnExport(
E);},AF7:function(E){this.UpdatePurchasedListResetOnExport(E);},AwT:function(E){
this.UpdateCountry(E);},O4:function(E){this.UpdateIsRegistrationNoticePending(E);
},AsM:function(){this.ER.EZ(2);this.Ax3();},BC5:function(G){switch(this.In){case
34:case 35:case 32:case 45:case 49:case 55:case 80:{this.UpdateScanTransponder(12310020
,1,0);this.UpdateScanState(2);}break;case 15:break;default:this.UpdateScanState(
4);}},Bho:function(G){var K=this.K;var B;if((this.ScanState===1)&&K.AuH.AHb)K.Ajc.
An_(this);A.ab5("%s",Aap);},BDj:function(G){var K=this.K;var B;if((this.MeasureState===
1)&&K.AuH.AxY)K.Aa8.An_(this);},BD2:function(G){this.UpdateMeasureState(3);},AUM:
function(G){var K=this.K;var B;A.zX([B=A._GetAutoObject(A.Device.Helper),B.ALG],[
B=K.AuH,B.A_b,B.AUk],0);this.Sf.AFz(A._GetAutoObject(A.Device.Helper).A7S(8));this.
SS.AFz(A._GetAutoObject(A.Device.Helper).A7S(8));},Bar:function(G){var AAa=A._NewObject(
A.Device.Ax2,0);AAa.OnSetTimestamp(0);AAa.AFU(1);AAa.AF0(0);AAa.AF_(0);this.SS=AAa;
var AzF=A._NewObject(A.Device.Ax2,0);AzF.OnSetTimestamp(0);AzF.AFU(1);AzF.AF0(0);
AzF.AF_(6);this.Sf=AzF;var Al9=A._NewObject(A.Device.AvP,0);Al9.AFR(1);Al9.AFS(0
);Al9.AFQ(0);Al9.AGm(1);Al9.AGn(0);Al9.AGl(0);Al9.OnSetTimestamp(0);this.Re=Al9;
var Amz=A._NewObject(A.Device.AvP,0);Amz.AFR(1);Amz.AFS(0);Amz.AFQ(0);Amz.AGm(1);
Amz.AGn(0);Amz.AGl(0);Amz.OnSetTimestamp(0);this.Tf=Amz;this.AhW=A.aaR(A.acf.Unknown
);},ALa:function(G){var K=this.K;var B;var As=(A.Device.PopupContext.isPrototypeOf(
G)?G:null);if(!As)return;if(As.PopupState===7){K.BAn.call(this,this.ER.FileName,
Or,(C.T3.isPrototypeOf(B=this.ER)?B:null).Aq4);this.ER.E9();}else if(As.PopupState===
8)this.ER.E9();},Bkc:function(AoT){var Az$=A.jV;var Ac=A._NewObject(A.Core.Bq,0);
Ac.Initialize(A._GetAutoObject(A.Device.Helper).Dt());switch(AoT){case 1:Az$=Ac.
Format(RB);break;case 2:Az$=Ac.Format(Xq);break;case 3:Az$=Ac.Format(Xr);break;case
4:Az$=Ac.Format(U$);break;default:throw new Error(U8+AoT.toFixed());}return Az$;
},BAn:function(aFilename,aMimeType,aContent){{var bb=new Blob([aContent],{type:aMimeType
});var a=document.createElement('a');a.download=aFilename;a.href=window.URL.createObjectURL(
bb);a.click();}},_Init:function(aArg){var K=this.K;A.acl.Gp._Init.call(K.Ajc={I:
this},0);A.acl.Gp._Init.call(K.Aa8={I:this},0);K.__proto__=C.DeviceClass;this.AwO(
100);this.AnQ(1);this.Ar$(200);this.Ar_(100);this.Asf(276000912345678);this.Ase(
276000923456789);this.Asa(500);this.Asg(276000901234567);this.Od(1);K.Ajc.HR(1);
K.Ajc.Fu(1000);K.Aa8.WZ(0);K.Aa8.HR(1);K.Aa8.Fu(750);K.Aa8.B5=50000;this.ER=A._NewObject(
C.T3,0);K.Ajc.SU=[this,K.BC5];K.AuH=A._GetAutoObject(C.UQ);K.Aa8.SU=[this,K.BD2];
K.Aa8.Q=[this,this.AFd,this.AJt];K.Init.call(this,aArg);A.h7++;},_Done:function(
){var K=this.K;K.__proto__=null;K.Ajc._Done();K.Aa8._Done();A.h7--;},_ReInit:function(
){var K=this.K;K.Ajc._ReInit();K.Aa8._ReInit();K.CS.call(this);},_Mark:function(
D){var B;if((B=this.AuH)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Ajc)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Aa8)._cycle!=D)B._Mark(B._cycle=D);},_variants:
function(){return A.aco.DeviceClass._variants();},_className:"DeviceSimulation::DeviceClass"
};C.AHy={A4:0,_Init:function(aArg){C.WN._Init.call(this,aArg);this.__proto__=C.AHy;
},_className:"DeviceSimulation::UInt8"};C.AHw={A4:0,_Init:function(aArg){C.WN._Init.
call(this,aArg);this.__proto__=C.AHw;},_className:"DeviceSimulation::UInt32"};C.
HelperClass={A5k:0,AGe:function(E){var K=this.K;K.A5k=K.A5k+(E-this.Dt());A.Device.
HelperClass.BbN.call(this,E);},Dt:function(){var K=this.K;return A.Device.HelperClass.
BbJ.call(this)+K.A5k;},_Init:function(aArg){var K=this.K;K.__proto__=C.HelperClass;
A.h7++;},_Done:function(){var K=this.K;K.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){},_variants:function(){return this;},_className:"DeviceSimulation::HelperClass"
};C.Bax={AxY:true,AHb:false,AUj:function(E){if(this.AHb===E)return;this.AHb=E;A.
abo([this,this.A_a,this.AUj],0);},A_a:function(){return this.AHb;},AUk:function(
E){if(this.AxY===E)return;this.AxY=E;A.abo([this,this.A_b,this.AUk],0);},A_b:function(
){return this.AxY;},_Init:function(aArg){this.__proto__=C.Bax;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"DeviceSimulation::SimulationConfigClass"};C.UQ={_Init:function(){C.Bax._Init.call(
this,0);},_ReInit:function(){},_variants:function(){return A.aco.UQ._variants();
},_this:null};C.PopupContext={EH:1,Id:0,_Init:function(aArg){this.__proto__=C.PopupContext;
A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:
function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:
0,_observers:null,_className:"DeviceSimulation::PopupContext"};C.Rating={Cj:function(
AH){var HH=A.Device.Rating.BbP.call(this,AH);if(HH){var RN=A._GetAutoObject(A.Device.
Device).Am;var Ad=A._GetAutoObject(A.Device.Device).Am.L8(0,this.AnimalId);if(Ad
!==-1){var Jx=RN.OQ();if(Jx<=0)A.ab5("%s",Xs);else{var CF=A._NewObject(A.Device.
Animal,0);CF.EX(Ad,RN);if((this.Temperature>0)&&(CF.TimestampLastTemperature<this.
Timestamp)){RN.Bap(Ad,5,this.Temperature);RN.Ak5(Ad,17,this.RatingTemperature);RN.
AcG(Ad,30,this.Timestamp);}if(this.BodyWeight>0){if(CF.TimestampLastWeighing<=this.
Timestamp){RN.AVq(Ad,18,this.BodyWeight);RN.AcG(Ad,19,this.Timestamp);}if(!CF.TimestampFirstWeighing||(
CF.TimestampFirstWeighing>=this.Timestamp)){RN.AVq(Ad,23,this.BodyWeight);RN.AcG(
Ad,24,this.Timestamp);RN.Hq(Ad,25,this.Id);}}if(A._GetAutoObject(A.Device.Helper
).AGN(this)){var L5=A._GetAutoObject(A.Device.Helper).ADD(this);RN.Ak5(Ad,13,L5);
RN.AcG(Ad,31,this.Timestamp);}RN.OS(Jx);}}}return HH;},_Init:function(aArg){var K=
this.K;K.__proto__=C.Rating;A.h7++;},_Done:function(){var K=this.K;K.__proto__=null;
A.h7--;},_ReInit:function(){},_Mark:function(D){},_variants:function(){return this;
},_className:"DeviceSimulation::Rating"};C.Qd={Gl:A.abi(512,null,null),Pz:0,AJ5:
0,ALO:0,A5n:A.abi(10,0,{0:3600,1:3750,2:3900,3:4200,4:3780,5:3600,6:3900,7:4010,
8:4020,9:4030}),ALl:0,A4Q:A.abi(10,0,{0:5,1:4,2:3,3:1,4:2,5:1,6:1,7:1,8:1,9:1}),
Bfe:512,AAE:-1,A2l:A.abi(15,0,{0:2,1:2,2:2,3:2,4:2,5:3,6:3,7:3,8:3,9:3,10:1,11:1
,12:1,13:1,14:1}),Agk:false,CH:function(Ad,A5){var Bd=this.T_(Ad);if(!!Bd)return Bd.
CH(A5);return 0;},We:function(Ad,A5){var Bd=this.T_(Ad);if(!!Bd)return Bd.We(A5);
return A.jV;},H7:function(Ad,A5){var Bd=this.T_(Ad);if(!!Bd)return Bd.H7(A5);return false;
},Wf:function(Ad,A5){var Bd=this.T_(Ad);if(!!Bd)return Bd.Wf(A5);return 0;},SB:function(
Ad,A5){var Bd=this.T_(Ad);if(!!Bd)return Bd.SB(A5);return 0;},OQ:function(){if(this.
Agk)throw new Error(Aaq);this.Agk=true;return 12345;},OS:function(Ao5){if(!this.
Agk)throw new Error(Xt);if(Ao5!==12345)throw new Error(Xu);this.Agk=false;return true;
},YV:function(){return this.A5U(A._NewObject(C.AGW,0));},Z0:function(Ad,A5,C3){var
Bd=this.T_(Ad);if(!!Bd)return Bd.Z0(A5,C3);return false;},Hq:function(Ad,A5,C3){
var Bd=this.T_(Ad);if(!!Bd)return Bd.Hq(A5,C3);return false;},ZZ:function(Ad,A5,
C3){var Bd=this.T_(Ad);if(!!Bd)return Bd.ZZ(A5,C3);return false;},Ol:function(Ad
,A5,C3){var Bd=this.T_(Ad);if(!!Bd)return Bd.Ol(A5,C3);return false;},ZY:function(
Ad,A5,C3){var Bd=this.T_(Ad);if(!!Bd)return Bd.ZY(A5,C3);return false;},OnSetId:
function(E){if(this.Id===E)return;this.Id=E;this.BdS();switch(this.Id){case 0:{this.
Bfe=256;A.pe([this,this.BxR],this);}break;case 1:A.pe([this,this.BxT],this);break;
case 3:A.pe([this,this.BxQ],this);break;case 4:A.pe([this,this.BxS],this);break;
case 2:break;default:throw new Error(RC+this.Id.toFixed());}},B8:function(){return this.
Pz;},KZ:function(Ad,A5){var Bd=this.T_(Ad);if(!!Bd)return Bd.KZ(A5);return 0;},UP:
function(Ad,A5,C3){var Bd=this.T_(Ad);if(!!Bd)return Bd.UP(A5,C3);return false;}
,E9:function(){this.BdS();return true;},HN:function(){return this.Bfe;},A5U:function(
Ad){if(this.Pz>=512)throw new Error(To);this.Gl.Set(this.Pz,Ad);this.Pz=this.Pz+
1;switch(this.Id){case 0:{this.AAE=this.Pz;this.Hq(this.Pz-1,0,this.AAE);}break;
case 1:{this.AAE=this.Pz-1;this.Hq(this.Pz-1,0,this.AAE);}break;default:;}A.pe([
this,this.Akx],this);return this.Pz-1;},T_:function(aIndex){if((aIndex<0)||(aIndex>=
512))return null;return this.Gl.Get(aIndex);},BdS:function(){var O;for(O=0;O<512;
O=O+1)this.Gl.Set(O,null);this.Pz=0;this.AJ5=0;this.ALl=0;this.ALO=0;A.pe([this,
this.Akx],this);},AKQ:function(){this.AJ5=(this.AJ5+1)%15;return this.A2l.Get(this.
AJ5);},A2$:function(){this.ALO=(this.ALO+1)%10;return this.A5n.Get(this.ALO);},AKC:
function(G){if(this.K&&this.K.AKC)return this.K.AKC.apply(this,arguments);else return C.
Qd.Bx0.apply(this,arguments);},Bx0:function(G){var B;var OA=true;this.A2(276000312310001
,10,1,A._GetAutoObject(A.Device.Helper).Ah2(12),0,1,true,true,false,true,39000,0
,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(
A.Device.Device).AF);this.A2(12310020,20,12,A._GetAutoObject(A.Device.Helper).Ah2(
12),0,0,false,false,true,true,36500,0,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(
A.Device.Device).A3,A._GetAutoObject(A.Device.Device).AF);this.A2(276000312310021
,10,1,A._GetAutoObject(A.Device.Helper).Ah2(9),0,0,true,false,false,true,37200,0
,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(
A.Device.Device).AF);this.A2(276000312310022,20,2,A._GetAutoObject(A.Device.Helper
).Ah2(830),0,1,false,false,false,true,41200,A._GetAutoObject(A.Device.Helper).Ah2(
1),1,true,1,false,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(
A.Device.Device).AF);this.A2(276000312310023,20,2,A._GetAutoObject(A.Device.Helper
).Ah2(1200),0,1,false,false,false,true,43500,A._GetAutoObject(A.Device.Helper).Ah2(
8),2,false,1,false,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device).A3,A._GetAutoObject(
A.Device.Device).AF);this.A2(276000312310026,20,2,A._GetAutoObject(A.Device.Helper
).Ah2(8),0,0,true,false,false,true,34000,0,0,false,0,false,0,0,0,0,true,true,A._GetAutoObject(
A.Device.Device).A3,A._GetAutoObject(A.Device.Device).AF);var O;var BhA=0;for(O=
1;O<=7;O=O+1){BhA=3680+(20*O);OA=BhA>3800;this.A2(276000312310050+(((B=O)<0)?B+0x10000000000000000:
B),30+(O%3),3,A._GetAutoObject(A.Device.Helper).Ah2(7-O),0,1,OA,false,false,true
,36000+(O*900),0,0,false,0,true,0,0,0,0,true,true,A._GetAutoObject(A.Device.Device
).A3,A._GetAutoObject(A.Device.Device).AF);}},BxR:function(s){this.AKC(s);},AKE:
function(G){if(this.K&&this.K.AKE)return this.K.AKE.apply(this,arguments);else return C.
Qd.Bx2.apply(this,arguments);},Bx2:function(G){var Ac=A._GetAutoObject(A.Device.
Helper).Dt();var O;Ac=Ac-2678400;var AiM;var Bd_;for(O=0;O<32;O=O+1){var A2V=this.
BAM();for(;A2V>0;A2V=A2V-1){AiM=this.A2$();Bd_=A._GetAutoObject(A.Device.Converter
).AsZ(0,AiM);this.AG(Ac,12310020,AiM,Bd_,this.AKQ(),this.AKQ(),this.AKQ(),this.AKQ(
),0);}Ac=Ac+86400;}Ac=Ac-86400;this.AG(Ac,12310020,0,0,0,0,0,0,43700);this.AG(Ac-
86400,276000312310001,0,0,0,0,0,0,49800);this.AG(Ac,276000312310001,0,0,0,0,0,0,
51000);AiM=this.A2$();this.AG(Ac,276000312310001,AiM,A._GetAutoObject(A.Device.Converter
).AsZ(0,AiM),1,3,3,3,0);AiM=this.A2$();this.AG(Ac-86400,276000312310022,3800,A._GetAutoObject(
A.Device.Converter).AsZ(1,3800),2,3,3,3,0);this.AG(Ac,276000312310022,AiM,A._GetAutoObject(
A.Device.Converter).AsZ(1,AiM),2,3,3,3,0);},BxT:function(s){this.AKE(s);},A2:function(
ID,Byq,ByG,BcX,AtH,Mh,Byy,ByC,ByA,ByB,M5,Bya,ByE,Byz,Er,AJG,Adf,AJE,Af4,ByL,BA8,
BA9,Byf,ByN){var CF=A._NewObject(A.Device.Animal,0);CF.Gu();CF.AxC(0);CF.Afm(0);
CF.UG(false);CF.AkN(false);if(BA9)CF.Nz(ID);if(BA8)CF.Nx(ID);CF.S1(A._GetAutoObject(
A.Device.Helper).QX(ID,ByN&0xFF,Byf&0xFF)|0);CF.Acl(Byq);CF.AnR(ByG);CF.Rj(BcX);
CF.AkF(AtH);CF.J6(Mh);CF.An8(Byy);CF.AG6(ByC);CF.Afj(ByB);CF.UG(ByA);CF.Asb(Byz);
CF.Aw_(ByE);CF.AwV(Bya);CF.EF(Er);CF.O4(AJG);CF.Od(Adf);CF.AkH(AJE);CF.NA(Af4);CF.
AnT(ByL);CF.Cj(this);if(M5>0)A._GetAutoObject(C.AsC).AG(BcX,ID,0,0,0,0,0,0,M5);}
,AG:function(Mg,Add,Ao3,ByW,Byk,Byl,Bx5,ByY,Bx7){var B3=A._NewObject(A.Device.Rating
,0);B3.Gu();var BdA=A._GetAutoObject(C.AmL).AO9(26,Add);if(BdA>=0)B3.OnSetAnimalId(
A._GetAutoObject(C.AmL).CH(BdA,0));else A.ab5("%s%U",Tp,Add);B3.OnSetTimestamp(Mg
);B3.OnSetTemperature(Ao3);B3.OnSetRatingTemperature(ByW);B3.OnSetFaeces(Byk);B3.
OnSetFeed(Byl);B3.OnSetAppearance(Bx5);B3.OnSetRespiratory(ByY);B3.OnSetBodyWeight(
Bx7);B3.Cj(this);},A7t:function(aColumn,A8){var O;for(O=0;O<this.Pz;O=O+1)if(this.
Gl.Get(O).CH(aColumn)===A8)return O;return-1;},BAM:function(){this.ALl=(this.ALl+
1)%10;return this.A4Q.Get(this.ALl);},AKB:function(G){if(this.K&&this.K.AKB)return this.
K.AKB.apply(this,arguments);else return C.Qd.BxZ.apply(this,arguments);},BxZ:function(
G){this.Al3(10,Aar);this.Al3(20,Tq);this.Al3(30,Aas);this.Al3(31,AfS);this.Al3(32
,Aat);},BxQ:function(s){this.AKB(s);},Al3:function(ID,Byr){var AJZ=A._NewObject(
A.Device.AnimalGroup,0);AJZ.Gu();AJZ.OnSetId(ID);AJZ.AFI(Byr);AJZ.Cj(this);},AbL:
function(){return this.AAE;},AO9:function(aColumn,A8){var O;for(O=0;O<this.Pz;O=
O+1)if(this.Gl.Get(O).KZ(aColumn)===A8)return O;return-1;},AKD:function(G){if(this.
K&&this.K.AKD)return this.K.AKD.apply(this,arguments);else return C.Qd.Bx1.apply(
this,arguments);},Bx1:function(G){this.AaQ(2016,216,6);this.AaQ(2017,217,7);this.
AaQ(2018,218,8);this.AaQ(2019,219,9);this.AaQ(2020,220,10);this.AaQ(2021,221,11);
},BxS:function(s){this.AKD(s);},AaQ:function(Adl,Bye,Byd){var Vo=A._NewObject(A.
Device.CalfDeregistrations,0);Vo.Gu();Vo.AkR(Adl);Vo.AwX(Bye);Vo.AwW(Byd);Vo.Cj(
this);},_Init:function(aArg){A.Device.ITable._Init.call(this,aArg);(this.Gl=[]).
__proto__=C.Qd.Gl;(this.A5n=[]).__proto__=C.Qd.A5n;(this.A4Q=[]).__proto__=C.Qd.
A4Q;(this.A2l=[]).__proto__=C.Qd.A2l;this.__proto__=C.Qd;var Kc=this._variants();
if(Kc){this.K={};Kc._Init.call(this,aArg);}},_Done:function(){if(this.K)this.K._Done.
call(this);this.__proto__=A.Device.ITable;A.Device.ITable._Done.call(this);},_ReInit:
function(){A.Device.ITable._ReInit.call(this);if(this.K)this.K._ReInit.call(this
);},_Mark:function(D){var B;A.Device.ITable._Mark.call(this,D);A.aa6(this.Gl,D);
if(this.K)this.K._Mark(D);},_variants:function(){return A.aco.Qd._variants();},K:
null,_className:"DeviceSimulation::TableData"};C.AmL={_Init:function(){C.Qd._Init.
call(this,0);this.OnSetId(0);},_ReInit:function(){},_variants:function(){return this;
},_this:null};C.Au6={_Init:function(){C.Qd._Init.call(this,0);this.OnSetId(3);},
_ReInit:function(){},_variants:function(){return this;},_this:null};C.AsC={_Init:
function(){C.Qd._Init.call(this,0);this.OnSetId(1);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.GQ={AlX:A.abi(512,null,null),Fb:null,Apv:
0,CH:function(Ad,A5){var Bd=this.AaO(Ad);if(!!Bd)return Bd.CH(A5);return 0;},We:
function(Ad,A5){var Bd=this.AaO(Ad);if(!!Bd)return Bd.We(A5);return A.jV;},H7:function(
Ad,A5){var Bd=this.AaO(Ad);if(!!Bd)return Bd.H7(A5);return false;},OnSetId:function(
E){if(this.Id===E)return;this.Id=E;switch(this.Id){case 0:this.AGw(A._GetAutoObject(
C.AmL));break;case 1:this.AGw(A._GetAutoObject(C.AsC));break;case 3:this.AGw(A._GetAutoObject(
C.Au6));break;case 4:this.AGw(A._GetAutoObject(C.Ave));break;case 2:break;default:
throw new Error(RC+this.Id.toFixed());}},B8:function(){if(!!this.Filter)return this.
Apv;else if(!!this.Fb)return this.Fb.Pz;return 0;},Bk:function(E){A.Device.ITable.
Bk.call(this,E);this.A2j(this);},Wf:function(Ad,A5){var Bd=this.AaO(Ad);if(!!Bd)
return Bd.Wf(A5);return 0;},SB:function(Ad,A5){var Bd=this.AaO(Ad);if(!!Bd)return Bd.
SB(A5);return 0;},OQ:function(){if(!!this.Fb)return this.Fb.OQ();return-1;},OS:function(
Ao5){var HH=false;if(!!this.Fb)HH=this.Fb.OS(Ao5);if(HH)A.pe([this,this.A2j],this
);return HH;},YV:function(){if(!!this.Filter)throw new Error(Xv+A._GetAutoObject(
A.Device.Converter).BjT(this.Id,this.Filter));if(!!this.Fb)return this.Fb.A5U(A.
_NewObject(C.AGW,0));return-1;},Z0:function(Ad,A5,C3){if(!this.Fb.Agk)throw new Error(
Qr);var Bd=this.AaO(Ad);if(!!Bd)return Bd.Z0(A5,C3);return false;},Hq:function(Ad
,A5,C3){if(!this.Fb.Agk)throw new Error(Qr);var Bd=this.AaO(Ad);if(!!Bd)return Bd.
Hq(A5,C3);return false;},ZZ:function(Ad,A5,C3){if(!this.Fb.Agk)throw new Error(Qr
);var Bd=this.AaO(Ad);if(!!Bd)return Bd.ZZ(A5,C3);return false;},Ol:function(Ad,
A5,C3){if(!this.Fb.Agk)throw new Error(Qr);var Bd=this.AaO(Ad);if(!!Bd)return Bd.
Ol(A5,C3);return false;},ZY:function(Ad,A5,C3){if(!this.Fb.Agk)throw new Error(Qr
);var Bd=this.AaO(Ad);if(!!Bd)return Bd.ZY(A5,C3);return false;},L8:function(aColumn
,A8){if(!!this.Filter){var O;for(O=0;O<this.Apv;O=O+1)if(this.AlX.Get(O).CH(aColumn
)===A8)return O;return-1;}else if(!!this.Fb)return this.Fb.A7t(aColumn,A8);return-
1;},KZ:function(Ad,A5){var Bd=this.AaO(Ad);if(!!Bd)return Bd.KZ(A5);return 0;},UP:
function(Ad,A5,C3){if(!this.Fb.Agk)throw new Error(Qr);var Bd=this.AaO(Ad);if(!!
Bd)return Bd.UP(A5,C3);return false;},AeI:function(aColumn,A8){if(!!this.Filter){
var O;for(O=0;O<this.Apv;O=O+1)if(this.AlX.Get(O).KZ(aColumn)===A8)return O;return-
1;}else if(!!this.Fb)return this.Fb.AO9(aColumn,A8);return-1;},E9:function(){if(
!!this.Fb)return this.Fb.E9();return false;},AjV:function(aColumn,A8){if(!!this.
Fb)return this.Fb.A7t(aColumn,A8)>=0;return false;},AeB:function(aColumn,A8){if(
!!this.Fb)return this.Fb.AO9(aColumn,A8)>=0;return false;},HN:function(){if(!!this.
Fb)return this.Fb.HN();return 0;},AbL:function(){if(!!this.Fb)return this.Fb.AbL(
);return-1;},QZ:function(){if(!!this.Fb)return this.Fb.Pz;return 0;},A2j:function(
G){this.A2x();if(!!this.Filter&&!!this.Fb){var O;for(O=0;O<this.Fb.B8();O=O+1){var
A2Z=true;var Av=this.Filter.APk();var Bd=this.Fb.T_(O);if(!!Bd)while(A2Z&&!!Av){
A2Z=Bd.BkS(Av);Av=this.Filter.APp(Av);}else A.ab5("%s",((Aau+O.toFixed())+Ah8)+this.
Fb.B8().toFixed());if(A2Z){this.AlX.Set(this.Apv,this.Fb.Gl.Get(O));this.Apv=this.
Apv+1;}}}A.pe([this,this.Akx],this);},A2x:function(){var O;for(O=0;O<512;O=O+1)this.
AlX.Set(O,null);this.Apv=0;},AGw:function(E){if(this.Fb===E)return;if(!!this.Fb)
A.z9([this,this.A5l],this.Fb,0);this.Fb=E;if(!!this.Fb){A.zV([this,this.A5l],this.
Fb,0);A.pe([this,this.A5l],this);}},A5l:function(G){A.pe([this,this.A2j],this);}
,AaO:function(aIndex){if(!!this.Filter){if((aIndex<0)||(aIndex>=512))return null;
else return this.AlX.Get(aIndex);}else if(!!this.Fb)return this.Fb.T_(aIndex);A.
ab5("%s",KL+aIndex.toFixed());return null;},_Init:function(aArg){A.Device.ITable.
_Init.call(this,aArg);(this.AlX=[]).__proto__=C.GQ.AlX;this.__proto__=C.GQ;},_Mark:
function(D){var B;A.Device.ITable._Mark.call(this,D);A.aa6(this.AlX,D);if((B=this.
Fb)&&(B._cycle!=D))B._Mark(B._cycle=D);},_className:"DeviceSimulation::FilteredTable"
};C.Bay={KT:null,AdY:null,OO:null,ANp:false,ACp:true,A5e:function(G){switch(A._GetAutoObject(
A.Device.Device).SyncState){case 0:{A._GetAutoObject(A.Device.Device).Acq(1);this.
AdY.Aq(true);}break;case 1:{A._GetAutoObject(A.Device.Device).Acq(2);A._GetAutoObject(
A.Device.Device).Asp(A._GetAutoObject(A.Device.Device).Am.QZ());this.KT.Fu(A._GetAutoObject(
A.Device.Device).AfI*50);this.KT.B5=A._GetAutoObject(A.Device.Device).AfI;this.KT.
Aq(true);}break;case 2:{A._GetAutoObject(A.Device.Device).Acq(3);this.AdY.Aq(true
);}break;case 3:{A._GetAutoObject(A.Device.Device).Acq(4);A._GetAutoObject(A.Device.
Device).Asp(A._GetAutoObject(A.Device.Device).Am.QZ());this.KT.Fu(A._GetAutoObject(
A.Device.Device).AfI*50);this.KT.B5=A._GetAutoObject(A.Device.Device).AfI;this.KT.
Aq(true);}break;case 4:{A._GetAutoObject(A.Device.Device).Acq(5);this.AdY.Aq(true
);}break;case 5:A.pe([this,this.Bhs],this);break;case 7:case 6:break;default:A.ab5(
"%s%e",Ac5,A._GetAutoObject(A.Device.Device).SyncState);}},BCp:function(G){this.
AdY.Aq(false);A.pe([this,this.A5e],this);},BDs:function(G){switch(A._GetAutoObject(
A.Device.Device).SyncState){case 0:case 6:case 7:{A._GetAutoObject(A.Device.Device
).Acq(0);A.pe([this,this.A5e],this);}break;default:;}},Bhs:function(G){this.AdY.
Aq(false);this.KT.Aq(false);A._GetAutoObject(A.Device.Device).Acq(0);},AwN:function(
E){if(this.ACp===E)return;this.ACp=E;A.abo([this,this.BlS,this.AwN],0);},AqE:function(
G){var B;this.OO.Cy=true;this.OO.B5=false;this.OO.Fu(100);this.OO.HR(1);this.OO.
Q=[this,this.AS9,this.ATH];A.pe([B=this.OO,B.An_],this);},Biw:function(G){var B;
this.OO.Cy=true;this.OO.B5=false;this.OO.Fu(400);this.OO.UF(200);this.OO.HR(3);this.
OO.Q=[this,this.AS9,this.ATH];this.AwN(false);A.pe([B=this.OO,B.An_],this);},ATH:
function(E){if(this.ANp===E)return;this.ANp=E;A.abo([this,this.AS9,this.ATH],0);
},AqF:function(G){var B;this.OO.Aoa(this);this.AwN(false);},Bzf:function(XR){var
AL1=A._NewObject(A.Device.AWp,0);if(XR){AL1.AUx(6);AL1.AT$(16900);AL1.AUz(1529);
}A._GetAutoObject(A.Device.Device).Axy(AL1);this.AwN(XR);},BlS:function(){return this.
ACp;},AS9:function(){return this.ANp;},_Init:function(aArg){A.acl.Gp._Init.call(
this.KT={I:this},0);A.Core.Timer._Init.call(this.AdY={I:this},0);A.acl.TY._Init.
call(this.OO={I:this},0);this.__proto__=C.Bay;var B;this.KT.HR(1);this.AdY.P$(2000
);this.KT.SU=[this,this.A5e];this.KT.Q=[B=A._GetAutoObject(A.Device.Device),B.ATx
,B.A1k];this.AdY.MS=[this,this.BCp];A.h7++;},_Done:function(){this.__proto__=null;
this.KT._Done();this.AdY._Done();this.OO._Done();A.h7--;},_ReInit:function(){this.
KT._ReInit();this.AdY._ReInit();this.OO._ReInit();},_Mark:function(D){var B;if((
B=this.KT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AdY)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.OO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceSimulation::SimulationHelperClass"
};C.W9={_Init:function(){C.Bay._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};C.AHx={A4:0,_Init:function(aArg){C.WN._Init.
call(this,aArg);this.__proto__=C.AHx;},_className:"DeviceSimulation::UInt64"};C.
Ave={_Init:function(){C.Qd._Init.call(this,0);this.OnSetId(4);},_ReInit:function(
){},_variants:function(){return this;},_this:null};C.FactoryResetScope={Dx:function(
){return 1;},_Init:function(aArg){var K=this.K;K.__proto__=C.FactoryResetScope;this.
BK.Set(0,1);A.h7++;},_Done:function(){var K=this.K;K.__proto__=null;A.h7--;},_ReInit:
function(){},_Mark:function(D){},_variants:function(){return this;},_className:"DeviceSimulation::FactoryResetScope"
};C.Yf={Ael:null,CC:function(G){var K=this.K;A.ab5("%s",LL);K.Ael.Aq(true);},E7:
function(G){var K=this.K;if(K.Ael.Bw===true){K.Ael.Aq(false);A.ab5("%s",Ah9);}},
BlJ:function(G){var K=this.K;K.Ael.Aq(false);A._GetAutoObject(A.kR.A7).Acr(A._GetAutoObject(
A.Device.Device).Ax5);},_Init:function(aArg){var K=this.K;A.Core.Timer._Init.call(
K.Ael={I:this},0);K.__proto__=C.Yf;this.Ae4.H(Aos);K.Ael.P$(1500);this.UR.R(NG);
this.UR.Y(true);this.Ae4.Ax(A.aaL(A.ach.ASi));K.Ael.MS=[this,K.BlJ];A.h7++;},_Done:
function(){var K=this.K;K.__proto__=null;K.Ael._Done();A.h7--;},_ReInit:function(
){var K=this.K;K.Ael._ReInit();},_Mark:function(D){var B;if((B=this.Ael)._cycle!=
D)B._Mark(B._cycle=D);},_variants:function(){return this;},_className:"DeviceSimulation::BootScreen"
};C.T3={Aq4:A.jV,E9:function(){A.Device.T3.E9.call(this);this.Aq4=A.jV;},_Init:function(
aArg){A.Device.T3._Init.call(this,aArg);this.__proto__=C.T3;},_className:"DeviceSimulation::DataExportContext"
};C.A6Q={Bz2:function(Os){var B;var K9;var CF=A._NewObject(A.Device.Animal,0);var
O;var AdW=0;K9=Xw;for(O=0;O<A._GetAutoObject(A.Device.Device).Am.B8();O++){CF.EX(
O,A._GetAutoObject(A.Device.Device).Am);if(CF.IsRegistrationNoticePending&&(CF.NaisId>
0)){K9=K9+this.BAr(CF);AdW++;}}Os.Aq4=K9;Os.AxR=AdW;Os.EZ(3);},Apy:function(RF){
if(!RF)return A.jV;return RF.toFixed();},A27:function(AoU){var Aw=A._NewObject(A.
Core.Bq,0);Aw.Initialize(AoU);return Aw.Format(Alm);},Bej:function(Adf){if(!Adf)
return A.jV;return A._GetAutoObject(A.Device.Converter).A6u(Adf).toFixed();},Beh:
function(Mh){var result=A.jV;switch(Mh){case 0:result=Ac6;break;case 1:result=Ah_;
break;case 2:result=A.jV;break;default:A.ab5("%s",Aav+Mh.toFixed());}return result;
},BAu:function(AJE){if(!AJE)return A.jV;return AJE.toFixed();},Bek:function(Af4){
if(!Af4)return A.jV;return Af4.toFixed();},BAy:function(AtH){return(AtH+1).toFixed(
);},BzZ:function(Os){var B;var K9=A.jV;var CF=A._NewObject(A.Device.Animal,0);var
O;var AdW=0;for(O=0;O<A._GetAutoObject(A.Device.Device).Am.B8();O++){var AzB=A.jV;
if(CF.Arz())AzB=this.BAA(CF.FirstBodyWeight);CF.EX(O,A._GetAutoObject(A.Device.Device
).Am);K9=K9+(((((((((((this.Apy(CF.NaisId)+String.fromCharCode(0x3B))+this.BAw(CF.
VisualId))+String.fromCharCode(0x3B))+this.Apy(CF.TransponderId))+String.fromCharCode(
0x3B))+this.BAs(CF.DateOfBirth))+String.fromCharCode(0x3B))+this.BAz(CF.Gender))+
String.fromCharCode(0x3B))+AzB)+LK);AdW++;}Os.Aq4=K9;Os.AxR=AdW;Os.EZ(3);},BAw:function(
RF){return RF.toFixed();},BAz:function(Mh){var result=A.jV;switch(Mh){case 0:result=
Va;break;case 1:result=Aot;break;case 2:result=Aou;break;default:A.ab5("%s",Aav+
Mh.toFixed());}return result;},BAA:function(M5){if(M5<=0)return A.jV;return A._GetAutoObject(
A.Device.Converter).Alj(M5);},BAs:function(AoU){var Aw=A._NewObject(A.Core.Bq,0);
Aw.Initialize(AoU);return Aw.Format(Aov);},Bz5:function(Os){var B;var K9;var CF=
A._NewObject(A.Device.Animal,0);var O;var AdW=0;switch(Os.BU){case 1:K9=this.Bes(
);break;default:K9=this.BAO();}for(O=0;O<A._GetAutoObject(A.Device.Device).Am.B8(
);O++){CF.EX(O,A._GetAutoObject(A.Device.Device).Am);if(CF.IsRegistrationNoticePending&&(
CF.NaisId>0)){switch(Os.BU){case 1:K9=K9+this.Beg(CF,2);break;default:K9=K9+this.
Bei(CF);}AdW++;}}Os.Aq4=K9;Os.AxR=AdW;Os.EZ(3);},Bei:function(C1){return((((((((((((
this.Apy(C1.NaisId)+String.fromCharCode(0x3B))+this.A27(A._GetAutoObject(A.Device.
Helper).Dt()))+String.fromCharCode(0x3B))+this.A27(C1.DateOfBirth))+String.fromCharCode(
0x3B))+this.Beh(C1.Gender))+String.fromCharCode(0x3B))+this.Bek(C1.WhereAbouts))+
String.fromCharCode(0x3B))+this.Bej(C1.Breed))+String.fromCharCode(0x3B))+this.Apy(
A._GetAutoObject(A.Device.Device).Qb))+LK;},BAr:function(C1){return((((((((((((((((
this.Apy(A._GetAutoObject(A.Device.Device).Qb)+String.fromCharCode(0x3B))+this.Apy(
C1.NaisId))+String.fromCharCode(0x3B))+this.A27(C1.DateOfBirth))+String.fromCharCode(
0x3B))+this.Bej(C1.Breed))+String.fromCharCode(0x3B))+this.Beh(C1.Gender))+String.
fromCharCode(0x3B))+this.BAu(C1.EaseOfDelivery))+String.fromCharCode(0x3B))+this.
Bek(C1.WhereAbouts))+String.fromCharCode(0x3B))+this.BAy(C1.BirthType))+String.fromCharCode(
0x3B))+this.Apy(C1.NaisIdMother))+LK;},Beg:function(C1,Byj){return((((((Byj.toFixed(
)+String.fromCharCode(0x3B))+Ac6)+String.fromCharCode(0x3B))+this.BAv(C1.NaisId)
)+String.fromCharCode(0x3B))+this.BAt(A._GetAutoObject(A.Device.Helper).Dt()))+LK;
},BAt:function(AoU){var Aw=A._NewObject(A.Core.Bq,0);Aw.Initialize(AoU);return Aw.
Format(Alm);},BAv:function(ID){var A3g=ID.toFixed();var BeM=A3g.length;if((BeM>=
14)&&(BeM<=15)){var AAj=A._GetAutoObject(A.Device.Converter).As6(ID);var AzQ=A._GetAutoObject(
A.Device.Converter).AN$(AAj);A3g=AzQ+A._GetAutoObject(A.Device.Helper).QX(ID,0,12
).toFixed();}return A3g;},BAO:function(){return Aow;},Bes:function(){return A.jV;
},Bz3:function(Os){var B;var K9;var CF=A._NewObject(A.Device.Animal,0);var O;var
AdW=0;switch(Os.BU){case 1:K9=this.Bes();break;default:K9=this.BAN();}for(O=0;O<
A._GetAutoObject(A.Device.Device).Am.B8();O++){CF.EX(O,A._GetAutoObject(A.Device.
Device).Am);if(CF.IsRegistrationNoticePending&&(CF.NaisId>0)){switch(Os.BU){case
1:K9=K9+this.Beg(CF,3);break;default:K9=K9+this.Bei(CF);}AdW++;}}Os.Aq4=K9;Os.AxR=
AdW;Os.EZ(3);},BAN:function(){return AfT;},_Init:function(aArg){this.__proto__=C.
A6Q;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(){},
_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null
,_cycle:0,_observers:null,_className:"DeviceSimulation::CsvDataExporter"};
C._Init=function(){C.AEm.__proto__=C.WN;C.String.__proto__=C.WN;C.ACs.__proto__=C.
WN;C.AHy.__proto__=C.WN;C.AHw.__proto__=C.WN;C.Qd.__proto__=A.Device.ITable;C.GQ.
__proto__=A.Device.ITable;C.AHx.__proto__=C.WN;C.T3.__proto__=A.Device.T3;};C._ReInit=
function(){var B;if((B=C.UQ._this))B._ReInit(),C.UQ._ReInit.call(B);if((B=C.AmL.
_this))B._ReInit(),C.AmL._ReInit.call(B);if((B=C.Au6._this))B._ReInit(),C.Au6._ReInit.
call(B);if((B=C.AsC._this))B._ReInit(),C.AsC._ReInit.call(B);if((B=C.W9._this))B.
_ReInit(),C.W9._ReInit.call(B);if((B=C.Ave._this))B._ReInit(),C.Ave._ReInit.call(
B);};C.DJ=function(D){var B;if((B=C.UQ._this)&&(B._cycle!=D))B._Done(C.UQ._this=
null);if((B=C.AmL._this)&&(B._cycle!=D))B._Done(C.AmL._this=null);if((B=C.Au6._this
)&&(B._cycle!=D))B._Done(C.Au6._this=null);if((B=C.AsC._this)&&(B._cycle!=D))B._Done(
C.AsC._this=null);if((B=C.W9._this)&&(B._cycle!=D))B._Done(C.W9._this=null);if((
B=C.Ave._this)&&(B._cycle!=D))B._Done(C.Ave._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
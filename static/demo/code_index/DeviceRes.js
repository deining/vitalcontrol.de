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
);if(index.acj)throw new Error("The unit file 'DeviceRes.js' included twice!");index.
acj=(function(){var A=index;var C={};
var Cg="Unhandled enum BodyTemperature: ";var BC="Unhandled BodyTemperatureValue: ";
var E_="ERROR: Unhandled temperature unit: ";var Ht="ERROR: unhandled assessment.";
var I5="%H:%M";var Iy="Invalid month";var Pk="%";var Qn="Invalid format code";var
Qo=" %Y";var CK="ERROR: Unhandled mass unit: ";
C.BaK={BA4:function(Er,RJ){if((RJ>=A._GetAutoObject(A.Device.Helper).ADp(Er))||(RJ<=
A._GetAutoObject(A.Device.Device).AcZ))return 1;else return 0;},BA3:function(Er,
RJ){var NK=A._GetAutoObject(A.Device.Converter).Ajy(RJ,Er);switch(NK){case 3:return A.
aaR(A.acf.AvR);case 2:return A.aaR(A.acf.BkG);case 1:return A.aaR(A.acf.Normal);
case 0:return A.aaR(A.acf.Blb);default:throw new Error(Cg+NK.toFixed());}},BAU:function(
Er,RJ){var NK=A._GetAutoObject(A.Device.Converter).Ajy(RJ,Er);switch(NK){case 3:
return A.jb.Gn;case 2:return A.jb.Ib;case 1:return A.jb.E5;case 0:return A.jb.AfL;
default:throw new Error(BC+NK.toFixed());}},Al0:function(){switch(A._GetAutoObject(
A.Device.Device).TemperatureUnit){case 0:return A.aaR(A.acf.AHk);case 1:return A.
acf.Bq3;default:A.ab5("%s%s",E_,A._GetAutoObject(A.Device.Device).TemperatureUnit.
toFixed());}return A.jV;},BAV:function(Er,RJ){var NK=A._GetAutoObject(A.Device.Converter
).Ajy(RJ,Er);switch(NK){case 2:return A.jb.Text;case 3:case 1:case 0:return A.jb.
Bm;default:throw new Error(Cg+NK.toFixed());}},BAX:function(Er,RJ){var NK=A._GetAutoObject(
A.Device.Converter).Ajy(RJ,Er);switch(NK){case 3:return A.jb.Gn;case 2:return A.
jb.Text;case 1:return A.jb.E5;case 0:return A.jb.AfL;default:throw new Error(BC+
NK.toFixed());}},BAY:function(Er,RJ){var NK=A._GetAutoObject(A.Device.Converter).
Ajy(RJ,Er);switch(NK){case 3:return 16711680;case 2:return 16776960;case 1:return 65280;
case 0:return 255;default:throw new Error(Cg+NK.toFixed());}},BAW:function(Er,RJ
){var NK=A._GetAutoObject(A.Device.Converter).Ajy(RJ,Er);switch(NK){case 3:return A.
jb.Bm;case 2:case 1:case 0:return A.jb.Gn;default:throw new Error(Cg+NK.toFixed(
));}},_Init:function(aArg){this.__proto__=C.BaK;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceRes::TemperatureClass"
};C.Temperature={_Init:function(){C.BaK._Init.call(this,0);},_ReInit:function(){
},_variants:function(){return this;},_this:null};C.A6a={Ben:function(NI){var B6=
A.jb.Rx;switch(NI){case 3:B6=A.jb.E5;break;case 2:B6=A.jb.Ib;break;case 1:B6=A.jb.
Gn;break;case 4:B6=A.jb.AfL;break;case 0:case 5:B6=A.jb.Rx;break;default:A.ab5("%s"
,Ht);}return B6;},QH:function(NI){var B6=A.jb.Rx;switch(NI){case 3:B6=A.jb.E5;break;
case 2:B6=A.jb.Ib;break;case 1:B6=A.jb.Gn;break;case 0:case 5:B6=A.jb.CM;break;case
4:B6=A.jb.AfL;break;default:A.ab5("%s%e",Ht,NI);}return B6;},XO:function(NI){var
B6=A.jb.Text;switch(NI){case 3:case 1:B6=A.jb.Bm;break;case 2:case 0:case 4:case
5:B6=A.jb.Text;break;default:A.ab5("%s",Ht);}return B6;},_Init:function(aArg){this.
__proto__=C.A6a;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"DeviceRes::AssessmentClass"};C.Assessment={
_Init:function(){C.A6a._Init.call(this,0);},_ReInit:function(){},_variants:function(
){return this;},_this:null};C.A6U={MonthToString:null,BjZ:function(Mg){if(!Mg)return A.
jV;else{var Aw=A._NewObject(A.Core.Bq,0);Aw.Initialize(Mg);return Aw.Format(A.aaR(
A.acf.Bj1));}},AjX:function(Mg){if(!Mg)return A.jV;else{var Aw=A._NewObject(A.Core.
Bq,0);Aw.Initialize(Mg);return Aw.Format(A.aaR(A.acf.Ahb));}},ADm:function(Mg){if(
!Mg)return A.jV;else{var Aw=A._NewObject(A.Core.Bq,0);Aw.Initialize(Mg);return Aw.
Format(A.aaR(A.acf.Bj0));}},A7z:function(Mg){if(!Mg)return A.jV;else{var Aw=A._NewObject(
A.Core.Bq,0);Aw.Initialize(Mg);return Aw.Format(I5);}},ADn:function(A15,A1N,IC){
var B;var Dy=A._NewObject(A.Core.Bq,0);var QE=A._NewObject(A.Core.Bq,0);var BdB=
A1N<A15;if(BdB){Dy.Initialize(A1N);QE.Initialize(A15);}else{Dy.Initialize(A15);QE.
Initialize(A1N);}var AB5=0;var ApO=0;var QC=0;QC+=(QE.GO-Dy.GO);if(QC<0){switch(
QE.Hm){case 1:case 2:case 4:case 6:case 8:case 9:case 11:QC+=31;break;case 5:case
7:case 10:case 12:QC+=30;break;case 3:if(this.BkT(QE.Year))QC+=29;else QC+=28;break;
default:A.ab5("%s%i",Iy,QE.Hm);}ApO--;}ApO+=(QE.Hm-Dy.Hm);if(ApO<0){ApO+=12;AB5--;
}AB5+=(QE.Year-Dy.Year);if(BdB){AB5=-AB5;ApO=-ApO;QC=-QC;}var index=IC.indexOf(String.
fromCharCode(0x25),0);while(index>=0){var Be4=IC.charCodeAt(index+1)||0;IC=A.ab1(
IC,index,2);switch(Be4){case 0x64:IC=A.abU(IC,QC.toFixed(),index);break;case 0x6D:
IC=A.abU(IC,ApO.toFixed(),index);break;case 0x79:case 0x59:IC=A.abU(IC,AB5.toFixed(
),index);break;case 0x25:IC=A.abU(IC,Pk,index);break;default:A.ab5("%s%s",Qn,Pk+
String.fromCharCode(Be4));}index=IC.indexOf(String.fromCharCode(0x25),index+1);}
return IC;},BkT:function(Adl){if(!(Adl%4)&&!!(Adl%100))return true;if(!(Adl%400)
)return true;return false;},BjV:function(Mg){if(!Mg)return A.jV;else{var Aw=A._NewObject(
A.Core.Bq,0);Aw.Initialize(Mg);return this.MonthToString.BT(Aw.Hm)+Aw.Format(Qo);
}},_Init:function(aArg){A.Device.MonthToString._Init.call(this.MonthToString={I:
this},0);this.__proto__=C.A6U;A.h7++;},_Done:function(){this.__proto__=null;this.
MonthToString._Done();A.h7--;},_ReInit:function(){this.MonthToString._ReInit();}
,_Mark:function(D){var B;if((B=this.MonthToString)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null
,_className:"DeviceRes::DateFormatterClass"};C.KX={_Init:function(){C.A6U._Init.
call(this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null
};C.A8E={Agj:function(){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:
return A.aaR(A.acf.AAz);case 1:return A.aaR(A.acf.A8u);default:A.ab5("%s%s",CK,A.
_GetAutoObject(A.Device.Device).MassUnit.toFixed());}return A.jV;},BAT:function(
){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.AMu
);case 1:return A.aaL(A.ach.AMt);default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return null;},AAe:function(Ao7,Er){if(Ao7<A._GetAutoObject(
A.Device.Helper).ADC(Er))return A.jb.Gn;else if(Ao7<A._GetAutoObject(A.Device.Helper
).ADB(Er))return A.jb.Ib;else return A.jb.E5;},AAg:function(Ao7,Er){if(Ao7<A._GetAutoObject(
A.Device.Helper).ADC(Er))return A.jb.Bm;else{A._GetAutoObject(A.Device.Helper).ADB(
Er);return A.jb.Text;}},AaN:function(){switch(A._GetAutoObject(A.Device.Device).
MassUnit){case 0:return A.aaR(A.acf.Bkv);case 1:return A.aaR(A.acf.Bpj);default:
A.ab5("%s%s",CK,A._GetAutoObject(A.Device.Device).MassUnit.toFixed());}return A.
jV;},AAf:function(){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return 10;
case 1:return 5;default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.Device).MassUnit.
toFixed());}return 10;},Bez:function(AtJ,GD){var Aqr;if(((AtJ<10000)||((AtJ===10000
)&&(GD===5)))&&(A._GetAutoObject(A.Device.Device).O2===2))Aqr=10;else if(((AtJ<50000
)||((AtJ===50000)&&(GD===5)))&&!!A._GetAutoObject(A.Device.Device).O2)Aqr=100;else
if(((AtJ<100000)||((AtJ===100000)&&(GD===5)))&&!!A._GetAutoObject(A.Device.Device
).O2)Aqr=500;else Aqr=1000;switch(A._GetAutoObject(A.Device.Device).MassUnit){case
0:break;case 1:Aqr=(Aqr/2)|0;break;default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return Aqr;},Bet:function(){switch(A._GetAutoObject(
A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.AEh);case 1:return A.aaL(A.
ach.AEi);default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.Device).MassUnit.toFixed(
));}return null;},AlO:function(BcZ,By9,Byi){if(!BcZ)return 0;return Math.round((
Byi-By9)/BcZ)|0;},_Init:function(aArg){this.__proto__=C.A8E;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"DeviceRes::MassClass"};C.DV={_Init:function(){C.A8E._Init.call(this,0);},_ReInit:
function(){},_variants:function(){return this;},_this:null};C.Bqp={3:"\u7DA0\u8272"
,0:"Green",8:"Vihre\xE4",9:"Vert",10:"Gr\xFCn",11:"\u03A0\u03C1\u03AC\u03C3\u03B9\u03BD\u03BF"
,20:"\u0417\u0435\u043B\u0451\u043D\u044B\u0439",23:"Ye\u015Fil"};C.Bqq={3:"\u7D05\u8272"
,0:"Red",8:"Punainen",9:"Rouge",10:"Rot",11:"\u039A\u03CC\u03BA\u03BA\u03B9\u03BD\u03BF"
,20:"\u043A\u0440\u0430\u0441\u043D\u044B\u0439",23:"K\u0131rm\u0131z\u0131"};C.
Bqr={3:"\u9EC3\u8272",0:"Yellow",8:"Keltainen",9:"Jaune",10:"Gelb",11:"\u039A\u03AF\u03C4\u03C1\u03B9\u03BD\u03BF"
,20:"\u0416\u0451\u043B\u0442\u044B\u0439",23:"Sar\u0131"};C.A6l={ADt:function(AfZ
){var B;if(!!!(AfZ.length%2))return-1;var Bht=0;var Bhu=0;var Aiz;var O=0;for(;O<
AfZ.length;O++){Aiz=A.wz(A.abW(AfZ,O,1),-1,10);if(Aiz===-1)return-1;if(!!(O%2))Bht+=
Aiz;else Bhu+=Aiz;}Aiz=((3*Bhu)+Bht)%10;if(!!Aiz)Aiz=10-Aiz;return Aiz;},AWq:function(
AfZ){if(!AfZ.length)return false;if(!!(AfZ.length%2))return false;return A.wz(A.
abW(AfZ,AfZ.length-1,1),-2,10)===this.ADt(A.abV(AfZ,AfZ.length-1));},_Init:function(
aArg){this.__proto__=C.A6l;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceRes::BarcodeClass"
};C.VY={_Init:function(){C.A6l._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};
C._Init=function(){};C._ReInit=function(){var B;if((B=C.Temperature._this))B._ReInit(
),C.Temperature._ReInit.call(B);if((B=C.Assessment._this))B._ReInit(),C.Assessment.
_ReInit.call(B);if((B=C.KX._this))B._ReInit(),C.KX._ReInit.call(B);if((B=C.DV._this
))B._ReInit(),C.DV._ReInit.call(B);if((B=C.VY._this))B._ReInit(),C.VY._ReInit.call(
B);};C.DJ=function(D){var B;if((B=C.Temperature._this)&&(B._cycle!=D))B._Done(C.
Temperature._this=null);if((B=C.Assessment._this)&&(B._cycle!=D))B._Done(C.Assessment.
_this=null);if((B=C.KX._this)&&(B._cycle!=D))B._Done(C.KX._this=null);if((B=C.DV.
_this)&&(B._cycle!=D))B._Done(C.DV._this=null);if((B=C.VY._this)&&(B._cycle!=D))
B._Done(C.VY._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
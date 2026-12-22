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
var E_="ERROR: Unhandled temperature unit: ";var Hu="ERROR: unhandled assessment.";
var I6="%H:%M";var IC="Invalid month";var Po="%";var Qr="Invalid format code";var
Qs=" %Y";var CK="ERROR: Unhandled mass unit: ";
C.BaS={BBi:function(Er,RL){if((RL>=A._GetAutoObject(A.Device.Helper).ADx(Er))||(RL<=
A._GetAutoObject(A.Device.Device).Ac6))return 1;else return 0;},BBh:function(Er,
RL){var NO=A._GetAutoObject(A.Device.Converter).AjL(RL,Er);switch(NO){case 3:return A.
aaR(A.acf.Av9);case 2:return A.aaR(A.acf.BkS);case 1:return A.aaR(A.acf.Normal);
case 0:return A.aaR(A.acf.Bln);default:throw new Error(Cg+NO.toFixed());}},BA9:function(
Er,RL){var NO=A._GetAutoObject(A.Device.Converter).AjL(RL,Er);switch(NO){case 3:
return A.jb.Gn;case 2:return A.jb.If;case 1:return A.jb.E5;case 0:return A.jb.AfR;
default:throw new Error(BC+NO.toFixed());}},Amc:function(){switch(A._GetAutoObject(
A.Device.Device).TemperatureUnit){case 0:return A.aaR(A.acf.AHs);case 1:return A.
acf.Brf;default:A.ab5("%s%s",E_,A._GetAutoObject(A.Device.Device).TemperatureUnit.
toFixed());}return A.jV;},BA_:function(Er,RL){var NO=A._GetAutoObject(A.Device.Converter
).AjL(RL,Er);switch(NO){case 2:return A.jb.Text;case 3:case 1:case 0:return A.jb.
Bm;default:throw new Error(Cg+NO.toFixed());}},BBa:function(Er,RL){var NO=A._GetAutoObject(
A.Device.Converter).AjL(RL,Er);switch(NO){case 3:return A.jb.Gn;case 2:return A.
jb.Text;case 1:return A.jb.E5;case 0:return A.jb.AfR;default:throw new Error(BC+
NO.toFixed());}},BBb:function(Er,RL){var NO=A._GetAutoObject(A.Device.Converter).
AjL(RL,Er);switch(NO){case 3:return 16711680;case 2:return 16776960;case 1:return 65280;
case 0:return 255;default:throw new Error(Cg+NO.toFixed());}},BA$:function(Er,RL
){var NO=A._GetAutoObject(A.Device.Converter).AjL(RL,Er);switch(NO){case 3:return A.
jb.Bm;case 2:case 1:case 0:return A.jb.Gn;default:throw new Error(Cg+NO.toFixed(
));}},_Init:function(aArg){this.__proto__=C.BaS;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceRes::TemperatureClass"
};C.Temperature={_Init:function(){C.BaS._Init.call(this,0);},_ReInit:function(){
},_variants:function(){return this;},_this:null};C.A6m={Bew:function(NM){var B6=
A.jb.Rz;switch(NM){case 3:B6=A.jb.E5;break;case 2:B6=A.jb.If;break;case 1:B6=A.jb.
Gn;break;case 4:B6=A.jb.AfR;break;case 0:case 5:B6=A.jb.Rz;break;default:A.ab5("%s"
,Hu);}return B6;},QJ:function(NM){var B6=A.jb.Rz;switch(NM){case 3:B6=A.jb.E5;break;
case 2:B6=A.jb.If;break;case 1:B6=A.jb.Gn;break;case 0:case 5:B6=A.jb.CM;break;case
4:B6=A.jb.AfR;break;default:A.ab5("%s%e",Hu,NM);}return B6;},XU:function(NM){var
B6=A.jb.Text;switch(NM){case 3:case 1:B6=A.jb.Bm;break;case 2:case 0:case 4:case
5:B6=A.jb.Text;break;default:A.ab5("%s",Hu);}return B6;},_Init:function(aArg){this.
__proto__=C.A6m;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"DeviceRes::AssessmentClass"};C.Assessment={
_Init:function(){C.A6m._Init.call(this,0);},_ReInit:function(){},_variants:function(
){return this;},_this:null};C.A65={MonthToString:null,Bj$:function(Mj){if(!Mj)return A.
jV;else{var Av=A._NewObject(A.Core.Bp,0);Av.Initialize(Mj);return Av.Format(A.aaR(
A.acf.Bkb));}},Aj_:function(Mj){if(!Mj)return A.jV;else{var Av=A._NewObject(A.Core.
Bp,0);Av.Initialize(Mj);return Av.Format(A.aaR(A.acf.Ahk));}},ADu:function(Mj){if(
!Mj)return A.jV;else{var Av=A._NewObject(A.Core.Bp,0);Av.Initialize(Mj);return Av.
Format(A.aaR(A.acf.Bka));}},A7K:function(Mj){if(!Mj)return A.jV;else{var Av=A._NewObject(
A.Core.Bp,0);Av.Initialize(Mj);return Av.Format(I6);}},ADv:function(A2d,A1X,IF){
var B;var Dy=A._NewObject(A.Core.Bp,0);var QG=A._NewObject(A.Core.Bp,0);var BdI=
A1X<A2d;if(BdI){Dy.Initialize(A1X);QG.Initialize(A2d);}else{Dy.Initialize(A2d);QG.
Initialize(A1X);}var ACa=0;var Aqc=0;var QE=0;QE+=(QG.GO-Dy.GO);if(QE<0){switch(
QG.Hn){case 1:case 2:case 4:case 6:case 8:case 9:case 11:QE+=31;break;case 5:case
7:case 10:case 12:QE+=30;break;case 3:if(this.Bk5(QG.Year))QE+=29;else QE+=28;break;
default:A.ab5("%s%i",IC,QG.Hn);}Aqc--;}Aqc+=(QG.Hn-Dy.Hn);if(Aqc<0){Aqc+=12;ACa--;
}ACa+=(QG.Year-Dy.Year);if(BdI){ACa=-ACa;Aqc=-Aqc;QE=-QE;}var index=IF.indexOf(String.
fromCharCode(0x25),0);while(index>=0){var Bfb=IF.charCodeAt(index+1)||0;IF=A.ab1(
IF,index,2);switch(Bfb){case 0x64:IF=A.abU(IF,QE.toFixed(),index);break;case 0x6D:
IF=A.abU(IF,Aqc.toFixed(),index);break;case 0x79:case 0x59:IF=A.abU(IF,ACa.toFixed(
),index);break;case 0x25:IF=A.abU(IF,Po,index);break;default:A.ab5("%s%s",Qr,Po+
String.fromCharCode(Bfb));}index=IF.indexOf(String.fromCharCode(0x25),index+1);}
return IF;},Bk5:function(Ads){if(!(Ads%4)&&!!(Ads%100))return true;if(!(Ads%400)
)return true;return false;},Bj7:function(Mj){if(!Mj)return A.jV;else{var Av=A._NewObject(
A.Core.Bp,0);Av.Initialize(Mj);return this.MonthToString.BU(Av.Hn)+Av.Format(Qs);
}},_Init:function(aArg){A.Device.MonthToString._Init.call(this.MonthToString={I:
this},0);this.__proto__=C.A65;A.h7++;},_Done:function(){this.__proto__=null;this.
MonthToString._Done();A.h7--;},_ReInit:function(){this.MonthToString._ReInit();}
,_Mark:function(D){var B;if((B=this.MonthToString)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null
,_className:"DeviceRes::DateFormatterClass"};C.K0={_Init:function(){C.A65._Init.
call(this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null
};C.A8N={Agr:function(){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:
return A.aaR(A.acf.AAG);case 1:return A.aaR(A.acf.A8D);default:A.ab5("%s%s",CK,A.
_GetAutoObject(A.Device.Device).MassUnit.toFixed());}return A.jV;},BA8:function(
){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.AMB
);case 1:return A.aaL(A.ach.AMA);default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return null;},AAl:function(Apu,Er){if(Apu<A._GetAutoObject(
A.Device.Helper).ADK(Er))return A.jb.Gn;else if(Apu<A._GetAutoObject(A.Device.Helper
).ADJ(Er))return A.jb.If;else return A.jb.E5;},AAn:function(Apu,Er){if(Apu<A._GetAutoObject(
A.Device.Helper).ADK(Er))return A.jb.Bm;else{A._GetAutoObject(A.Device.Helper).ADJ(
Er);return A.jb.Text;}},AaV:function(){switch(A._GetAutoObject(A.Device.Device).
MassUnit){case 0:return A.aaR(A.acf.BkH);case 1:return A.aaR(A.acf.Bpv);default:
A.ab5("%s%s",CK,A._GetAutoObject(A.Device.Device).MassUnit.toFixed());}return A.
jV;},AAm:function(){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return 10;
case 1:return 5;default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.Device).MassUnit.
toFixed());}return 10;},BeI:function(At0,GD){var AqR;if(((At0<10000)||((At0===10000
)&&(GD===5)))&&(A._GetAutoObject(A.Device.Device).O5===2))AqR=10;else if(((At0<50000
)||((At0===50000)&&(GD===5)))&&!!A._GetAutoObject(A.Device.Device).O5)AqR=100;else
if(((At0<100000)||((At0===100000)&&(GD===5)))&&!!A._GetAutoObject(A.Device.Device
).O5)AqR=500;else AqR=1000;switch(A._GetAutoObject(A.Device.Device).MassUnit){case
0:break;case 1:AqR=(AqR/2)|0;break;default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return AqR;},BeC:function(){switch(A._GetAutoObject(
A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.AEp);case 1:return A.aaL(A.
ach.AEq);default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.Device).MassUnit.toFixed(
));}return null;},Al2:function(Bc5,Bzl,Byw){if(!Bc5)return 0;return Math.round((
Byw-Bzl)/Bc5)|0;},_Init:function(aArg){this.__proto__=C.A8N;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"DeviceRes::MassClass"};C.DV={_Init:function(){C.A8N._Init.call(this,0);},_ReInit:
function(){},_variants:function(){return this;},_this:null};C.BqB={3:"\u7DA0\u8272"
,0:"Green",8:"Vihre\xE4",9:"Vert",10:"Gr\xFCn",11:"\u03A0\u03C1\u03AC\u03C3\u03B9\u03BD\u03BF"
,20:"\u0417\u0435\u043B\u0451\u043D\u044B\u0439",23:"Ye\u015Fil"};C.BqC={3:"\u7D05\u8272"
,0:"Red",8:"Punainen",9:"Rouge",10:"Rot",11:"\u039A\u03CC\u03BA\u03BA\u03B9\u03BD\u03BF"
,20:"\u043A\u0440\u0430\u0441\u043D\u044B\u0439",23:"K\u0131rm\u0131z\u0131"};C.
BqD={3:"\u9EC3\u8272",0:"Yellow",8:"Keltainen",9:"Jaune",10:"Gelb",11:"\u039A\u03AF\u03C4\u03C1\u03B9\u03BD\u03BF"
,20:"\u0416\u0451\u043B\u0442\u044B\u0439",23:"Sar\u0131"};C.A6x={ADB:function(Af8
){var B;if(!!!(Af8.length%2))return-1;var BhC=0;var BhD=0;var AiM;var O=0;for(;O<
Af8.length;O++){AiM=A.wz(A.abW(Af8,O,1),-1,10);if(AiM===-1)return-1;if(!!(O%2))BhC+=
AiM;else BhD+=AiM;}AiM=((3*BhD)+BhC)%10;if(!!AiM)AiM=10-AiM;return AiM;},AHM:function(
Af8){if(!Af8.length)return false;if(!!(Af8.length%2))return false;return A.wz(A.
abW(Af8,Af8.length-1,1),-2,10)===this.ADB(A.abV(Af8,Af8.length-1));},_Init:function(
aArg){this.__proto__=C.A6x;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceRes::BarcodeClass"
};C.T4={_Init:function(){C.A6x._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};
C._Init=function(){};C._ReInit=function(){var B;if((B=C.Temperature._this))B._ReInit(
),C.Temperature._ReInit.call(B);if((B=C.Assessment._this))B._ReInit(),C.Assessment.
_ReInit.call(B);if((B=C.K0._this))B._ReInit(),C.K0._ReInit.call(B);if((B=C.DV._this
))B._ReInit(),C.DV._ReInit.call(B);if((B=C.T4._this))B._ReInit(),C.T4._ReInit.call(
B);};C.DK=function(D){var B;if((B=C.Temperature._this)&&(B._cycle!=D))B._Done(C.
Temperature._this=null);if((B=C.Assessment._this)&&(B._cycle!=D))B._Done(C.Assessment.
_this=null);if((B=C.K0._this)&&(B._cycle!=D))B._Done(C.K0._this=null);if((B=C.DV.
_this)&&(B._cycle!=D))B._Done(C.DV._this=null);if((B=C.T4._this)&&(B._cycle!=D))
B._Done(C.T4._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
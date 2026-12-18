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
var I6="%H:%M";var IB="Invalid month";var Po="%";var Qr="Invalid format code";var
Qs=" %Y";var CK="ERROR: Unhandled mass unit: ";
C.BaQ={BBf:function(Er,RN){if((RN>=A._GetAutoObject(A.Device.Helper).ADw(Er))||(RN<=
A._GetAutoObject(A.Device.Device).Ac4))return 1;else return 0;},BBe:function(Er,
RN){var NN=A._GetAutoObject(A.Device.Converter).AjK(RN,Er);switch(NN){case 3:return A.
aaR(A.acf.Av7);case 2:return A.aaR(A.acf.BkP);case 1:return A.aaR(A.acf.Normal);
case 0:return A.aaR(A.acf.Blk);default:throw new Error(Cg+NN.toFixed());}},BA6:function(
Er,RN){var NN=A._GetAutoObject(A.Device.Converter).AjK(RN,Er);switch(NN){case 3:
return A.jb.Gn;case 2:return A.jb.Ie;case 1:return A.jb.E5;case 0:return A.jb.AfP;
default:throw new Error(BC+NN.toFixed());}},Amc:function(){switch(A._GetAutoObject(
A.Device.Device).TemperatureUnit){case 0:return A.aaR(A.acf.AHr);case 1:return A.
acf.Brc;default:A.ab5("%s%s",E_,A._GetAutoObject(A.Device.Device).TemperatureUnit.
toFixed());}return A.jV;},BA7:function(Er,RN){var NN=A._GetAutoObject(A.Device.Converter
).AjK(RN,Er);switch(NN){case 2:return A.jb.Text;case 3:case 1:case 0:return A.jb.
Bm;default:throw new Error(Cg+NN.toFixed());}},BA9:function(Er,RN){var NN=A._GetAutoObject(
A.Device.Converter).AjK(RN,Er);switch(NN){case 3:return A.jb.Gn;case 2:return A.
jb.Text;case 1:return A.jb.E5;case 0:return A.jb.AfP;default:throw new Error(BC+
NN.toFixed());}},BA_:function(Er,RN){var NN=A._GetAutoObject(A.Device.Converter).
AjK(RN,Er);switch(NN){case 3:return 16711680;case 2:return 16776960;case 1:return 65280;
case 0:return 255;default:throw new Error(Cg+NN.toFixed());}},BA8:function(Er,RN
){var NN=A._GetAutoObject(A.Device.Converter).AjK(RN,Er);switch(NN){case 3:return A.
jb.Bm;case 2:case 1:case 0:return A.jb.Gn;default:throw new Error(Cg+NN.toFixed(
));}},_Init:function(aArg){this.__proto__=C.BaQ;A.h7++;},_Done:function(){this.__proto__=
null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle
!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceRes::TemperatureClass"
};C.Temperature={_Init:function(){C.BaQ._Init.call(this,0);},_ReInit:function(){
},_variants:function(){return this;},_this:null};C.A6h={Bet:function(NL){var B6=
A.jb.RA;switch(NL){case 3:B6=A.jb.E5;break;case 2:B6=A.jb.Ie;break;case 1:B6=A.jb.
Gn;break;case 4:B6=A.jb.AfP;break;case 0:case 5:B6=A.jb.RA;break;default:A.ab5("%s"
,Ht);}return B6;},QK:function(NL){var B6=A.jb.RA;switch(NL){case 3:B6=A.jb.E5;break;
case 2:B6=A.jb.Ie;break;case 1:B6=A.jb.Gn;break;case 0:case 5:B6=A.jb.CM;break;case
4:B6=A.jb.AfP;break;default:A.ab5("%s%e",Ht,NL);}return B6;},XQ:function(NL){var
B6=A.jb.Text;switch(NL){case 3:case 1:B6=A.jb.Bm;break;case 2:case 0:case 4:case
5:B6=A.jb.Text;break;default:A.ab5("%s",Ht);}return B6;},_Init:function(aArg){this.
__proto__=C.A6h;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;},_ReInit:function(
){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:
null,_cycle:0,_observers:null,_className:"DeviceRes::AssessmentClass"};C.Assessment={
_Init:function(){C.A6h._Init.call(this,0);},_ReInit:function(){},_variants:function(
){return this;},_this:null};C.A60={MonthToString:null,Bj8:function(Mh){if(!Mh)return A.
jV;else{var Av=A._NewObject(A.Core.Bp,0);Av.Initialize(Mh);return Av.Format(A.aaR(
A.acf.Bj_));}},Aj9:function(Mh){if(!Mh)return A.jV;else{var Av=A._NewObject(A.Core.
Bp,0);Av.Initialize(Mh);return Av.Format(A.aaR(A.acf.Ahk));}},ADt:function(Mh){if(
!Mh)return A.jV;else{var Av=A._NewObject(A.Core.Bp,0);Av.Initialize(Mh);return Av.
Format(A.aaR(A.acf.Bj9));}},A7F:function(Mh){if(!Mh)return A.jV;else{var Av=A._NewObject(
A.Core.Bp,0);Av.Initialize(Mh);return Av.Format(I6);}},ADu:function(A2a,A1U,IE){
var B;var Dy=A._NewObject(A.Core.Bp,0);var QH=A._NewObject(A.Core.Bp,0);var BdH=
A1U<A2a;if(BdH){Dy.Initialize(A1U);QH.Initialize(A2a);}else{Dy.Initialize(A2a);QH.
Initialize(A1U);}var AB$=0;var Aqa=0;var QF=0;QF+=(QH.GO-Dy.GO);if(QF<0){switch(
QH.Hm){case 1:case 2:case 4:case 6:case 8:case 9:case 11:QF+=31;break;case 5:case
7:case 10:case 12:QF+=30;break;case 3:if(this.Bk2(QH.Year))QF+=29;else QF+=28;break;
default:A.ab5("%s%i",IB,QH.Hm);}Aqa--;}Aqa+=(QH.Hm-Dy.Hm);if(Aqa<0){Aqa+=12;AB$--;
}AB$+=(QH.Year-Dy.Year);if(BdH){AB$=-AB$;Aqa=-Aqa;QF=-QF;}var index=IE.indexOf(String.
fromCharCode(0x25),0);while(index>=0){var Be_=IE.charCodeAt(index+1)||0;IE=A.ab1(
IE,index,2);switch(Be_){case 0x64:IE=A.abU(IE,QF.toFixed(),index);break;case 0x6D:
IE=A.abU(IE,Aqa.toFixed(),index);break;case 0x79:case 0x59:IE=A.abU(IE,AB$.toFixed(
),index);break;case 0x25:IE=A.abU(IE,Po,index);break;default:A.ab5("%s%s",Qr,Po+
String.fromCharCode(Be_));}index=IE.indexOf(String.fromCharCode(0x25),index+1);}
return IE;},Bk2:function(Adq){if(!(Adq%4)&&!!(Adq%100))return true;if(!(Adq%400)
)return true;return false;},Bj4:function(Mh){if(!Mh)return A.jV;else{var Av=A._NewObject(
A.Core.Bp,0);Av.Initialize(Mh);return this.MonthToString.BU(Av.Hm)+Av.Format(Qs);
}},_Init:function(aArg){A.Device.MonthToString._Init.call(this.MonthToString={I:
this},0);this.__proto__=C.A60;A.h7++;},_Done:function(){this.__proto__=null;this.
MonthToString._Done();A.h7--;},_ReInit:function(){this.MonthToString._ReInit();}
,_Mark:function(D){var B;if((B=this.MonthToString)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null
,_className:"DeviceRes::DateFormatterClass"};C.K0={_Init:function(){C.A60._Init.
call(this,0);},_ReInit:function(){},_variants:function(){return this;},_this:null
};C.A8K={Agr:function(){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:
return A.aaR(A.acf.AAE);case 1:return A.aaR(A.acf.A8A);default:A.ab5("%s%s",CK,A.
_GetAutoObject(A.Device.Device).MassUnit.toFixed());}return A.jV;},BA5:function(
){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.AMA
);case 1:return A.aaL(A.ach.AMz);default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return null;},AAj:function(Aps,Er){if(Aps<A._GetAutoObject(
A.Device.Helper).ADJ(Er))return A.jb.Gn;else if(Aps<A._GetAutoObject(A.Device.Helper
).ADI(Er))return A.jb.Ie;else return A.jb.E5;},AAl:function(Aps,Er){if(Aps<A._GetAutoObject(
A.Device.Helper).ADJ(Er))return A.jb.Bm;else{A._GetAutoObject(A.Device.Helper).ADI(
Er);return A.jb.Text;}},AaS:function(){switch(A._GetAutoObject(A.Device.Device).
MassUnit){case 0:return A.aaR(A.acf.BkE);case 1:return A.aaR(A.acf.Bps);default:
A.ab5("%s%s",CK,A._GetAutoObject(A.Device.Device).MassUnit.toFixed());}return A.
jV;},AAk:function(){switch(A._GetAutoObject(A.Device.Device).MassUnit){case 0:return 10;
case 1:return 5;default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.Device).MassUnit.
toFixed());}return 10;},BeF:function(AtY,GD){var AqP;if(((AtY<10000)||((AtY===10000
)&&(GD===5)))&&(A._GetAutoObject(A.Device.Device).O5===2))AqP=10;else if(((AtY<50000
)||((AtY===50000)&&(GD===5)))&&!!A._GetAutoObject(A.Device.Device).O5)AqP=100;else
if(((AtY<100000)||((AtY===100000)&&(GD===5)))&&!!A._GetAutoObject(A.Device.Device
).O5)AqP=500;else AqP=1000;switch(A._GetAutoObject(A.Device.Device).MassUnit){case
0:break;case 1:AqP=(AqP/2)|0;break;default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.
Device).MassUnit.toFixed());}return AqP;},Bez:function(){switch(A._GetAutoObject(
A.Device.Device).MassUnit){case 0:return A.aaL(A.ach.AEo);case 1:return A.aaL(A.
ach.AEp);default:A.ab5("%s%s",CK,A._GetAutoObject(A.Device.Device).MassUnit.toFixed(
));}return null;},Al2:function(Bc4,Bzi,Byt){if(!Bc4)return 0;return Math.round((
Byt-Bzi)/Bc4)|0;},_Init:function(aArg){this.__proto__=C.A8K;A.h7++;},_Done:function(
){this.__proto__=null;A.h7--;},_ReInit:function(){},_Mark:function(D){var B;if((
B=this.I)&&(B._cycle!=D))B._Mark(B._cycle=D);},I:null,_cycle:0,_observers:null,_className:
"DeviceRes::MassClass"};C.DV={_Init:function(){C.A8K._Init.call(this,0);},_ReInit:
function(){},_variants:function(){return this;},_this:null};C.Bqy={3:"\u7DA0\u8272"
,0:"Green",8:"Vihre\xE4",9:"Vert",10:"Gr\xFCn",11:"\u03A0\u03C1\u03AC\u03C3\u03B9\u03BD\u03BF"
,20:"\u0417\u0435\u043B\u0451\u043D\u044B\u0439",23:"Ye\u015Fil"};C.Bqz={3:"\u7D05\u8272"
,0:"Red",8:"Punainen",9:"Rouge",10:"Rot",11:"\u039A\u03CC\u03BA\u03BA\u03B9\u03BD\u03BF"
,20:"\u043A\u0440\u0430\u0441\u043D\u044B\u0439",23:"K\u0131rm\u0131z\u0131"};C.
BqA={3:"\u9EC3\u8272",0:"Yellow",8:"Keltainen",9:"Jaune",10:"Gelb",11:"\u039A\u03AF\u03C4\u03C1\u03B9\u03BD\u03BF"
,20:"\u0416\u0451\u043B\u0442\u044B\u0439",23:"Sar\u0131"};C.A6s={ADA:function(Af7
){var B;if(!!!(Af7.length%2))return-1;var Bhz=0;var BhA=0;var AiL;var O=0;for(;O<
Af7.length;O++){AiL=A.wz(A.abW(Af7,O,1),-1,10);if(AiL===-1)return-1;if(!!(O%2))Bhz+=
AiL;else BhA+=AiL;}AiL=((3*BhA)+Bhz)%10;if(!!AiL)AiL=10-AiL;return AiL;},AHL:function(
Af7){if(!Af7.length)return false;if(!!(Af7.length%2))return false;return A.wz(A.
abW(Af7,Af7.length-1,1),-2,10)===this.ADA(A.abV(Af7,Af7.length-1));},_Init:function(
aArg){this.__proto__=C.A6s;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;
},_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DeviceRes::BarcodeClass"
};C.T4={_Init:function(){C.A6s._Init.call(this,0);},_ReInit:function(){},_variants:
function(){return this;},_this:null};
C._Init=function(){};C._ReInit=function(){var B;if((B=C.Temperature._this))B._ReInit(
),C.Temperature._ReInit.call(B);if((B=C.Assessment._this))B._ReInit(),C.Assessment.
_ReInit.call(B);if((B=C.K0._this))B._ReInit(),C.K0._ReInit.call(B);if((B=C.DV._this
))B._ReInit(),C.DV._ReInit.call(B);if((B=C.T4._this))B._ReInit(),C.T4._ReInit.call(
B);};C.DJ=function(D){var B;if((B=C.Temperature._this)&&(B._cycle!=D))B._Done(C.
Temperature._this=null);if((B=C.Assessment._this)&&(B._cycle!=D))B._Done(C.Assessment.
_this=null);if((B=C.K0._this)&&(B._cycle!=D))B._Done(C.K0._this=null);if((B=C.DV.
_this)&&(B._cycle!=D))B._Done(C.DV._this=null);if((B=C.T4._this)&&(B._cycle!=D))
B._Done(C.T4._this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
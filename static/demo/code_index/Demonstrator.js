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
);if(index.acw)throw new Error("The unit file 'Demonstrator.js' included twice!"
);index.acw=(function(){var A=index;var C={};
var Cg=[0,0,370,60];var BC=[360,0,370,60];var E_=[0,0,370,710];var Hu="Unknown animalType";
var I6=[58,10,120,50];var IC=[0,0,60,60];var Po=[120,0,360,60];var Qr="\u2015";var
Qs=[0,0,240,60];var CK=[0,0,40,60];var Fi=[100,0,130,60];var LL=[43,0,100,60];var
Qt=[125,0,240,60];var Kc=[0,0];var Ou=[100,0];var Qu=[100,60];var M4=[0,60];var RD=[
107,0];var Vc=[240,0];var Aap=[240,60];var Xt=[107,60];var ID="%d.%m.%Y";var Tr=
"Unhandled date unit: ";var Aaq=[0,0,200,180];var Vd=[36,0,200,30];var Aar=[0,30
,160,60];var Xu="Text";var Aas=[0,70,40,110];var Aat=[44,70,156,110];var Ve=[160
,70,200,110];var Xv=[7,2,27,25];var Pp=[0,30,170,180];var Aau=[170,34,190,57];var
Ov=[0,0,40,40];var RE=[0,40];var Xw=[40,40];var Xx=[40,0];var Vf=[0,0,370,100];var
Xy=[20,0,290,60];var Aav=[0,60,370,100];var Xz="Cap";var XA=[20,0,370,60];var Ts=[
310,0,370,60];var Tt=[370,0];var RF=[370,60];var Aaw="UpdateData is called for the base class ListItemBase. Please make "+
"sure this method is implemented by a derived class.";var Tu=".";var Aax=[0,0,170
,150];var AfY=[0,59,170,90];var Aay=[110,0,170,150];var XB=[0,30];var Aaz=[50,0,
100,150];var AaA=[0,0,40,150];var Vg=[0,0,370,240];var KN=[0,60,370,710];var Ada=[
0,0,370,300];var LM=[0,60,370,300];var Aif=[0,60,370,120];var AoJ=[0,120,370,180
];var NJ=[0,180,370,240];var XC=[0,240,370,300];var AoK=[370,120];var AfZ=[0,120
];var Adb=[370,180];var AaB=[0,180];var Vh=[370,240];var Alz=[0,240];var AoL=[370
,300];var AoM=[0,300];var AoN=[0,0,50,60];var Af0=[50,0,100,60];var AlA="Unhandled scan type";
var AoO=[3,11,253,51];var AoP=[57,0];var Mh=[57,60];var Pq=[100,10,370,50];var AoQ=
"276000901234567";var RG=[3,10,57,50];var AlB=[3,11,55,50];var AoR="Unhandled temperature unit";
var AoS=[110,0,260,60];var Af1=[235,10,370,50];var AoT="39.5";var AaC=[0,0,270,40
];var Aig=[270,0];var HD=[270,40];var Af2=[150,0,170,40];var Aih=[205,10,207,30];
var Tv=[0,0,370,40];var Aii=[50,0,320,40];var Aij=" ";var Aik=[135,23];var Ail=[
135,0];var AlC=[100,0,370,60];var Af3="Error: Nullpointer Exception";var AoU="Unknown Date Piecker Unit Index: ";
var AoV="0";var AoW="Unhandled scan type:";
C.Background={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorBackground.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[1000,740],FrameDelay:0,_this:
null}};C.ANJ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonLeft.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ANK={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonLeftPressed.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ANL={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonRight.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ANM={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonRightPressed.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AQS={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorIconDatePicker.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[20,23],FrameDelay:0,_this:
null}};C.Filter={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorFilter.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[15,16],FrameDelay:0,_this:
null}};C.ASD={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorMenuIcon.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[20,16],FrameDelay:0,_this:
null}};C.AjR={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorArrowRight.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[17,16],FrameDelay:0,_this:
null}};C.ANq={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorArrowDown.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[17,16],FrameDelay:0,_this:
null}};C.Atb={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorScanIcon.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[37,37],FrameDelay:0,_this:
null}};C.AV5={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorTemperatureIcon.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[17,37],FrameDelay:0,_this:
null}};C.AWB={Aez:null,AY:null,AQ:null,Background:null,Ig:null,AD:null,I3:null,Dp:
null,Lt:null,A8S:null,A9h:0,Bl:function(aSize){A.acn.Menu.Bl.call(this,aSize);this.
I3.H(A.abP(this.I3.M,this.AD.O_));this.I3.H([].concat(this.I3.M.slice(0,3),aSize[
1]));},Aj:function(Ae){var B;A.acn.Menu.Aj.call(this,Ae);var IM=((Ae&0x40)===0x40
);if(IM&&(this.AD.Gw<0))this.AD.GX(0);},Oi:function(E){if(this.Lt===E)return;this.
Lt=E;this.AD.Oi(E);},Boy:function(E){var B;if(this.A8S===E)return;if(!!this.Aez){
this.HU(this.Aez);this.Aez=null;}if(!!E){this.Aez=(C.FG.isPrototypeOf(B=A._NewObject(
E,0))?B:null);this.Aez.A$o([this,this.AkP]);this.Aez.A$p([this,this.AkQ]);this.Aez.
BoE(null);this.J(this.Aez,0);this.AD.A$v((B=this.Aez.M)[3]-B[1]);}else this.AD.A$v(
0);this.I3.H(A.abP(this.I3.M,this.AD.O_));A.pe([this,this.Fo],this);this.A8S=E;}
,Hp:function(G){var B;var Gk=this.AD.G9;var Aa=(C.Ba.isPrototypeOf(B=this.AD.Ck)?
B:null);if(!Aa)return;Aa.ZL(this.AY);Aa.Ci(Gk);Aa.ZP(this.AQ);Aa.H(A.abK(Aa.M,[(
B=this.AD.M)[2]-B[0],this.AD.GT]));},ZL:function(E){var B;if(this.AY===E)return;
if(!!this.AY){A.z9([this,this.Ci],this.AY,0);A.z$([this,this.AoC],[B=this.AY,B.Ff
,B.Fj],0);}this.AY=E;if(!!E){A.zV([this,this.Ci],E,0);A.zX([this,this.AoC],[E,E.
Ff,E.Fj],0);}A.pe([this,this.Ci],this);A.pe([this,this.AoC],this);},Ci:function(
G){if(!!this.AY){this.AD.JH(this.AY.B8());this.AD.Ab5(0,this.AD.A0-1);}else this.
AD.JH(0);if(this.A9h!==this.AD.A0){this.AD.ACg(null,null);this.A9h=this.AD.A0;}A.
pe([this,this.Fo],this);},AkQ:function(G){var B;this.H(A.abI(this.M,(B=this.AD.APy(
))[3]-B[1]));},AkP:function(G){this.H(A.abI(this.M,180));},A_D:function(G){var JN=(
A.Core.BI.isPrototypeOf(G)?G:null);var Gk=this.AD.Gw;if(JN.CS===4)Gk=Gk-1;else if(
JN.CS===5)Gk=Gk+1;else if((JN.Dz>=0x30)&&(JN.Dz<=0x39))A._GetAutoObject(A.aco.Ag$
).EC(JN.Dz);else if(JN.CS===45)A._GetAutoObject(A.aco.Ag$).Delete();else JN.MJ=true;
if((Gk<0)||(Gk>=this.AD.A0))return;this.AD.GX(Gk);this.BAy(Gk,true);},BAn:function(
G){var Aa=(C.Ba.isPrototypeOf(G)?G:null);this.AD.GX(Aa.Hv);},BAy:function(Hc,Ado
){var B;if((Hc<0)||(Hc>=this.AD.A0))return;var Az=this.AD.Arz(Hc,Hc);var Bf=this.
AD.M;Bf=A.abP(Bf,(B=this.AD.APy())[3]-B[1]);Bf=A.abI(Bf,(((B=this.AD.M)[3]-B[1])-((
B=this.AD.APy())[3]-B[1]))-((B=this.AD.Bkx())[3]-B[1]));var L3=A.lb(Az,Bf);if((!
Ado&&!((L3[0]>=L3[2])||(L3[1]>=L3[3])))||(Ado&&A.aaY(L3,Az)))return;var Br=0;if(
Az[3]>Bf[3])Br=Az[3]-Bf[3];if(Br>(Az[1]-Bf[1]))Br=(Az[3]-Bf[1])-this.AD.GT;this.
AD.Gi(this.AD.Bs-Br);},AoC:function(G){this.AD.GX(-1);},Fo:function(G){var B;this.
I3.MR(this.AD.GT*this.AD.A0);this.I3.MU(((B=this.AD.M)[3]-B[1])-this.AD.O_);this.
I3.MT(-this.AD.Bs);},_Init:function(aArg){A.acn.Menu._Init.call(this,aArg);A.acg.
AL._Init.call(this.Background={I:this},0);A.Core.Ig._Init.call(this.Ig={I:this},
0);A.Core.CO._Init.call(this.AD={I:this},0);A.kR.Ay._Init.call(this.I3={I:this},
0);A.Core.BI._Init.call(this.Dp={I:this},0);this.__proto__=C.AWB;this.H(Cg);this.
Background.A1(0x3);this.Background.H(Cg);this.Ig.A1(0x3F);this.Ig.H(Cg);this.AD.
A1(0x3F);this.AD.H(Cg);this.AD.Afr(60);this.AD.JH(0);this.AD.Oi(this.Lt);this.I3.
A1(0x3A);this.I3.H(BC);this.I3.L(0xFF808080);this.J(this.Background,0);this.J(this.
Ig,0);this.J(this.AD,0);this.J(this.I3,0);this.AD.Eq=[this,this.Fo];this.AD.Hp=[
this,this.Hp];this.AD.AxH(this.Ig);this.AQ=[this,this.BAn];this.Dp.BJ=[this,this.
A_D];this.Dp.D3=[this,this.A_D];},_Done:function(){this.__proto__=A.acn.Menu;this.
Background._Done();this.Ig._Done();this.AD._Done();this.I3._Done();this.Dp._Done(
);A.acn.Menu._Done.call(this);},_ReInit:function(){A.acn.Menu._ReInit.call(this);
this.Background._ReInit();this.Ig._ReInit();this.AD._ReInit();this.I3._ReInit();
this.Dp._ReInit();},_Mark:function(D){var B;A.acn.Menu._Mark.call(this,D);if((B=
this.Aez)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AY)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ig)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I3)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::VerticalMenu"
};C.AVw={GN:null,AL:null,BY:null,Init:function(aArg){var B;A.zX([this,this.GK],[
B=A._GetAutoObject(A.aco.GP),B.A_g,B.A$F],0);A.pe([this,this.GK],this);},Acr:function(
E){if(this.GN===E)return;if(!!this.GN)this.HU(this.GN);this.GN=E;if(!!this.GN)this.
J(this.GN,0);this.Bb(E);this.AhZ(E,this.BY);this.An();},GK:function(G){var B;if(
!!A._GetAutoObject(A.aco.GP).Atd)this.Acr((C.Ah4.isPrototypeOf(B=A._NewObject(A.
_GetAutoObject(A.aco.GP).Atd,0))?B:null));else this.Acr(null);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.AL={I:this},0);A.acg.BY.
_Init.call(this.BY={I:this},0);this.__proto__=C.AVw;this.H(E_);this.AL.A1(0x3F);
this.AL.H(E_);this.BY.H(E_);this.BY.L(0xFF000000);this.J(this.AL,0);this.J(this.
BY,0);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.AL._Done();
this.BY._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.AL._ReInit();this.BY._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.GN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Demonstrator::SelectionArea"};C.AM$={ABX:0,Kn:0,Background:null,V:null
,AjM:null,Aeg:null,X$:null,Aeh:null,MD:null,Mz:0,LX:false,KU:false,CT:function(){
this.An();},Aj:function(Ae){var B;C.Ba.Aj.call(this,Ae);var Hh=((Ae&0x10)===0x10
);var Fz=((Ae&0x20)===0x20);var IM=((Ae&0x40)===0x40);if(!Hh){this.Background.L(
0xFFAAAAAA);this.V.L(0xFF888888);this.MD.Aq(false);this.MD.Y(false);}else if(IM){
this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);this.MD.Aq(true);this.MD.Y(true);}else
if(Fz){this.Background.L(0xFFE6DED8);this.V.L(0xFF000000);this.MD.Aq(true);this.
MD.Y(true);}else{this.Background.L(0xFFFFFFFF);this.V.L(0xFF000000);this.MD.Aq(false
);this.MD.Y(false);}if(!this.KU&&Fz)A._GetAutoObject(A.aco.GP).A$C(this.ABX);this.
MD.BoA(this.Kn>0);this.MD.Bo4(this.ABX>0);this.V.R(this.Mz.toFixed());this.LX=Hh;
this.KU=Fz;},Ci:function(Ad){if(!this.AY){this.X$.Ax(A.aaL(A.ach.AeV));this.Aeg.
L(A.jb.AfR);return;}this.Hv=Ad;if(!!this.AY){this.Kn=this.AY.K2(Ad,26);this.ABX=
this.AY.K2(Ad,22);this.Mz=this.AY.CH(Ad,1);var Amg=this.AY.H_(Ad,11);var Al9=this.
AY.Jf(Ad,17);var L6=this.AY.Jf(Ad,13);var Ik=this.AY.Ano(Ad,14);var XL=A._GetAutoObject(
A.Device.Helper).AM0(L6,Amg,Al9);switch(Ik){case 0:this.X$.Ax(A.aaL(A.ach.AeV));
break;case 1:this.X$.Ax(A.aaL(A.ach.Awe));break;case 2:this.X$.Ax(A.aaL(A.ach.Awh
));break;default:A.ab5("%s%e",Hu,Ik);}this.Aeh.Ax(this.X$.Al);this.Aeg.L(A._GetAutoObject(
A.acj.Assessment).QJ(XL));this.An();}},_Init:function(aArg){C.Ba._Init.call(this
,aArg);A.acg.AL._Init.call(this.Background={I:this},0);A.kR.CG._Init.call(this.V={
I:this},0);A.acg.Ap._Init.call(this.AjM={I:this},0);A.acg.Ap._Init.call(this.Aeg={
I:this},0);A.acg.Ap._Init.call(this.X$={I:this},0);A.acg.Ap._Init.call(this.Aeh={
I:this},0);C.MD._Init.call(this.MD={I:this},0);this.__proto__=C.AM$;this.Background.
A1(0x3F);this.Background.H(Cg);this.V.A1(0x3F);this.V.H(I6);this.V.R(A.aaR(A.acf.
GS));this.V.A6(0x11);this.V.L(0xFF000000);this.AjM.H(IC);this.AjM.L(A.jb.Text);this.
Aeg.H(IC);this.Aeg.L(A.jb.E5);this.X$.H(IC);this.Aeh.H(IC);this.Aeh.L(A.jb.Text);
this.Aeh.Cx(1);this.MD.A1(0x3);this.MD.H(Po);this.J(this.Background,0);this.J(this.
V,0);this.J(this.AjM,0);this.J(this.Aeg,0);this.J(this.X$,0);this.J(this.Aeh,0);
this.J(this.MD,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.
aaL(A.fl.Bi));this.AjM.Ax(A.aaL(C.AHX));this.Aeg.Ax(A.aaL(C.AWS));this.X$.Ax(A.aaL(
A.ach.AeV));this.Aeh.Ax(A.aaL(A.ach.AeV));},_Done:function(){this.__proto__=C.Ba;
this.Background._Done();this.V._Done();this.AjM._Done();this.Aeg._Done();this.X$.
_Done();this.Aeh._Done();this.MD._Done();C.Ba._Done.call(this);},_ReInit:function(
){C.Ba._ReInit.call(this);this.Background._ReInit();this.V._ReInit();this.AjM._ReInit(
);this.Aeg._ReInit();this.X$._ReInit();this.Aeh._ReInit();this.MD._ReInit();this.
V.R(A.aaR(A.acf.GS));this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(
A.aaL(A.fl.Bi));this.CT();},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((
B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AjM)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aeg)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.X$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Aeh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.MD)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Demonstrator::AnimalMenuItem"};C.MD={UV:null,W_:null,Aln:null,NH:null
,Os:null,Z2:null,AcX:null,AwA:false,Ayt:false,CT:function(){this.An();},Aj:function(
Ae){var B;A.Core.P.Aj.call(this,Ae);var IM=((Ae&0x40)===0x40);if(IM){this.NH.L(A.
jb.Bm);this.Os.L(A.jb.Bm);}else{this.NH.L(A.jb.Text);this.Os.L(A.jb.Text);}if(this.
Ayt){this.NH.R(A.aaR(A.acf.Bp6));if(this.AwA){this.UV.Ax(A.aaL(C.Ayu));this.W_.Ax(
A.aaL(C.Ayu));}else{this.UV.Ax(A.aaL(C.Atb));this.W_.Ax(A.aaL(C.Atb));}}else if(
this.AwA){this.UV.Ax(A.aaL(C.ADe));this.W_.Ax(A.aaL(C.ADe));this.NH.R(Qr);}var A5e=
this.Ayt||this.AwA;this.UV.Y(A5e);this.W_.Y(A5e);this.NH.Y(A5e);this.Z2.Aq(this.
Ayt);},Bo4:function(E){if(this.Ayt===E)return;this.Ayt=E;this.An();},BoA:function(
E){if(this.AwA===E)return;this.AwA=E;this.An();},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.acg.Ap._Init.call(this.UV={I:this},0);A.acg.Ap._Init.call(this.
W_={I:this},0);A.acg.Ap._Init.call(this.Aln={I:this},0);A.kR.CG._Init.call(this.
NH={I:this},0);A.kR.CG._Init.call(this.Os={I:this},0);A.Core.Bn._Init.call(this.
Z2={I:this},0);A.Core.Bn._Init.call(this.AcX={I:this},0);this.__proto__=C.MD;var
B;this.H(Qs);this.UV.A1(0x6);this.UV.H(CK);this.UV.L(A.jb.CX);this.UV.Cx(1);this.
W_.A1(0x6);this.W_.H(CK);this.W_.L(A.jb.Text);this.Aln.A1(0xE);this.Aln.H(Fi);this.
NH.A1(0x7);this.NH.H(LL);this.NH.A6(0x11);this.NH.L(0xFF000000);this.Os.A1(0x3);
this.Os.H(Qt);this.Os.R(A.aaR(A.acf.Temperature));this.Os.A6(0x11);this.Os.L(0xFF000000
);this.Z2.A1(0x3);this.Z2.J8(Kc);this.Z2.KH(Ou);this.Z2.DE(Qu);this.Z2.DO(M4);this.
AcX.A1(0x3);this.AcX.J8(RD);this.AcX.KH(Vc);this.AcX.DE(Aap);this.AcX.DO(Xt);this.
J(this.UV,0);this.J(this.W_,0);this.J(this.Aln,0);this.J(this.NH,0);this.J(this.
Os,0);this.J(this.Z2,0);this.J(this.AcX,0);this.UV.Ax(A.aaL(C.Atb));this.W_.Ax(A.
aaL(C.Atb));this.Aln.Ax(A.aaL(C.AV5));this.NH.S(A.aaL(A.fl.Ag));this.NH.AZ(A.aaL(
A.fl.Ak));this.NH.Co(A.aaL(A.fl.Bi));this.Os.S(A.aaL(A.fl.Ag));this.Os.AZ(A.aaL(
A.fl.Ak));this.Os.Co(A.aaL(A.fl.Bi));this.Z2.Ly=[B=A._GetAutoObject(A.aco.GP),B.
Bgp];this.AcX.Ly=[B=A._GetAutoObject(A.aco.GP),B.Bgb];},_Done:function(){this.__proto__=
A.Core.P;this.UV._Done();this.W_._Done();this.Aln._Done();this.NH._Done();this.Os.
_Done();this.Z2._Done();this.AcX._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.UV._ReInit();this.W_._ReInit();this.Aln._ReInit(
);this.NH._ReInit();this.Os._ReInit();this.Z2._ReInit();this.AcX._ReInit();this.
Os.R(A.aaR(A.acf.Temperature));this.NH.S(A.aaL(A.fl.Ag));this.NH.AZ(A.aaL(A.fl.Ak
));this.NH.Co(A.aaL(A.fl.Bi));this.Os.S(A.aaL(A.fl.Ag));this.Os.AZ(A.aaL(A.fl.Ak
));this.Os.Co(A.aaL(A.fl.Bi));this.CT();},_Mark:function(D){var B;A.Core.P._Mark.
call(this,D);if((B=this.UV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.W_)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Aln)._cycle!=D)B._Mark(B._cycle=D);if((B=this.NH
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Os)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z2)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcX)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Demonstrator::AnimalItemAction"};C.YL={CT:function(){this.An();
},Aj:function(Ae){C.ArW.Aj.call(this,Ae);if(!this.Text.String.length)this.Text.R(
A.aaR(A.acf.Filter));},A9o:function(G){var D8=(A.Core.BI.isPrototypeOf(G)?G:null
);if(!!D8)A._GetAutoObject(A.aco.Ag$).EC(D8.Dz);},A9m:function(G){A._GetAutoObject(
A.aco.Ag$).Delete();},_Init:function(aArg){C.ArW._Init.call(this,aArg);this.__proto__=
C.YL;this.Ap.Ax(A.aaL(C.Filter));},_ReInit:function(){C.ArW._ReInit.call(this);this.
CT();},_className:"Demonstrator::FilterView"};C.AbF={Dn:null,YF:null,Sw:null,YG:
null,DU:null,YZ:null,Am$:null,Av:null,Py:null,Np:null,AbE:null,Gb:0,Awm:0,AGK:false
,Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.Sw.R(this.Av.Format(ID));if(this.
AGK){this.Sw.Y(false);this.YZ.Y(false);this.DU.Y(false);this.YG.Y(false);this.Py.
Aq(true);this.Py.Y(true);this.Np.Cx(2);this.Np.AUg(2);this.Np.H(A.abM(this.Np.M,
this.Py.M[2]));}else{this.Sw.Y(true);this.YZ.Y(true);this.DU.Y(true);this.YG.Y(true
);this.Py.Aq(false);this.Py.Y(false);this.Np.Cx(3);this.Np.AUg(3);this.Np.H(A.abM(
this.Np.M,this.Sw.M[2]));}},BCm:function(G){this.BoH(!this.AGK);},AdV:function(G
){var F;if(!!this.Dn)this.UK((F=this.Dn,F[1].call(F[0])));},Acv:function(E){if(A.
aaZ(this.Dn,E))return;if(!!this.Dn)A.z$([this,this.AdV],this.Dn,0);this.Dn=E;if(
!!E)A.zX([this,this.AdV],E,0);if(!!E)A.pe([this,this.AdV],this);},UK:function(E){
if(this.Gb===E)return;this.Gb=E;this.Av.Initialize(this.Gb);this.BDq(this);this.
An();},Ai4:function(G){var B;var F;var BR=this.Gb;var Ajz=this.AbE.C9(this.Awm);
this.AJ4(Ajz);if(this.Av.Year>2100)this.Av.Initialize2(2100,12,31,0,0,0);this.UK(((
B=(this.Av.J5()|0))<0)?B+0x100000000:B);if(this.Gb!==BR){if(!!this.Dn)(F=this.Dn
,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}},AiQ:function(G){var B;var F;var BR=
this.Gb;var Ajz=this.AbE.C9(this.Awm);this.ALR(Ajz);if(this.Av.Year<2000)this.Av.
Initialize2(2000,1,1,0,0,0);this.UK(((B=(this.Av.J5()|0))<0)?B+0x100000000:B);if(
this.Gb!==BR){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);
}},Boe:function(E){if(this.Awm===E)return;this.Awm=E;},BoH:function(E){if(this.AGK===
E)return;this.AGK=E;this.An();},BCY:function(G){var B;var F;var BR=this.Gb;this.
Av.LB(this.Py.AFb());this.Av.UO(this.Py.AFg());this.Av.Year=this.Py.Ask();this.UK(((
B=(this.Av.J5()|0))<0)?B+0x100000000:B);if(this.Gb!==BR){if(!!this.Dn)(F=this.Dn
,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}},BDq:function(G){this.Py.LB(this.Av.
GO);this.Py.UO(this.Av.Hn);this.Py.Ak4(this.Av.Year);},AJ4:function(Azw){var B;switch(
Azw){case 0:if(this.Av.GO<this.Av.ZH())this.Av.LB(this.Av.GO+1);else{this.Av.LB(
1);this.AJ4(2);}break;case 1:if((this.Av.GO+7)<=this.Av.ZH())this.Av.LB(this.Av.
GO+7);else{this.Av.LB((7-this.Av.ZH())+this.Av.GO);this.AJ4(2);}break;case 2:if(
this.Av.Hn<12)this.Av.UO(this.Av.Hn+1);else{this.Av.UO(1);this.AJ4(3);}break;case
3:this.Av.Year++;break;default:throw new Error(Tr+Azw.toFixed());}},ALR:function(
Azw){var B;switch(Azw){case 0:if(this.Av.GO>1)this.Av.LB(this.Av.GO-1);else{this.
ALR(2);this.Av.LB(this.Av.ZH());}break;case 1:if((this.Av.GO-7)>0)this.Av.LB(this.
Av.GO-7);else{this.ALR(2);this.Av.LB(this.Av.ZH()-(7-this.Av.GO));}break;case 2:
if(this.Av.Hn>1)this.Av.UO(this.Av.Hn-1);else{this.Av.UO(12);this.ALR(3);}break;
case 3:this.Av.Year--;break;default:throw new Error(Tr+Azw.toFixed());}},Bmn:function(
){return this.Awm;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text.
_Init.call(this.YF={I:this},0);A.acg.Text._Init.call(this.Sw={I:this},0);C.Awc._Init.
call(this.YG={I:this},0);A.acr.DU._Init.call(this.DU={I:this},0);C.Awc._Init.call(
this.YZ={I:this},0);A.acg.Ap._Init.call(this.Am$={I:this},0);A.Core.Bp._Init.call(
this.Av={I:this},0);C.AOo._Init.call(this.Py={I:this},0);C.Awc._Init.call(this.Np={
I:this},0);C.AbE._Init.call(this.AbE={I:this},0);this.__proto__=C.AbF;this.H(Aaq
);this.YF.H(Vd);this.YF.A6(0x11);this.YF.R(A.aaR(A.acf.Date));this.YF.L(0xFF000000
);this.Sw.H(Aar);this.Sw.A6(0x11);this.Sw.R(Xu);this.Sw.L(0xFF000000);this.YG.H(
Aas);this.YG.A$e(200);this.DU.H(Aat);this.DU.AsB(120);this.DU.GT=30;this.DU.ATT(
A.jb.CX);this.DU.A_R(A.jb.CX);this.DU.A_W(A.jb.CX);this.DU.ATU(A.jb.Text);this.DU.
A_X(A.jb.Text);this.DU.A_S(A.jb.AW);this.DU.A_Y(A.jb.Bm);this.DU.A_V(A.jb.AW);this.
DU.A_U(A.jb.Text);this.YZ.H(Ve);this.YZ.A$e(200);this.Am$.H(Xv);this.Py.H(Pp);this.
Np.H(Aau);this.Np.Cx(3);this.Np.AUg(3);this.Np.L(A.jb.Text);this.J(this.YF,0);this.
J(this.Sw,0);this.J(this.YG,0);this.J(this.DU,0);this.J(this.YZ,0);this.J(this.Am$
,0);this.J(this.Py,0);this.J(this.Np,0);this.YF.S(A.aaL(A.fl.Ak));this.Sw.S(A.aaL(
A.fl.EN));this.YG.AQ=[this,this.AiQ];this.YG.DD(A.aaL(C.ANJ));this.YG.AUh(A.aaL(
C.ANK));this.DU.Au([this,this.Bmn,this.Boe]);this.DU.A_4(this.AbE);this.DU.Ast(A.
aaL(A.fl.Ak));this.DU.Axl(A.aaL(A.fl.Ak));this.YZ.AQ=[this,this.Ai4];this.YZ.DD(
A.aaL(C.ANL));this.YZ.AUh(A.aaL(C.ANM));this.Am$.Ax(A.aaL(C.AQS));this.Py.Dl=[this
,this.BCY];this.Np.AQ=[this,this.BCm];this.Np.DD(A.aaL(A.ach.AjS));this.Np.AUh(A.
aaL(A.ach.AjS));},_Done:function(){this.__proto__=A.Core.P;this.YF._Done();this.
Sw._Done();this.YG._Done();this.DU._Done();this.YZ._Done();this.Am$._Done();this.
Av._Done();this.Py._Done();this.Np._Done();this.AbE._Done();A.Core.P._Done.call(
this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.YF._ReInit();this.Sw.
_ReInit();this.YG._ReInit();this.DU._ReInit();this.YZ._ReInit();this.Am$._ReInit(
);this.Av._ReInit();this.Py._ReInit();this.Np._ReInit();this.AbE._ReInit();this.
YF.R(A.aaR(A.acf.Date));this.YF.S(A.aaL(A.fl.Ak));this.Sw.S(A.aaL(A.fl.EN));this.
DU.Ast(A.aaL(A.fl.Ak));this.DU.Axl(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.Dn)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.YF)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sw)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.YG)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DU)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.YZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Am$)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Av)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Py
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Np)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AbE)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::DateSelector"
};C.Awc={C$:null,Ax3:null,AOF:null,AQ:null,Bo:null,Dp:null,CV:null,Hz:null,YS:null
,AQr:0,Ud:0,AU0:0,AR:0xFFFFFFFF,A3q:false,LX:false,KU:false,QN:false,Aj:function(
Ae){var B;A.acn.AhV.Aj.call(this,Ae);var Hh=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===
0x20);var GH=this.CV.Down&&this.CV.Y2;if(!Hh)this.Hz.Ax(this.AOF);else if(GH){this.
Hz.Ax(this.Ax3);this.Hz.Cx(this.AU0);}else{this.Hz.Ax(this.C$);this.Hz.Cx(this.Ud
);}this.Hz.L(this.AR);this.LX=Hh;this.KU=Fz;this.QN=GH;},QM:function(G){this.An(
);A.pe(this.AQ,this);},Ajd:function(G){if(this.CV.Down)return;if(this.Dp.AcJ)return;
this.An();if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);
},Bf_:function(G){this.An();},ABb:function(G){if(!this.CV.Y2)return;if(this.CV.N3
)return;if((this.YS.V3<=0)||(this.CV.JC<this.YS.V3)){if(this.CV.JC>=this.Bo.V3)A.
pe(this.AQ,this);else this.Bo.Aq(true);}this.YS.Aq(false);},ABa:function(G){this.
YS.Aq(true);if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}},DD:function(E
){if(this.C$===E)return;this.C$=E;this.An();},AUh:function(E){if(this.Ax3===E)return;
this.Ax3=E;this.An();},A4p:function(G){if(!this.CV.Y2)return;if(this.CV.N3)return;
if((this.AQr>=0)&&this.A3q){this.A3q=false;this.YS.Aq(true);A.pe(this.AQ,this);}
},A$e:function(E){if(this.AQr===E)return;this.AQr=E;this.YS.W3(E);},BBR:function(
G){this.A3q=true;},Cx:function(E){if(this.Ud===E)return;this.Ud=E;this.An();},AUg:
function(E){if(this.AU0===E)return;this.AU0=E;this.An();},L:function(E){if(this.
AR===E)return;this.AR=E;this.An();},_Init:function(aArg){A.acn.AhV._Init.call(this
,aArg);A.Core.Timer._Init.call(this.Bo={I:this},0);A.Core.BI._Init.call(this.Dp={
I:this},0);A.Core.Bn._Init.call(this.CV={I:this},0);A.acg.Ap._Init.call(this.Hz={
I:this},0);A.Core.Timer._Init.call(this.YS={I:this},0);this.__proto__=C.Awc;this.
H(Ov);this.Bo.Qe(0);this.Bo.W3(50);this.Dp.Filter=149;this.CV.A1(0x3F);this.CV.J8(
RE);this.CV.KH(Xw);this.CV.DE(Xx);this.CV.DO(Kc);this.CV.AfC=0xF;this.CV.AF5(100
);this.Hz.A1(0x3F);this.Hz.H(Ov);this.Hz.A6(0x12);this.YS.Qe(0);this.J(this.CV,0
);this.J(this.Hz,0);this.Bo.MV=[this,this.QM];this.Dp.BJ=[this,this.Ajd];this.CV.
AFm=[this,this.Bf_];this.CV.AwG=[this,this.Bf_];this.CV.D3=[this,this.A4p];this.
CV.Ly=[this,this.ABb];this.CV.BJ=[this,this.ABa];this.Hz.Ax(A.aaL(A.aci.T$));this.
C$=A.aaL(A.aci.T$);this.Ax3=A.aaL(A.aci.T$);this.AOF=A.aaL(A.aci.T$);this.YS.MV=[
this,this.BBR];},_Done:function(){this.__proto__=A.acn.AhV;this.Bo._Done();this.
Dp._Done();this.CV._Done();this.Hz._Done();this.YS._Done();A.acn.AhV._Done.call(
this);},_ReInit:function(){A.acn.AhV._ReInit.call(this);this.Bo._ReInit();this.Dp.
_ReInit();this.CV._ReInit();this.Hz._ReInit();this.YS._ReInit();},_Mark:function(
D){var B;A.acn.AhV._Mark.call(this,D);if((B=this.C$)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ax3)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AOF)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Bo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.CV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hz)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.YS)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::IconButton"};C.ANn={PX:null,V:null,AeN:null,_Init:function(aArg){
C.FG._Init.call(this,aArg);A.acg.AL._Init.call(this.PX={I:this},0);A.acg.Text._Init.
call(this.V={I:this},0);C.AeN._Init.call(this.AeN={I:this},0);this.__proto__=C.ANn;
this.H(Vf);this.PX.A1(0x1D);this.PX.H(Cg);this.PX.L(0xFFE6E6E6);this.V.A1(0x1D);
this.V.H(Xy);this.V.A6(0x11);this.V.R(A.aaR(A.acf.A6i));this.V.L(0xFF000000);this.
AeN.H(Aav);this.J(this.PX,0);this.J(this.V,0);this.J(this.AeN,0);this.V.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.FG;this.PX._Done();this.V._Done();
this.AeN._Done();C.FG._Done.call(this);},_ReInit:function(){C.FG._ReInit.call(this
);this.PX._ReInit();this.V._ReInit();this.AeN._ReInit();this.V.R(A.aaR(A.acf.A6i
));this.V.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.FG._Mark.call(this,D);if((
B=this.PX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AeN)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::AnimalsHeader"
};C.Avc={PX:null,V:null,Afd:null,Afb:null,Bn:null,DN:Xz,AhK:false,Aj:function(Ae
){C.FG.Aj.call(this,Ae);if(this.AhK){this.Afb.Y(true);this.Afd.Y(false);}else{this.
Afb.Y(false);this.Afd.Y(true);}},BCK:function(G){if(this.AhK)A.pe(this.AkP,this);
else A.pe(this.AkQ,this);this.AsC(!this.AhK);},T:function(E){if(this.DN===E)return;
this.DN=E;this.V.R(E);},AsC:function(E){if(this.AhK===E)return;this.AhK=E;this.An(
);},_Init:function(aArg){C.FG._Init.call(this,aArg);A.acg.AL._Init.call(this.PX={
I:this},0);A.acg.Text._Init.call(this.V={I:this},0);A.acg.Ap._Init.call(this.Afd={
I:this},0);A.acg.Ap._Init.call(this.Afb={I:this},0);A.Core.Bn._Init.call(this.Bn={
I:this},0);this.__proto__=C.Avc;this.H(Cg);this.PX.A1(0x1D);this.PX.H(Cg);this.PX.
L(0xFFE6E6E6);this.V.A1(0x1D);this.V.H(XA);this.V.A6(0x11);this.V.R(Xz);this.V.L(
0xFF000000);this.Afd.H(Ts);this.Afd.Y(false);this.Afb.A1(0x3A);this.Afb.H(Ts);this.
Bn.J8(Kc);this.Bn.KH(Tt);this.Bn.DE(RF);this.Bn.DO(M4);this.J(this.PX,0);this.J(
this.V,0);this.J(this.Afd,0);this.J(this.Afb,0);this.J(this.Bn,0);this.V.S(A.aaL(
A.fl.Ag));this.Afd.Ax(A.aaL(C.ANq));this.Afb.Ax(A.aaL(C.AjR));this.Bn.Ly=[this,this.
BCK];},_Done:function(){this.__proto__=C.FG;this.PX._Done();this.V._Done();this.
Afd._Done();this.Afb._Done();this.Bn._Done();C.FG._Done.call(this);},_ReInit:function(
){C.FG._ReInit.call(this);this.PX._ReInit();this.V._ReInit();this.Afd._ReInit();
this.Afb._ReInit();this.Bn._ReInit();this.V.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.FG._Mark.call(this,D);if((B=this.PX)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.V)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Afd)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Afb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Demonstrator::AccordionHeader"};C.Ba={AY:null,AQ:null,
CV:null,Hv:-1,ZL:function(E){if(this.AY===E)return;this.AY=E;},Ci:function(Ad){A.
ab5("%s",Aaw);},ZP:function(E){if(A.aa0(this.AQ,E))return;this.AQ=E;},ABb:function(
G){if(!this.CV.Y2)return;if(this.CV.N3)return;A.pe(this.AQ,this);},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.Core.Bn._Init.call(this.CV={I:this},0);this.
__proto__=C.Ba;this.H(Cg);this.CV.A1(0x3F);this.CV.J8(M4);this.CV.KH(RF);this.CV.
DE(Tt);this.CV.DO(Kc);this.CV.AfC=0xF;this.CV.AF5(100);this.J(this.CV,0);this.CV.
Ly=[this,this.ABb];},_Done:function(){this.__proto__=A.Core.P;this.CV._Done();A.
Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.CV.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AY)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.CV)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ListItem"
};C.FG={AS_:null,AkQ:null,AkP:null,BoE:function(E){if(A.aa0(this.AS_,E))return;this.
AS_=E;},A$p:function(E){if(A.aa0(this.AkQ,E))return;this.AkQ=E;},A$o:function(E){
if(A.aa0(this.AkP,E))return;this.AkP=E;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);this.__proto__=C.FG;this.H(Cg);},_Mark:function(D){var B;A.Core.P._Mark.
call(this,D);if((B=this.AS_)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AkQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AkP)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);},_className:"Demonstrator::ListHeader"};C.AOo={Dl:null
,Abv:null,Xl:null,Xk:null,Xj:null,Nz:null,Ny:null,K5:null,LX:false,KU:false,BDA:
false,Aj:function(Ae){var B;A.acn.AhT.Aj.call(this,Ae);var Hh=((Ae&0x10)===0x10);
var Fz=((Ae&0x20)===0x20);var Be9=(this.Xj.Z8||this.Xk.Z8)||this.Xl.Z8;if(Be9)this.
Abv.L(A.jb.Text);else this.Abv.L(A.jb.Bd);this.LX=Hh;this.KU=Fz;this.BDA=Be9;},AA7:
function(G){this.An();if((!this.Xj.Z8&&!this.Xk.Z8)&&!this.Xl.Z8){var Vy=this.AKX(
this.AFg(),this.Ask());var AdB=this.AFb();this.K5.JH(Vy);if(AdB>Vy)this.LB(Vy);A.
pe(this.Dl,this);}},A4L:function(G){this.An();},Bm5:function(G){var B;var Gk=this.
Nz.G9;var CB=(A.acg.Text.isPrototypeOf(B=this.Nz.Ck)?B:null);if(!CB)return;CB.R(
A.abl(Gk+1900,4,10));CB.S(A.aaL(A.fl.Ag));CB.L(A.jb.Text);CB.A6(0x12);CB.H(A.abK(
CB.M,[(B=this.Nz.M)[2]-B[0],this.Nz.GT]));},Bm4:function(G){var B;var Gk=this.Ny.
G9;var CB=(A.acg.Text.isPrototypeOf(B=this.Ny.Ck)?B:null);if(!CB)return;CB.R(A.abl(
Gk+1,2,10)+Tu);CB.S(A.aaL(A.fl.Ag));CB.L(A.jb.Text);CB.A6(0x12);CB.H(A.abK(CB.M,[(
B=this.Ny.M)[2]-B[0],this.Ny.GT]));},Bm2:function(G){var B;var Gk=this.K5.G9;var
CB=(A.acg.Text.isPrototypeOf(B=this.K5.Ck)?B:null);if(!CB)return;CB.R(A.abl(Gk+1
,2,10)+Tu);CB.S(A.aaL(A.fl.Ag));CB.L(A.jb.Text);CB.A6(0x12);CB.H(A.abK(CB.M,[(B=
this.K5.M)[2]-B[0],this.K5.GT]));},Ask:function(){return 1900+((((-this.Nz.Bs/this.
Nz.GT)|0)+2)%200);},Ak4:function(E){if(E<1900)E=1900;if(E>2100)E=2100;this.Nz.Gi(((
E-1900)-2)*-this.Nz.GT);var Vy=this.AKX(this.AFg(),E);this.K5.JH(Vy);if(this.AFb(
)>Vy)this.LB(Vy);},AFg:function(){return 1+((((-this.Ny.Bs/this.Ny.GT)|0)+2)%12);
},UO:function(E){if(E<1)E=1;if(E>12)E=12;this.Ny.Gi(((E-1)-2)*-this.Ny.GT);var Vy=
this.AKX(E,this.Ask());this.K5.JH(Vy);if(this.AFb()>Vy)this.LB(Vy);},AFb:function(
){return 1+((((-this.K5.Bs/this.K5.GT)|0)+2)%this.K5.A0);},LB:function(E){var Vy=
this.AKX(this.AFg(),this.Ask());if(E<1)E=1;if(E>Vy)E=Vy;this.K5.Gi(((E-2)-1)*-this.
K5.GT);},AKX:function(Af$,Ads){if(Af$===2){if(!(Ads%4)&&(!!(Ads%100)||!(Ads%400)
))return 29;else return 28;}else if((((Af$===4)||(Af$===6))||(Af$===9))||(Af$===
11))return 30;else return 31;},_Init:function(aArg){A.acn.AhT._Init.call(this,aArg
);A.acg.BY._Init.call(this.Abv={I:this},0);A.Core.Ig._Init.call(this.Xl={I:this}
,0);A.Core.Ig._Init.call(this.Xk={I:this},0);A.Core.Ig._Init.call(this.Xj={I:this
},0);A.Core.CO._Init.call(this.Nz={I:this},0);A.Core.CO._Init.call(this.Ny={I:this
},0);A.Core.CO._Init.call(this.K5={I:this},0);this.__proto__=C.AOo;this.H(Aax);this.
Abv.H(AfY);this.Abv.NF(3);this.Abv.L(0xFFE1E1E1);this.Abv.Y(true);this.Xl.H(Aay);
this.Xl.AUu(XB);this.Xl.AT1(0.2);this.Xk.H(Aaz);this.Xk.AUu(XB);this.Xk.AT1(0.2);
this.Xj.H(AaA);this.Xj.AUu(XB);this.Xj.AT1(0.2);this.Nz.H(Aay);this.Nz.ATZ(true);
this.Nz.Gi(60);this.Nz.Afr(30);this.Nz.JH(200);this.Ny.H(Aaz);this.Ny.ATZ(true);
this.Ny.Gi(60);this.Ny.Afr(30);this.Ny.JH(12);this.K5.H(AaA);this.K5.ATZ(true);this.
K5.Gi(60);this.K5.Afr(30);this.K5.JH(31);this.J(this.Abv,0);this.J(this.Xl,0);this.
J(this.Xk,0);this.J(this.Xj,0);this.J(this.Nz,0);this.J(this.Ny,0);this.J(this.K5
,0);this.Xl.ZG=[this,this.AA7];this.Xl.S6=[this,this.A4L];this.Xk.ZG=[this,this.
AA7];this.Xk.S6=[this,this.A4L];this.Xj.ZG=[this,this.AA7];this.Xj.S6=[this,this.
A4L];this.Nz.Hp=[this,this.Bm5];this.Nz.AxH(this.Xl);this.Ny.Hp=[this,this.Bm4];
this.Ny.AxH(this.Xk);this.K5.Hp=[this,this.Bm2];this.K5.AxH(this.Xj);},_Done:function(
){this.__proto__=A.acn.AhT;this.Abv._Done();this.Xl._Done();this.Xk._Done();this.
Xj._Done();this.Nz._Done();this.Ny._Done();this.K5._Done();A.acn.AhT._Done.call(
this);},_ReInit:function(){A.acn.AhT._ReInit.call(this);this.Abv._ReInit();this.
Xl._ReInit();this.Xk._ReInit();this.Xj._ReInit();this.Nz._ReInit();this.Ny._ReInit(
);this.K5._ReInit();},_Mark:function(D){var B;A.acn.AhT._Mark.call(this,D);if((B=
this.Dl)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Abv)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Xl)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Xk)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Xj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nz
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ny)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.K5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::DatePicker"
};C.AHX={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorWhiteTile.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AWS={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorWhiteTileSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.Ah4={_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.__proto__=
C.Ah4;this.H(E_);},_className:"Demonstrator::SelectionAreaContent"};C.ANg={Z:null
,VT:null,TZ:null,BDa:function(G){var B;this.TZ.H(A.abI(this.TZ.M,((B=this.M)[3]-
B[1])-((B=this.VT.M)[3]-B[1])));},_Init:function(aArg){C.Ah4._Init.call(this,aArg
);A.Core.Z._Init.call(this.Z={I:this},0);C.AML._Init.call(this.VT={I:this},0);C.
AWB._Init.call(this.TZ={I:this},0);this.__proto__=C.ANg;this.Z.A1(0x3F);this.Z.H(
E_);this.Z.J6(1);this.VT.H(Vg);this.VT.Af(true);this.VT.AsC(false);this.TZ.A1(0x3
);this.TZ.H(KN);this.TZ.Af(true);this.TZ.Oi(C.AM$);this.TZ.Boy(C.ANn);this.J(this.
Z,0);this.J(this.VT,0);this.J(this.TZ,0);this.Bb(this.TZ);this.Z.Eq=[this,this.BDa
];this.TZ.ZL(A._GetAutoObject(A.aco.AqX));},_Done:function(){this.__proto__=C.Ah4;
this.Z._Done();this.VT._Done();this.TZ._Done();C.Ah4._Done.call(this);},_ReInit:
function(){C.Ah4._ReInit.call(this);this.Z._ReInit();this.VT._ReInit();this.TZ._ReInit(
);},_Mark:function(D){var B;C.Ah4._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.VT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TZ)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Demonstrator::AnimalSelectionActions"};C.VT={
_Init:function(aArg){C.Avc._Init.call(this,aArg);this.__proto__=C.VT;this.T(A.aaR(
A.acf.A7c));},_ReInit:function(){C.Avc._ReInit.call(this);this.T(A.aaR(A.acf.A7c
));},_className:"Demonstrator::ActionsHeader"};C.AML={Background:null,X_:null,Z:
null,AcW:null,Z1:null,Z0:null,AcV:null,Akz:null,AkA:null,AkB:null,AkC:null,AkD:null
,AhK:false,Init:function(aArg){var B;A.zX([this,this.ALl],[B=A._GetAutoObject(A.
aco.GP),B.AFi,B.AsK],0);A.pe([this,this.ALl],this);},AkQ:function(G){this.AsC(true
);},AkP:function(G){this.AsC(false);},AsC:function(E){if(this.AhK===E)return;this.
AhK=E;this.X_.AsC(E);A.pe([this,this.Bgz],this);},ALl:function(G){var BDi=A._GetAutoObject(
A.aco.GP).AfG===2;A._GetAutoObject(A.Device.Helper).JI(this.Z0,BDi);},Bgz:function(
G){var B;if(this.AhK)this.H(A.abI(this.M,(B=this.X_.M)[3]-B[1]));else this.H(A.abI(
this.M,((B=this.X_.M)[3]-B[1])+((B=this.Z.De(0x401))[3]-B[1])));},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this
},0);C.VT._Init.call(this.X_={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);
C.AcW._Init.call(this.AcW={I:this},0);C.Z1._Init.call(this.Z1={I:this},0);C.Z0._Init.
call(this.Z0={I:this},0);C.AcV._Init.call(this.AcV={I:this},0);A.acg.C_._Init.call(
this.Akz={I:this},0);A.acg.C_._Init.call(this.AkA={I:this},0);A.acg.C_._Init.call(
this.AkB={I:this},0);A.acg.C_._Init.call(this.AkC={I:this},0);A.acg.C_._Init.call(
this.AkD={I:this},0);this.__proto__=C.AML;var B;this.H(Ada);this.Background.A1(0x3F
);this.Background.H(Ada);this.X_.A1(0x1D);this.X_.H(Cg);this.Z.H(LM);this.Z.J6(1
);this.AcW.H(Aif);this.AcW.Af(true);this.Z1.H(AoJ);this.Z1.Af(true);this.Z0.H(NJ
);this.Z0.Af(true);this.AcV.H(XC);this.AcV.Af(true);this.Akz.DE(RF);this.Akz.DO(
M4);this.Akz.L(A.jb.Bd);this.AkA.DE(AoK);this.AkA.DO(AfZ);this.AkA.L(A.jb.Bd);this.
AkB.DE(Adb);this.AkB.DO(AaB);this.AkB.L(A.jb.Bd);this.AkC.DE(Vh);this.AkC.DO(Alz
);this.AkC.L(A.jb.Bd);this.AkD.DE(AoL);this.AkD.DO(AoM);this.AkD.L(A.jb.Bd);this.
J(this.Background,0);this.J(this.X_,0);this.J(this.Z,0);this.J(this.AcW,0);this.
J(this.Z1,0);this.J(this.Z0,0);this.J(this.AcV,0);this.J(this.Akz,0);this.J(this.
AkA,0);this.J(this.AkB,0);this.J(this.AkC,0);this.J(this.AkD,0);this.X_.A$p([this
,this.AkQ]);this.X_.A$o([this,this.AkP]);this.Z.Eq=[this,this.Bgz];this.Z1.BoT([
B=A._GetAutoObject(A.aco.GP),B.AFi,B.AsK]);this.Init(aArg);},_Done:function(){this.
__proto__=A.Core.P;this.Background._Done();this.X_._Done();this.Z._Done();this.AcW.
_Done();this.Z1._Done();this.Z0._Done();this.AcV._Done();this.Akz._Done();this.AkA.
_Done();this.AkB._Done();this.AkC._Done();this.AkD._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.
X_._ReInit();this.Z._ReInit();this.AcW._ReInit();this.Z1._ReInit();this.Z0._ReInit(
);this.AcV._ReInit();this.Akz._ReInit();this.AkA._ReInit();this.AkB._ReInit();this.
AkC._ReInit();this.AkD._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this
,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X_)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcW
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Z1)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcV)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Akz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AkA)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AkB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AkC)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AkD)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::ActionsMenu"};C.JA={YW:null,Ahw:null,Bn:null,C_:null,Agx:function(
G){},A1F:function(s){this.Agx(s);},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.Ap._Init.call(this.YW={I:this},0);A.acg.Ap._Init.call(this.Ahw={I:this
},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acg.C_._Init.call(this.C_={I:this
},0);this.__proto__=C.JA;this.H(Cg);this.YW.H(AoN);this.YW.L(A.jb.Text);this.Ahw.
H(Af0);this.Ahw.L(A.jb.Text);this.Ahw.Cx(0);this.Bn.J8(Kc);this.Bn.KH(Ou);this.Bn.
DE(Qu);this.Bn.DO(M4);this.C_.DE(Qu);this.C_.DO(Ou);this.C_.L(A.jb.Bd);this.J(this.
YW,0);this.J(this.Ahw,0);this.J(this.Bn,0);this.J(this.C_,0);this.YW.Ax(A.aaL(A.
aci.T$));this.Ahw.Ax(A.aaL(A.aci.AUQ));this.Bn.BJ=[this,this.A1F];},_Done:function(
){this.__proto__=A.Core.P;this.YW._Done();this.Ahw._Done();this.Bn._Done();this.
C_._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(
this);this.YW._ReInit();this.Ahw._ReInit();this.Bn._ReInit();this.C_._ReInit();}
,_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.YW)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Ahw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.C_)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::ActionsItem"};C.Z1={AfH:null,DU:null,YV:null,BY:null,Nu:null,Ah0:
null,AOi:0,Init:function(aArg){A.pe([this,this.Hi],this);},Agx:function(G){var G2=
A.ab0(this.YV.String,0,10);var Iq=false;switch(A._GetAutoObject(A.aco.GP).AfG){case
2:if(A._GetAutoObject(A.acq.Xd).ACw)Iq=A._GetAutoObject(A.aco.GP).BDx(G2);break;
case 0:case 1:Iq=A._GetAutoObject(A.aco.GP).Bhy(G2);break;default:A.ab5("%s%e",AlA
,A._GetAutoObject(A.aco.GP).AfG);}if(Iq){G2=G2+1;this.YV.R(G2.toFixed());}},BCQ:
function(G){var AJ1=null;var ALa=0;switch(A._GetAutoObject(A.aco.GP).AfG){case 2:{
AJ1=A.aaL(A.ach.ArM);ALa=276;}break;case 0:{AJ1=A.aaL(A.ach.Akj);ALa=900;}break;
case 1:{AJ1=A.aaL(C.Ayu);ALa=276;}break;default:A.ab5("%s%e",AlA,A._GetAutoObject(
A.aco.GP).AfG);}this.YV.R(((ALa*1000000000000)+(A.abY(this.YV.String,0,10)%1000000000000
)).toFixed());this.YW.Ax(AJ1);},Hi:function(G){var F;if(!!this.AfH)this.ATV((F=this.
AfH,F[1].call(F[0])));A.pe([this,this.BCQ],this);A.we(this,0);},BoT:function(E){
if(A.aaZ(this.AfH,E))return;if(!!this.AfH)A.z$([this,this.Hi],this.AfH,0);this.AfH=
E;if(!!E)A.zX([this,this.Hi],this.AfH,0);if(!!E)A.pe([this,this.Hi],this);},ATV:
function(E){var F;if(this.AOi===E)return;this.AOi=E;if(!!this.AfH)(F=this.AfH,F[
2].call(F[0],E));A.abo([this,this.A9I,this.ATV],0);},A9I:function(){return this.
AOi;},_Init:function(aArg){C.JA._Init.call(this,aArg);A.acr.DU._Init.call(this.DU={
I:this},0);C.AkL._Init.call(this.YV={I:this},0);A.acg.BY._Init.call(this.BY={I:this
},0);A.acg.Ap._Init.call(this.Nu={I:this},0);C.Ah0._Init.call(this.Ah0={I:this},
0);this.__proto__=C.Z1;this.DU.H(AoO);this.DU.AsB(120);this.DU.GT=30;this.DU.ATT(
A.jb.Rz);this.DU.A_R(A.jb.CX);this.DU.A_W(A.jb.CX);this.DU.ATU(A.jb.Rz);this.DU.
A_X(A.jb.Text);this.DU.A_S(A.jb.AW);this.DU.A_Y(A.jb.Bm);this.DU.A_V(A.jb.AW);this.
DU.A_U(A.jb.Rz);this.Bn.J8(AoP);this.Bn.DO(Mh);this.YV.H(Pq);this.YV.R(AoQ);this.
YV.L(A.jb.Text);this.BY.H(RG);this.BY.NF(2);this.BY.L(A.jb.Text);this.Nu.H(AlB);
this.Nu.L(A.jb.Text);this.Nu.A6(0xC);this.Nu.Cx(3);this.J(this.DU,-2);this.J(this.
YV,-1);this.J(this.BY,0);this.J(this.Nu,0);this.DU.Au([this,this.A9I,this.ATV]);
this.DU.A_4(this.Ah0);this.DU.Ast(A.aaL(A.fl.Bi));this.DU.Axl(A.aaL(A.fl.Bi));this.
Nu.Ax(A.aaL(A.ach.AjS));this.Init(aArg);},_Done:function(){this.__proto__=C.JA;this.
DU._Done();this.YV._Done();this.BY._Done();this.Nu._Done();this.Ah0._Done();C.JA.
_Done.call(this);},_ReInit:function(){C.JA._ReInit.call(this);this.DU._ReInit();
this.YV._ReInit();this.BY._ReInit();this.Nu._ReInit();this.Ah0._ReInit();this.DU.
Ast(A.aaL(A.fl.Bi));this.DU.Axl(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.JA._Mark.
call(this,D);if((B=this.AfH)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
DU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YV)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.BY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nu)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ah0)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ScanIdAction"
};C.AcW={U5:null,Pc:null,A5y:0,Init:function(aArg){var B;A.zX([this,this.BCs],[B=
A._GetAutoObject(A.aco.GP),B.ATz,B.AUn],0);A.zX([this,this.ABe],[B=A._GetAutoObject(
A.Device.Device),B.Asi,B.AtX],0);A.pe([this,this.ABe],this);},Aj:function(Ae){C.
JA.Aj.call(this,Ae);this.Pc.Y(!A._GetAutoObject(A.aco.GP).Ax4);},Agx:function(G){
var B;A._GetAutoObject(A.aco.GP).Bgb(this);},ABe:function(G){if(A._GetAutoObject(
A.Device.Device).TemperatureUnit!==this.A5y){switch(A._GetAutoObject(A.Device.Device
).TemperatureUnit){case 0:this.Pc.R(A.abk(A._GetAutoObject(A.aco.GP).Xh/100,0,1)
);break;case 1:{var Au3=A._GetAutoObject(A.Device.Converter).AV9(A._GetAutoObject(
A.aco.GP).Xh/100,0,A._GetAutoObject(A.Device.Device).TemperatureUnit);this.Pc.R(
A.abk(Au3,0,1));}break;default:A.ab5("%s%e",AoR,A._GetAutoObject(A.Device.Device
).TemperatureUnit);}this.A5y=A._GetAutoObject(A.Device.Device).TemperatureUnit;}
},BCb:function(G){var B;var AgO=A.abX(this.Pc.String,0);AgO=A._GetAutoObject(A.Device.
Converter).AV9(AgO,A._GetAutoObject(A.Device.Device).TemperatureUnit,0);AgO*=100;
A._GetAutoObject(A.aco.GP).AGn(Math.round(AgO)|0);},BCs:function(G){this.An();},
_Init:function(aArg){C.JA._Init.call(this,aArg);A.acs.U5._Init.call(this.U5={I:this
},0);C.Pc._Init.call(this.Pc={I:this},0);this.__proto__=C.AcW;var B;this.U5.H(AoS
);this.U5.A$i(A.aaR(A.acf.A6p));this.Pc.H(Af1);this.Pc.R(AoT);this.Pc.L(A.jb.Text
);this.Pc.Bns(true);this.A5y=A._GetAutoObject(A.Device.Device).TemperatureUnit;this.
J(this.U5,0);this.J(this.Pc,0);this.YW.Ax(A.aaL(A.ach.Ahr));this.U5.Au([B=A._GetAutoObject(
A.aco.GP),B.ATz,B.AUn]);this.U5.OnSetAppearance(A._GetAutoObject(A.acx.Avx));this.
Pc.Dl=[this,this.BCb];this.Init(aArg);},_Done:function(){this.__proto__=C.JA;this.
U5._Done();this.Pc._Done();C.JA._Done.call(this);},_ReInit:function(){C.JA._ReInit.
call(this);this.U5._ReInit();this.Pc._ReInit();this.U5.A$i(A.aaR(A.acf.A6p));},_Mark:
function(D){var B;C.JA._Mark.call(this,D);if((B=this.U5)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Pc)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::TemperatureAction"
};C.ArW={Q:null,BY:null,Bn:null,Ag8:null,AnA:null,Anz:null,Ar1:null,Text:null,Hs:
null,Ap:null,C0:null,Ar0:null,Ar2:null,ApW:false,Bl:function(aSize){this.Hs.H(A.
abK(this.Hs.M,aSize));this.BY.Ax$(1);this.BY.JD(0,40);this.BY.Fp(0,aSize[0]-20,20
,12.5,12.5,-90,90,10);this.BY.Fp(0,20,20,12.5,12.5,90,270,10);this.BY.V$(0);},Aj:
function(Ae){var B;var F;A.Core.P.Aj.call(this,Ae);var IM=((Ae&0x40)===0x40);if(
IM){if(!!this.Q)this.Text.R((F=this.Q,F[1].call(F[0])));this.Ag8.Aq(true);this.Ap.
Y(false);}else{if(!!this.Q)this.Text.R((F=this.Q,F[1].call(F[0])));this.Ag8.Aq(false
);this.C0.Y(false);this.Ap.Y(true);}this.ApW=IM;},Agx:function(G){var B;if(!((this.
U&0x80)===0x80))this.Iv().ANz(this);},A9o:function(G){},Bb2:function(s){this.A9o(
s);},BlB:function(G){var B;var F;if(!this.Q||!(F=this.Q,F[1].call(F[0])).length)
this.C0.H(A.abM(this.C0.M,A.aaI(this.Text.M)[0]));else{this.C0.H(A.abM(this.C0.M
,this.Text.APz(0)[2]+2));this.C0.H(A.abO(this.C0.M,this.Text.APz(0)[1]));this.C0.
H(A.abI(this.C0.M,(B=this.Text.APz(0))[3]-B[1]));}this.Ap.H(A.abM(this.Ap.M,this.
Text.M[0]-((B=this.Ap.M)[2]-B[0])));},A9m:function(G){},Bb1:function(s){this.A9m(
s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.Hi],this.
Q,0);this.Q=E;if(!!E)A.zX([this,this.Hi],E,0);if(!!E)A.pe([this,this.Hi],this);}
,Hi:function(G){this.An();},Bm7:function(G){var B;if(((this.U&0x80)===0x80))this.
Iv().ADh(this);},Bgi:function(G){},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.Graphics.HC._Init.call(this.BY={I:this},0);A.Core.Bn._Init.call(this.Bn={
I:this},0);A.acl.T6._Init.call(this.Ag8={I:this},0);A.Core.BI._Init.call(this.AnA={
I:this},0);A.Core.BI._Init.call(this.Anz={I:this},0);A.Core.BI._Init.call(this.Ar1={
I:this},0);A.acg.Text._Init.call(this.Text={I:this},0);A.acg.Hs._Init.call(this.
Hs={I:this},0);A.acg.Ap._Init.call(this.Ap={I:this},0);A.acg.AL._Init.call(this.
C0={I:this},0);A.Core.BI._Init.call(this.Ar0={I:this},0);A.Core.BI._Init.call(this.
Ar2={I:this},0);this.__proto__=C.ArW;var B;this.H(AaC);this.Bn.A1(0x3F);this.Bn.
J8(Kc);this.Bn.KH(Aig);this.Bn.DE(HD);this.Bn.DO(RE);this.Ag8.Fu(530);this.Ag8.UM(
530);this.AnA.Filter=143;this.Anz.Filter=45;this.Ar1.Filter=1;this.Text.A1(0x3F);
this.Text.H(AaC);this.Text.Jk(true);this.Text.A6(0x12);this.Text.L(0xFFB3B3B3);this.
Hs.H(AaC);this.Hs.L(0xFFB3B3B3);this.Hs.NF(1);this.Ap.H(Af2);this.C0.H(Aih);this.
C0.L(0xFFB3B3B3);this.C0.Y(false);this.Ar0.Filter=138;this.Ar2.Filter=137;this.J(
this.Bn,0);this.J(this.Text,0);this.J(this.Hs,0);this.J(this.Ap,0);this.J(this.C0
,0);this.Bn.Ly=[this,this.Agx];this.Ag8.Q=[B=this.C0,B.Ft,B.Y];this.AnA.BJ=[this
,this.Bb2];this.AnA.D3=[this,this.Bb2];this.Anz.BJ=[this,this.Bb1];this.Anz.D3=[
this,this.Bb1];this.Ar1.BJ=[this,this.Bm7];this.Text.Rm([this,this.BlB]);this.Text.
S(A.aaL(A.fl.Ak));this.Hs.ZQ(this.BY);this.Ap.Ax(null);this.Ar0.BJ=[this,this.Bgi
];this.Ar2.BJ=[this,this.Bgi];},_Done:function(){this.__proto__=A.Core.P;this.BY.
_Done();this.Bn._Done();this.Ag8._Done();this.AnA._Done();this.Anz._Done();this.
Ar1._Done();this.Text._Done();this.Hs._Done();this.Ap._Done();this.C0._Done();this.
Ar0._Done();this.Ar2._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.
P._ReInit.call(this);this.BY._ReInit();this.Bn._ReInit();this.Ag8._ReInit();this.
AnA._ReInit();this.Anz._ReInit();this.Ar1._ReInit();this.Text._ReInit();this.Hs.
_ReInit();this.Ap._ReInit();this.C0._ReInit();this.Ar0._ReInit();this.Ar2._ReInit(
);this.Text.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.P._Mark.call(this
,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.BY)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ag8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AnA)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Anz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ar1)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hs)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
C0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ar0)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Ar2)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::InputView"
};C.AeN={Background:null,YL:null,_Init:function(aArg){A.Core.P._Init.call(this,aArg
);A.acg.AL._Init.call(this.Background={I:this},0);C.YL._Init.call(this.YL={I:this
},0);this.__proto__=C.AeN;var B;this.H(Tv);this.Background.H(Tv);this.YL.A1(0x1D
);this.YL.H(Aii);this.J(this.Background,0);this.J(this.YL,0);this.YL.Au([B=A._GetAutoObject(
A.aco.Ag$),B.A_d,B.AGi]);},_Done:function(){this.__proto__=A.Core.P;this.Background.
_Done();this.YL._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P.
_ReInit.call(this);this.Background._ReInit();this.YL._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.YL)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::FilterRow"
};C.Pc={Init:function(aArg){var B;A.zX([this,this.ABe],[B=A._GetAutoObject(A.Device.
Device),B.Asi,B.AtX],0);A.pe([this,this.ABe],this);},Aj:function(Ae){var B;C.AkL.
Aj.call(this,Ae);var IM=((this.U&0x40)===0x40);if(!IM&&(this.String.length>0))this.
Text.R(((this.String+Aij)+A._GetAutoObject(A.acj.Temperature).Amc())+String.fromCharCode(
0x0A));else this.Text.R(this.String+String.fromCharCode(0x0A));if(this.D9>this.String.
length)this.D9=this.String.length;},ABe:function(G){this.An();},_Init:function(aArg
){C.AkL._Init.call(this,aArg);this.__proto__=C.Pc;this.Init(aArg);},_className:"Demonstrator::TemperatureInputView"
};C.AkL={B_:null,Dl:null,I7:null,Cs:null,Am8:null,Sy:null,HL:null,Bn:null,Text:null
,C0:null,Ard:null,AsW:null,BY:null,Hs:null,Ase:null,ArI:null,Arq:null,String:A.jV
,D9:0,AR:0xFFB3B3B3,Aww:15,AOq:false,LQ:false,Bl:function(aSize){this.Hs.H(A.abK(
this.Hs.M,aSize));this.BY.Ax$(1);this.BY.JD(0,40);this.BY.Fp(0,aSize[0]-20,20,12.5
,12.5,-90,90,10);this.BY.Fp(0,20,20,12.5,12.5,90,270,10);this.BY.V$(0);},Aj:function(
Ae){var B;A.acn.Jo.Aj.call(this,Ae);if(((Ae&0x40)===0x40))this.I7.Aq(true);else{
this.I7.Aq(false);this.C0.Y(false);}},A5J:function(G){var B;var Bf=this.Text.M;var
NS=0;var NT=0;if(this.C0.Ew[0]<Bf[0])NS=Bf[0]-this.C0.Ew[0];if(this.C0.Ew[0]>Bf[
2])NS=Bf[2]-this.C0.Ew[0];if(this.C0.Ew[1]<Bf[1])NT=Bf[1]-this.C0.Ew[1];if(this.
C0.EH[1]>Bf[3])NT=Bf[3]-this.C0.EH[1];if(!!NS||!!NT)this.Text.Gi(A.abf(this.Text.
Bs,[NS,NT]));NS=this.Text.Bs[0];NT=this.Text.Bs[1];var C8=[(B=this.Text.De())[2]-
B[0],B[3]-B[1]];if(C8[0]<=((B=this.Text.M)[2]-B[0]))NS=0;if(C8[1]<=((B=this.Text.
M)[3]-B[1]))NT=0;this.Text.Gi([NS,NT]);},AmQ:function(G){if(!this.B_)return;var A4_=
this.Text.AHq(this.D9);var pos=this.Text.AfD(A4_);this.C0.DO(A.abe(pos,[0,this.B_.
Ascent]));this.C0.DE(A.abf(pos,[0,this.B_.Descent]));if(this.I7.Bw){this.I7.Aq(false
);this.I7.Aq(true);}if(this.LQ){A.pe([this,this.A5J],this);this.LQ=false;}},ABa:
function(G){if(!this.A78(0x80))this.Iv().ANz(this);var EL=this.Text.AUU(this.Bn.
H8);var VD=this.Text.Aoj(EL);if(VD!==this.D9){this.D9=VD;A.pe([this,this.AmQ],this
);this.LQ=true;}},AA4:function(G){if(!this.B_)return;var EL=this.Text.AHq(this.D9
);if(this.Cs.CS===6){EL=[EL[0]-1,EL[1]];if(this.Text.Aoj(EL)===this.D9){EL=[EL[0
],EL[1]-1];EL=[this.Text.ADG(EL[1]).length,EL[1]];}}if(this.Cs.CS===7){EL=[EL[0]+
1,EL[1]];if(this.Text.Aoj(EL)===this.D9){EL=[EL[0],EL[1]+1];EL=[0,EL[1]];}}var VD=
this.Text.Aoj(EL);if(VD!==this.D9){this.D9=VD;A.pe([this,this.AmQ],this);this.LQ=
true;}},Bf3:function(G){if(!this.D9)return;this.R(A.ab1(this.String,this.D9-1,1)
);this.D9=this.D9-1;this.LQ=true;A.pe(this.Dl,this);},AA5:function(G){if(this.D9>=
this.String.length)return;this.R(A.ab1(this.String,this.D9,1));this.LQ=true;A.pe(
this.Dl,this);},Bf9:function(G){if(this.String.length>=this.Aww)return;var BAp=this.
HL.Dz;var Au1=String.fromCharCode(BAp);this.R(A.abU(this.String,Au1,this.D9));this.
D9=this.D9+Au1.length;this.LQ=true;A.pe(this.Dl,this);},R:function(E){if(this.String===
E)return;this.String=E;if(this.D9>(E.length+1))this.D9=E.length;this.Text.R(E+String.
fromCharCode(0x0A));this.LQ=true;this.Text.Gi(Kc);},L:function(E){if(this.AR===E
)return;this.AR=E;this.Text.L(E);this.C0.L(E);this.Hs.L(E);},S:function(E){if(this.
B_===E)return;this.B_=E;this.Text.S(E);this.LQ=true;this.Text.Gi(Kc);},Bgj:function(
G){if(this.AOq===false)return;if(this.String.indexOf(String.fromCharCode(0x2E),0
)>=0)return;if(this.String.length>=this.Aww)return;this.R(A.abU(this.String,Tu,this.
D9));this.D9=this.D9+1;this.LQ=true;A.pe(this.Dl,this);},BcN:function(s){this.Bgj(
s);},Bns:function(E){if(this.AOq===E)return;this.AOq=E;if(E===false){var Bg1=this.
String.indexOf(String.fromCharCode(0x2E),0);if(Bg1>=0)this.R(A.abV(this.String,Bg1
));}this.LQ=true;this.Text.Gi(Kc);},Box:function(E){if(this.Aww===E)return;this.
Aww=E;this.R(A.abV(this.String,E));this.LQ=true;this.Text.Gi(Kc);},BCj:function(
G){if(this.A78(0x80)){this.Iv().ADh(this);this.Ct(0x10,0x0);}this.An();},BB9:function(
G){var VD=this.String.length;if(VD!==this.D9){this.D9=VD;A.pe([this,this.AmQ],this
);this.LQ=true;}},BCa:function(G){if(!!this.D9){this.D9=0;A.pe([this,this.AmQ],this
);this.LQ=true;}},_Init:function(aArg){A.acn.Jo._Init.call(this,aArg);A.acl.T6._Init.
call(this.I7={I:this},0);A.Core.BI._Init.call(this.Cs={I:this},0);A.Core.BI._Init.
call(this.Am8={I:this},0);A.Core.BI._Init.call(this.Sy={I:this},0);A.Core.BI._Init.
call(this.HL={I:this},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acg.Text._Init.
call(this.Text={I:this},0);A.acg.C_._Init.call(this.C0={I:this},0);A.Core.BI._Init.
call(this.Ard={I:this},0);A.Core.BI._Init.call(this.AsW={I:this},0);A.Graphics.HC.
_Init.call(this.BY={I:this},0);A.acg.Hs._Init.call(this.Hs={I:this},0);A.Core.BI.
_Init.call(this.Ase={I:this},0);A.Core.BI._Init.call(this.ArI={I:this},0);A.Core.
BI._Init.call(this.Arq={I:this},0);this.__proto__=C.AkL;var B;this.H(AaC);this.I7.
B5=false;this.I7.Cy=true;this.I7.Fu(500);this.I7.UM(500);this.Cs.Filter=147;this.
Am8.Filter=45;this.Sy.Filter=44;this.HL.Filter=143;this.Bn.A1(0x3F);this.Bn.J8(RE
);this.Bn.KH(HD);this.Bn.DE(Aig);this.Bn.DO(Kc);this.Bn.AF5(3);this.Text.A1(0x3F
);this.Text.H(AaC);this.Text.LC(false);this.Text.A6(0x12);this.Text.R(A.jV);this.
Text.L(0xFFB3B3B3);this.C0.DE(Aik);this.C0.DO(Ail);this.C0.A$V(2);this.C0.A$U(2);
this.C0.L(0xFFB3B3B3);this.C0.Y(false);this.Ard.Filter=138;this.AsW.Filter=137;this.
Hs.H(AaC);this.Hs.L(0xFFB3B3B3);this.Hs.NF(1);this.Ase.Filter=1;this.ArI.Filter=
41;this.Arq.Filter=42;this.J(this.Bn,0);this.J(this.Text,0);this.J(this.C0,0);this.
J(this.Hs,0);this.I7.Q=[B=this.C0,B.Ft,B.Y];this.Cs.BJ=[this,this.AA4];this.Cs.D3=[
this,this.AA4];this.Am8.BJ=[this,this.Bf3];this.Am8.D3=[this,this.Bf3];this.Sy.BJ=[
this,this.AA5];this.Sy.D3=[this,this.AA5];this.HL.BJ=[this,this.Bf9];this.HL.D3=[
this,this.Bf9];this.Bn.BJ=[this,this.ABa];this.Text.Rm([this,this.AmQ]);this.Text.
S(A.aaL(A.fl.Ak));this.B_=A.aaL(A.fl.Ak);this.Ard.BJ=[this,this.BcN];this.AsW.BJ=[
this,this.BcN];this.Hs.ZQ(this.BY);this.Ase.BJ=[this,this.BCj];this.ArI.BJ=[this
,this.BCa];this.Arq.BJ=[this,this.BB9];},_Done:function(){this.__proto__=A.acn.Jo;
this.I7._Done();this.Cs._Done();this.Am8._Done();this.Sy._Done();this.HL._Done();
this.Bn._Done();this.Text._Done();this.C0._Done();this.Ard._Done();this.AsW._Done(
);this.BY._Done();this.Hs._Done();this.Ase._Done();this.ArI._Done();this.Arq._Done(
);A.acn.Jo._Done.call(this);},_ReInit:function(){A.acn.Jo._ReInit.call(this);this.
I7._ReInit();this.Cs._ReInit();this.Am8._ReInit();this.Sy._ReInit();this.HL._ReInit(
);this.Bn._ReInit();this.Text._ReInit();this.C0._ReInit();this.Ard._ReInit();this.
AsW._ReInit();this.BY._ReInit();this.Hs._ReInit();this.Ase._ReInit();this.ArI._ReInit(
);this.Arq._ReInit();this.Text.S(A.aaL(A.fl.Ak));this.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;A.acn.Jo._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Dl)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Am8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sy)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.HL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.C0)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ard)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AsW)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Hs)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ase)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.ArI)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Arq)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Demonstrator::NumberInput"};C.AcV={LabelDataSync:
null,Agx:function(G){var B;A.pe([B=A._GetAutoObject(A.acq.Xd),B.BDI],this);},_Init:
function(aArg){C.JA._Init.call(this,aArg);A.kR.CG._Init.call(this.LabelDataSync={
I:this},0);this.__proto__=C.AcV;this.LabelDataSync.H(AlC);this.LabelDataSync.R(A.
aaR(A.acf.A63));this.LabelDataSync.L(A.jb.Text);this.J(this.LabelDataSync,0);this.
YW.Ax(A.aaL(C.AV0));this.LabelDataSync.S(A.aaL(A.fl.Ag));this.LabelDataSync.AZ(A.
aaL(A.fl.Ak));},_Done:function(){this.__proto__=C.JA;this.LabelDataSync._Done();
C.JA._Done.call(this);},_ReInit:function(){C.JA._ReInit.call(this);this.LabelDataSync.
_ReInit();this.LabelDataSync.R(A.aaR(A.acf.A63));this.LabelDataSync.S(A.aaL(A.fl.
Ag));this.LabelDataSync.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.JA._Mark.
call(this,D);if((B=this.LabelDataSync)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::SyncAction"};C.AV0={_class:function(){return A.aci.Al;},0:{FileName:
"./res_index/DemonstratorSyncIcon.png",Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:
1,FrameSize:[50,60],FrameDelay:0,_this:null}};C.AbE={TimespanDaysToString:null,Av5:
function(aIndex){if(this.ArB()>aIndex)return this.TimespanDaysToString.BU(aIndex
);A.ab5("%s",Af3);return A.jV;},ArB:function(){return 4;},C9:function(aIndex){var
Ajz=0;switch(aIndex){case 0:Ajz=0;break;case 1:Ajz=1;break;case 2:Ajz=2;break;case
3:Ajz=3;break;default:throw new Error(AoU+aIndex.toFixed());}return Ajz;},_Init:
function(aArg){A.acr.Wa._Init.call(this,aArg);A.Device.TimespanDaysToString._Init.
call(this.TimespanDaysToString={I:this},0);this.__proto__=C.AbE;},_Done:function(
){this.__proto__=A.acr.Wa;this.TimespanDaysToString._Done();A.acr.Wa._Done.call(
this);},_ReInit:function(){A.acr.Wa._ReInit.call(this);this.TimespanDaysToString.
_ReInit();},_Mark:function(D){var B;A.acr.Wa._Mark.call(this,D);if((B=this.TimespanDaysToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::DatePickerUnitDD"};C.
BHx={GO:0,AWH:1,Hn:2,Year:3};C.ADe={_class:function(){return A.aci.Al;},0:{FileName:
"./res_index/DemonstratorEarTagIcon.png",Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:
2,FrameSize:[37,37],FrameDelay:0,_this:null}};C.Ayu={_class:function(){return A.
aci.Al;},0:{FileName:"./res_index/DemonstratorTransponderEarTagIcon.png",Format:
A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[37,37],FrameDelay:0,_this:null}};
C.Z0={AeC:null,Init:function(aArg){var Av=A._NewObject(A.Core.Bp,0);Av.Initialize(
A._GetAutoObject(A.Device.Helper).Dq());var A2O=Av.Format(ID);this.AeC.R(A2O);},
Agx:function(G){var B;var JO=this.AeC.String;var O;O=JO.indexOf(String.fromCharCode(
0x2E),0);while(O>=0){JO=A.ab1(JO,O,1);O=JO.indexOf(String.fromCharCode(0x2E),O);
}JO=JO+AoV;JO=JO+A._GetAutoObject(A.acj.T4).ADB(JO).toFixed();var A2O=A._GetAutoObject(
A.Device.Ak7).BgQ(JO);A._GetAutoObject(A.aco.GP).BDy(((B=(A2O|0))<0)?B+0x100000000:
B);},_Init:function(aArg){C.JA._Init.call(this,aArg);C.AOn._Init.call(this.AeC={
I:this},0);this.__proto__=C.Z0;this.AeC.H(Pq);this.AeC.L(A.jb.Text);this.AeC.Box(
10);this.J(this.AeC,-1);this.YW.Ax(A.aaL(A.ach.ArM));this.Init(aArg);},_Done:function(
){this.__proto__=C.JA;this.AeC._Done();C.JA._Done.call(this);},_ReInit:function(
){C.JA._ReInit.call(this);this.AeC._ReInit();},_Mark:function(D){var B;C.JA._Mark.
call(this,D);if((B=this.AeC)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ScanDateAction"
};C.AfG={BHL:0,BHH:1,T4:2,LAST:3};C.Ah0={Ah1:null,Av5:function(aIndex){if(this.ArB(
)>aIndex)return this.Ah1.BU(aIndex);A.ab5("%s",Af3);return A.jV;},ArB:function(){
return 3;},_Init:function(aArg){A.acr.Wa._Init.call(this,aArg);C.Ah1._Init.call(
this.Ah1={I:this},0);this.__proto__=C.Ah0;},_Done:function(){this.__proto__=A.acr.
Wa;this.Ah1._Done();A.acr.Wa._Done.call(this);},_ReInit:function(){A.acr.Wa._ReInit.
call(this);this.Ah1._ReInit();},_Mark:function(D){var B;A.acr.Wa._Mark.call(this
,D);if((B=this.Ah1)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ScanTypeDD"
};C.Ah1={BU:function(A9){var Bed=A9;var ALI=A.jV;switch(Bed){case 2:ALI=A.aaR(A.
acf.T4);break;case 0:ALI=A.aaR(A.acf.Transponder);break;case 1:ALI=A.aaR(A.acf.BjO
);break;default:throw new Error(AoW+Bed.toFixed());}return ALI;},_Init:function(
aArg){A.Device.EnumToString._Init.call(this,aArg);this.__proto__=C.Ah1;},_className:
"Demonstrator::ScanTypeToString"};C.AOn={Bgj:function(G){var Bg2=0;var O=this.String.
indexOf(String.fromCharCode(0x2E),0);while(O>=0){Bg2++;O++;O=this.String.indexOf(
String.fromCharCode(0x2E),O);}if(Bg2>=2)return;if(this.String.length>=this.Aww)return;
this.R(A.abU(this.String,Tu,this.D9));this.D9=this.D9+1;this.LQ=true;A.pe(this.Dl
,this);},_Init:function(aArg){C.AkL._Init.call(this,aArg);this.__proto__=C.AOn;}
,_className:"Demonstrator::DateInput"};
C._Init=function(){C.AWB.__proto__=A.acn.Menu;C.AVw.__proto__=A.Core.P;C.AM$.__proto__=
C.Ba;C.MD.__proto__=A.Core.P;C.YL.__proto__=C.ArW;C.AbF.__proto__=A.Core.P;C.Awc.
__proto__=A.acn.AhV;C.ANn.__proto__=C.FG;C.Avc.__proto__=C.FG;C.Ba.__proto__=A.Core.
P;C.FG.__proto__=A.Core.P;C.AOo.__proto__=A.acn.AhT;C.Ah4.__proto__=A.Core.P;C.ANg.
__proto__=C.Ah4;C.VT.__proto__=C.Avc;C.AML.__proto__=A.Core.P;C.JA.__proto__=A.Core.
P;C.Z1.__proto__=C.JA;C.AcW.__proto__=C.JA;C.ArW.__proto__=A.Core.P;C.AeN.__proto__=
A.Core.P;C.Pc.__proto__=C.AkL;C.AkL.__proto__=A.acn.Jo;C.AcV.__proto__=C.JA;C.AbE.
__proto__=A.acr.Wa;C.Z0.__proto__=C.JA;C.Ah0.__proto__=A.acr.Wa;C.Ah1.__proto__=
A.Device.EnumToString;C.AOn.__proto__=C.AkL;};C._ReInit=function(){};C.DK=function(
D){var B;if((B=C.Background[0]._this)&&(B._cycle!=D))B._Done(C.Background[0]._this=
null);if((B=C.ANJ[0]._this)&&(B._cycle!=D))B._Done(C.ANJ[0]._this=null);if((B=C.
ANK[0]._this)&&(B._cycle!=D))B._Done(C.ANK[0]._this=null);if((B=C.ANL[0]._this)&&(
B._cycle!=D))B._Done(C.ANL[0]._this=null);if((B=C.ANM[0]._this)&&(B._cycle!=D))B.
_Done(C.ANM[0]._this=null);if((B=C.AQS[0]._this)&&(B._cycle!=D))B._Done(C.AQS[0].
_this=null);if((B=C.Filter[0]._this)&&(B._cycle!=D))B._Done(C.Filter[0]._this=null
);if((B=C.ASD[0]._this)&&(B._cycle!=D))B._Done(C.ASD[0]._this=null);if((B=C.AjR[
0]._this)&&(B._cycle!=D))B._Done(C.AjR[0]._this=null);if((B=C.ANq[0]._this)&&(B.
_cycle!=D))B._Done(C.ANq[0]._this=null);if((B=C.Atb[0]._this)&&(B._cycle!=D))B._Done(
C.Atb[0]._this=null);if((B=C.AV5[0]._this)&&(B._cycle!=D))B._Done(C.AV5[0]._this=
null);if((B=C.AHX[0]._this)&&(B._cycle!=D))B._Done(C.AHX[0]._this=null);if((B=C.
AWS[0]._this)&&(B._cycle!=D))B._Done(C.AWS[0]._this=null);if((B=C.AV0[0]._this)&&(
B._cycle!=D))B._Done(C.AV0[0]._this=null);if((B=C.ADe[0]._this)&&(B._cycle!=D))B.
_Done(C.ADe[0]._this=null);if((B=C.Ayu[0]._this)&&(B._cycle!=D))B._Done(C.Ayu[0].
_this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
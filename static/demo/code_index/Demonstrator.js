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
var Cg=[0,0,370,60];var BC=[360,0,370,60];var E_=[0,0,370,710];var Ht="Unknown animalType";
var I6=[58,10,120,50];var IB=[0,0,60,60];var Po=[120,0,360,60];var Qr="\u2015";var
Qs=[0,0,240,60];var CK=[0,0,40,60];var Fi=[100,0,130,60];var LL=[43,0,100,60];var
Qt=[125,0,240,60];var Kc=[0,0];var Ot=[100,0];var Qu=[100,60];var M1=[0,60];var RE=[
107,0];var Vc=[240,0];var Aan=[240,60];var Xq=[107,60];var IC="%d.%m.%Y";var Vd=
"Unhandled date unit: ";var Aao=[0,0,200,180];var Ve=[36,0,200,30];var Aap=[0,30
,160,60];var Xr="Text";var Aaq=[0,70,40,110];var Aar=[44,70,156,110];var Vf=[160
,70,200,110];var Xs=[7,2,27,25];var Pp=[0,30,170,180];var Aas=[170,34,190,57];var
Ou=[0,0,40,40];var RF=[0,40];var Xt=[40,40];var Xu=[40,0];var Vg=[0,0,370,100];var
Xv=[20,0,290,60];var Aat=[0,60,370,100];var Xw="Cap";var Xx=[20,0,370,60];var Ts=[
310,0,370,60];var RG=[370,0];var Tt=[370,60];var Aau="UpdateData is called for the base class ListItemBase. Please make "+
"sure this method is implemented by a derived class.";var Tu=".";var Aav=[0,0,170
,150];var AfW=[0,59,170,90];var Aaw=[110,0,170,150];var Xy=[0,30];var Aax=[50,0,
100,150];var Qv=[0,0,40,150];var Aif=[0,0,370,240];var KN=[0,60,370,710];var Ac_=[
0,0,370,300];var LM=[0,60,370,300];var Aig=[0,60,370,120];var AoH=[0,120,370,180
];var NH=[0,180,370,240];var Xz=[0,240,370,300];var AoI=[370,120];var Aay=[0,120
];var AfX=[370,180];var Ac$=[0,180];var Tv=[370,240];var AoJ=[0,240];var AoK=[370
,300];var AoL=[0,300];var AoM=[0,0,50,60];var AfY=[50,0,100,60];var Aly="Unhandled scan type";
var AoN=[3,11,253,51];var Aih=[57,0];var NI=[57,60];var Pq=[100,10,370,50];var AoO=
"276000901234567";var RH=[3,10,57,50];var Alz=[3,11,55,50];var AoP="Unhandled temperature unit";
var AoQ=[110,0,260,60];var AfZ=[235,10,370,50];var AoR="39.5";var Aaz=[0,0,270,40
];var Af0=[270,0];var HC=[270,40];var Af1=[150,0,170,40];var AlA=[205,10,207,30];
var RI=[0,0,370,40];var Aii=[50,0,320,40];var Aij=" ";var AlB=[135,23];var Aik=[
135,0];var AlC=[100,0,370,60];var Af2="Error: Nullpointer Exception";var AoS="Unknown Date Piecker Unit Index: ";
var AoT="0";var AoU="Unhandled scan type:";
C.Background={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorBackground.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[1000,740],FrameDelay:0,_this:
null}};C.ANI={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonLeft.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ANJ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonLeftPressed.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ANK={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonRight.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ANL={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonRightPressed.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AQQ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorIconDatePicker.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[20,23],FrameDelay:0,_this:
null}};C.Filter={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorFilter.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[15,16],FrameDelay:0,_this:
null}};C.ASB={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorMenuIcon.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[20,16],FrameDelay:0,_this:
null}};C.AjQ={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorArrowRight.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[17,16],FrameDelay:0,_this:
null}};C.ANp={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorArrowDown.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[17,16],FrameDelay:0,_this:
null}};C.As$={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorScanIcon.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[37,37],FrameDelay:0,_this:
null}};C.AV2={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorTemperatureIcon.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[17,37],FrameDelay:0,_this:
null}};C.AWy={Aex:null,AY:null,AQ:null,Background:null,If:null,AD:null,I3:null,Dp:
null,Lt:null,A8P:null,A9e:0,Bl:function(aSize){A.acn.Menu.Bl.call(this,aSize);this.
I3.H(A.abP(this.I3.M,this.AD.O_));this.I3.H([].concat(this.I3.M.slice(0,3),aSize[
1]));},Aj:function(Ae){var B;A.acn.Menu.Aj.call(this,Ae);var IM=((Ae&0x40)===0x40
);if(IM&&(this.AD.Gw<0))this.AD.GX(0);},Oh:function(E){if(this.Lt===E)return;this.
Lt=E;this.AD.Oh(E);},Bov:function(E){var B;if(this.A8P===E)return;if(!!this.Aex){
this.HT(this.Aex);this.Aex=null;}if(!!E){this.Aex=(C.FG.isPrototypeOf(B=A._NewObject(
E,0))?B:null);this.Aex.A$m([this,this.AkO]);this.Aex.A$n([this,this.AkP]);this.Aex.
BoB(null);this.J(this.Aex,0);this.AD.A$t((B=this.Aex.M)[3]-B[1]);}else this.AD.A$t(
0);this.I3.H(A.abP(this.I3.M,this.AD.O_));A.pe([this,this.Fo],this);this.A8P=E;}
,Ho:function(G){var B;var Gk=this.AD.G8;var Aa=(C.Ba.isPrototypeOf(B=this.AD.Ck)?
B:null);if(!Aa)return;Aa.ZJ(this.AY);Aa.Ci(Gk);Aa.ZN(this.AQ);Aa.H(A.abK(Aa.M,[(
B=this.AD.M)[2]-B[0],this.AD.GT]));},ZJ:function(E){var B;if(this.AY===E)return;
if(!!this.AY){A.z9([this,this.Ci],this.AY,0);A.z$([this,this.AoA],[B=this.AY,B.Ff
,B.Fj],0);}this.AY=E;if(!!E){A.zV([this,this.Ci],E,0);A.zX([this,this.AoA],[E,E.
Ff,E.Fj],0);}A.pe([this,this.Ci],this);A.pe([this,this.AoA],this);},Ci:function(
G){if(!!this.AY){this.AD.JH(this.AY.B8());this.AD.Ab3(0,this.AD.A0-1);}else this.
AD.JH(0);if(this.A9e!==this.AD.A0){this.AD.ACf(null,null);this.A9e=this.AD.A0;}A.
pe([this,this.Fo],this);},AkP:function(G){var B;this.H(A.abI(this.M,(B=this.AD.APw(
))[3]-B[1]));},AkO:function(G){this.H(A.abI(this.M,180));},A_B:function(G){var JN=(
A.Core.BH.isPrototypeOf(G)?G:null);var Gk=this.AD.Gw;if(JN.CR===4)Gk=Gk-1;else if(
JN.CR===5)Gk=Gk+1;else if((JN.Dz>=0x30)&&(JN.Dz<=0x39))A._GetAutoObject(A.aco.Ag$
).EB(JN.Dz);else if(JN.CR===45)A._GetAutoObject(A.aco.Ag$).Delete();else JN.MG=true;
if((Gk<0)||(Gk>=this.AD.A0))return;this.AD.GX(Gk);this.BAv(Gk,true);},BAk:function(
G){var Aa=(C.Ba.isPrototypeOf(G)?G:null);this.AD.GX(Aa.Hu);},BAv:function(Hb,Adm
){var B;if((Hb<0)||(Hb>=this.AD.A0))return;var Az=this.AD.Arx(Hb,Hb);var Bf=this.
AD.M;Bf=A.abP(Bf,(B=this.AD.APw())[3]-B[1]);Bf=A.abI(Bf,(((B=this.AD.M)[3]-B[1])-((
B=this.AD.APw())[3]-B[1]))-((B=this.AD.Bku())[3]-B[1]));var L3=A.lb(Az,Bf);if((!
Adm&&!((L3[0]>=L3[2])||(L3[1]>=L3[3])))||(Adm&&A.aaY(L3,Az)))return;var Br=0;if(
Az[3]>Bf[3])Br=Az[3]-Bf[3];if(Br>(Az[1]-Bf[1]))Br=(Az[3]-Bf[1])-this.AD.GT;this.
AD.Gi(this.AD.Bs-Br);},AoA:function(G){this.AD.GX(-1);},Fo:function(G){var B;this.
I3.MP(this.AD.GT*this.AD.A0);this.I3.MS(((B=this.AD.M)[3]-B[1])-this.AD.O_);this.
I3.MR(-this.AD.Bs);},_Init:function(aArg){A.acn.Menu._Init.call(this,aArg);A.acg.
AL._Init.call(this.Background={I:this},0);A.Core.If._Init.call(this.If={I:this},
0);A.Core.CO._Init.call(this.AD={I:this},0);A.kR.Ay._Init.call(this.I3={I:this},
0);A.Core.BH._Init.call(this.Dp={I:this},0);this.__proto__=C.AWy;this.H(Cg);this.
Background.A1(0x3);this.Background.H(Cg);this.If.A1(0x3F);this.If.H(Cg);this.AD.
A1(0x3F);this.AD.H(Cg);this.AD.Afp(60);this.AD.JH(0);this.AD.Oh(this.Lt);this.I3.
A1(0x3A);this.I3.H(BC);this.I3.L(0xFF808080);this.J(this.Background,0);this.J(this.
If,0);this.J(this.AD,0);this.J(this.I3,0);this.AD.Eq=[this,this.Fo];this.AD.Ho=[
this,this.Ho];this.AD.AxF(this.If);this.AQ=[this,this.BAk];this.Dp.BI=[this,this.
A_B];this.Dp.D3=[this,this.A_B];},_Done:function(){this.__proto__=A.acn.Menu;this.
Background._Done();this.If._Done();this.AD._Done();this.I3._Done();this.Dp._Done(
);A.acn.Menu._Done.call(this);},_ReInit:function(){A.acn.Menu._ReInit.call(this);
this.Background._ReInit();this.If._ReInit();this.AD._ReInit();this.I3._ReInit();
this.Dp._ReInit();},_Mark:function(D){var B;A.acn.Menu._Mark.call(this,D);if((B=
this.Aex)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AY)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.If)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I3)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::VerticalMenu"
};C.AVt={GN:null,AL:null,BY:null,Init:function(aArg){var B;A.zX([this,this.GK],[
B=A._GetAutoObject(A.aco.GP),B.A_e,B.A$D],0);A.pe([this,this.GK],this);},Acp:function(
E){if(this.GN===E)return;if(!!this.GN)this.HT(this.GN);this.GN=E;if(!!this.GN)this.
J(this.GN,0);this.Bb(E);this.AhZ(E,this.BY);this.An();},GK:function(G){var B;if(
!!A._GetAutoObject(A.aco.GP).Atb)this.Acp((C.Ah4.isPrototypeOf(B=A._NewObject(A.
_GetAutoObject(A.aco.GP).Atb,0))?B:null));else this.Acp(null);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.AL={I:this},0);A.acg.BY.
_Init.call(this.BY={I:this},0);this.__proto__=C.AVt;this.H(E_);this.AL.A1(0x3F);
this.AL.H(E_);this.BY.H(E_);this.BY.L(0xFF000000);this.J(this.AL,0);this.J(this.
BY,0);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.AL._Done();
this.BY._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.AL._ReInit();this.BY._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.GN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Demonstrator::SelectionArea"};C.AM_={ABW:0,Kn:0,Background:null,V:null
,AjL:null,Aee:null,X7:null,Aef:null,Mz:null,Mw:0,LX:false,KU:false,CS:function(){
this.An();},Aj:function(Ae){var B;C.Ba.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10
);var Fz=((Ae&0x20)===0x20);var IM=((Ae&0x40)===0x40);if(!Hg){this.Background.L(
0xFFAAAAAA);this.V.L(0xFF888888);this.Mz.Aq(false);this.Mz.Y(false);}else if(IM){
this.Background.L(A.jb.AW);this.V.L(A.jb.Bm);this.Mz.Aq(true);this.Mz.Y(true);}else
if(Fz){this.Background.L(0xFFE6DED8);this.V.L(0xFF000000);this.Mz.Aq(true);this.
Mz.Y(true);}else{this.Background.L(0xFFFFFFFF);this.V.L(0xFF000000);this.Mz.Aq(false
);this.Mz.Y(false);}if(!this.KU&&Fz)A._GetAutoObject(A.aco.GP).A$A(this.ABW);this.
Mz.Box(this.Kn>0);this.Mz.Bo1(this.ABW>0);this.V.R(this.Mw.toFixed());this.LX=Hg;
this.KU=Fz;},Ci:function(Ad){if(!this.AY){this.X7.Ax(A.aaL(A.ach.AeT));this.Aee.
L(A.jb.AfP);return;}this.Hu=Ad;if(!!this.AY){this.Kn=this.AY.K2(Ad,26);this.ABW=
this.AY.K2(Ad,22);this.Mw=this.AY.CH(Ad,1);var Amg=this.AY.H9(Ad,11);var Al9=this.
AY.Jf(Ad,17);var L6=this.AY.Jf(Ad,13);var Ij=this.AY.Anm(Ad,14);var XH=A._GetAutoObject(
A.Device.Helper).AMZ(L6,Amg,Al9);switch(Ij){case 0:this.X7.Ax(A.aaL(A.ach.AeT));
break;case 1:this.X7.Ax(A.aaL(A.ach.Awc));break;case 2:this.X7.Ax(A.aaL(A.ach.Awf
));break;default:A.ab5("%s%e",Ht,Ij);}this.Aef.Ax(this.X7.Al);this.Aee.L(A._GetAutoObject(
A.acj.Assessment).QK(XH));this.An();}},_Init:function(aArg){C.Ba._Init.call(this
,aArg);A.acg.AL._Init.call(this.Background={I:this},0);A.kR.CG._Init.call(this.V={
I:this},0);A.acg.Ap._Init.call(this.AjL={I:this},0);A.acg.Ap._Init.call(this.Aee={
I:this},0);A.acg.Ap._Init.call(this.X7={I:this},0);A.acg.Ap._Init.call(this.Aef={
I:this},0);C.Mz._Init.call(this.Mz={I:this},0);this.__proto__=C.AM_;this.Background.
A1(0x3F);this.Background.H(Cg);this.V.A1(0x3F);this.V.H(I6);this.V.R(A.aaR(A.acf.
GS));this.V.A6(0x11);this.V.L(0xFF000000);this.AjL.H(IB);this.AjL.L(A.jb.Text);this.
Aee.H(IB);this.Aee.L(A.jb.E5);this.X7.H(IB);this.Aef.H(IB);this.Aef.L(A.jb.Text);
this.Aef.Cx(1);this.Mz.A1(0x3);this.Mz.H(Po);this.J(this.Background,0);this.J(this.
V,0);this.J(this.AjL,0);this.J(this.Aee,0);this.J(this.X7,0);this.J(this.Aef,0);
this.J(this.Mz,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.
aaL(A.fl.Bi));this.AjL.Ax(A.aaL(C.AHW));this.Aee.Ax(A.aaL(C.AWP));this.X7.Ax(A.aaL(
A.ach.AeT));this.Aef.Ax(A.aaL(A.ach.AeT));},_Done:function(){this.__proto__=C.Ba;
this.Background._Done();this.V._Done();this.AjL._Done();this.Aee._Done();this.X7.
_Done();this.Aef._Done();this.Mz._Done();C.Ba._Done.call(this);},_ReInit:function(
){C.Ba._ReInit.call(this);this.Background._ReInit();this.V._ReInit();this.AjL._ReInit(
);this.Aee._ReInit();this.X7._ReInit();this.Aef._ReInit();this.Mz._ReInit();this.
V.R(A.aaR(A.acf.GS));this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(
A.aaL(A.fl.Bi));this.CS();},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((
B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AjL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aee)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.X7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Aef)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Mz)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Demonstrator::AnimalMenuItem"};C.Mz={UV:null,W7:null,Alm:null,NF:null
,Or:null,Z0:null,AcV:null,Awy:false,Ayr:false,CS:function(){this.An();},Aj:function(
Ae){var B;A.Core.P.Aj.call(this,Ae);var IM=((Ae&0x40)===0x40);if(IM){this.NF.L(A.
jb.Bm);this.Or.L(A.jb.Bm);}else{this.NF.L(A.jb.Text);this.Or.L(A.jb.Text);}if(this.
Ayr){this.NF.R(A.aaR(A.acf.Bp3));if(this.Awy){this.UV.Ax(A.aaL(C.Ays));this.W7.Ax(
A.aaL(C.Ays));}else{this.UV.Ax(A.aaL(C.As$));this.W7.Ax(A.aaL(C.As$));}}else if(
this.Awy){this.UV.Ax(A.aaL(C.ADd));this.W7.Ax(A.aaL(C.ADd));this.NF.R(Qr);}var A4$=
this.Ayr||this.Awy;this.UV.Y(A4$);this.W7.Y(A4$);this.NF.Y(A4$);this.Z0.Aq(this.
Ayr);},Bo1:function(E){if(this.Ayr===E)return;this.Ayr=E;this.An();},Box:function(
E){if(this.Awy===E)return;this.Awy=E;this.An();},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.acg.Ap._Init.call(this.UV={I:this},0);A.acg.Ap._Init.call(this.
W7={I:this},0);A.acg.Ap._Init.call(this.Alm={I:this},0);A.kR.CG._Init.call(this.
NF={I:this},0);A.kR.CG._Init.call(this.Or={I:this},0);A.Core.Bn._Init.call(this.
Z0={I:this},0);A.Core.Bn._Init.call(this.AcV={I:this},0);this.__proto__=C.Mz;var
B;this.H(Qs);this.UV.A1(0x6);this.UV.H(CK);this.UV.L(A.jb.CW);this.UV.Cx(1);this.
W7.A1(0x6);this.W7.H(CK);this.W7.L(A.jb.Text);this.Alm.A1(0xE);this.Alm.H(Fi);this.
NF.A1(0x7);this.NF.H(LL);this.NF.A6(0x11);this.NF.L(0xFF000000);this.Or.A1(0x3);
this.Or.H(Qt);this.Or.R(A.aaR(A.acf.Temperature));this.Or.A6(0x11);this.Or.L(0xFF000000
);this.Z0.A1(0x3);this.Z0.J8(Kc);this.Z0.KH(Ot);this.Z0.DE(Qu);this.Z0.DO(M1);this.
AcV.A1(0x3);this.AcV.J8(RE);this.AcV.KH(Vc);this.AcV.DE(Aan);this.AcV.DO(Xq);this.
J(this.UV,0);this.J(this.W7,0);this.J(this.Alm,0);this.J(this.NF,0);this.J(this.
Or,0);this.J(this.Z0,0);this.J(this.AcV,0);this.UV.Ax(A.aaL(C.As$));this.W7.Ax(A.
aaL(C.As$));this.Alm.Ax(A.aaL(C.AV2));this.NF.S(A.aaL(A.fl.Ag));this.NF.AZ(A.aaL(
A.fl.Ak));this.NF.Co(A.aaL(A.fl.Bi));this.Or.S(A.aaL(A.fl.Ag));this.Or.AZ(A.aaL(
A.fl.Ak));this.Or.Co(A.aaL(A.fl.Bi));this.Z0.Ly=[B=A._GetAutoObject(A.aco.GP),B.
Bgl];this.AcV.Ly=[B=A._GetAutoObject(A.aco.GP),B.Bf9];},_Done:function(){this.__proto__=
A.Core.P;this.UV._Done();this.W7._Done();this.Alm._Done();this.NF._Done();this.Or.
_Done();this.Z0._Done();this.AcV._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.UV._ReInit();this.W7._ReInit();this.Alm._ReInit(
);this.NF._ReInit();this.Or._ReInit();this.Z0._ReInit();this.AcV._ReInit();this.
Or.R(A.aaR(A.acf.Temperature));this.NF.S(A.aaL(A.fl.Ag));this.NF.AZ(A.aaL(A.fl.Ak
));this.NF.Co(A.aaL(A.fl.Bi));this.Or.S(A.aaL(A.fl.Ag));this.Or.AZ(A.aaL(A.fl.Ak
));this.Or.Co(A.aaL(A.fl.Bi));this.CS();},_Mark:function(D){var B;A.Core.P._Mark.
call(this,D);if((B=this.UV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.W7)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Alm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.NF
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Or)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Z0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcV)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Demonstrator::AnimalItemAction"};C.YH={CS:function(){this.An();
},Aj:function(Ae){C.ArU.Aj.call(this,Ae);if(!this.Text.String.length)this.Text.R(
A.aaR(A.acf.Filter));},A9l:function(G){var D8=(A.Core.BH.isPrototypeOf(G)?G:null
);if(!!D8)A._GetAutoObject(A.aco.Ag$).EB(D8.Dz);},A9j:function(G){A._GetAutoObject(
A.aco.Ag$).Delete();},_Init:function(aArg){C.ArU._Init.call(this,aArg);this.__proto__=
C.YH;this.Ap.Ax(A.aaL(C.Filter));},_ReInit:function(){C.ArU._ReInit.call(this);this.
CS();},_className:"Demonstrator::FilterView"};C.AbD={Dn:null,YB:null,Sy:null,YC:
null,DU:null,YV:null,Am9:null,Av:null,Py:null,Nl:null,AbC:null,Gb:0,Awk:0,AGJ:false
,Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.Sy.R(this.Av.Format(IC));if(this.
AGJ){this.Sy.Y(false);this.YV.Y(false);this.DU.Y(false);this.YC.Y(false);this.Py.
Aq(true);this.Py.Y(true);this.Nl.Cx(2);this.Nl.AUd(2);this.Nl.H(A.abM(this.Nl.M,
this.Py.M[2]));}else{this.Sy.Y(true);this.YV.Y(true);this.DU.Y(true);this.YC.Y(true
);this.Py.Aq(false);this.Py.Y(false);this.Nl.Cx(3);this.Nl.AUd(3);this.Nl.H(A.abM(
this.Nl.M,this.Sy.M[2]));}},BCj:function(G){this.BoE(!this.AGJ);},AdT:function(G
){var F;if(!!this.Dn)this.UK((F=this.Dn,F[1].call(F[0])));},Act:function(E){if(A.
aaZ(this.Dn,E))return;if(!!this.Dn)A.z$([this,this.AdT],this.Dn,0);this.Dn=E;if(
!!E)A.zX([this,this.AdT],E,0);if(!!E)A.pe([this,this.AdT],this);},UK:function(E){
if(this.Gb===E)return;this.Gb=E;this.Av.Initialize(this.Gb);this.BDn(this);this.
An();},Ai3:function(G){var B;var F;var BR=this.Gb;var Ajy=this.AbC.C9(this.Awk);
this.AJ3(Ajy);if(this.Av.Year>2100)this.Av.Initialize2(2100,12,31,0,0,0);this.UK(((
B=(this.Av.J5()|0))<0)?B+0x100000000:B);if(this.Gb!==BR){if(!!this.Dn)(F=this.Dn
,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}},AiP:function(G){var B;var F;var BR=
this.Gb;var Ajy=this.AbC.C9(this.Awk);this.ALQ(Ajy);if(this.Av.Year<2000)this.Av.
Initialize2(2000,1,1,0,0,0);this.UK(((B=(this.Av.J5()|0))<0)?B+0x100000000:B);if(
this.Gb!==BR){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);
}},Bob:function(E){if(this.Awk===E)return;this.Awk=E;},BoE:function(E){if(this.AGJ===
E)return;this.AGJ=E;this.An();},BCV:function(G){var B;var F;var BR=this.Gb;this.
Av.LB(this.Py.AFa());this.Av.UO(this.Py.AFf());this.Av.Year=this.Py.Asi();this.UK(((
B=(this.Av.J5()|0))<0)?B+0x100000000:B);if(this.Gb!==BR){if(!!this.Dn)(F=this.Dn
,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}},BDn:function(G){this.Py.LB(this.Av.
GO);this.Py.UO(this.Av.Hm);this.Py.Ak3(this.Av.Year);},AJ3:function(Azt){var B;switch(
Azt){case 0:if(this.Av.GO<this.Av.ZF())this.Av.LB(this.Av.GO+1);else{this.Av.LB(
1);this.AJ3(2);}break;case 1:if((this.Av.GO+7)<=this.Av.ZF())this.Av.LB(this.Av.
GO+7);else{this.Av.LB((7-this.Av.ZF())+this.Av.GO);this.AJ3(2);}break;case 2:if(
this.Av.Hm<12)this.Av.UO(this.Av.Hm+1);else{this.Av.UO(1);this.AJ3(3);}break;case
3:this.Av.Year++;break;default:throw new Error(Vd+Azt.toFixed());}},ALQ:function(
Azt){var B;switch(Azt){case 0:if(this.Av.GO>1)this.Av.LB(this.Av.GO-1);else{this.
ALQ(2);this.Av.LB(this.Av.ZF());}break;case 1:if((this.Av.GO-7)>0)this.Av.LB(this.
Av.GO-7);else{this.ALQ(2);this.Av.LB(this.Av.ZF()-(7-this.Av.GO));}break;case 2:
if(this.Av.Hm>1)this.Av.UO(this.Av.Hm-1);else{this.Av.UO(12);this.ALQ(3);}break;
case 3:this.Av.Year--;break;default:throw new Error(Vd+Azt.toFixed());}},Bmk:function(
){return this.Awk;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text.
_Init.call(this.YB={I:this},0);A.acg.Text._Init.call(this.Sy={I:this},0);C.Awa._Init.
call(this.YC={I:this},0);A.acr.DU._Init.call(this.DU={I:this},0);C.Awa._Init.call(
this.YV={I:this},0);A.acg.Ap._Init.call(this.Am9={I:this},0);A.Core.Bp._Init.call(
this.Av={I:this},0);C.AOn._Init.call(this.Py={I:this},0);C.Awa._Init.call(this.Nl={
I:this},0);C.AbC._Init.call(this.AbC={I:this},0);this.__proto__=C.AbD;this.H(Aao
);this.YB.H(Ve);this.YB.A6(0x11);this.YB.R(A.aaR(A.acf.Date));this.YB.L(0xFF000000
);this.Sy.H(Aap);this.Sy.A6(0x11);this.Sy.R(Xr);this.Sy.L(0xFF000000);this.YC.H(
Aaq);this.YC.A$c(200);this.DU.H(Aar);this.DU.Asz(120);this.DU.GT=30;this.DU.ATQ(
A.jb.CW);this.DU.A_P(A.jb.CW);this.DU.A_U(A.jb.CW);this.DU.ATR(A.jb.Text);this.DU.
A_V(A.jb.Text);this.DU.A_Q(A.jb.AW);this.DU.A_W(A.jb.Bm);this.DU.A_T(A.jb.AW);this.
DU.A_S(A.jb.Text);this.YV.H(Vf);this.YV.A$c(200);this.Am9.H(Xs);this.Py.H(Pp);this.
Nl.H(Aas);this.Nl.Cx(3);this.Nl.AUd(3);this.Nl.L(A.jb.Text);this.J(this.YB,0);this.
J(this.Sy,0);this.J(this.YC,0);this.J(this.DU,0);this.J(this.YV,0);this.J(this.Am9
,0);this.J(this.Py,0);this.J(this.Nl,0);this.YB.S(A.aaL(A.fl.Ak));this.Sy.S(A.aaL(
A.fl.EN));this.YC.AQ=[this,this.AiP];this.YC.DD(A.aaL(C.ANI));this.YC.AUe(A.aaL(
C.ANJ));this.DU.Au([this,this.Bmk,this.Bob]);this.DU.A_2(this.AbC);this.DU.Asr(A.
aaL(A.fl.Ak));this.DU.Axj(A.aaL(A.fl.Ak));this.YV.AQ=[this,this.Ai3];this.YV.DD(
A.aaL(C.ANK));this.YV.AUe(A.aaL(C.ANL));this.Am9.Ax(A.aaL(C.AQQ));this.Py.Dl=[this
,this.BCV];this.Nl.AQ=[this,this.BCj];this.Nl.DD(A.aaL(A.ach.AjR));this.Nl.AUe(A.
aaL(A.ach.AjR));},_Done:function(){this.__proto__=A.Core.P;this.YB._Done();this.
Sy._Done();this.YC._Done();this.DU._Done();this.YV._Done();this.Am9._Done();this.
Av._Done();this.Py._Done();this.Nl._Done();this.AbC._Done();A.Core.P._Done.call(
this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.YB._ReInit();this.Sy.
_ReInit();this.YC._ReInit();this.DU._ReInit();this.YV._ReInit();this.Am9._ReInit(
);this.Av._ReInit();this.Py._ReInit();this.Nl._ReInit();this.AbC._ReInit();this.
YB.R(A.aaR(A.acf.Date));this.YB.S(A.aaL(A.fl.Ak));this.Sy.S(A.aaL(A.fl.EN));this.
DU.Asr(A.aaL(A.fl.Ak));this.DU.Axj(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.Dn)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.YB)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sy)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.YC)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DU)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.YV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Am9)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Av)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Py
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nl)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AbC)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::DateSelector"
};C.Awa={C$:null,Ax1:null,AOE:null,AQ:null,Bo:null,Dp:null,CU:null,Hy:null,YO:null
,AQp:0,Ud:0,AUX:0,AR:0xFFFFFFFF,A3m:false,LX:false,KU:false,QO:false,Aj:function(
Ae){var B;A.acn.AhV.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===
0x20);var GH=this.CU.Down&&this.CU.YY;if(!Hg)this.Hy.Ax(this.AOE);else if(GH){this.
Hy.Ax(this.Ax1);this.Hy.Cx(this.AUX);}else{this.Hy.Ax(this.C$);this.Hy.Cx(this.Ud
);}this.Hy.L(this.AR);this.LX=Hg;this.KU=Fz;this.QO=GH;},QN:function(G){this.An(
);A.pe(this.AQ,this);},Ajc:function(G){if(this.CU.Down)return;if(this.Dp.AcH)return;
this.An();if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);
},Bf6:function(G){this.An();},ABb:function(G){if(!this.CU.YY)return;if(this.CU.N2
)return;if((this.YO.V2<=0)||(this.CU.JC<this.YO.V2)){if(this.CU.JC>=this.Bo.V2)A.
pe(this.AQ,this);else this.Bo.Aq(true);}this.YO.Aq(false);},ABa:function(G){this.
YO.Aq(true);if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}},DD:function(E
){if(this.C$===E)return;this.C$=E;this.An();},AUe:function(E){if(this.Ax1===E)return;
this.Ax1=E;this.An();},A4k:function(G){if(!this.CU.YY)return;if(this.CU.N2)return;
if((this.AQp>=0)&&this.A3m){this.A3m=false;this.YO.Aq(true);A.pe(this.AQ,this);}
},A$c:function(E){if(this.AQp===E)return;this.AQp=E;this.YO.W0(E);},BBO:function(
G){this.A3m=true;},Cx:function(E){if(this.Ud===E)return;this.Ud=E;this.An();},AUd:
function(E){if(this.AUX===E)return;this.AUX=E;this.An();},L:function(E){if(this.
AR===E)return;this.AR=E;this.An();},_Init:function(aArg){A.acn.AhV._Init.call(this
,aArg);A.Core.Timer._Init.call(this.Bo={I:this},0);A.Core.BH._Init.call(this.Dp={
I:this},0);A.Core.Bn._Init.call(this.CU={I:this},0);A.acg.Ap._Init.call(this.Hy={
I:this},0);A.Core.Timer._Init.call(this.YO={I:this},0);this.__proto__=C.Awa;this.
H(Ou);this.Bo.Qe(0);this.Bo.W0(50);this.Dp.Filter=149;this.CU.A1(0x3F);this.CU.J8(
RF);this.CU.KH(Xt);this.CU.DE(Xu);this.CU.DO(Kc);this.CU.AfA=0xF;this.CU.AF4(100
);this.Hy.A1(0x3F);this.Hy.H(Ou);this.Hy.A6(0x12);this.YO.Qe(0);this.J(this.CU,0
);this.J(this.Hy,0);this.Bo.MT=[this,this.QN];this.Dp.BI=[this,this.Ajc];this.CU.
AFl=[this,this.Bf6];this.CU.AwE=[this,this.Bf6];this.CU.D3=[this,this.A4k];this.
CU.Ly=[this,this.ABb];this.CU.BI=[this,this.ABa];this.Hy.Ax(A.aaL(A.aci.T$));this.
C$=A.aaL(A.aci.T$);this.Ax1=A.aaL(A.aci.T$);this.AOE=A.aaL(A.aci.T$);this.YO.MT=[
this,this.BBO];},_Done:function(){this.__proto__=A.acn.AhV;this.Bo._Done();this.
Dp._Done();this.CU._Done();this.Hy._Done();this.YO._Done();A.acn.AhV._Done.call(
this);},_ReInit:function(){A.acn.AhV._ReInit.call(this);this.Bo._ReInit();this.Dp.
_ReInit();this.CU._ReInit();this.Hy._ReInit();this.YO._ReInit();},_Mark:function(
D){var B;A.acn.AhV._Mark.call(this,D);if((B=this.C$)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ax1)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AOE)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Bo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.CU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hy)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.YO)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::IconButton"};C.ANm={PX:null,V:null,AeL:null,_Init:function(aArg){
C.FG._Init.call(this,aArg);A.acg.AL._Init.call(this.PX={I:this},0);A.acg.Text._Init.
call(this.V={I:this},0);C.AeL._Init.call(this.AeL={I:this},0);this.__proto__=C.ANm;
this.H(Vg);this.PX.A1(0x1D);this.PX.H(Cg);this.PX.L(0xFFE6E6E6);this.V.A1(0x1D);
this.V.H(Xv);this.V.A6(0x11);this.V.R(A.aaR(A.acf.A6d));this.V.L(0xFF000000);this.
AeL.H(Aat);this.J(this.PX,0);this.J(this.V,0);this.J(this.AeL,0);this.V.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.FG;this.PX._Done();this.V._Done();
this.AeL._Done();C.FG._Done.call(this);},_ReInit:function(){C.FG._ReInit.call(this
);this.PX._ReInit();this.V._ReInit();this.AeL._ReInit();this.V.R(A.aaR(A.acf.A6d
));this.V.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.FG._Mark.call(this,D);if((
B=this.PX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AeL)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::AnimalsHeader"
};C.Ava={PX:null,V:null,Afb:null,Ae$:null,Bn:null,DM:Xw,AhK:false,Aj:function(Ae
){C.FG.Aj.call(this,Ae);if(this.AhK){this.Ae$.Y(true);this.Afb.Y(false);}else{this.
Ae$.Y(false);this.Afb.Y(true);}},BCH:function(G){if(this.AhK)A.pe(this.AkO,this);
else A.pe(this.AkP,this);this.AsA(!this.AhK);},T:function(E){if(this.DM===E)return;
this.DM=E;this.V.R(E);},AsA:function(E){if(this.AhK===E)return;this.AhK=E;this.An(
);},_Init:function(aArg){C.FG._Init.call(this,aArg);A.acg.AL._Init.call(this.PX={
I:this},0);A.acg.Text._Init.call(this.V={I:this},0);A.acg.Ap._Init.call(this.Afb={
I:this},0);A.acg.Ap._Init.call(this.Ae$={I:this},0);A.Core.Bn._Init.call(this.Bn={
I:this},0);this.__proto__=C.Ava;this.H(Cg);this.PX.A1(0x1D);this.PX.H(Cg);this.PX.
L(0xFFE6E6E6);this.V.A1(0x1D);this.V.H(Xx);this.V.A6(0x11);this.V.R(Xw);this.V.L(
0xFF000000);this.Afb.H(Ts);this.Afb.Y(false);this.Ae$.A1(0x3A);this.Ae$.H(Ts);this.
Bn.J8(Kc);this.Bn.KH(RG);this.Bn.DE(Tt);this.Bn.DO(M1);this.J(this.PX,0);this.J(
this.V,0);this.J(this.Afb,0);this.J(this.Ae$,0);this.J(this.Bn,0);this.V.S(A.aaL(
A.fl.Ag));this.Afb.Ax(A.aaL(C.ANp));this.Ae$.Ax(A.aaL(C.AjQ));this.Bn.Ly=[this,this.
BCH];},_Done:function(){this.__proto__=C.FG;this.PX._Done();this.V._Done();this.
Afb._Done();this.Ae$._Done();this.Bn._Done();C.FG._Done.call(this);},_ReInit:function(
){C.FG._ReInit.call(this);this.PX._ReInit();this.V._ReInit();this.Afb._ReInit();
this.Ae$._ReInit();this.Bn._ReInit();this.V.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.FG._Mark.call(this,D);if((B=this.PX)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.V)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Afb)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ae$)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Demonstrator::AccordionHeader"};C.Ba={AY:null,AQ:null,
CU:null,Hu:-1,ZJ:function(E){if(this.AY===E)return;this.AY=E;},Ci:function(Ad){A.
ab5("%s",Aau);},ZN:function(E){if(A.aa0(this.AQ,E))return;this.AQ=E;},ABb:function(
G){if(!this.CU.YY)return;if(this.CU.N2)return;A.pe(this.AQ,this);},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.Core.Bn._Init.call(this.CU={I:this},0);this.
__proto__=C.Ba;this.H(Cg);this.CU.A1(0x3F);this.CU.J8(M1);this.CU.KH(Tt);this.CU.
DE(RG);this.CU.DO(Kc);this.CU.AfA=0xF;this.CU.AF4(100);this.J(this.CU,0);this.CU.
Ly=[this,this.ABb];},_Done:function(){this.__proto__=A.Core.P;this.CU._Done();A.
Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.CU.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AY)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.CU)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ListItem"
};C.FG={AS8:null,AkP:null,AkO:null,BoB:function(E){if(A.aa0(this.AS8,E))return;this.
AS8=E;},A$n:function(E){if(A.aa0(this.AkP,E))return;this.AkP=E;},A$m:function(E){
if(A.aa0(this.AkO,E))return;this.AkO=E;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);this.__proto__=C.FG;this.H(Cg);},_Mark:function(D){var B;A.Core.P._Mark.
call(this,D);if((B=this.AS8)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AkP)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AkO)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);},_className:"Demonstrator::ListHeader"};C.AOn={Dl:null
,Abs:null,Xi:null,Xh:null,Xg:null,Nw:null,Nv:null,K5:null,LX:false,KU:false,BDx:
false,Aj:function(Ae){var B;A.acn.AhT.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);
var Fz=((Ae&0x20)===0x20);var Be6=(this.Xg.Z6||this.Xh.Z6)||this.Xi.Z6;if(Be6)this.
Abs.L(A.jb.Text);else this.Abs.L(A.jb.Bc);this.LX=Hg;this.KU=Fz;this.BDx=Be6;},AA7:
function(G){this.An();if((!this.Xg.Z6&&!this.Xh.Z6)&&!this.Xi.Z6){var Vx=this.AKW(
this.AFf(),this.Asi());var Adz=this.AFa();this.K5.JH(Vx);if(Adz>Vx)this.LB(Vx);A.
pe(this.Dl,this);}},A4G:function(G){this.An();},Bm2:function(G){var B;var Gk=this.
Nw.G8;var CB=(A.acg.Text.isPrototypeOf(B=this.Nw.Ck)?B:null);if(!CB)return;CB.R(
A.abl(Gk+1900,4,10));CB.S(A.aaL(A.fl.Ag));CB.L(A.jb.Text);CB.A6(0x12);CB.H(A.abK(
CB.M,[(B=this.Nw.M)[2]-B[0],this.Nw.GT]));},Bm1:function(G){var B;var Gk=this.Nv.
G8;var CB=(A.acg.Text.isPrototypeOf(B=this.Nv.Ck)?B:null);if(!CB)return;CB.R(A.abl(
Gk+1,2,10)+Tu);CB.S(A.aaL(A.fl.Ag));CB.L(A.jb.Text);CB.A6(0x12);CB.H(A.abK(CB.M,[(
B=this.Nv.M)[2]-B[0],this.Nv.GT]));},BmZ:function(G){var B;var Gk=this.K5.G8;var
CB=(A.acg.Text.isPrototypeOf(B=this.K5.Ck)?B:null);if(!CB)return;CB.R(A.abl(Gk+1
,2,10)+Tu);CB.S(A.aaL(A.fl.Ag));CB.L(A.jb.Text);CB.A6(0x12);CB.H(A.abK(CB.M,[(B=
this.K5.M)[2]-B[0],this.K5.GT]));},Asi:function(){return 1900+((((-this.Nw.Bs/this.
Nw.GT)|0)+2)%200);},Ak3:function(E){if(E<1900)E=1900;if(E>2100)E=2100;this.Nw.Gi(((
E-1900)-2)*-this.Nw.GT);var Vx=this.AKW(this.AFf(),E);this.K5.JH(Vx);if(this.AFa(
)>Vx)this.LB(Vx);},AFf:function(){return 1+((((-this.Nv.Bs/this.Nv.GT)|0)+2)%12);
},UO:function(E){if(E<1)E=1;if(E>12)E=12;this.Nv.Gi(((E-1)-2)*-this.Nv.GT);var Vx=
this.AKW(E,this.Asi());this.K5.JH(Vx);if(this.AFa()>Vx)this.LB(Vx);},AFa:function(
){return 1+((((-this.K5.Bs/this.K5.GT)|0)+2)%this.K5.A0);},LB:function(E){var Vx=
this.AKW(this.AFf(),this.Asi());if(E<1)E=1;if(E>Vx)E=Vx;this.K5.Gi(((E-2)-1)*-this.
K5.GT);},AKW:function(Af_,Adq){if(Af_===2){if(!(Adq%4)&&(!!(Adq%100)||!(Adq%400)
))return 29;else return 28;}else if((((Af_===4)||(Af_===6))||(Af_===9))||(Af_===
11))return 30;else return 31;},_Init:function(aArg){A.acn.AhT._Init.call(this,aArg
);A.acg.BY._Init.call(this.Abs={I:this},0);A.Core.If._Init.call(this.Xi={I:this}
,0);A.Core.If._Init.call(this.Xh={I:this},0);A.Core.If._Init.call(this.Xg={I:this
},0);A.Core.CO._Init.call(this.Nw={I:this},0);A.Core.CO._Init.call(this.Nv={I:this
},0);A.Core.CO._Init.call(this.K5={I:this},0);this.__proto__=C.AOn;this.H(Aav);this.
Abs.H(AfW);this.Abs.NC(3);this.Abs.L(0xFFE1E1E1);this.Abs.Y(true);this.Xi.H(Aaw);
this.Xi.AUr(Xy);this.Xi.ATY(0.2);this.Xh.H(Aax);this.Xh.AUr(Xy);this.Xh.ATY(0.2);
this.Xg.H(Qv);this.Xg.AUr(Xy);this.Xg.ATY(0.2);this.Nw.H(Aaw);this.Nw.ATW(true);
this.Nw.Gi(60);this.Nw.Afp(30);this.Nw.JH(200);this.Nv.H(Aax);this.Nv.ATW(true);
this.Nv.Gi(60);this.Nv.Afp(30);this.Nv.JH(12);this.K5.H(Qv);this.K5.ATW(true);this.
K5.Gi(60);this.K5.Afp(30);this.K5.JH(31);this.J(this.Abs,0);this.J(this.Xi,0);this.
J(this.Xh,0);this.J(this.Xg,0);this.J(this.Nw,0);this.J(this.Nv,0);this.J(this.K5
,0);this.Xi.ZE=[this,this.AA7];this.Xi.S7=[this,this.A4G];this.Xh.ZE=[this,this.
AA7];this.Xh.S7=[this,this.A4G];this.Xg.ZE=[this,this.AA7];this.Xg.S7=[this,this.
A4G];this.Nw.Ho=[this,this.Bm2];this.Nw.AxF(this.Xi);this.Nv.Ho=[this,this.Bm1];
this.Nv.AxF(this.Xh);this.K5.Ho=[this,this.BmZ];this.K5.AxF(this.Xg);},_Done:function(
){this.__proto__=A.acn.AhT;this.Abs._Done();this.Xi._Done();this.Xh._Done();this.
Xg._Done();this.Nw._Done();this.Nv._Done();this.K5._Done();A.acn.AhT._Done.call(
this);},_ReInit:function(){A.acn.AhT._ReInit.call(this);this.Abs._ReInit();this.
Xi._ReInit();this.Xh._ReInit();this.Xg._ReInit();this.Nw._ReInit();this.Nv._ReInit(
);this.K5._ReInit();},_Mark:function(D){var B;A.acn.AhT._Mark.call(this,D);if((B=
this.Dl)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Abs)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Xi)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Xh)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Xg)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nw
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nv)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.K5)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::DatePicker"
};C.AHW={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorWhiteTile.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AWP={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorWhiteTileSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.Ah4={_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.__proto__=
C.Ah4;this.H(E_);},_className:"Demonstrator::SelectionAreaContent"};C.ANf={Z:null
,VS:null,TZ:null,BC9:function(G){var B;this.TZ.H(A.abI(this.TZ.M,((B=this.M)[3]-
B[1])-((B=this.VS.M)[3]-B[1])));},_Init:function(aArg){C.Ah4._Init.call(this,aArg
);A.Core.Z._Init.call(this.Z={I:this},0);C.AMK._Init.call(this.VS={I:this},0);C.
AWy._Init.call(this.TZ={I:this},0);this.__proto__=C.ANf;this.Z.A1(0x3F);this.Z.H(
E_);this.Z.J6(1);this.VS.H(Aif);this.VS.Af(true);this.VS.AsA(false);this.TZ.A1(0x3
);this.TZ.H(KN);this.TZ.Af(true);this.TZ.Oh(C.AM_);this.TZ.Bov(C.ANm);this.J(this.
Z,0);this.J(this.VS,0);this.J(this.TZ,0);this.Bb(this.TZ);this.Z.Eq=[this,this.BC9
];this.TZ.ZJ(A._GetAutoObject(A.aco.AqV));},_Done:function(){this.__proto__=C.Ah4;
this.Z._Done();this.VS._Done();this.TZ._Done();C.Ah4._Done.call(this);},_ReInit:
function(){C.Ah4._ReInit.call(this);this.Z._ReInit();this.VS._ReInit();this.TZ._ReInit(
);},_Mark:function(D){var B;C.Ah4._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.VS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TZ)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Demonstrator::AnimalSelectionActions"};C.VS={
_Init:function(aArg){C.Ava._Init.call(this,aArg);this.__proto__=C.VS;this.T(A.aaR(
A.acf.A69));},_ReInit:function(){C.Ava._ReInit.call(this);this.T(A.aaR(A.acf.A69
));},_className:"Demonstrator::ActionsHeader"};C.AMK={Background:null,X6:null,Z:
null,AcU:null,ZZ:null,ZY:null,AcT:null,Aky:null,Akz:null,AkA:null,AkB:null,AkC:null
,AhK:false,Init:function(aArg){var B;A.zX([this,this.ALk],[B=A._GetAutoObject(A.
aco.GP),B.AFh,B.AsI],0);A.pe([this,this.ALk],this);},AkP:function(G){this.AsA(true
);},AkO:function(G){this.AsA(false);},AsA:function(E){if(this.AhK===E)return;this.
AhK=E;this.X6.AsA(E);A.pe([this,this.Bgv],this);},ALk:function(G){var BDf=A._GetAutoObject(
A.aco.GP).AfE===2;A._GetAutoObject(A.Device.Helper).JI(this.ZY,BDf);},Bgv:function(
G){var B;if(this.AhK)this.H(A.abI(this.M,(B=this.X6.M)[3]-B[1]));else this.H(A.abI(
this.M,((B=this.X6.M)[3]-B[1])+((B=this.Z.De(0x401))[3]-B[1])));},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this
},0);C.VS._Init.call(this.X6={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);
C.AcU._Init.call(this.AcU={I:this},0);C.ZZ._Init.call(this.ZZ={I:this},0);C.ZY._Init.
call(this.ZY={I:this},0);C.AcT._Init.call(this.AcT={I:this},0);A.acg.C_._Init.call(
this.Aky={I:this},0);A.acg.C_._Init.call(this.Akz={I:this},0);A.acg.C_._Init.call(
this.AkA={I:this},0);A.acg.C_._Init.call(this.AkB={I:this},0);A.acg.C_._Init.call(
this.AkC={I:this},0);this.__proto__=C.AMK;var B;this.H(Ac_);this.Background.A1(0x3F
);this.Background.H(Ac_);this.X6.A1(0x1D);this.X6.H(Cg);this.Z.H(LM);this.Z.J6(1
);this.AcU.H(Aig);this.AcU.Af(true);this.ZZ.H(AoH);this.ZZ.Af(true);this.ZY.H(NH
);this.ZY.Af(true);this.AcT.H(Xz);this.AcT.Af(true);this.Aky.DE(Tt);this.Aky.DO(
M1);this.Aky.L(A.jb.Bc);this.Akz.DE(AoI);this.Akz.DO(Aay);this.Akz.L(A.jb.Bc);this.
AkA.DE(AfX);this.AkA.DO(Ac$);this.AkA.L(A.jb.Bc);this.AkB.DE(Tv);this.AkB.DO(AoJ
);this.AkB.L(A.jb.Bc);this.AkC.DE(AoK);this.AkC.DO(AoL);this.AkC.L(A.jb.Bc);this.
J(this.Background,0);this.J(this.X6,0);this.J(this.Z,0);this.J(this.AcU,0);this.
J(this.ZZ,0);this.J(this.ZY,0);this.J(this.AcT,0);this.J(this.Aky,0);this.J(this.
Akz,0);this.J(this.AkA,0);this.J(this.AkB,0);this.J(this.AkC,0);this.X6.A$n([this
,this.AkP]);this.X6.A$m([this,this.AkO]);this.Z.Eq=[this,this.Bgv];this.ZZ.BoQ([
B=A._GetAutoObject(A.aco.GP),B.AFh,B.AsI]);this.Init(aArg);},_Done:function(){this.
__proto__=A.Core.P;this.Background._Done();this.X6._Done();this.Z._Done();this.AcU.
_Done();this.ZZ._Done();this.ZY._Done();this.AcT._Done();this.Aky._Done();this.Akz.
_Done();this.AkA._Done();this.AkB._Done();this.AkC._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.
X6._ReInit();this.Z._ReInit();this.AcU._ReInit();this.ZZ._ReInit();this.ZY._ReInit(
);this.AcT._ReInit();this.Aky._ReInit();this.Akz._ReInit();this.AkA._ReInit();this.
AkB._ReInit();this.AkC._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this
,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X6)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcU
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ZZ)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.ZY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcT)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Aky)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Akz)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.AkA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AkB)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AkC)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::ActionsMenu"};C.JA={YS:null,Ahw:null,Bn:null,C_:null,Agx:function(
G){},A1C:function(s){this.Agx(s);},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.Ap._Init.call(this.YS={I:this},0);A.acg.Ap._Init.call(this.Ahw={I:this
},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acg.C_._Init.call(this.C_={I:this
},0);this.__proto__=C.JA;this.H(Cg);this.YS.H(AoM);this.YS.L(A.jb.Text);this.Ahw.
H(AfY);this.Ahw.L(A.jb.Text);this.Ahw.Cx(0);this.Bn.J8(Kc);this.Bn.KH(Ot);this.Bn.
DE(Qu);this.Bn.DO(M1);this.C_.DE(Qu);this.C_.DO(Ot);this.C_.L(A.jb.Bc);this.J(this.
YS,0);this.J(this.Ahw,0);this.J(this.Bn,0);this.J(this.C_,0);this.YS.Ax(A.aaL(A.
aci.T$));this.Ahw.Ax(A.aaL(A.aci.AUN));this.Bn.BI=[this,this.A1C];},_Done:function(
){this.__proto__=A.Core.P;this.YS._Done();this.Ahw._Done();this.Bn._Done();this.
C_._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(
this);this.YS._ReInit();this.Ahw._ReInit();this.Bn._ReInit();this.C_._ReInit();}
,_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.YS)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Ahw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.C_)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::ActionsItem"};C.ZZ={AfF:null,DU:null,YR:null,BY:null,Nr:null,Ah0:
null,AOh:0,Init:function(aArg){A.pe([this,this.Hh],this);},Agx:function(G){var IK=
A.ab0(this.YR.String,0,10);var Ip=false;switch(A._GetAutoObject(A.aco.GP).AfE){case
2:if(A._GetAutoObject(A.acq.Xa).ACv)Ip=A._GetAutoObject(A.aco.GP).BDu(IK);break;
case 0:case 1:Ip=A._GetAutoObject(A.aco.GP).Bhv(IK);break;default:A.ab5("%s%e",Aly
,A._GetAutoObject(A.aco.GP).AfE);}if(Ip){IK=IK+1;this.YR.R(IK.toFixed());}},BCN:
function(G){var AJ0=null;var AK$=0;switch(A._GetAutoObject(A.aco.GP).AfE){case 2:{
AJ0=A.aaL(A.ach.ArK);AK$=276;}break;case 0:{AJ0=A.aaL(A.ach.Aki);AK$=900;}break;
case 1:{AJ0=A.aaL(C.Ays);AK$=276;}break;default:A.ab5("%s%e",Aly,A._GetAutoObject(
A.aco.GP).AfE);}this.YR.R(((AK$*1000000000000)+(A.abY(this.YR.String,0,10)%1000000000000
)).toFixed());this.YS.Ax(AJ0);},Hh:function(G){var F;if(!!this.AfF)this.ATS((F=this.
AfF,F[1].call(F[0])));A.pe([this,this.BCN],this);A.we(this,0);},BoQ:function(E){
if(A.aaZ(this.AfF,E))return;if(!!this.AfF)A.z$([this,this.Hh],this.AfF,0);this.AfF=
E;if(!!E)A.zX([this,this.Hh],this.AfF,0);if(!!E)A.pe([this,this.Hh],this);},ATS:
function(E){var F;if(this.AOh===E)return;this.AOh=E;if(!!this.AfF)(F=this.AfF,F[
2].call(F[0],E));A.abo([this,this.A9G,this.ATS],0);},A9G:function(){return this.
AOh;},_Init:function(aArg){C.JA._Init.call(this,aArg);A.acr.DU._Init.call(this.DU={
I:this},0);C.AkK._Init.call(this.YR={I:this},0);A.acg.BY._Init.call(this.BY={I:this
},0);A.acg.Ap._Init.call(this.Nr={I:this},0);C.Ah0._Init.call(this.Ah0={I:this},
0);this.__proto__=C.ZZ;this.DU.H(AoN);this.DU.Asz(120);this.DU.GT=30;this.DU.ATQ(
A.jb.RA);this.DU.A_P(A.jb.CW);this.DU.A_U(A.jb.CW);this.DU.ATR(A.jb.RA);this.DU.
A_V(A.jb.Text);this.DU.A_Q(A.jb.AW);this.DU.A_W(A.jb.Bm);this.DU.A_T(A.jb.AW);this.
DU.A_S(A.jb.RA);this.Bn.J8(Aih);this.Bn.DO(NI);this.YR.H(Pq);this.YR.R(AoO);this.
YR.L(A.jb.Text);this.BY.H(RH);this.BY.NC(2);this.BY.L(A.jb.Text);this.Nr.H(Alz);
this.Nr.L(A.jb.Text);this.Nr.A6(0xC);this.Nr.Cx(3);this.J(this.DU,-2);this.J(this.
YR,-1);this.J(this.BY,0);this.J(this.Nr,0);this.DU.Au([this,this.A9G,this.ATS]);
this.DU.A_2(this.Ah0);this.DU.Asr(A.aaL(A.fl.Bi));this.DU.Axj(A.aaL(A.fl.Bi));this.
Nr.Ax(A.aaL(A.ach.AjR));this.Init(aArg);},_Done:function(){this.__proto__=C.JA;this.
DU._Done();this.YR._Done();this.BY._Done();this.Nr._Done();this.Ah0._Done();C.JA.
_Done.call(this);},_ReInit:function(){C.JA._ReInit.call(this);this.DU._ReInit();
this.YR._ReInit();this.BY._ReInit();this.Nr._ReInit();this.Ah0._ReInit();this.DU.
Asr(A.aaL(A.fl.Bi));this.DU.Axj(A.aaL(A.fl.Bi));},_Mark:function(D){var B;C.JA._Mark.
call(this,D);if((B=this.AfF)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
DU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YR)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.BY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nr)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ah0)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ScanIdAction"
};C.AcU={U5:null,Pc:null,A5t:0,Init:function(aArg){var B;A.zX([this,this.BCp],[B=
A._GetAutoObject(A.aco.GP),B.ATw,B.AUk],0);A.zX([this,this.ABe],[B=A._GetAutoObject(
A.Device.Device),B.Asg,B.AtV],0);A.pe([this,this.ABe],this);},Aj:function(Ae){C.
JA.Aj.call(this,Ae);this.Pc.Y(!A._GetAutoObject(A.aco.GP).Ax2);},Agx:function(G){
var B;A._GetAutoObject(A.aco.GP).Bf9(this);},ABe:function(G){if(A._GetAutoObject(
A.Device.Device).TemperatureUnit!==this.A5t){switch(A._GetAutoObject(A.Device.Device
).TemperatureUnit){case 0:this.Pc.R(A.abk(A._GetAutoObject(A.aco.GP).Xe/100,0,1)
);break;case 1:{var Au1=A._GetAutoObject(A.Device.Converter).AV6(A._GetAutoObject(
A.aco.GP).Xe/100,0,A._GetAutoObject(A.Device.Device).TemperatureUnit);this.Pc.R(
A.abk(Au1,0,1));}break;default:A.ab5("%s%e",AoP,A._GetAutoObject(A.Device.Device
).TemperatureUnit);}this.A5t=A._GetAutoObject(A.Device.Device).TemperatureUnit;}
},BB_:function(G){var B;var AgO=A.abX(this.Pc.String,0);AgO=A._GetAutoObject(A.Device.
Converter).AV6(AgO,A._GetAutoObject(A.Device.Device).TemperatureUnit,0);AgO*=100;
A._GetAutoObject(A.aco.GP).AGm(Math.round(AgO)|0);},BCp:function(G){this.An();},
_Init:function(aArg){C.JA._Init.call(this,aArg);A.acs.U5._Init.call(this.U5={I:this
},0);C.Pc._Init.call(this.Pc={I:this},0);this.__proto__=C.AcU;var B;this.U5.H(AoQ
);this.U5.A$g(A.aaR(A.acf.A6k));this.Pc.H(AfZ);this.Pc.R(AoR);this.Pc.L(A.jb.Text
);this.Pc.Bnp(true);this.A5t=A._GetAutoObject(A.Device.Device).TemperatureUnit;this.
J(this.U5,0);this.J(this.Pc,0);this.YS.Ax(A.aaL(A.ach.Ahr));this.U5.Au([B=A._GetAutoObject(
A.aco.GP),B.ATw,B.AUk]);this.U5.OnSetAppearance(A._GetAutoObject(A.acx.Avv));this.
Pc.Dl=[this,this.BB_];this.Init(aArg);},_Done:function(){this.__proto__=C.JA;this.
U5._Done();this.Pc._Done();C.JA._Done.call(this);},_ReInit:function(){C.JA._ReInit.
call(this);this.U5._ReInit();this.Pc._ReInit();this.U5.A$g(A.aaR(A.acf.A6k));},_Mark:
function(D){var B;C.JA._Mark.call(this,D);if((B=this.U5)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Pc)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::TemperatureAction"
};C.ArU={Q:null,BY:null,Bn:null,Ag8:null,Any:null,Anx:null,ArZ:null,Text:null,Hr:
null,Ap:null,C0:null,ArY:null,Ar0:null,ApU:false,Bl:function(aSize){this.Hr.H(A.
abK(this.Hr.M,aSize));this.BY.Ax9(1);this.BY.JD(0,40);this.BY.Fp(0,aSize[0]-20,20
,12.5,12.5,-90,90,10);this.BY.Fp(0,20,20,12.5,12.5,90,270,10);this.BY.V_(0);},Aj:
function(Ae){var B;var F;A.Core.P.Aj.call(this,Ae);var IM=((Ae&0x40)===0x40);if(
IM){if(!!this.Q)this.Text.R((F=this.Q,F[1].call(F[0])));this.Ag8.Aq(true);this.Ap.
Y(false);}else{if(!!this.Q)this.Text.R((F=this.Q,F[1].call(F[0])));this.Ag8.Aq(false
);this.C0.Y(false);this.Ap.Y(true);}this.ApU=IM;},Agx:function(G){var B;if(!((this.
U&0x80)===0x80))this.Iu().ANy(this);},A9l:function(G){},Bb0:function(s){this.A9l(
s);},Bly:function(G){var B;var F;if(!this.Q||!(F=this.Q,F[1].call(F[0])).length)
this.C0.H(A.abM(this.C0.M,A.aaI(this.Text.M)[0]));else{this.C0.H(A.abM(this.C0.M
,this.Text.APx(0)[2]+2));this.C0.H(A.abO(this.C0.M,this.Text.APx(0)[1]));this.C0.
H(A.abI(this.C0.M,(B=this.Text.APx(0))[3]-B[1]));}this.Ap.H(A.abM(this.Ap.M,this.
Text.M[0]-((B=this.Ap.M)[2]-B[0])));},A9j:function(G){},BbZ:function(s){this.A9j(
s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.Hh],this.
Q,0);this.Q=E;if(!!E)A.zX([this,this.Hh],E,0);if(!!E)A.pe([this,this.Hh],this);}
,Hh:function(G){this.An();},Bm4:function(G){var B;if(((this.U&0x80)===0x80))this.
Iu().ADg(this);},Bge:function(G){},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.Graphics.HB._Init.call(this.BY={I:this},0);A.Core.Bn._Init.call(this.Bn={
I:this},0);A.acl.T6._Init.call(this.Ag8={I:this},0);A.Core.BH._Init.call(this.Any={
I:this},0);A.Core.BH._Init.call(this.Anx={I:this},0);A.Core.BH._Init.call(this.ArZ={
I:this},0);A.acg.Text._Init.call(this.Text={I:this},0);A.acg.Hr._Init.call(this.
Hr={I:this},0);A.acg.Ap._Init.call(this.Ap={I:this},0);A.acg.AL._Init.call(this.
C0={I:this},0);A.Core.BH._Init.call(this.ArY={I:this},0);A.Core.BH._Init.call(this.
Ar0={I:this},0);this.__proto__=C.ArU;var B;this.H(Aaz);this.Bn.A1(0x3F);this.Bn.
J8(Kc);this.Bn.KH(Af0);this.Bn.DE(HC);this.Bn.DO(RF);this.Ag8.Fu(530);this.Ag8.UM(
530);this.Any.Filter=143;this.Anx.Filter=45;this.ArZ.Filter=1;this.Text.A1(0x3F);
this.Text.H(Aaz);this.Text.Jk(true);this.Text.A6(0x12);this.Text.L(0xFFB3B3B3);this.
Hr.H(Aaz);this.Hr.L(0xFFB3B3B3);this.Hr.NC(1);this.Ap.H(Af1);this.C0.H(AlA);this.
C0.L(0xFFB3B3B3);this.C0.Y(false);this.ArY.Filter=138;this.Ar0.Filter=137;this.J(
this.Bn,0);this.J(this.Text,0);this.J(this.Hr,0);this.J(this.Ap,0);this.J(this.C0
,0);this.Bn.Ly=[this,this.Agx];this.Ag8.Q=[B=this.C0,B.Ft,B.Y];this.Any.BI=[this
,this.Bb0];this.Any.D3=[this,this.Bb0];this.Anx.BI=[this,this.BbZ];this.Anx.D3=[
this,this.BbZ];this.ArZ.BI=[this,this.Bm4];this.Text.Rn([this,this.Bly]);this.Text.
S(A.aaL(A.fl.Ak));this.Hr.ZO(this.BY);this.Ap.Ax(null);this.ArY.BI=[this,this.Bge
];this.Ar0.BI=[this,this.Bge];},_Done:function(){this.__proto__=A.Core.P;this.BY.
_Done();this.Bn._Done();this.Ag8._Done();this.Any._Done();this.Anx._Done();this.
ArZ._Done();this.Text._Done();this.Hr._Done();this.Ap._Done();this.C0._Done();this.
ArY._Done();this.Ar0._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.
P._ReInit.call(this);this.BY._ReInit();this.Bn._ReInit();this.Ag8._ReInit();this.
Any._ReInit();this.Anx._ReInit();this.ArZ._ReInit();this.Text._ReInit();this.Hr.
_ReInit();this.Ap._ReInit();this.C0._ReInit();this.ArY._ReInit();this.Ar0._ReInit(
);this.Text.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.P._Mark.call(this
,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.BY)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ag8)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Any)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Anx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ArZ)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hr)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
C0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ArY)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Ar0)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::InputView"
};C.AeL={Background:null,YH:null,_Init:function(aArg){A.Core.P._Init.call(this,aArg
);A.acg.AL._Init.call(this.Background={I:this},0);C.YH._Init.call(this.YH={I:this
},0);this.__proto__=C.AeL;var B;this.H(RI);this.Background.H(RI);this.YH.A1(0x1D
);this.YH.H(Aii);this.J(this.Background,0);this.J(this.YH,0);this.YH.Au([B=A._GetAutoObject(
A.aco.Ag$),B.A_b,B.AGh]);},_Done:function(){this.__proto__=A.Core.P;this.Background.
_Done();this.YH._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P.
_ReInit.call(this);this.Background._ReInit();this.YH._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.YH)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::FilterRow"
};C.Pc={Init:function(aArg){var B;A.zX([this,this.ABe],[B=A._GetAutoObject(A.Device.
Device),B.Asg,B.AtV],0);A.pe([this,this.ABe],this);},Aj:function(Ae){var B;C.AkK.
Aj.call(this,Ae);var IM=((this.U&0x40)===0x40);if(!IM&&(this.String.length>0))this.
Text.R(((this.String+Aij)+A._GetAutoObject(A.acj.Temperature).Amc())+String.fromCharCode(
0x0A));else this.Text.R(this.String+String.fromCharCode(0x0A));if(this.D9>this.String.
length)this.D9=this.String.length;},ABe:function(G){this.An();},_Init:function(aArg
){C.AkK._Init.call(this,aArg);this.__proto__=C.Pc;this.Init(aArg);},_className:"Demonstrator::TemperatureInputView"
};C.AkK={B_:null,Dl:null,I7:null,Cs:null,Am6:null,SA:null,HK:null,Bn:null,Text:null
,C0:null,Arb:null,AsU:null,BY:null,Hr:null,Asc:null,ArG:null,Aro:null,String:A.jV
,D9:0,AR:0xFFB3B3B3,Awu:15,AOp:false,LQ:false,Bl:function(aSize){this.Hr.H(A.abK(
this.Hr.M,aSize));this.BY.Ax9(1);this.BY.JD(0,40);this.BY.Fp(0,aSize[0]-20,20,12.5
,12.5,-90,90,10);this.BY.Fp(0,20,20,12.5,12.5,90,270,10);this.BY.V_(0);},Aj:function(
Ae){var B;A.acn.Jo.Aj.call(this,Ae);if(((Ae&0x40)===0x40))this.I7.Aq(true);else{
this.I7.Aq(false);this.C0.Y(false);}},A5E:function(G){var B;var Bf=this.Text.M;var
NR=0;var NS=0;if(this.C0.Ev[0]<Bf[0])NR=Bf[0]-this.C0.Ev[0];if(this.C0.Ev[0]>Bf[
2])NR=Bf[2]-this.C0.Ev[0];if(this.C0.Ev[1]<Bf[1])NS=Bf[1]-this.C0.Ev[1];if(this.
C0.EG[1]>Bf[3])NS=Bf[3]-this.C0.EG[1];if(!!NR||!!NS)this.Text.Gi(A.abf(this.Text.
Bs,[NR,NS]));NR=this.Text.Bs[0];NS=this.Text.Bs[1];var C8=[(B=this.Text.De())[2]-
B[0],B[3]-B[1]];if(C8[0]<=((B=this.Text.M)[2]-B[0]))NR=0;if(C8[1]<=((B=this.Text.
M)[3]-B[1]))NS=0;this.Text.Gi([NR,NS]);},AmO:function(G){if(!this.B_)return;var A45=
this.Text.AHp(this.D9);var pos=this.Text.AfB(A45);this.C0.DO(A.abe(pos,[0,this.B_.
Ascent]));this.C0.DE(A.abf(pos,[0,this.B_.Descent]));if(this.I7.Bw){this.I7.Aq(false
);this.I7.Aq(true);}if(this.LQ){A.pe([this,this.A5E],this);this.LQ=false;}},ABa:
function(G){if(!this.A75(0x80))this.Iu().ANy(this);var EL=this.Text.AUR(this.Bn.
H7);var VC=this.Text.Aoh(EL);if(VC!==this.D9){this.D9=VC;A.pe([this,this.AmO],this
);this.LQ=true;}},AA4:function(G){if(!this.B_)return;var EL=this.Text.AHp(this.D9
);if(this.Cs.CR===6){EL=[EL[0]-1,EL[1]];if(this.Text.Aoh(EL)===this.D9){EL=[EL[0
],EL[1]-1];EL=[this.Text.ADF(EL[1]).length,EL[1]];}}if(this.Cs.CR===7){EL=[EL[0]+
1,EL[1]];if(this.Text.Aoh(EL)===this.D9){EL=[EL[0],EL[1]+1];EL=[0,EL[1]];}}var VC=
this.Text.Aoh(EL);if(VC!==this.D9){this.D9=VC;A.pe([this,this.AmO],this);this.LQ=
true;}},Bf0:function(G){if(!this.D9)return;this.R(A.ab1(this.String,this.D9-1,1)
);this.D9=this.D9-1;this.LQ=true;A.pe(this.Dl,this);},AA5:function(G){if(this.D9>=
this.String.length)return;this.R(A.ab1(this.String,this.D9,1));this.LQ=true;A.pe(
this.Dl,this);},Bf5:function(G){if(this.String.length>=this.Awu)return;var BAm=this.
HK.Dz;var AuZ=String.fromCharCode(BAm);this.R(A.abU(this.String,AuZ,this.D9));this.
D9=this.D9+AuZ.length;this.LQ=true;A.pe(this.Dl,this);},R:function(E){if(this.String===
E)return;this.String=E;if(this.D9>(E.length+1))this.D9=E.length;this.Text.R(E+String.
fromCharCode(0x0A));this.LQ=true;this.Text.Gi(Kc);},L:function(E){if(this.AR===E
)return;this.AR=E;this.Text.L(E);this.C0.L(E);this.Hr.L(E);},S:function(E){if(this.
B_===E)return;this.B_=E;this.Text.S(E);this.LQ=true;this.Text.Gi(Kc);},Bgf:function(
G){if(this.AOp===false)return;if(this.String.indexOf(String.fromCharCode(0x2E),0
)>=0)return;if(this.String.length>=this.Awu)return;this.R(A.abU(this.String,Tu,this.
D9));this.D9=this.D9+1;this.LQ=true;A.pe(this.Dl,this);},BcM:function(s){this.Bgf(
s);},Bnp:function(E){if(this.AOp===E)return;this.AOp=E;if(E===false){var BgY=this.
String.indexOf(String.fromCharCode(0x2E),0);if(BgY>=0)this.R(A.abV(this.String,BgY
));}this.LQ=true;this.Text.Gi(Kc);},Bou:function(E){if(this.Awu===E)return;this.
Awu=E;this.R(A.abV(this.String,E));this.LQ=true;this.Text.Gi(Kc);},BCg:function(
G){if(this.A75(0x80)){this.Iu().ADg(this);this.Ct(0x10,0x0);}this.An();},BB6:function(
G){var VC=this.String.length;if(VC!==this.D9){this.D9=VC;A.pe([this,this.AmO],this
);this.LQ=true;}},BB9:function(G){if(!!this.D9){this.D9=0;A.pe([this,this.AmO],this
);this.LQ=true;}},_Init:function(aArg){A.acn.Jo._Init.call(this,aArg);A.acl.T6._Init.
call(this.I7={I:this},0);A.Core.BH._Init.call(this.Cs={I:this},0);A.Core.BH._Init.
call(this.Am6={I:this},0);A.Core.BH._Init.call(this.SA={I:this},0);A.Core.BH._Init.
call(this.HK={I:this},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acg.Text._Init.
call(this.Text={I:this},0);A.acg.C_._Init.call(this.C0={I:this},0);A.Core.BH._Init.
call(this.Arb={I:this},0);A.Core.BH._Init.call(this.AsU={I:this},0);A.Graphics.HB.
_Init.call(this.BY={I:this},0);A.acg.Hr._Init.call(this.Hr={I:this},0);A.Core.BH.
_Init.call(this.Asc={I:this},0);A.Core.BH._Init.call(this.ArG={I:this},0);A.Core.
BH._Init.call(this.Aro={I:this},0);this.__proto__=C.AkK;var B;this.H(Aaz);this.I7.
B5=false;this.I7.Cy=true;this.I7.Fu(500);this.I7.UM(500);this.Cs.Filter=147;this.
Am6.Filter=45;this.SA.Filter=44;this.HK.Filter=143;this.Bn.A1(0x3F);this.Bn.J8(RF
);this.Bn.KH(HC);this.Bn.DE(Af0);this.Bn.DO(Kc);this.Bn.AF4(3);this.Text.A1(0x3F
);this.Text.H(Aaz);this.Text.LC(false);this.Text.A6(0x12);this.Text.R(A.jV);this.
Text.L(0xFFB3B3B3);this.C0.DE(AlB);this.C0.DO(Aik);this.C0.A$T(2);this.C0.A$S(2);
this.C0.L(0xFFB3B3B3);this.C0.Y(false);this.Arb.Filter=138;this.AsU.Filter=137;this.
Hr.H(Aaz);this.Hr.L(0xFFB3B3B3);this.Hr.NC(1);this.Asc.Filter=1;this.ArG.Filter=
41;this.Aro.Filter=42;this.J(this.Bn,0);this.J(this.Text,0);this.J(this.C0,0);this.
J(this.Hr,0);this.I7.Q=[B=this.C0,B.Ft,B.Y];this.Cs.BI=[this,this.AA4];this.Cs.D3=[
this,this.AA4];this.Am6.BI=[this,this.Bf0];this.Am6.D3=[this,this.Bf0];this.SA.BI=[
this,this.AA5];this.SA.D3=[this,this.AA5];this.HK.BI=[this,this.Bf5];this.HK.D3=[
this,this.Bf5];this.Bn.BI=[this,this.ABa];this.Text.Rn([this,this.AmO]);this.Text.
S(A.aaL(A.fl.Ak));this.B_=A.aaL(A.fl.Ak);this.Arb.BI=[this,this.BcM];this.AsU.BI=[
this,this.BcM];this.Hr.ZO(this.BY);this.Asc.BI=[this,this.BCg];this.ArG.BI=[this
,this.BB9];this.Aro.BI=[this,this.BB6];},_Done:function(){this.__proto__=A.acn.Jo;
this.I7._Done();this.Cs._Done();this.Am6._Done();this.SA._Done();this.HK._Done();
this.Bn._Done();this.Text._Done();this.C0._Done();this.Arb._Done();this.AsU._Done(
);this.BY._Done();this.Hr._Done();this.Asc._Done();this.ArG._Done();this.Aro._Done(
);A.acn.Jo._Done.call(this);},_ReInit:function(){A.acn.Jo._ReInit.call(this);this.
I7._ReInit();this.Cs._ReInit();this.Am6._ReInit();this.SA._ReInit();this.HK._ReInit(
);this.Bn._ReInit();this.Text._ReInit();this.C0._ReInit();this.Arb._ReInit();this.
AsU._ReInit();this.BY._ReInit();this.Hr._ReInit();this.Asc._ReInit();this.ArG._ReInit(
);this.Aro._ReInit();this.Text.S(A.aaL(A.fl.Ak));this.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;A.acn.Jo._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Dl)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Am6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.SA)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.HK)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.C0)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Arb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
AsU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Hr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Asc)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.ArG)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aro)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Demonstrator::NumberInput"};C.AcT={LabelDataSync:
null,Agx:function(G){var B;A.pe([B=A._GetAutoObject(A.acq.Xa),B.BDF],this);},_Init:
function(aArg){C.JA._Init.call(this,aArg);A.kR.CG._Init.call(this.LabelDataSync={
I:this},0);this.__proto__=C.AcT;this.LabelDataSync.H(AlC);this.LabelDataSync.R(A.
aaR(A.acf.A6Y));this.LabelDataSync.L(A.jb.Text);this.J(this.LabelDataSync,0);this.
YS.Ax(A.aaL(C.AVX));this.LabelDataSync.S(A.aaL(A.fl.Ag));this.LabelDataSync.AZ(A.
aaL(A.fl.Ak));},_Done:function(){this.__proto__=C.JA;this.LabelDataSync._Done();
C.JA._Done.call(this);},_ReInit:function(){C.JA._ReInit.call(this);this.LabelDataSync.
_ReInit();this.LabelDataSync.R(A.aaR(A.acf.A6Y));this.LabelDataSync.S(A.aaL(A.fl.
Ag));this.LabelDataSync.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.JA._Mark.
call(this,D);if((B=this.LabelDataSync)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::SyncAction"};C.AVX={_class:function(){return A.aci.Al;},0:{FileName:
"./res_index/DemonstratorSyncIcon.png",Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:
1,FrameSize:[50,60],FrameDelay:0,_this:null}};C.AbC={TimespanDaysToString:null,Av3:
function(aIndex){if(this.Arz()>aIndex)return this.TimespanDaysToString.BU(aIndex
);A.ab5("%s",Af2);return A.jV;},Arz:function(){return 4;},C9:function(aIndex){var
Ajy=0;switch(aIndex){case 0:Ajy=0;break;case 1:Ajy=1;break;case 2:Ajy=2;break;case
3:Ajy=3;break;default:throw new Error(AoS+aIndex.toFixed());}return Ajy;},_Init:
function(aArg){A.acr.V$._Init.call(this,aArg);A.Device.TimespanDaysToString._Init.
call(this.TimespanDaysToString={I:this},0);this.__proto__=C.AbC;},_Done:function(
){this.__proto__=A.acr.V$;this.TimespanDaysToString._Done();A.acr.V$._Done.call(
this);},_ReInit:function(){A.acr.V$._ReInit.call(this);this.TimespanDaysToString.
_ReInit();},_Mark:function(D){var B;A.acr.V$._Mark.call(this,D);if((B=this.TimespanDaysToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::DatePickerUnitDD"};C.
BHu={GO:0,AWE:1,Hm:2,Year:3};C.ADd={_class:function(){return A.aci.Al;},0:{FileName:
"./res_index/DemonstratorEarTagIcon.png",Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:
2,FrameSize:[37,37],FrameDelay:0,_this:null}};C.Ays={_class:function(){return A.
aci.Al;},0:{FileName:"./res_index/DemonstratorTransponderEarTagIcon.png",Format:
A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[37,37],FrameDelay:0,_this:null}};
C.ZY={AeA:null,Init:function(aArg){var Av=A._NewObject(A.Core.Bp,0);Av.Initialize(
A._GetAutoObject(A.Device.Helper).Dq());var A2L=Av.Format(IC);this.AeA.R(A2L);},
Agx:function(G){var B;var JO=this.AeA.String;var O;O=JO.indexOf(String.fromCharCode(
0x2E),0);while(O>=0){JO=A.ab1(JO,O,1);O=JO.indexOf(String.fromCharCode(0x2E),O);
}JO=JO+AoT;JO=JO+A._GetAutoObject(A.acj.T4).ADA(JO).toFixed();var A2L=A._GetAutoObject(
A.Device.Ak6).BgM(JO);A._GetAutoObject(A.aco.GP).BDv(((B=(A2L|0))<0)?B+0x100000000:
B);},_Init:function(aArg){C.JA._Init.call(this,aArg);C.AOm._Init.call(this.AeA={
I:this},0);this.__proto__=C.ZY;this.AeA.H(Pq);this.AeA.L(A.jb.Text);this.AeA.Bou(
10);this.J(this.AeA,-1);this.YS.Ax(A.aaL(A.ach.ArK));this.Init(aArg);},_Done:function(
){this.__proto__=C.JA;this.AeA._Done();C.JA._Done.call(this);},_ReInit:function(
){C.JA._ReInit.call(this);this.AeA._ReInit();},_Mark:function(D){var B;C.JA._Mark.
call(this,D);if((B=this.AeA)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ScanDateAction"
};C.AfE={BHI:0,BHE:1,T4:2,LAST:3};C.Ah0={Ah1:null,Av3:function(aIndex){if(this.Arz(
)>aIndex)return this.Ah1.BU(aIndex);A.ab5("%s",Af2);return A.jV;},Arz:function(){
return 3;},_Init:function(aArg){A.acr.V$._Init.call(this,aArg);C.Ah1._Init.call(
this.Ah1={I:this},0);this.__proto__=C.Ah0;},_Done:function(){this.__proto__=A.acr.
V$;this.Ah1._Done();A.acr.V$._Done.call(this);},_ReInit:function(){A.acr.V$._ReInit.
call(this);this.Ah1._ReInit();},_Mark:function(D){var B;A.acr.V$._Mark.call(this
,D);if((B=this.Ah1)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ScanTypeDD"
};C.Ah1={BU:function(A9){var Beb=A9;var ALH=A.jV;switch(Beb){case 2:ALH=A.aaR(A.
acf.T4);break;case 0:ALH=A.aaR(A.acf.Transponder);break;case 1:ALH=A.aaR(A.acf.BjL
);break;default:throw new Error(AoU+Beb.toFixed());}return ALH;},_Init:function(
aArg){A.Device.EnumToString._Init.call(this,aArg);this.__proto__=C.Ah1;},_className:
"Demonstrator::ScanTypeToString"};C.AOm={Bgf:function(G){var BgZ=0;var O=this.String.
indexOf(String.fromCharCode(0x2E),0);while(O>=0){BgZ++;O++;O=this.String.indexOf(
String.fromCharCode(0x2E),O);}if(BgZ>=2)return;if(this.String.length>=this.Awu)return;
this.R(A.abU(this.String,Tu,this.D9));this.D9=this.D9+1;this.LQ=true;A.pe(this.Dl
,this);},_Init:function(aArg){C.AkK._Init.call(this,aArg);this.__proto__=C.AOm;}
,_className:"Demonstrator::DateInput"};
C._Init=function(){C.AWy.__proto__=A.acn.Menu;C.AVt.__proto__=A.Core.P;C.AM_.__proto__=
C.Ba;C.Mz.__proto__=A.Core.P;C.YH.__proto__=C.ArU;C.AbD.__proto__=A.Core.P;C.Awa.
__proto__=A.acn.AhV;C.ANm.__proto__=C.FG;C.Ava.__proto__=C.FG;C.Ba.__proto__=A.Core.
P;C.FG.__proto__=A.Core.P;C.AOn.__proto__=A.acn.AhT;C.Ah4.__proto__=A.Core.P;C.ANf.
__proto__=C.Ah4;C.VS.__proto__=C.Ava;C.AMK.__proto__=A.Core.P;C.JA.__proto__=A.Core.
P;C.ZZ.__proto__=C.JA;C.AcU.__proto__=C.JA;C.ArU.__proto__=A.Core.P;C.AeL.__proto__=
A.Core.P;C.Pc.__proto__=C.AkK;C.AkK.__proto__=A.acn.Jo;C.AcT.__proto__=C.JA;C.AbC.
__proto__=A.acr.V$;C.ZY.__proto__=C.JA;C.Ah0.__proto__=A.acr.V$;C.Ah1.__proto__=
A.Device.EnumToString;C.AOm.__proto__=C.AkK;};C._ReInit=function(){};C.DJ=function(
D){var B;if((B=C.Background[0]._this)&&(B._cycle!=D))B._Done(C.Background[0]._this=
null);if((B=C.ANI[0]._this)&&(B._cycle!=D))B._Done(C.ANI[0]._this=null);if((B=C.
ANJ[0]._this)&&(B._cycle!=D))B._Done(C.ANJ[0]._this=null);if((B=C.ANK[0]._this)&&(
B._cycle!=D))B._Done(C.ANK[0]._this=null);if((B=C.ANL[0]._this)&&(B._cycle!=D))B.
_Done(C.ANL[0]._this=null);if((B=C.AQQ[0]._this)&&(B._cycle!=D))B._Done(C.AQQ[0].
_this=null);if((B=C.Filter[0]._this)&&(B._cycle!=D))B._Done(C.Filter[0]._this=null
);if((B=C.ASB[0]._this)&&(B._cycle!=D))B._Done(C.ASB[0]._this=null);if((B=C.AjQ[
0]._this)&&(B._cycle!=D))B._Done(C.AjQ[0]._this=null);if((B=C.ANp[0]._this)&&(B.
_cycle!=D))B._Done(C.ANp[0]._this=null);if((B=C.As$[0]._this)&&(B._cycle!=D))B._Done(
C.As$[0]._this=null);if((B=C.AV2[0]._this)&&(B._cycle!=D))B._Done(C.AV2[0]._this=
null);if((B=C.AHW[0]._this)&&(B._cycle!=D))B._Done(C.AHW[0]._this=null);if((B=C.
AWP[0]._this)&&(B._cycle!=D))B._Done(C.AWP[0]._this=null);if((B=C.AVX[0]._this)&&(
B._cycle!=D))B._Done(C.AVX[0]._this=null);if((B=C.ADd[0]._this)&&(B._cycle!=D))B.
_Done(C.ADd[0]._this=null);if((B=C.Ays[0]._this)&&(B._cycle!=D))B._Done(C.Ays[0].
_this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
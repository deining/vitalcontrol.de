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
var I5=[58,10,120,50];var Iy=[0,0,60,60];var Pk=[120,0,360,60];var Qn="\u2015";var
Qo=[0,0,240,60];var CK=[0,0,40,60];var Fi=[100,0,130,60];var LK=[43,0,100,60];var
Qp=[125,0,240,60];var Kb=[0,0];var Oq=[100,0];var Qq=[100,60];var M0=[0,60];var Tn=[
107,0];var U7=[240,0];var Aak=[240,60];var Xn=[107,60];var Iz="%d.%m.%Y";var U8=
"Unhandled date unit: ";var Aal=[0,0,200,180];var U9=[36,0,200,30];var Aam=[0,30
,160,60];var Xo="Text";var Aan=[0,70,40,110];var Aao=[44,70,156,110];var U_=[160
,70,200,110];var Xp=[7,2,27,25];var Pl=[0,30,170,180];var Aap=[170,34,190,57];var
Or=[0,0,40,40];var RB=[0,40];var Xq=[40,40];var Xr=[40,0];var U$=[0,0,370,100];var
Xs=[20,0,290,60];var Aaq=[0,60,370,100];var Xt="Cap";var Xu=[20,0,370,60];var RC=[
310,0,370,60];var To=[370,0];var Tp=[370,60];var Aar="UpdateData is called for the base class ListItemBase. Please make "+
"sure this method is implemented by a derived class.";var Tq=".";var Aas=[0,0,170
,150];var AfS=[0,59,170,90];var Aat=[110,0,170,150];var Xv=[0,30];var Qr=[50,0,100
,150];var Aau=[0,0,40,150];var Ah8=[0,0,370,240];var KL=[0,60,370,710];var Ac5=[
0,0,370,300];var LL=[0,60,370,300];var Ah9=[0,60,370,120];var Aos=[0,120,370,180
];var NG=[0,180,370,240];var Xw=[0,240,370,300];var Alm=[370,120];var Ac6=[0,120
];var Ah_=[370,180];var Aav=[0,180];var Va=[370,240];var Aot=[0,240];var Aou=[370
,300];var Aov=[0,300];var Aow=[0,0,50,60];var AfT=[50,0,100,60];var Atd="Unhandled scan type";
var Ayq=[3,11,253,51];var Ayr=[57,0];var Pm=[57,60];var RD=[100,10,370,50];var Ays=
"276000901234567";var Vb=[3,10,57,50];var Ate=[3,11,55,50];var Ayt="Unhandled temperature unit";
var Ayu=[110,0,260,60];var Aln=[235,10,370,50];var Ayv="39.5";var AfU=[0,0,270,40
];var Aox=[270,0];var IA=[270,40];var Aoy=[150,0,170,40];var Atf=[205,10,207,30];
var Xx=[0,0,370,40];var Atg=[50,0,320,40];var Ath=" ";var Ati=[135,23];var Aoz=[
135,0];var Atj=[100,0,370,60];var Alo="Error: Nullpointer Exception";var Ayw="Unknown Date Piecker Unit Index: ";
var Ayx="0";var Ayy="Unhandled scan type:";
C.Background={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorBackground.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[1000,740],FrameDelay:0,_this:
null}};C.ANC={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonLeft.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AND={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonLeftPressed.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ANE={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonRight.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.ANF={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorButtonRightPressed.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AQK={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorIconDatePicker.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[20,23],FrameDelay:0,_this:
null}};C.Filter={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorFilter.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[15,16],FrameDelay:0,_this:
null}};C.ASv={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorMenuIcon.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[20,16],FrameDelay:0,_this:
null}};C.AjE={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorArrowRight.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[17,16],FrameDelay:0,_this:
null}};C.ANj={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorArrowDown.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[17,16],FrameDelay:0,_this:
null}};C.AsN={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorScanIcon.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[37,37],FrameDelay:0,_this:
null}};C.AVW={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorTemperatureIcon.png"
,Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:1,FrameSize:[17,37],FrameDelay:0,_this:
null}};C.AWt={Aet:null,AY:null,AQ:null,Background:null,Ic:null,AD:null,I2:null,Dp:
null,Ls:null,A8J:null,A8_:0,Bl:function(aSize){A.acn.Menu.Bl.call(this,aSize);this.
I2.H(A.abP(this.I2.M,this.AD.O7));this.I2.H([].concat(this.I2.M.slice(0,3),aSize[
1]));},Aj:function(Ae){var B;A.acn.Menu.Aj.call(this,Ae);var IL=((Ae&0x40)===0x40
);if(IL&&(this.AD.Gw<0))this.AD.GX(0);},Oe:function(E){if(this.Ls===E)return;this.
Ls=E;this.AD.Oe(E);},Bom:function(E){var B;if(this.A8J===E)return;if(!!this.Aet){
this.HS(this.Aet);this.Aet=null;}if(!!E){this.Aet=(C.FG.isPrototypeOf(B=A._NewObject(
E,0))?B:null);this.Aet.A$g([this,this.AkC]);this.Aet.A$h([this,this.AkD]);this.Aet.
Bos(null);this.J(this.Aet,0);this.AD.A$n((B=this.Aet.M)[3]-B[1]);}else this.AD.A$n(
0);this.I2.H(A.abP(this.I2.M,this.AD.O7));A.pe([this,this.Fo],this);this.A8J=E;}
,Ho:function(G){var B;var Gk=this.AD.G8;var Aa=(C.Ba.isPrototypeOf(B=this.AD.Ck)?
B:null);if(!Aa)return;Aa.ZG(this.AY);Aa.Ci(Gk);Aa.ZK(this.AQ);Aa.H(A.abK(Aa.M,[(
B=this.AD.M)[2]-B[0],this.AD.GT]));},ZG:function(E){var B;if(this.AY===E)return;
if(!!this.AY){A.z9([this,this.Ci],this.AY,0);A.z$([this,this.Aol],[B=this.AY,B.Ff
,B.Fj],0);}this.AY=E;if(!!E){A.zV([this,this.Ci],E,0);A.zX([this,this.Aol],[E,E.
Ff,E.Fj],0);}A.pe([this,this.Ci],this);A.pe([this,this.Aol],this);},Ci:function(
G){if(!!this.AY){this.AD.JG(this.AY.B8());this.AD.AbY(0,this.AD.A0-1);}else this.
AD.JG(0);if(this.A8_!==this.AD.A0){this.AD.AB$(null,null);this.A8_=this.AD.A0;}A.
pe([this,this.Fo],this);},AkD:function(G){var B;this.H(A.abI(this.M,(B=this.AD.APq(
))[3]-B[1]));},AkC:function(G){this.H(A.abI(this.M,180));},A_v:function(G){var JM=(
A.Core.BG.isPrototypeOf(G)?G:null);var Gk=this.AD.Gw;if(JM.CR===4)Gk=Gk-1;else if(
JM.CR===5)Gk=Gk+1;else if((JM.Dz>=0x30)&&(JM.Dz<=0x39))A._GetAutoObject(A.aco.Ag2
).EB(JM.Dz);else if(JM.CR===45)A._GetAutoObject(A.aco.Ag2).Delete();else JM.MF=true;
if((Gk<0)||(Gk>=this.AD.A0))return;this.AD.GX(Gk);this.BAj(Gk,true);},Bz_:function(
G){var Aa=(C.Ba.isPrototypeOf(G)?G:null);this.AD.GX(Aa.Hu);},BAj:function(Hb,Adh
){var B;if((Hb<0)||(Hb>=this.AD.A0))return;var Az=this.AD.Ara(Hb,Hb);var Bf=this.
AD.M;Bf=A.abP(Bf,(B=this.AD.APq())[3]-B[1]);Bf=A.abI(Bf,(((B=this.AD.M)[3]-B[1])-((
B=this.AD.APq())[3]-B[1]))-((B=this.AD.Bkl())[3]-B[1]));var L2=A.lb(Az,Bf);if((!
Adh&&!((L2[0]>=L2[2])||(L2[1]>=L2[3])))||(Adh&&A.aaY(L2,Az)))return;var Br=0;if(
Az[3]>Bf[3])Br=Az[3]-Bf[3];if(Br>(Az[1]-Bf[1]))Br=(Az[3]-Bf[1])-this.AD.GT;this.
AD.Gi(this.AD.Bs-Br);},Aol:function(G){this.AD.GX(-1);},Fo:function(G){var B;this.
I2.MO(this.AD.GT*this.AD.A0);this.I2.MR(((B=this.AD.M)[3]-B[1])-this.AD.O7);this.
I2.MQ(-this.AD.Bs);},_Init:function(aArg){A.acn.Menu._Init.call(this,aArg);A.acg.
AL._Init.call(this.Background={I:this},0);A.Core.Ic._Init.call(this.Ic={I:this},
0);A.Core.CO._Init.call(this.AD={I:this},0);A.kR.Ay._Init.call(this.I2={I:this},
0);A.Core.BG._Init.call(this.Dp={I:this},0);this.__proto__=C.AWt;this.H(Cg);this.
Background.A1(0x3);this.Background.H(Cg);this.Ic.A1(0x3F);this.Ic.H(Cg);this.AD.
A1(0x3F);this.AD.H(Cg);this.AD.Afl(60);this.AD.JG(0);this.AD.Oe(this.Ls);this.I2.
A1(0x3A);this.I2.H(BC);this.I2.L(0xFF808080);this.J(this.Background,0);this.J(this.
Ic,0);this.J(this.AD,0);this.J(this.I2,0);this.AD.Eq=[this,this.Fo];this.AD.Ho=[
this,this.Ho];this.AD.Axp(this.Ic);this.AQ=[this,this.Bz_];this.Dp.BH=[this,this.
A_v];this.Dp.D3=[this,this.A_v];},_Done:function(){this.__proto__=A.acn.Menu;this.
Background._Done();this.Ic._Done();this.AD._Done();this.I2._Done();this.Dp._Done(
);A.acn.Menu._Done.call(this);},_ReInit:function(){A.acn.Menu._ReInit.call(this);
this.Background._ReInit();this.Ic._ReInit();this.AD._ReInit();this.I2._ReInit();
this.Dp._ReInit();},_Mark:function(D){var B;A.acn.Menu._Mark.call(this,D);if((B=
this.Aet)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AY)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ic)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.I2)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::VerticalMenu"
};C.AVn={GN:null,AL:null,BY:null,Init:function(aArg){var B;A.zX([this,this.GK],[
B=A._GetAutoObject(A.aco.GP),B.A9_,B.A$x],0);A.pe([this,this.GK],this);},Ack:function(
E){if(this.GN===E)return;if(!!this.GN)this.HS(this.GN);this.GN=E;if(!!this.GN)this.
J(this.GN,0);this.Bb(E);this.AhQ(E,this.BY);this.An();},GK:function(G){var B;if(
!!A._GetAutoObject(A.aco.GP).AsP)this.Ack((C.AhV.isPrototypeOf(B=A._NewObject(A.
_GetAutoObject(A.aco.GP).AsP,0))?B:null));else this.Ack(null);},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.AL={I:this},0);A.acg.BY.
_Init.call(this.BY={I:this},0);this.__proto__=C.AVn;this.H(E_);this.AL.A1(0x3F);
this.AL.H(E_);this.BY.H(E_);this.BY.L(0xFF000000);this.J(this.AL,0);this.J(this.
BY,0);this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.AL._Done();
this.BY._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.
call(this);this.AL._ReInit();this.BY._ReInit();},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.GN)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AL)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);}
,_className:"Demonstrator::SelectionArea"};C.AM4={ABQ:0,Kl:0,Background:null,V:null
,Ajz:null,Aea:null,X5:null,Aeb:null,My:null,Mv:0,LW:false,KS:false,CS:function(){
this.An();},Aj:function(Ae){var B;C.Ba.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10
);var Fz=((Ae&0x20)===0x20);var IL=((Ae&0x40)===0x40);if(!Hg){this.Background.L(
0xFFAAAAAA);this.V.L(0xFF888888);this.My.Aq(false);this.My.Y(false);}else if(IL){
this.Background.L(A.jb.AV);this.V.L(A.jb.Bm);this.My.Aq(true);this.My.Y(true);}else
if(Fz){this.Background.L(0xFFE6DED8);this.V.L(0xFF000000);this.My.Aq(true);this.
My.Y(true);}else{this.Background.L(0xFFFFFFFF);this.V.L(0xFF000000);this.My.Aq(false
);this.My.Y(false);}if(!this.KS&&Fz)A._GetAutoObject(A.aco.GP).A$u(this.ABQ);this.
My.Boo(this.Kl>0);this.My.BoS(this.ABQ>0);this.V.R(this.Mv.toFixed());this.LW=Hg;
this.KS=Fz;},Ci:function(Ad){if(!this.AY){this.X5.Ax(A.aaL(A.ach.AeP));this.Aea.
L(A.jb.AfL);return;}this.Hu=Ad;if(!!this.AY){this.Kl=this.AY.KZ(Ad,26);this.ABQ=
this.AY.KZ(Ad,22);this.Mv=this.AY.CH(Ad,1);var Al4=this.AY.H7(Ad,11);var AlV=this.
AY.Je(Ad,17);var L5=this.AY.Je(Ad,13);var Ih=this.AY.Am_(Ad,14);var XF=A._GetAutoObject(
A.Device.Helper).AMT(L5,Al4,AlV);switch(Ih){case 0:this.X5.Ax(A.aaL(A.ach.AeP));
break;case 1:this.X5.Ax(A.aaL(A.ach.AvY));break;case 2:this.X5.Ax(A.aaL(A.ach.Av1
));break;default:A.ab5("%s%e",Ht,Ih);}this.Aeb.Ax(this.X5.Al);this.Aea.L(A._GetAutoObject(
A.acj.Assessment).QH(XF));this.An();}},_Init:function(aArg){C.Ba._Init.call(this
,aArg);A.acg.AL._Init.call(this.Background={I:this},0);A.kR.CG._Init.call(this.V={
I:this},0);A.acg.Ap._Init.call(this.Ajz={I:this},0);A.acg.Ap._Init.call(this.Aea={
I:this},0);A.acg.Ap._Init.call(this.X5={I:this},0);A.acg.Ap._Init.call(this.Aeb={
I:this},0);C.My._Init.call(this.My={I:this},0);this.__proto__=C.AM4;this.Background.
A1(0x3F);this.Background.H(Cg);this.V.A1(0x3F);this.V.H(I5);this.V.R(A.aaR(A.acf.
GS));this.V.A6(0x11);this.V.L(0xFF000000);this.Ajz.H(Iy);this.Ajz.L(A.jb.Text);this.
Aea.H(Iy);this.Aea.L(A.jb.E5);this.X5.H(Iy);this.Aeb.H(Iy);this.Aeb.L(A.jb.Text);
this.Aeb.Cx(1);this.My.A1(0x3);this.My.H(Pk);this.J(this.Background,0);this.J(this.
V,0);this.J(this.Ajz,0);this.J(this.Aea,0);this.J(this.X5,0);this.J(this.Aeb,0);
this.J(this.My,0);this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(A.
aaL(A.fl.Bh));this.Ajz.Ax(A.aaL(C.AHO));this.Aea.Ax(A.aaL(C.AWK));this.X5.Ax(A.aaL(
A.ach.AeP));this.Aeb.Ax(A.aaL(A.ach.AeP));},_Done:function(){this.__proto__=C.Ba;
this.Background._Done();this.V._Done();this.Ajz._Done();this.Aea._Done();this.X5.
_Done();this.Aeb._Done();this.My._Done();C.Ba._Done.call(this);},_ReInit:function(
){C.Ba._ReInit.call(this);this.Background._ReInit();this.V._ReInit();this.Ajz._ReInit(
);this.Aea._ReInit();this.X5._ReInit();this.Aeb._ReInit();this.My._ReInit();this.
V.R(A.aaR(A.acf.GS));this.V.S(A.aaL(A.fl.Ag));this.V.AZ(A.aaL(A.fl.Ak));this.V.Co(
A.aaL(A.fl.Bh));this.CS();},_Mark:function(D){var B;C.Ba._Mark.call(this,D);if((
B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ajz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aea)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.X5)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Aeb)._cycle!=D)B._Mark(B._cycle=D);if((B=this.My)._cycle!=D)B._Mark(B._cycle=D);
},_className:"Demonstrator::AnimalMenuItem"};C.My={UO:null,W4:null,Ala:null,NE:null
,Oo:null,ZX:null,AcQ:null,Awi:false,Ayc:false,CS:function(){this.An();},Aj:function(
Ae){var B;A.Core.P.Aj.call(this,Ae);var IL=((Ae&0x40)===0x40);if(IL){this.NE.L(A.
jb.Bm);this.Oo.L(A.jb.Bm);}else{this.NE.L(A.jb.Text);this.Oo.L(A.jb.Text);}if(this.
Ayc){this.NE.R(A.aaR(A.acf.BpU));if(this.Awi){this.UO.Ax(A.aaL(C.Ayd));this.W4.Ax(
A.aaL(C.Ayd));}else{this.UO.Ax(A.aaL(C.AsN));this.W4.Ax(A.aaL(C.AsN));}}else if(
this.Awi){this.UO.Ax(A.aaL(C.AC8));this.W4.Ax(A.aaL(C.AC8));this.NE.R(Qn);}var A44=
this.Ayc||this.Awi;this.UO.Y(A44);this.W4.Y(A44);this.NE.Y(A44);this.ZX.Aq(this.
Ayc);},BoS:function(E){if(this.Ayc===E)return;this.Ayc=E;this.An();},Boo:function(
E){if(this.Awi===E)return;this.Awi=E;this.An();},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.acg.Ap._Init.call(this.UO={I:this},0);A.acg.Ap._Init.call(this.
W4={I:this},0);A.acg.Ap._Init.call(this.Ala={I:this},0);A.kR.CG._Init.call(this.
NE={I:this},0);A.kR.CG._Init.call(this.Oo={I:this},0);A.Core.Bn._Init.call(this.
ZX={I:this},0);A.Core.Bn._Init.call(this.AcQ={I:this},0);this.__proto__=C.My;var
B;this.H(Qo);this.UO.A1(0x6);this.UO.H(CK);this.UO.L(A.jb.CV);this.UO.Cx(1);this.
W4.A1(0x6);this.W4.H(CK);this.W4.L(A.jb.Text);this.Ala.A1(0xE);this.Ala.H(Fi);this.
NE.A1(0x7);this.NE.H(LK);this.NE.A6(0x11);this.NE.L(0xFF000000);this.Oo.A1(0x3);
this.Oo.H(Qp);this.Oo.R(A.aaR(A.acf.Temperature));this.Oo.A6(0x11);this.Oo.L(0xFF000000
);this.ZX.A1(0x3);this.ZX.J7(Kb);this.ZX.KF(Oq);this.ZX.DE(Qq);this.ZX.DO(M0);this.
AcQ.A1(0x3);this.AcQ.J7(Tn);this.AcQ.KF(U7);this.AcQ.DE(Aak);this.AcQ.DO(Xn);this.
J(this.UO,0);this.J(this.W4,0);this.J(this.Ala,0);this.J(this.NE,0);this.J(this.
Oo,0);this.J(this.ZX,0);this.J(this.AcQ,0);this.UO.Ax(A.aaL(C.AsN));this.W4.Ax(A.
aaL(C.AsN));this.Ala.Ax(A.aaL(C.AVW));this.NE.S(A.aaL(A.fl.Ag));this.NE.AZ(A.aaL(
A.fl.Ak));this.NE.Co(A.aaL(A.fl.Bh));this.Oo.S(A.aaL(A.fl.Ag));this.Oo.AZ(A.aaL(
A.fl.Ak));this.Oo.Co(A.aaL(A.fl.Bh));this.ZX.Lx=[B=A._GetAutoObject(A.aco.GP),B.
Bgf];this.AcQ.Lx=[B=A._GetAutoObject(A.aco.GP),B.Bf3];},_Done:function(){this.__proto__=
A.Core.P;this.UO._Done();this.W4._Done();this.Ala._Done();this.NE._Done();this.Oo.
_Done();this.ZX._Done();this.AcQ._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.UO._ReInit();this.W4._ReInit();this.Ala._ReInit(
);this.NE._ReInit();this.Oo._ReInit();this.ZX._ReInit();this.AcQ._ReInit();this.
Oo.R(A.aaR(A.acf.Temperature));this.NE.S(A.aaL(A.fl.Ag));this.NE.AZ(A.aaL(A.fl.Ak
));this.NE.Co(A.aaL(A.fl.Bh));this.Oo.S(A.aaL(A.fl.Ag));this.Oo.AZ(A.aaL(A.fl.Ak
));this.Oo.Co(A.aaL(A.fl.Bh));this.CS();},_Mark:function(D){var B;A.Core.P._Mark.
call(this,D);if((B=this.UO)._cycle!=D)B._Mark(B._cycle=D);if((B=this.W4)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Ala)._cycle!=D)B._Mark(B._cycle=D);if((B=this.NE
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Oo)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.ZX)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcQ)._cycle!=D)B._Mark(B._cycle=
D);},_className:"Demonstrator::AnimalItemAction"};C.YF={CS:function(){this.An();
},Aj:function(Ae){C.Arx.Aj.call(this,Ae);if(!this.Text.String.length)this.Text.R(
A.aaR(A.acf.Filter));},A9f:function(G){var D8=(A.Core.BG.isPrototypeOf(G)?G:null
);if(!!D8)A._GetAutoObject(A.aco.Ag2).EB(D8.Dz);},A9d:function(G){A._GetAutoObject(
A.aco.Ag2).Delete();},_Init:function(aArg){C.Arx._Init.call(this,aArg);this.__proto__=
C.YF;this.Ap.Ax(A.aaL(C.Filter));},_ReInit:function(){C.Arx._ReInit.call(this);this.
CS();},_className:"Demonstrator::FilterView"};C.Aby={Dn:null,Yz:null,St:null,YA:
null,DU:null,YT:null,AmW:null,Aw:null,Pt:null,Nk:null,Abx:null,Gb:0,Av6:0,AGC:false
,Aj:function(Ae){A.Core.P.Aj.call(this,Ae);this.St.R(this.Aw.Format(Iz));if(this.
AGC){this.St.Y(false);this.YT.Y(false);this.DU.Y(false);this.YA.Y(false);this.Pt.
Aq(true);this.Pt.Y(true);this.Nk.Cx(2);this.Nk.AT9(2);this.Nk.H(A.abM(this.Nk.M,
this.Pt.M[2]));}else{this.St.Y(true);this.YT.Y(true);this.DU.Y(true);this.YA.Y(true
);this.Pt.Aq(false);this.Pt.Y(false);this.Nk.Cx(3);this.Nk.AT9(3);this.Nk.H(A.abM(
this.Nk.M,this.St.M[2]));}},BB8:function(G){this.Bov(!this.AGC);},AdO:function(G
){var F;if(!!this.Dn)this.UD((F=this.Dn,F[1].call(F[0])));},Aco:function(E){if(A.
aaZ(this.Dn,E))return;if(!!this.Dn)A.z$([this,this.AdO],this.Dn,0);this.Dn=E;if(
!!E)A.zX([this,this.AdO],E,0);if(!!E)A.pe([this,this.AdO],this);},UD:function(E){
if(this.Gb===E)return;this.Gb=E;this.Aw.Initialize(this.Gb);this.BDa(this);this.
An();},AiR:function(G){var B;var F;var BQ=this.Gb;var Ajm=this.Abx.C9(this.Av6);
this.AJV(Ajm);if(this.Aw.Year>2100)this.Aw.Initialize2(2100,12,31,0,0,0);this.UD(((
B=(this.Aw.J4()|0))<0)?B+0x100000000:B);if(this.Gb!==BQ){if(!!this.Dn)(F=this.Dn
,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}},AiD:function(G){var B;var F;var BQ=
this.Gb;var Ajm=this.Abx.C9(this.Av6);this.ALK(Ajm);if(this.Aw.Year<2000)this.Aw.
Initialize2(2000,1,1,0,0,0);this.UD(((B=(this.Aw.J4()|0))<0)?B+0x100000000:B);if(
this.Gb!==BQ){if(!!this.Dn)(F=this.Dn,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);
}},Bn4:function(E){if(this.Av6===E)return;this.Av6=E;},Bov:function(E){if(this.AGC===
E)return;this.AGC=E;this.An();},BCI:function(G){var B;var F;var BQ=this.Gb;this.
Aw.LA(this.Pt.AE5());this.Aw.UH(this.Pt.AE_());this.Aw.Year=this.Pt.ArX();this.UD(((
B=(this.Aw.J4()|0))<0)?B+0x100000000:B);if(this.Gb!==BQ){if(!!this.Dn)(F=this.Dn
,F[2].call(F[0],this.Gb));A.abo(this.Dn,0);}},BDa:function(G){this.Pt.LA(this.Aw.
GO);this.Pt.UH(this.Aw.Hm);this.Pt.AkR(this.Aw.Year);},AJV:function(Azp){var B;switch(
Azp){case 0:if(this.Aw.GO<this.Aw.ZC())this.Aw.LA(this.Aw.GO+1);else{this.Aw.LA(
1);this.AJV(2);}break;case 1:if((this.Aw.GO+7)<=this.Aw.ZC())this.Aw.LA(this.Aw.
GO+7);else{this.Aw.LA((7-this.Aw.ZC())+this.Aw.GO);this.AJV(2);}break;case 2:if(
this.Aw.Hm<12)this.Aw.UH(this.Aw.Hm+1);else{this.Aw.UH(1);this.AJV(3);}break;case
3:this.Aw.Year++;break;default:throw new Error(U8+Azp.toFixed());}},ALK:function(
Azp){var B;switch(Azp){case 0:if(this.Aw.GO>1)this.Aw.LA(this.Aw.GO-1);else{this.
ALK(2);this.Aw.LA(this.Aw.ZC());}break;case 1:if((this.Aw.GO-7)>0)this.Aw.LA(this.
Aw.GO-7);else{this.ALK(2);this.Aw.LA(this.Aw.ZC()-(7-this.Aw.GO));}break;case 2:
if(this.Aw.Hm>1)this.Aw.UH(this.Aw.Hm-1);else{this.Aw.UH(12);this.ALK(3);}break;
case 3:this.Aw.Year--;break;default:throw new Error(U8+Azp.toFixed());}},Bmb:function(
){return this.Av6;},_Init:function(aArg){A.Core.P._Init.call(this,aArg);A.acg.Text.
_Init.call(this.Yz={I:this},0);A.acg.Text._Init.call(this.St={I:this},0);C.AvW._Init.
call(this.YA={I:this},0);A.acr.DU._Init.call(this.DU={I:this},0);C.AvW._Init.call(
this.YT={I:this},0);A.acg.Ap._Init.call(this.AmW={I:this},0);A.Core.Bq._Init.call(
this.Aw={I:this},0);C.AOi._Init.call(this.Pt={I:this},0);C.AvW._Init.call(this.Nk={
I:this},0);C.Abx._Init.call(this.Abx={I:this},0);this.__proto__=C.Aby;this.H(Aal
);this.Yz.H(U9);this.Yz.A6(0x11);this.Yz.R(A.aaR(A.acf.Date));this.Yz.L(0xFF000000
);this.St.H(Aam);this.St.A6(0x11);this.St.R(Xo);this.St.L(0xFF000000);this.YA.H(
Aan);this.YA.A_8(200);this.DU.H(Aao);this.DU.Asc(120);this.DU.GT=30;this.DU.ATK(
A.jb.CV);this.DU.A_J(A.jb.CV);this.DU.A_O(A.jb.CV);this.DU.ATL(A.jb.Text);this.DU.
A_P(A.jb.Text);this.DU.A_K(A.jb.AV);this.DU.A_Q(A.jb.Bm);this.DU.A_N(A.jb.AV);this.
DU.A_M(A.jb.Text);this.YT.H(U_);this.YT.A_8(200);this.AmW.H(Xp);this.Pt.H(Pl);this.
Nk.H(Aap);this.Nk.Cx(3);this.Nk.AT9(3);this.Nk.L(A.jb.Text);this.J(this.Yz,0);this.
J(this.St,0);this.J(this.YA,0);this.J(this.DU,0);this.J(this.YT,0);this.J(this.AmW
,0);this.J(this.Pt,0);this.J(this.Nk,0);this.Yz.S(A.aaL(A.fl.Ak));this.St.S(A.aaL(
A.fl.EM));this.YA.AQ=[this,this.AiD];this.YA.DD(A.aaL(C.ANC));this.YA.AT_(A.aaL(
C.AND));this.DU.Au([this,this.Bmb,this.Bn4]);this.DU.A_W(this.Abx);this.DU.Ar6(A.
aaL(A.fl.Ak));this.DU.Aw5(A.aaL(A.fl.Ak));this.YT.AQ=[this,this.AiR];this.YT.DD(
A.aaL(C.ANE));this.YT.AT_(A.aaL(C.ANF));this.AmW.Ax(A.aaL(C.AQK));this.Pt.Dl=[this
,this.BCI];this.Nk.AQ=[this,this.BB8];this.Nk.DD(A.aaL(A.ach.AjF));this.Nk.AT_(A.
aaL(A.ach.AjF));},_Done:function(){this.__proto__=A.Core.P;this.Yz._Done();this.
St._Done();this.YA._Done();this.DU._Done();this.YT._Done();this.AmW._Done();this.
Aw._Done();this.Pt._Done();this.Nk._Done();this.Abx._Done();A.Core.P._Done.call(
this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Yz._ReInit();this.St.
_ReInit();this.YA._ReInit();this.DU._ReInit();this.YT._ReInit();this.AmW._ReInit(
);this.Aw._ReInit();this.Pt._ReInit();this.Nk._ReInit();this.Abx._ReInit();this.
Yz.R(A.aaR(A.acf.Date));this.Yz.S(A.aaL(A.fl.Ak));this.St.S(A.aaL(A.fl.EM));this.
DU.Ar6(A.aaL(A.fl.Ak));this.DU.Aw5(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.
P._Mark.call(this,D);if((B=this.Dn)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((
B=this.Yz)._cycle!=D)B._Mark(B._cycle=D);if((B=this.St)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.YA)._cycle!=D)B._Mark(B._cycle=D);if((B=this.DU)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.YT)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AmW)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Aw)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Pt
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nk)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.Abx)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::DateSelector"
};C.AvW={C$:null,AxL:null,AOy:null,AQ:null,Bo:null,Dp:null,CU:null,Hy:null,YM:null
,AQj:0,T8:0,AUR:0,AR:0xFFFFFFFF,A3f:false,LW:false,KS:false,QL:false,Aj:function(
Ae){var B;A.acn.AhM.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);var Fz=((Ae&0x20)===
0x20);var GH=this.CU.Down&&this.CU.YW;if(!Hg)this.Hy.Ax(this.AOy);else if(GH){this.
Hy.Ax(this.AxL);this.Hy.Cx(this.AUR);}else{this.Hy.Ax(this.C$);this.Hy.Cx(this.T8
);}this.Hy.L(this.AR);this.LW=Hg;this.KS=Fz;this.QL=GH;},QK:function(G){this.An(
);A.pe(this.AQ,this);},Ai2:function(G){if(this.CU.Down)return;if(this.Dp.AcC)return;
this.An();if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}this.Bo.Aq(true);
},Bf0:function(G){this.An();},AA7:function(G){if(!this.CU.YW)return;if(this.CU.NZ
)return;if((this.YM.VZ<=0)||(this.CU.JB<this.YM.VZ)){if(this.CU.JB>=this.Bo.VZ)A.
pe(this.AQ,this);else this.Bo.Aq(true);}this.YM.Aq(false);},AA6:function(G){this.
YM.Aq(true);if(this.Bo.Bw){A.pe(this.AQ,this);this.Bo.Aq(false);}},DD:function(E
){if(this.C$===E)return;this.C$=E;this.An();},AT_:function(E){if(this.AxL===E)return;
this.AxL=E;this.An();},A4d:function(G){if(!this.CU.YW)return;if(this.CU.NZ)return;
if((this.AQj>=0)&&this.A3f){this.A3f=false;this.YM.Aq(true);A.pe(this.AQ,this);}
},A_8:function(E){if(this.AQj===E)return;this.AQj=E;this.YM.WX(E);},BBB:function(
G){this.A3f=true;},Cx:function(E){if(this.T8===E)return;this.T8=E;this.An();},AT9:
function(E){if(this.AUR===E)return;this.AUR=E;this.An();},L:function(E){if(this.
AR===E)return;this.AR=E;this.An();},_Init:function(aArg){A.acn.AhM._Init.call(this
,aArg);A.Core.Timer._Init.call(this.Bo={I:this},0);A.Core.BG._Init.call(this.Dp={
I:this},0);A.Core.Bn._Init.call(this.CU={I:this},0);A.acg.Ap._Init.call(this.Hy={
I:this},0);A.Core.Timer._Init.call(this.YM={I:this},0);this.__proto__=C.AvW;this.
H(Or);this.Bo.P$(0);this.Bo.WX(50);this.Dp.Filter=149;this.CU.A1(0x3F);this.CU.J7(
RB);this.CU.KF(Xq);this.CU.DE(Xr);this.CU.DO(Kb);this.CU.Afw=0xF;this.CU.AFX(100
);this.Hy.A1(0x3F);this.Hy.H(Or);this.Hy.A6(0x12);this.YM.P$(0);this.J(this.CU,0
);this.J(this.Hy,0);this.Bo.MS=[this,this.QK];this.Dp.BH=[this,this.Ai2];this.CU.
AFe=[this,this.Bf0];this.CU.Awo=[this,this.Bf0];this.CU.D3=[this,this.A4d];this.
CU.Lx=[this,this.AA7];this.CU.BH=[this,this.AA6];this.Hy.Ax(A.aaL(A.aci.T4));this.
C$=A.aaL(A.aci.T4);this.AxL=A.aaL(A.aci.T4);this.AOy=A.aaL(A.aci.T4);this.YM.MS=[
this,this.BBB];},_Done:function(){this.__proto__=A.acn.AhM;this.Bo._Done();this.
Dp._Done();this.CU._Done();this.Hy._Done();this.YM._Done();A.acn.AhM._Done.call(
this);},_ReInit:function(){A.acn.AhM._ReInit.call(this);this.Bo._ReInit();this.Dp.
_ReInit();this.CU._ReInit();this.Hy._ReInit();this.YM._ReInit();},_Mark:function(
D){var B;A.acn.AhM._Mark.call(this,D);if((B=this.C$)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.AxL)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AOy)&&(B._cycle
!=D))B._Mark(B._cycle=D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D
);if((B=this.Bo)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Dp)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.CU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hy)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.YM)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::IconButton"};C.ANg={PR:null,V:null,AeH:null,_Init:function(aArg){
C.FG._Init.call(this,aArg);A.acg.AL._Init.call(this.PR={I:this},0);A.acg.Text._Init.
call(this.V={I:this},0);C.AeH._Init.call(this.AeH={I:this},0);this.__proto__=C.ANg;
this.H(U$);this.PR.A1(0x1D);this.PR.H(Cg);this.PR.L(0xFFE6E6E6);this.V.A1(0x1D);
this.V.H(Xs);this.V.A6(0x11);this.V.R(A.aaR(A.acf.A58));this.V.L(0xFF000000);this.
AeH.H(Aaq);this.J(this.PR,0);this.J(this.V,0);this.J(this.AeH,0);this.V.S(A.aaL(
A.fl.Ag));},_Done:function(){this.__proto__=C.FG;this.PR._Done();this.V._Done();
this.AeH._Done();C.FG._Done.call(this);},_ReInit:function(){C.FG._ReInit.call(this
);this.PR._ReInit();this.V._ReInit();this.AeH._ReInit();this.V.R(A.aaR(A.acf.A58
));this.V.S(A.aaL(A.fl.Ag));},_Mark:function(D){var B;C.FG._Mark.call(this,D);if((
B=this.PR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.V)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AeH)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::AnimalsHeader"
};C.AuW={PR:null,V:null,Ae9:null,Ae7:null,Bn:null,DM:Xt,AhB:false,Aj:function(Ae
){C.FG.Aj.call(this,Ae);if(this.AhB){this.Ae7.Y(true);this.Ae9.Y(false);}else{this.
Ae7.Y(false);this.Ae9.Y(true);}},BCu:function(G){if(this.AhB)A.pe(this.AkC,this);
else A.pe(this.AkD,this);this.Asd(!this.AhB);},T:function(E){if(this.DM===E)return;
this.DM=E;this.V.R(E);},Asd:function(E){if(this.AhB===E)return;this.AhB=E;this.An(
);},_Init:function(aArg){C.FG._Init.call(this,aArg);A.acg.AL._Init.call(this.PR={
I:this},0);A.acg.Text._Init.call(this.V={I:this},0);A.acg.Ap._Init.call(this.Ae9={
I:this},0);A.acg.Ap._Init.call(this.Ae7={I:this},0);A.Core.Bn._Init.call(this.Bn={
I:this},0);this.__proto__=C.AuW;this.H(Cg);this.PR.A1(0x1D);this.PR.H(Cg);this.PR.
L(0xFFE6E6E6);this.V.A1(0x1D);this.V.H(Xu);this.V.A6(0x11);this.V.R(Xt);this.V.L(
0xFF000000);this.Ae9.H(RC);this.Ae9.Y(false);this.Ae7.A1(0x3A);this.Ae7.H(RC);this.
Bn.J7(Kb);this.Bn.KF(To);this.Bn.DE(Tp);this.Bn.DO(M0);this.J(this.PR,0);this.J(
this.V,0);this.J(this.Ae9,0);this.J(this.Ae7,0);this.J(this.Bn,0);this.V.S(A.aaL(
A.fl.Ag));this.Ae9.Ax(A.aaL(C.ANj));this.Ae7.Ax(A.aaL(C.AjE));this.Bn.Lx=[this,this.
BCu];},_Done:function(){this.__proto__=C.FG;this.PR._Done();this.V._Done();this.
Ae9._Done();this.Ae7._Done();this.Bn._Done();C.FG._Done.call(this);},_ReInit:function(
){C.FG._ReInit.call(this);this.PR._ReInit();this.V._ReInit();this.Ae9._ReInit();
this.Ae7._ReInit();this.Bn._ReInit();this.V.S(A.aaL(A.fl.Ag));},_Mark:function(D
){var B;C.FG._Mark.call(this,D);if((B=this.PR)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.V)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ae9)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Ae7)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(
B._cycle=D);},_className:"Demonstrator::AccordionHeader"};C.Ba={AY:null,AQ:null,
CU:null,Hu:-1,ZG:function(E){if(this.AY===E)return;this.AY=E;},Ci:function(Ad){A.
ab5("%s",Aar);},ZK:function(E){if(A.aa0(this.AQ,E))return;this.AQ=E;},AA7:function(
G){if(!this.CU.YW)return;if(this.CU.NZ)return;A.pe(this.AQ,this);},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.Core.Bn._Init.call(this.CU={I:this},0);this.
__proto__=C.Ba;this.H(Cg);this.CU.A1(0x3F);this.CU.J7(M0);this.CU.KF(Tp);this.CU.
DE(To);this.CU.DO(Kb);this.CU.Afw=0xF;this.CU.AFX(100);this.J(this.CU,0);this.CU.
Lx=[this,this.AA7];},_Done:function(){this.__proto__=A.Core.P;this.CU._Done();A.
Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.CU.
_ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.AY)&&(
B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AQ)&&((B=B[0])._cycle!=D))B._Mark(B.
_cycle=D);if((B=this.CU)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ListItem"
};C.FG={AS2:null,AkD:null,AkC:null,Bos:function(E){if(A.aa0(this.AS2,E))return;this.
AS2=E;},A$h:function(E){if(A.aa0(this.AkD,E))return;this.AkD=E;},A$g:function(E){
if(A.aa0(this.AkC,E))return;this.AkC=E;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);this.__proto__=C.FG;this.H(Cg);},_Mark:function(D){var B;A.Core.P._Mark.
call(this,D);if((B=this.AS2)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
AkD)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.AkC)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);},_className:"Demonstrator::ListHeader"};C.AOi={Dl:null
,Abn:null,Xf:null,Xe:null,Xd:null,Nv:null,Nu:null,K2:null,LW:false,KS:false,BDk:
false,Aj:function(Ae){var B;A.acn.AhK.Aj.call(this,Ae);var Hg=((Ae&0x10)===0x10);
var Fz=((Ae&0x20)===0x20);var Be0=(this.Xd.Z3||this.Xe.Z3)||this.Xf.Z3;if(Be0)this.
Abn.L(A.jb.Text);else this.Abn.L(A.jb.Bc);this.LW=Hg;this.KS=Fz;this.BDk=Be0;},AA2:
function(G){this.An();if((!this.Xd.Z3&&!this.Xe.Z3)&&!this.Xf.Z3){var Vs=this.AKP(
this.AE_(),this.ArX());var Adu=this.AE5();this.K2.JG(Vs);if(Adu>Vs)this.LA(Vs);A.
pe(this.Dl,this);}},A4z:function(G){this.An();},BmT:function(G){var B;var Gk=this.
Nv.G8;var CA=(A.acg.Text.isPrototypeOf(B=this.Nv.Ck)?B:null);if(!CA)return;CA.R(
A.abl(Gk+1900,4,10));CA.S(A.aaL(A.fl.Ag));CA.L(A.jb.Text);CA.A6(0x12);CA.H(A.abK(
CA.M,[(B=this.Nv.M)[2]-B[0],this.Nv.GT]));},BmS:function(G){var B;var Gk=this.Nu.
G8;var CA=(A.acg.Text.isPrototypeOf(B=this.Nu.Ck)?B:null);if(!CA)return;CA.R(A.abl(
Gk+1,2,10)+Tq);CA.S(A.aaL(A.fl.Ag));CA.L(A.jb.Text);CA.A6(0x12);CA.H(A.abK(CA.M,[(
B=this.Nu.M)[2]-B[0],this.Nu.GT]));},BmQ:function(G){var B;var Gk=this.K2.G8;var
CA=(A.acg.Text.isPrototypeOf(B=this.K2.Ck)?B:null);if(!CA)return;CA.R(A.abl(Gk+1
,2,10)+Tq);CA.S(A.aaL(A.fl.Ag));CA.L(A.jb.Text);CA.A6(0x12);CA.H(A.abK(CA.M,[(B=
this.K2.M)[2]-B[0],this.K2.GT]));},ArX:function(){return 1900+((((-this.Nv.Bs/this.
Nv.GT)|0)+2)%200);},AkR:function(E){if(E<1900)E=1900;if(E>2100)E=2100;this.Nv.Gi(((
E-1900)-2)*-this.Nv.GT);var Vs=this.AKP(this.AE_(),E);this.K2.JG(Vs);if(this.AE5(
)>Vs)this.LA(Vs);},AE_:function(){return 1+((((-this.Nu.Bs/this.Nu.GT)|0)+2)%12);
},UH:function(E){if(E<1)E=1;if(E>12)E=12;this.Nu.Gi(((E-1)-2)*-this.Nu.GT);var Vs=
this.AKP(E,this.ArX());this.K2.JG(Vs);if(this.AE5()>Vs)this.LA(Vs);},AE5:function(
){return 1+((((-this.K2.Bs/this.K2.GT)|0)+2)%this.K2.A0);},LA:function(E){var Vs=
this.AKP(this.AE_(),this.ArX());if(E<1)E=1;if(E>Vs)E=Vs;this.K2.Gi(((E-2)-1)*-this.
K2.GT);},AKP:function(Af2,Adl){if(Af2===2){if(!(Adl%4)&&(!!(Adl%100)||!(Adl%400)
))return 29;else return 28;}else if((((Af2===4)||(Af2===6))||(Af2===9))||(Af2===
11))return 30;else return 31;},_Init:function(aArg){A.acn.AhK._Init.call(this,aArg
);A.acg.BY._Init.call(this.Abn={I:this},0);A.Core.Ic._Init.call(this.Xf={I:this}
,0);A.Core.Ic._Init.call(this.Xe={I:this},0);A.Core.Ic._Init.call(this.Xd={I:this
},0);A.Core.CO._Init.call(this.Nv={I:this},0);A.Core.CO._Init.call(this.Nu={I:this
},0);A.Core.CO._Init.call(this.K2={I:this},0);this.__proto__=C.AOi;this.H(Aas);this.
Abn.H(AfS);this.Abn.NB(3);this.Abn.L(0xFFE1E1E1);this.Abn.Y(true);this.Xf.H(Aat);
this.Xf.AUl(Xv);this.Xf.ATS(0.2);this.Xe.H(Qr);this.Xe.AUl(Xv);this.Xe.ATS(0.2);
this.Xd.H(Aau);this.Xd.AUl(Xv);this.Xd.ATS(0.2);this.Nv.H(Aat);this.Nv.ATQ(true);
this.Nv.Gi(60);this.Nv.Afl(30);this.Nv.JG(200);this.Nu.H(Qr);this.Nu.ATQ(true);this.
Nu.Gi(60);this.Nu.Afl(30);this.Nu.JG(12);this.K2.H(Aau);this.K2.ATQ(true);this.K2.
Gi(60);this.K2.Afl(30);this.K2.JG(31);this.J(this.Abn,0);this.J(this.Xf,0);this.
J(this.Xe,0);this.J(this.Xd,0);this.J(this.Nv,0);this.J(this.Nu,0);this.J(this.K2
,0);this.Xf.ZB=[this,this.AA2];this.Xf.S2=[this,this.A4z];this.Xe.ZB=[this,this.
AA2];this.Xe.S2=[this,this.A4z];this.Xd.ZB=[this,this.AA2];this.Xd.S2=[this,this.
A4z];this.Nv.Ho=[this,this.BmT];this.Nv.Axp(this.Xf);this.Nu.Ho=[this,this.BmS];
this.Nu.Axp(this.Xe);this.K2.Ho=[this,this.BmQ];this.K2.Axp(this.Xd);},_Done:function(
){this.__proto__=A.acn.AhK;this.Abn._Done();this.Xf._Done();this.Xe._Done();this.
Xd._Done();this.Nv._Done();this.Nu._Done();this.K2._Done();A.acn.AhK._Done.call(
this);},_ReInit:function(){A.acn.AhK._ReInit.call(this);this.Abn._ReInit();this.
Xf._ReInit();this.Xe._ReInit();this.Xd._ReInit();this.Nv._ReInit();this.Nu._ReInit(
);this.K2._ReInit();},_Mark:function(D){var B;A.acn.AhK._Mark.call(this,D);if((B=
this.Dl)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.Abn)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Xf)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Xe)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Xd)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nv
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nu)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.K2)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::DatePicker"
};C.AHO={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorWhiteTile.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AWK={_class:function(){return A.aci.Al;},0:{FileName:"./res_index/DemonstratorWhiteTileSmall.png"
,Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:1,FrameSize:[40,40],FrameDelay:0,_this:
null}};C.AhV={_Init:function(aArg){A.Core.P._Init.call(this,aArg);this.__proto__=
C.AhV;this.H(E_);},_className:"Demonstrator::SelectionAreaContent"};C.AM$={Z:null
,VN:null,TR:null,BCW:function(G){var B;this.TR.H(A.abI(this.TR.M,((B=this.M)[3]-
B[1])-((B=this.VN.M)[3]-B[1])));},_Init:function(aArg){C.AhV._Init.call(this,aArg
);A.Core.Z._Init.call(this.Z={I:this},0);C.AME._Init.call(this.VN={I:this},0);C.
AWt._Init.call(this.TR={I:this},0);this.__proto__=C.AM$;this.Z.A1(0x3F);this.Z.H(
E_);this.Z.J5(1);this.VN.H(Ah8);this.VN.Af(true);this.VN.Asd(false);this.TR.A1(0x3
);this.TR.H(KL);this.TR.Af(true);this.TR.Oe(C.AM4);this.TR.Bom(C.ANg);this.J(this.
Z,0);this.J(this.VN,0);this.J(this.TR,0);this.Bb(this.TR);this.Z.Eq=[this,this.BCW
];this.TR.ZG(A._GetAutoObject(A.aco.Aqx));},_Done:function(){this.__proto__=C.AhV;
this.Z._Done();this.VN._Done();this.TR._Done();C.AhV._Done.call(this);},_ReInit:
function(){C.AhV._ReInit.call(this);this.Z._ReInit();this.VN._ReInit();this.TR._ReInit(
);},_Mark:function(D){var B;C.AhV._Mark.call(this,D);if((B=this.Z)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.VN)._cycle!=D)B._Mark(B._cycle=D);if((B=this.TR)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Demonstrator::AnimalSelectionActions"};C.VN={
_Init:function(aArg){C.AuW._Init.call(this,aArg);this.__proto__=C.VN;this.T(A.aaR(
A.acf.A63));},_ReInit:function(){C.AuW._ReInit.call(this);this.T(A.aaR(A.acf.A63
));},_className:"Demonstrator::ActionsHeader"};C.AME={Background:null,X4:null,Z:
null,AcP:null,ZW:null,ZV:null,AcO:null,Akm:null,Akn:null,Ako:null,Akp:null,Akq:null
,AhB:false,Init:function(aArg){var B;A.zX([this,this.ALe],[B=A._GetAutoObject(A.
aco.GP),B.AFa,B.Asl],0);A.pe([this,this.ALe],this);},AkD:function(G){this.Asd(true
);},AkC:function(G){this.Asd(false);},Asd:function(E){if(this.AhB===E)return;this.
AhB=E;this.X4.Asd(E);A.pe([this,this.Bgp],this);},ALe:function(G){var BC4=A._GetAutoObject(
A.aco.GP).AfA===2;A._GetAutoObject(A.Device.Helper).JH(this.ZV,BC4);},Bgp:function(
G){var B;if(this.AhB)this.H(A.abI(this.M,(B=this.X4.M)[3]-B[1]));else this.H(A.abI(
this.M,((B=this.X4.M)[3]-B[1])+((B=this.Z.De(0x401))[3]-B[1])));},_Init:function(
aArg){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this
},0);C.VN._Init.call(this.X4={I:this},0);A.Core.Z._Init.call(this.Z={I:this},0);
C.AcP._Init.call(this.AcP={I:this},0);C.ZW._Init.call(this.ZW={I:this},0);C.ZV._Init.
call(this.ZV={I:this},0);C.AcO._Init.call(this.AcO={I:this},0);A.acg.C_._Init.call(
this.Akm={I:this},0);A.acg.C_._Init.call(this.Akn={I:this},0);A.acg.C_._Init.call(
this.Ako={I:this},0);A.acg.C_._Init.call(this.Akp={I:this},0);A.acg.C_._Init.call(
this.Akq={I:this},0);this.__proto__=C.AME;var B;this.H(Ac5);this.Background.A1(0x3F
);this.Background.H(Ac5);this.X4.A1(0x1D);this.X4.H(Cg);this.Z.H(LL);this.Z.J5(1
);this.AcP.H(Ah9);this.AcP.Af(true);this.ZW.H(Aos);this.ZW.Af(true);this.ZV.H(NG
);this.ZV.Af(true);this.AcO.H(Xw);this.AcO.Af(true);this.Akm.DE(Tp);this.Akm.DO(
M0);this.Akm.L(A.jb.Bc);this.Akn.DE(Alm);this.Akn.DO(Ac6);this.Akn.L(A.jb.Bc);this.
Ako.DE(Ah_);this.Ako.DO(Aav);this.Ako.L(A.jb.Bc);this.Akp.DE(Va);this.Akp.DO(Aot
);this.Akp.L(A.jb.Bc);this.Akq.DE(Aou);this.Akq.DO(Aov);this.Akq.L(A.jb.Bc);this.
J(this.Background,0);this.J(this.X4,0);this.J(this.Z,0);this.J(this.AcP,0);this.
J(this.ZW,0);this.J(this.ZV,0);this.J(this.AcO,0);this.J(this.Akm,0);this.J(this.
Akn,0);this.J(this.Ako,0);this.J(this.Akp,0);this.J(this.Akq,0);this.X4.A$h([this
,this.AkD]);this.X4.A$g([this,this.AkC]);this.Z.Eq=[this,this.Bgp];this.ZW.BoH([
B=A._GetAutoObject(A.aco.GP),B.AFa,B.Asl]);this.Init(aArg);},_Done:function(){this.
__proto__=A.Core.P;this.Background._Done();this.X4._Done();this.Z._Done();this.AcP.
_Done();this.ZW._Done();this.ZV._Done();this.AcO._Done();this.Akm._Done();this.Akn.
_Done();this.Ako._Done();this.Akp._Done();this.Akq._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Background._ReInit();this.
X4._ReInit();this.Z._ReInit();this.AcP._ReInit();this.ZW._ReInit();this.ZV._ReInit(
);this.AcO._ReInit();this.Akm._ReInit();this.Akn._ReInit();this.Ako._ReInit();this.
Akp._ReInit();this.Akq._ReInit();},_Mark:function(D){var B;A.Core.P._Mark.call(this
,D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.X4)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Z)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcP
)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ZW)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.ZV)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AcO)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.Akm)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Akn)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Ako)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Akp)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Akq)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::ActionsMenu"};C.Jz={YQ:null,Ahn:null,Bn:null,C_:null,Agp:function(
G){},A1v:function(s){this.Agp(s);},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.acg.Ap._Init.call(this.YQ={I:this},0);A.acg.Ap._Init.call(this.Ahn={I:this
},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acg.C_._Init.call(this.C_={I:this
},0);this.__proto__=C.Jz;this.H(Cg);this.YQ.H(Aow);this.YQ.L(A.jb.Text);this.Ahn.
H(AfT);this.Ahn.L(A.jb.Text);this.Ahn.Cx(0);this.Bn.J7(Kb);this.Bn.KF(Oq);this.Bn.
DE(Qq);this.Bn.DO(M0);this.C_.DE(Qq);this.C_.DO(Oq);this.C_.L(A.jb.Bc);this.J(this.
YQ,0);this.J(this.Ahn,0);this.J(this.Bn,0);this.J(this.C_,0);this.YQ.Ax(A.aaL(A.
aci.T4));this.Ahn.Ax(A.aaL(A.aci.AUH));this.Bn.BH=[this,this.A1v];},_Done:function(
){this.__proto__=A.Core.P;this.YQ._Done();this.Ahn._Done();this.Bn._Done();this.
C_._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P._ReInit.call(
this);this.YQ._ReInit();this.Ahn._ReInit();this.Bn._ReInit();this.C_._ReInit();}
,_Mark:function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.YQ)._cycle!=D)B.
_Mark(B._cycle=D);if((B=this.Ahn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.C_)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::ActionsItem"};C.ZW={AfB:null,DU:null,YP:null,BY:null,Nq:null,AhR:
null,AOc:0,Init:function(aArg){A.pe([this,this.Hh],this);},Agp:function(G){var IJ=
A.ab0(this.YP.String,0,10);var Im=false;switch(A._GetAutoObject(A.aco.GP).AfA){case
2:if(A._GetAutoObject(A.acq.W9).ACp)Im=A._GetAutoObject(A.aco.GP).BDh(IJ);break;
case 0:case 1:Im=A._GetAutoObject(A.aco.GP).Bhp(IJ);break;default:A.ab5("%s%e",Atd
,A._GetAutoObject(A.aco.GP).AfA);}if(Im){IJ=IJ+1;this.YP.R(IJ.toFixed());}},BCA:
function(G){var AJS=null;var AK4=0;switch(A._GetAutoObject(A.aco.GP).AfA){case 2:{
AJS=A.aaL(A.ach.Arn);AK4=276;}break;case 0:{AJS=A.aaL(A.ach.Aj8);AK4=900;}break;
case 1:{AJS=A.aaL(C.Ayd);AK4=276;}break;default:A.ab5("%s%e",Atd,A._GetAutoObject(
A.aco.GP).AfA);}this.YP.R(((AK4*1000000000000)+(A.abY(this.YP.String,0,10)%1000000000000
)).toFixed());this.YQ.Ax(AJS);},Hh:function(G){var F;if(!!this.AfB)this.ATM((F=this.
AfB,F[1].call(F[0])));A.pe([this,this.BCA],this);A.we(this,0);},BoH:function(E){
if(A.aaZ(this.AfB,E))return;if(!!this.AfB)A.z$([this,this.Hh],this.AfB,0);this.AfB=
E;if(!!E)A.zX([this,this.Hh],this.AfB,0);if(!!E)A.pe([this,this.Hh],this);},ATM:
function(E){var F;if(this.AOc===E)return;this.AOc=E;if(!!this.AfB)(F=this.AfB,F[
2].call(F[0],E));A.abo([this,this.A9A,this.ATM],0);},A9A:function(){return this.
AOc;},_Init:function(aArg){C.Jz._Init.call(this,aArg);A.acr.DU._Init.call(this.DU={
I:this},0);C.Aky._Init.call(this.YP={I:this},0);A.acg.BY._Init.call(this.BY={I:this
},0);A.acg.Ap._Init.call(this.Nq={I:this},0);C.AhR._Init.call(this.AhR={I:this},
0);this.__proto__=C.ZW;this.DU.H(Ayq);this.DU.Asc(120);this.DU.GT=30;this.DU.ATK(
A.jb.Rx);this.DU.A_J(A.jb.CV);this.DU.A_O(A.jb.CV);this.DU.ATL(A.jb.Rx);this.DU.
A_P(A.jb.Text);this.DU.A_K(A.jb.AV);this.DU.A_Q(A.jb.Bm);this.DU.A_N(A.jb.AV);this.
DU.A_M(A.jb.Rx);this.Bn.J7(Ayr);this.Bn.DO(Pm);this.YP.H(RD);this.YP.R(Ays);this.
YP.L(A.jb.Text);this.BY.H(Vb);this.BY.NB(2);this.BY.L(A.jb.Text);this.Nq.H(Ate);
this.Nq.L(A.jb.Text);this.Nq.A6(0xC);this.Nq.Cx(3);this.J(this.DU,-2);this.J(this.
YP,-1);this.J(this.BY,0);this.J(this.Nq,0);this.DU.Au([this,this.A9A,this.ATM]);
this.DU.A_W(this.AhR);this.DU.Ar6(A.aaL(A.fl.Bh));this.DU.Aw5(A.aaL(A.fl.Bh));this.
Nq.Ax(A.aaL(A.ach.AjF));this.Init(aArg);},_Done:function(){this.__proto__=C.Jz;this.
DU._Done();this.YP._Done();this.BY._Done();this.Nq._Done();this.AhR._Done();C.Jz.
_Done.call(this);},_ReInit:function(){C.Jz._ReInit.call(this);this.DU._ReInit();
this.YP._ReInit();this.BY._ReInit();this.Nq._ReInit();this.AhR._ReInit();this.DU.
Ar6(A.aaL(A.fl.Bh));this.DU.Aw5(A.aaL(A.fl.Bh));},_Mark:function(D){var B;C.Jz._Mark.
call(this,D);if((B=this.AfB)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
DU)._cycle!=D)B._Mark(B._cycle=D);if((B=this.YP)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.BY)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Nq)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.AhR)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ScanIdAction"
};C.AcP={UY:null,O_:null,A5m:0,Init:function(aArg){var B;A.zX([this,this.BCc],[B=
A._GetAutoObject(A.aco.GP),B.ATq,B.AUe],0);A.zX([this,this.AA_],[B=A._GetAutoObject(
A.Device.Device),B.ArV,B.AtG],0);A.pe([this,this.AA_],this);},Aj:function(Ae){C.
Jz.Aj.call(this,Ae);this.O_.Y(!A._GetAutoObject(A.aco.GP).AxM);},Agp:function(G){
var B;A._GetAutoObject(A.aco.GP).Bf3(this);},AA_:function(G){if(A._GetAutoObject(
A.Device.Device).TemperatureUnit!==this.A5m){switch(A._GetAutoObject(A.Device.Device
).TemperatureUnit){case 0:this.O_.R(A.abk(A._GetAutoObject(A.aco.GP).Xb/100,0,1)
);break;case 1:{var AuL=A._GetAutoObject(A.Device.Converter).AV0(A._GetAutoObject(
A.aco.GP).Xb/100,0,A._GetAutoObject(A.Device.Device).TemperatureUnit);this.O_.R(
A.abk(AuL,0,1));}break;default:A.ab5("%s%e",Ayt,A._GetAutoObject(A.Device.Device
).TemperatureUnit);}this.A5m=A._GetAutoObject(A.Device.Device).TemperatureUnit;}
},BBX:function(G){var B;var AgG=A.abX(this.O_.String,0);AgG=A._GetAutoObject(A.Device.
Converter).AV0(AgG,A._GetAutoObject(A.Device.Device).TemperatureUnit,0);AgG*=100;
A._GetAutoObject(A.aco.GP).AGf(Math.round(AgG)|0);},BCc:function(G){this.An();},
_Init:function(aArg){C.Jz._Init.call(this,aArg);A.acs.UY._Init.call(this.UY={I:this
},0);C.O_._Init.call(this.O_={I:this},0);this.__proto__=C.AcP;var B;this.UY.H(Ayu
);this.UY.A$a(A.aaR(A.acf.A6d));this.O_.H(Aln);this.O_.R(Ayv);this.O_.L(A.jb.Text
);this.O_.Bng(true);this.A5m=A._GetAutoObject(A.Device.Device).TemperatureUnit;this.
J(this.UY,0);this.J(this.O_,0);this.YQ.Ax(A.aaL(A.ach.Ahi));this.UY.Au([B=A._GetAutoObject(
A.aco.GP),B.ATq,B.AUe]);this.UY.OnSetAppearance(A._GetAutoObject(A.acx.Avf));this.
O_.Dl=[this,this.BBX];this.Init(aArg);},_Done:function(){this.__proto__=C.Jz;this.
UY._Done();this.O_._Done();C.Jz._Done.call(this);},_ReInit:function(){C.Jz._ReInit.
call(this);this.UY._ReInit();this.O_._ReInit();this.UY.A$a(A.aaR(A.acf.A6d));},_Mark:
function(D){var B;C.Jz._Mark.call(this,D);if((B=this.UY)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.O_)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::TemperatureAction"
};C.Arx={Q:null,BY:null,Bn:null,Ag0:null,Ank:null,Anj:null,ArC:null,Text:null,Hr:
null,Ap:null,CZ:null,ArB:null,ArD:null,Apw:false,Bl:function(aSize){this.Hr.H(A.
abK(this.Hr.M,aSize));this.BY.AxU(1);this.BY.JC(0,40);this.BY.Fp(0,aSize[0]-20,20
,12.5,12.5,-90,90,10);this.BY.Fp(0,20,20,12.5,12.5,90,270,10);this.BY.V7(0);},Aj:
function(Ae){var B;var F;A.Core.P.Aj.call(this,Ae);var IL=((Ae&0x40)===0x40);if(
IL){if(!!this.Q)this.Text.R((F=this.Q,F[1].call(F[0])));this.Ag0.Aq(true);this.Ap.
Y(false);}else{if(!!this.Q)this.Text.R((F=this.Q,F[1].call(F[0])));this.Ag0.Aq(false
);this.CZ.Y(false);this.Ap.Y(true);}this.Apw=IL;},Agp:function(G){var B;if(!((this.
U&0x80)===0x80))this.Ir().ANs(this);},A9f:function(G){},BbV:function(s){this.A9f(
s);},Blp:function(G){var B;var F;if(!this.Q||!(F=this.Q,F[1].call(F[0])).length)
this.CZ.H(A.abM(this.CZ.M,A.aaI(this.Text.M)[0]));else{this.CZ.H(A.abM(this.CZ.M
,this.Text.APr(0)[2]+2));this.CZ.H(A.abO(this.CZ.M,this.Text.APr(0)[1]));this.CZ.
H(A.abI(this.CZ.M,(B=this.Text.APr(0))[3]-B[1]));}this.Ap.H(A.abM(this.Ap.M,this.
Text.M[0]-((B=this.Ap.M)[2]-B[0])));},A9d:function(G){},BbU:function(s){this.A9d(
s);},Au:function(E){if(A.aaZ(this.Q,E))return;if(!!this.Q)A.z$([this,this.Hh],this.
Q,0);this.Q=E;if(!!E)A.zX([this,this.Hh],E,0);if(!!E)A.pe([this,this.Hh],this);}
,Hh:function(G){this.An();},BmV:function(G){var B;if(((this.U&0x80)===0x80))this.
Ir().AC$(this);},Bf_:function(G){},_Init:function(aArg){A.Core.P._Init.call(this
,aArg);A.Graphics.HB._Init.call(this.BY={I:this},0);A.Core.Bn._Init.call(this.Bn={
I:this},0);A.acl.TY._Init.call(this.Ag0={I:this},0);A.Core.BG._Init.call(this.Ank={
I:this},0);A.Core.BG._Init.call(this.Anj={I:this},0);A.Core.BG._Init.call(this.ArC={
I:this},0);A.acg.Text._Init.call(this.Text={I:this},0);A.acg.Hr._Init.call(this.
Hr={I:this},0);A.acg.Ap._Init.call(this.Ap={I:this},0);A.acg.AL._Init.call(this.
CZ={I:this},0);A.Core.BG._Init.call(this.ArB={I:this},0);A.Core.BG._Init.call(this.
ArD={I:this},0);this.__proto__=C.Arx;var B;this.H(AfU);this.Bn.A1(0x3F);this.Bn.
J7(Kb);this.Bn.KF(Aox);this.Bn.DE(IA);this.Bn.DO(RB);this.Ag0.Fu(530);this.Ag0.UF(
530);this.Ank.Filter=143;this.Anj.Filter=45;this.ArC.Filter=1;this.Text.A1(0x3F);
this.Text.H(AfU);this.Text.Jj(true);this.Text.A6(0x12);this.Text.L(0xFFB3B3B3);this.
Hr.H(AfU);this.Hr.L(0xFFB3B3B3);this.Hr.NB(1);this.Ap.H(Aoy);this.CZ.H(Atf);this.
CZ.L(0xFFB3B3B3);this.CZ.Y(false);this.ArB.Filter=138;this.ArD.Filter=137;this.J(
this.Bn,0);this.J(this.Text,0);this.J(this.Hr,0);this.J(this.Ap,0);this.J(this.CZ
,0);this.Bn.Lx=[this,this.Agp];this.Ag0.Q=[B=this.CZ,B.Ft,B.Y];this.Ank.BH=[this
,this.BbV];this.Ank.D3=[this,this.BbV];this.Anj.BH=[this,this.BbU];this.Anj.D3=[
this,this.BbU];this.ArC.BH=[this,this.BmV];this.Text.Rk([this,this.Blp]);this.Text.
S(A.aaL(A.fl.Ak));this.Hr.ZL(this.BY);this.Ap.Ax(null);this.ArB.BH=[this,this.Bf_
];this.ArD.BH=[this,this.Bf_];},_Done:function(){this.__proto__=A.Core.P;this.BY.
_Done();this.Bn._Done();this.Ag0._Done();this.Ank._Done();this.Anj._Done();this.
ArC._Done();this.Text._Done();this.Hr._Done();this.Ap._Done();this.CZ._Done();this.
ArB._Done();this.ArD._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.
P._ReInit.call(this);this.BY._ReInit();this.Bn._ReInit();this.Ag0._ReInit();this.
Ank._ReInit();this.Anj._ReInit();this.ArC._ReInit();this.Text._ReInit();this.Hr.
_ReInit();this.Ap._ReInit();this.CZ._ReInit();this.ArB._ReInit();this.ArD._ReInit(
);this.Text.S(A.aaL(A.fl.Ak));},_Mark:function(D){var B;A.Core.P._Mark.call(this
,D);if((B=this.Q)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.BY)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Ag0)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ank)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Anj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ArC)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Hr)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ap)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
CZ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ArB)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.ArD)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::InputView"
};C.AeH={Background:null,YF:null,_Init:function(aArg){A.Core.P._Init.call(this,aArg
);A.acg.AL._Init.call(this.Background={I:this},0);C.YF._Init.call(this.YF={I:this
},0);this.__proto__=C.AeH;var B;this.H(Xx);this.Background.H(Xx);this.YF.A1(0x1D
);this.YF.H(Atg);this.J(this.Background,0);this.J(this.YF,0);this.YF.Au([B=A._GetAutoObject(
A.aco.Ag2),B.A97,B.AGa]);},_Done:function(){this.__proto__=A.Core.P;this.Background.
_Done();this.YF._Done();A.Core.P._Done.call(this);},_ReInit:function(){A.Core.P.
_ReInit.call(this);this.Background._ReInit();this.YF._ReInit();},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.Background)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.YF)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::FilterRow"
};C.O_={Init:function(aArg){var B;A.zX([this,this.AA_],[B=A._GetAutoObject(A.Device.
Device),B.ArV,B.AtG],0);A.pe([this,this.AA_],this);},Aj:function(Ae){var B;C.Aky.
Aj.call(this,Ae);var IL=((this.U&0x40)===0x40);if(!IL&&(this.String.length>0))this.
Text.R(((this.String+Ath)+A._GetAutoObject(A.acj.Temperature).Al0())+String.fromCharCode(
0x0A));else this.Text.R(this.String+String.fromCharCode(0x0A));if(this.D9>this.String.
length)this.D9=this.String.length;},AA_:function(G){this.An();},_Init:function(aArg
){C.Aky._Init.call(this,aArg);this.__proto__=C.O_;this.Init(aArg);},_className:"Demonstrator::TemperatureInputView"
};C.Aky={B_:null,Dl:null,I6:null,Cs:null,AmS:null,Sv:null,HJ:null,Bn:null,Text:null
,CZ:null,AqP:null,Asx:null,BY:null,Hr:null,ArR:null,Arj:null,Aq2:null,String:A.jV
,D9:0,AR:0xFFB3B3B3,Awe:15,AOk:false,LP:false,Bl:function(aSize){this.Hr.H(A.abK(
this.Hr.M,aSize));this.BY.AxU(1);this.BY.JC(0,40);this.BY.Fp(0,aSize[0]-20,20,12.5
,12.5,-90,90,10);this.BY.Fp(0,20,20,12.5,12.5,90,270,10);this.BY.V7(0);},Aj:function(
Ae){var B;A.acn.Jn.Aj.call(this,Ae);if(((Ae&0x40)===0x40))this.I6.Aq(true);else{
this.I6.Aq(false);this.CZ.Y(false);}},A5x:function(G){var B;var Bf=this.Text.M;var
NO=0;var NP=0;if(this.CZ.Ev[0]<Bf[0])NO=Bf[0]-this.CZ.Ev[0];if(this.CZ.Ev[0]>Bf[
2])NO=Bf[2]-this.CZ.Ev[0];if(this.CZ.Ev[1]<Bf[1])NP=Bf[1]-this.CZ.Ev[1];if(this.
CZ.EG[1]>Bf[3])NP=Bf[3]-this.CZ.EG[1];if(!!NO||!!NP)this.Text.Gi(A.abf(this.Text.
Bs,[NO,NP]));NO=this.Text.Bs[0];NP=this.Text.Bs[1];var C8=[(B=this.Text.De())[2]-
B[0],B[3]-B[1]];if(C8[0]<=((B=this.Text.M)[2]-B[0]))NO=0;if(C8[1]<=((B=this.Text.
M)[3]-B[1]))NP=0;this.Text.Gi([NO,NP]);},AmA:function(G){if(!this.B_)return;var A4Y=
this.Text.AHi(this.D9);var pos=this.Text.Afx(A4Y);this.CZ.DO(A.abe(pos,[0,this.B_.
Ascent]));this.CZ.DE(A.abf(pos,[0,this.B_.Descent]));if(this.I6.Bw){this.I6.Aq(false
);this.I6.Aq(true);}if(this.LP){A.pe([this,this.A5x],this);this.LP=false;}},AA6:
function(G){if(!this.A7Z(0x80))this.Ir().ANs(this);var EK=this.Text.AUL(this.Bn.
H5);var Vx=this.Text.An5(EK);if(Vx!==this.D9){this.D9=Vx;A.pe([this,this.AmA],this
);this.LP=true;}},AAZ:function(G){if(!this.B_)return;var EK=this.Text.AHi(this.D9
);if(this.Cs.CR===6){EK=[EK[0]-1,EK[1]];if(this.Text.An5(EK)===this.D9){EK=[EK[0
],EK[1]-1];EK=[this.Text.ADy(EK[1]).length,EK[1]];}}if(this.Cs.CR===7){EK=[EK[0]+
1,EK[1]];if(this.Text.An5(EK)===this.D9){EK=[EK[0],EK[1]+1];EK=[0,EK[1]];}}var Vx=
this.Text.An5(EK);if(Vx!==this.D9){this.D9=Vx;A.pe([this,this.AmA],this);this.LP=
true;}},BfU:function(G){if(!this.D9)return;this.R(A.ab1(this.String,this.D9-1,1)
);this.D9=this.D9-1;this.LP=true;A.pe(this.Dl,this);},AA0:function(G){if(this.D9>=
this.String.length)return;this.R(A.ab1(this.String,this.D9,1));this.LP=true;A.pe(
this.Dl,this);},BfZ:function(G){if(this.String.length>=this.Awe)return;var BAa=this.
HJ.Dz;var AuJ=String.fromCharCode(BAa);this.R(A.abU(this.String,AuJ,this.D9));this.
D9=this.D9+AuJ.length;this.LP=true;A.pe(this.Dl,this);},R:function(E){if(this.String===
E)return;this.String=E;if(this.D9>(E.length+1))this.D9=E.length;this.Text.R(E+String.
fromCharCode(0x0A));this.LP=true;this.Text.Gi(Kb);},L:function(E){if(this.AR===E
)return;this.AR=E;this.Text.L(E);this.CZ.L(E);this.Hr.L(E);},S:function(E){if(this.
B_===E)return;this.B_=E;this.Text.S(E);this.LP=true;this.Text.Gi(Kb);},Bf$:function(
G){if(this.AOk===false)return;if(this.String.indexOf(String.fromCharCode(0x2E),0
)>=0)return;if(this.String.length>=this.Awe)return;this.R(A.abU(this.String,Tq,this.
D9));this.D9=this.D9+1;this.LP=true;A.pe(this.Dl,this);},BcH:function(s){this.Bf$(
s);},Bng:function(E){if(this.AOk===E)return;this.AOk=E;if(E===false){var BgS=this.
String.indexOf(String.fromCharCode(0x2E),0);if(BgS>=0)this.R(A.abV(this.String,BgS
));}this.LP=true;this.Text.Gi(Kb);},Bol:function(E){if(this.Awe===E)return;this.
Awe=E;this.R(A.abV(this.String,E));this.LP=true;this.Text.Gi(Kb);},BB5:function(
G){if(this.A7Z(0x80)){this.Ir().AC$(this);this.Ct(0x10,0x0);}this.An();},BBT:function(
G){var Vx=this.String.length;if(Vx!==this.D9){this.D9=Vx;A.pe([this,this.AmA],this
);this.LP=true;}},BBW:function(G){if(!!this.D9){this.D9=0;A.pe([this,this.AmA],this
);this.LP=true;}},_Init:function(aArg){A.acn.Jn._Init.call(this,aArg);A.acl.TY._Init.
call(this.I6={I:this},0);A.Core.BG._Init.call(this.Cs={I:this},0);A.Core.BG._Init.
call(this.AmS={I:this},0);A.Core.BG._Init.call(this.Sv={I:this},0);A.Core.BG._Init.
call(this.HJ={I:this},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acg.Text._Init.
call(this.Text={I:this},0);A.acg.C_._Init.call(this.CZ={I:this},0);A.Core.BG._Init.
call(this.AqP={I:this},0);A.Core.BG._Init.call(this.Asx={I:this},0);A.Graphics.HB.
_Init.call(this.BY={I:this},0);A.acg.Hr._Init.call(this.Hr={I:this},0);A.Core.BG.
_Init.call(this.ArR={I:this},0);A.Core.BG._Init.call(this.Arj={I:this},0);A.Core.
BG._Init.call(this.Aq2={I:this},0);this.__proto__=C.Aky;var B;this.H(AfU);this.I6.
B5=false;this.I6.Cy=true;this.I6.Fu(500);this.I6.UF(500);this.Cs.Filter=147;this.
AmS.Filter=45;this.Sv.Filter=44;this.HJ.Filter=143;this.Bn.A1(0x3F);this.Bn.J7(RB
);this.Bn.KF(IA);this.Bn.DE(Aox);this.Bn.DO(Kb);this.Bn.AFX(3);this.Text.A1(0x3F
);this.Text.H(AfU);this.Text.LB(false);this.Text.A6(0x12);this.Text.R(A.jV);this.
Text.L(0xFFB3B3B3);this.CZ.DE(Ati);this.CZ.DO(Aoz);this.CZ.A$N(2);this.CZ.A$M(2);
this.CZ.L(0xFFB3B3B3);this.CZ.Y(false);this.AqP.Filter=138;this.Asx.Filter=137;this.
Hr.H(AfU);this.Hr.L(0xFFB3B3B3);this.Hr.NB(1);this.ArR.Filter=1;this.Arj.Filter=
41;this.Aq2.Filter=42;this.J(this.Bn,0);this.J(this.Text,0);this.J(this.CZ,0);this.
J(this.Hr,0);this.I6.Q=[B=this.CZ,B.Ft,B.Y];this.Cs.BH=[this,this.AAZ];this.Cs.D3=[
this,this.AAZ];this.AmS.BH=[this,this.BfU];this.AmS.D3=[this,this.BfU];this.Sv.BH=[
this,this.AA0];this.Sv.D3=[this,this.AA0];this.HJ.BH=[this,this.BfZ];this.HJ.D3=[
this,this.BfZ];this.Bn.BH=[this,this.AA6];this.Text.Rk([this,this.AmA]);this.Text.
S(A.aaL(A.fl.Ak));this.B_=A.aaL(A.fl.Ak);this.AqP.BH=[this,this.BcH];this.Asx.BH=[
this,this.BcH];this.Hr.ZL(this.BY);this.ArR.BH=[this,this.BB5];this.Arj.BH=[this
,this.BBW];this.Aq2.BH=[this,this.BBT];},_Done:function(){this.__proto__=A.acn.Jn;
this.I6._Done();this.Cs._Done();this.AmS._Done();this.Sv._Done();this.HJ._Done();
this.Bn._Done();this.Text._Done();this.CZ._Done();this.AqP._Done();this.Asx._Done(
);this.BY._Done();this.Hr._Done();this.ArR._Done();this.Arj._Done();this.Aq2._Done(
);A.acn.Jn._Done.call(this);},_ReInit:function(){A.acn.Jn._ReInit.call(this);this.
I6._ReInit();this.Cs._ReInit();this.AmS._ReInit();this.Sv._ReInit();this.HJ._ReInit(
);this.Bn._ReInit();this.Text._ReInit();this.CZ._ReInit();this.AqP._ReInit();this.
Asx._ReInit();this.BY._ReInit();this.Hr._ReInit();this.ArR._ReInit();this.Arj._ReInit(
);this.Aq2._ReInit();this.Text.S(A.aaL(A.fl.Ak));this.S(A.aaL(A.fl.Ak));},_Mark:
function(D){var B;A.acn.Jn._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(
B._cycle=D);if((B=this.Dl)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.
I6)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Cs)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.AmS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Sv)._cycle!=D)B._Mark(B._cycle=
D);if((B=this.HJ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(
B._cycle=D);if((B=this.Text)._cycle!=D)B._Mark(B._cycle=D);if((B=this.CZ)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.AqP)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Asx)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);
if((B=this.Hr)._cycle!=D)B._Mark(B._cycle=D);if((B=this.ArR)._cycle!=D)B._Mark(B.
_cycle=D);if((B=this.Arj)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Aq2)._cycle!=
D)B._Mark(B._cycle=D);},_className:"Demonstrator::NumberInput"};C.AcO={LabelDataSync:
null,Agp:function(G){var B;A.pe([B=A._GetAutoObject(A.acq.W9),B.BDs],this);},_Init:
function(aArg){C.Jz._Init.call(this,aArg);A.kR.CG._Init.call(this.LabelDataSync={
I:this},0);this.__proto__=C.AcO;this.LabelDataSync.H(Atj);this.LabelDataSync.R(A.
aaR(A.acf.A6S));this.LabelDataSync.L(A.jb.Text);this.J(this.LabelDataSync,0);this.
YQ.Ax(A.aaL(C.AVR));this.LabelDataSync.S(A.aaL(A.fl.Ag));this.LabelDataSync.AZ(A.
aaL(A.fl.Ak));},_Done:function(){this.__proto__=C.Jz;this.LabelDataSync._Done();
C.Jz._Done.call(this);},_ReInit:function(){C.Jz._ReInit.call(this);this.LabelDataSync.
_ReInit();this.LabelDataSync.R(A.aaR(A.acf.A6S));this.LabelDataSync.S(A.aaL(A.fl.
Ag));this.LabelDataSync.AZ(A.aaL(A.fl.Ak));},_Mark:function(D){var B;C.Jz._Mark.
call(this,D);if((B=this.LabelDataSync)._cycle!=D)B._Mark(B._cycle=D);},_className:
"Demonstrator::SyncAction"};C.AVR={_class:function(){return A.aci.Al;},0:{FileName:
"./res_index/DemonstratorSyncIcon.png",Format:A._PIXEL_FORMAT_NATIVE,NoOfFrames:
1,FrameSize:[50,60],FrameDelay:0,_this:null}};C.Abx={TimespanDaysToString:null,AvN:
function(aIndex){if(this.Arc()>aIndex)return this.TimespanDaysToString.BT(aIndex
);A.ab5("%s",Alo);return A.jV;},Arc:function(){return 4;},C9:function(aIndex){var
Ajm=0;switch(aIndex){case 0:Ajm=0;break;case 1:Ajm=1;break;case 2:Ajm=2;break;case
3:Ajm=3;break;default:throw new Error(Ayw+aIndex.toFixed());}return Ajm;},_Init:
function(aArg){A.acr.V8._Init.call(this,aArg);A.Device.TimespanDaysToString._Init.
call(this.TimespanDaysToString={I:this},0);this.__proto__=C.Abx;},_Done:function(
){this.__proto__=A.acr.V8;this.TimespanDaysToString._Done();A.acr.V8._Done.call(
this);},_ReInit:function(){A.acr.V8._ReInit.call(this);this.TimespanDaysToString.
_ReInit();},_Mark:function(D){var B;A.acr.V8._Mark.call(this,D);if((B=this.TimespanDaysToString
)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::DatePickerUnitDD"};C.
BHg={GO:0,AWz:1,Hm:2,Year:3};C.AC8={_class:function(){return A.aci.Al;},0:{FileName:
"./res_index/DemonstratorEarTagIcon.png",Format:A._PIXEL_FORMAT_ALPHA8,NoOfFrames:
2,FrameSize:[37,37],FrameDelay:0,_this:null}};C.Ayd={_class:function(){return A.
aci.Al;},0:{FileName:"./res_index/DemonstratorTransponderEarTagIcon.png",Format:
A._PIXEL_FORMAT_ALPHA8,NoOfFrames:2,FrameSize:[37,37],FrameDelay:0,_this:null}};
C.ZV={Aew:null,Init:function(aArg){var Aw=A._NewObject(A.Core.Bq,0);Aw.Initialize(
A._GetAutoObject(A.Device.Helper).Dt());var A2F=Aw.Format(Iz);this.Aew.R(A2F);},
Agp:function(G){var B;var JN=this.Aew.String;var O;O=JN.indexOf(String.fromCharCode(
0x2E),0);while(O>=0){JN=A.ab1(JN,O,1);O=JN.indexOf(String.fromCharCode(0x2E),O);
}JN=JN+Ayx;JN=JN+A._GetAutoObject(A.acj.VY).ADt(JN).toFixed();var A2F=A._GetAutoObject(
A.Device.AkU).BgG(JN);A._GetAutoObject(A.aco.GP).BDi(((B=(A2F|0))<0)?B+0x100000000:
B);},_Init:function(aArg){C.Jz._Init.call(this,aArg);C.AOh._Init.call(this.Aew={
I:this},0);this.__proto__=C.ZV;this.Aew.H(RD);this.Aew.L(A.jb.Text);this.Aew.Bol(
10);this.J(this.Aew,-1);this.YQ.Ax(A.aaL(A.ach.Arn));this.Init(aArg);},_Done:function(
){this.__proto__=C.Jz;this.Aew._Done();C.Jz._Done.call(this);},_ReInit:function(
){C.Jz._ReInit.call(this);this.Aew._ReInit();},_Mark:function(D){var B;C.Jz._Mark.
call(this,D);if((B=this.Aew)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ScanDateAction"
};C.AfA={BHu:0,BHq:1,VY:2,LAST:3};C.AhR={AhS:null,AvN:function(aIndex){if(this.Arc(
)>aIndex)return this.AhS.BT(aIndex);A.ab5("%s",Alo);return A.jV;},Arc:function(){
return 3;},_Init:function(aArg){A.acr.V8._Init.call(this,aArg);C.AhS._Init.call(
this.AhS={I:this},0);this.__proto__=C.AhR;},_Done:function(){this.__proto__=A.acr.
V8;this.AhS._Done();A.acr.V8._Done.call(this);},_ReInit:function(){A.acr.V8._ReInit.
call(this);this.AhS._ReInit();},_Mark:function(D){var B;A.acr.V8._Mark.call(this
,D);if((B=this.AhS)._cycle!=D)B._Mark(B._cycle=D);},_className:"Demonstrator::ScanTypeDD"
};C.AhS={BT:function(A9){var Bd7=A9;var ALB=A.jV;switch(Bd7){case 2:ALB=A.aaR(A.
acf.VY);break;case 0:ALB=A.aaR(A.acf.Transponder);break;case 1:ALB=A.aaR(A.acf.BjF
);break;default:throw new Error(Ayy+Bd7.toFixed());}return ALB;},_Init:function(
aArg){A.Device.EnumToString._Init.call(this,aArg);this.__proto__=C.AhS;},_className:
"Demonstrator::ScanTypeToString"};C.AOh={Bf$:function(G){var BgT=0;var O=this.String.
indexOf(String.fromCharCode(0x2E),0);while(O>=0){BgT++;O++;O=this.String.indexOf(
String.fromCharCode(0x2E),O);}if(BgT>=2)return;if(this.String.length>=this.Awe)return;
this.R(A.abU(this.String,Tq,this.D9));this.D9=this.D9+1;this.LP=true;A.pe(this.Dl
,this);},_Init:function(aArg){C.Aky._Init.call(this,aArg);this.__proto__=C.AOh;}
,_className:"Demonstrator::DateInput"};
C._Init=function(){C.AWt.__proto__=A.acn.Menu;C.AVn.__proto__=A.Core.P;C.AM4.__proto__=
C.Ba;C.My.__proto__=A.Core.P;C.YF.__proto__=C.Arx;C.Aby.__proto__=A.Core.P;C.AvW.
__proto__=A.acn.AhM;C.ANg.__proto__=C.FG;C.AuW.__proto__=C.FG;C.Ba.__proto__=A.Core.
P;C.FG.__proto__=A.Core.P;C.AOi.__proto__=A.acn.AhK;C.AhV.__proto__=A.Core.P;C.AM$.
__proto__=C.AhV;C.VN.__proto__=C.AuW;C.AME.__proto__=A.Core.P;C.Jz.__proto__=A.Core.
P;C.ZW.__proto__=C.Jz;C.AcP.__proto__=C.Jz;C.Arx.__proto__=A.Core.P;C.AeH.__proto__=
A.Core.P;C.O_.__proto__=C.Aky;C.Aky.__proto__=A.acn.Jn;C.AcO.__proto__=C.Jz;C.Abx.
__proto__=A.acr.V8;C.ZV.__proto__=C.Jz;C.AhR.__proto__=A.acr.V8;C.AhS.__proto__=
A.Device.EnumToString;C.AOh.__proto__=C.Aky;};C._ReInit=function(){};C.DJ=function(
D){var B;if((B=C.Background[0]._this)&&(B._cycle!=D))B._Done(C.Background[0]._this=
null);if((B=C.ANC[0]._this)&&(B._cycle!=D))B._Done(C.ANC[0]._this=null);if((B=C.
AND[0]._this)&&(B._cycle!=D))B._Done(C.AND[0]._this=null);if((B=C.ANE[0]._this)&&(
B._cycle!=D))B._Done(C.ANE[0]._this=null);if((B=C.ANF[0]._this)&&(B._cycle!=D))B.
_Done(C.ANF[0]._this=null);if((B=C.AQK[0]._this)&&(B._cycle!=D))B._Done(C.AQK[0].
_this=null);if((B=C.Filter[0]._this)&&(B._cycle!=D))B._Done(C.Filter[0]._this=null
);if((B=C.ASv[0]._this)&&(B._cycle!=D))B._Done(C.ASv[0]._this=null);if((B=C.AjE[
0]._this)&&(B._cycle!=D))B._Done(C.AjE[0]._this=null);if((B=C.ANj[0]._this)&&(B.
_cycle!=D))B._Done(C.ANj[0]._this=null);if((B=C.AsN[0]._this)&&(B._cycle!=D))B._Done(
C.AsN[0]._this=null);if((B=C.AVW[0]._this)&&(B._cycle!=D))B._Done(C.AVW[0]._this=
null);if((B=C.AHO[0]._this)&&(B._cycle!=D))B._Done(C.AHO[0]._this=null);if((B=C.
AWK[0]._this)&&(B._cycle!=D))B._Done(C.AWK[0]._this=null);if((B=C.AVR[0]._this)&&(
B._cycle!=D))B._Done(C.AVR[0]._this=null);if((B=C.AC8[0]._this)&&(B._cycle!=D))B.
_Done(C.AC8[0]._this=null);if((B=C.Ayd[0]._this)&&(B._cycle!=D))B._Done(C.Ayd[0].
_this=null);};return C;})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
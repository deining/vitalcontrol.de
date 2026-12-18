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
);if(index.acr)throw new Error("The unit file 'DropDown.js' included twice!");index.
acr=(function(){var A=index;var C={};
var Cg="Text";var BC=[0,0,100,24];var E_=[0,0,100,1];var Ht=[0,0];var I6=[0,0,100
,120];var IB=[100,0];var Po=[100,120];var Qr=[0,120];var Qs=[90,0,100,60];var CK=[
0,0,0,0];var Fi=[0,0,240,40];var LL=[240,0];var Qt=[240,40];var Kc=[0,40];var Ot=[
210,0,240,40];var Qu=[0,0,240,50];var M1=[240,50];var RE=[0,50];
C.V$={Av3:function(aIndex){return A.jV;},Arz:function(){return 0;},_Init:function(
aArg){this.__proto__=C.V$;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;}
,_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DropDown::DDData"};C.AC1={
B_:null,Background:null,Text:null,Bc:null,V:Cg,L7:0xFF000000,A6r:0xFF454545,BaS:
0,K6:0,Ks:0x12,Jn:A.wg,Bl:function(aSize){var B;A.Core.P.Bl.call(this,aSize);this.
Text.H([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);this.Text.H([].concat(this.Text.M[0]+
this.Jn[0],this.Text.M.slice(1,4)));this.Text.H(A.abN(this.Text.M,this.Text.M[2]-
this.Jn[2]));this.Text.H(A.abP(this.Text.M,this.Text.M[1]+this.Jn[1]));this.Text.
H([].concat(this.Text.M.slice(0,3),this.Text.M[3]-this.Jn[3]));},Aj:function(Ae){
var B;A.Core.P.Aj.call(this,Ae);if(((Ae&0x20)===0x20)){this.Background.L(this.A6r
);this.Text.L(this.BaS);}else{this.Background.L(this.L7);this.Text.L(this.K6);}}
,Bnf:function(E){this.V=E;this.Text.R(E);},WZ:function(E){this.L7=E;this.Background.
L(E);},S:function(E){this.B_=E;this.Text.S(E);},A6:function(E){this.Ks=E;this.Text.
A6(E);},Hp:function(E){if(A.aaY(this.Jn,E))return;this.Jn=E;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);
A.acg.Text._Init.call(this.Text={I:this},0);A.acg.AL._Init.call(this.Bc={I:this}
,0);this.__proto__=C.AC1;this.H(BC);this.Background.A1(0x3F);this.Background.H(BC
);this.Background.L(0xBE000000);this.Text.A1(0x3F);this.Text.H(BC);this.Text.R(Cg
);this.Text.L(0xFFFFFFFF);this.Bc.A1(0x1D);this.Bc.H(E_);this.Bc.L(0x9EFFFFFF);this.
J(this.Background,0);this.J(this.Text,0);this.J(this.Bc,0);this.Text.S(A.aaL(A.fl.
Ak));this.B_=A.aaL(A.fl.Ag);},_Done:function(){this.__proto__=A.Core.P;this.Background.
_Done();this.Text._Done();this.Bc._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Background._ReInit();this.Text._ReInit();this.
Bc._ReInit();this.Text.S(A.aaL(A.fl.Ak));this.S(A.aaL(A.fl.Ag));},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Text)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Bc)._cycle!=D)B._Mark(B._cycle=D);},_className:
"DropDown::DDItem"};C.AOi={AE5:null,A_C:null,CO:null,If:null,Bn:null,BY:null,I3:
null,Gw:0,A0:0,GT:0,Ab$:0,ADf:false,A4k:function(G){if(this.Bn.JC>100){var Gk=this.
CO.A7T(this.Bn.H7);if(Gk<0)return;this.CO.GX(Gk);this.CO.HM(Gk,true,null,null);}
},BCs:function(G){var B;if(!this.Bn.N2){var Gk=this.CO.A7T(this.Bn.H7);if(Gk<0)return;
this.CO.GX(Gk);this.CO.HM(Gk,true,null,null);(B=this.AE5)?B[1].call(B[0],this):null;
}},AA7:function(G){this.Bn.Aq(true);},BoA:function(E){if(A.aa0(this.AE5,E))return;
this.AE5=E;},GX:function(E){this.Gw=E;this.CO.GX(E);},FS:function(){return this.
CO.Gw;},BB4:function(G){if(this.ADf){var Hd=A.abe(this.Bn.H7,this.Bn.N$);if((Hd[
1]>8)||(Hd[1]<-8)){this.Iu().AOs(this.If,Ht);this.Bn.Aq(false);}}},JH:function(E
){this.A0=E;this.CO.JH(E);},BoC:function(E){this.A_C=E;this.CO.Ho=E;},Afp:function(
E){this.GT=E;this.CO.Afp(E);},ATm:function(){return this.CO.GT;},Bnv:function(E){
if(this.ADf===E)return;this.ADf=E;},Ase:function(){return this.CO.A0;},Asz:function(
E){if(this.Ab$===E)return;this.Ab$=E;},BCz:function(G){},AdS:function(G){var B;var
VK=this.CO.M;var Aub=this.CO.Arx(0,this.CO.A0-1);var y1=(((VK[1]-Aub[1])*(VK[3]-
VK[1]))/(Aub[3]-Aub[1]))|0;var y2=(((VK[3]-Aub[1])*(VK[3]-VK[1]))/(Aub[3]-Aub[1]
))|0;if(y1<0)y1=0;if(y2>(VK[3]-VK[1]))y2=VK[3]-VK[1];this.I3.H([VK[2]-10,y1+VK[1
],VK[2],y2+VK[1]]);this.I3.Y(this.ADf);},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);A.Core.CO._Init.call(this.CO={I:this},0);A.Core.If._Init.call(this.If={
I:this},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acg.BY._Init.call(this.BY={
I:this},0);A.acg.AL._Init.call(this.I3={I:this},0);this.__proto__=C.AOi;this.H(I6
);this.CO.A1(0x3F);this.CO.H(I6);this.CO.GX(0);this.CO.JH(5);this.CO.Oh(C.AC1);this.
If.A1(0x3F);this.If.H(I6);this.If.AHj=false;this.If.Bal=false;this.Bn.A1(0x3F);this.
Bn.J8(Ht);this.Bn.KH(IB);this.Bn.DE(Po);this.Bn.DO(Qr);this.BY.A1(0x3F);this.BY.
H(I6);this.BY.L(A.jb.Text);this.I3.H(Qs);this.I3.L(0xFF000000);this.J(this.CO,0);
this.J(this.If,0);this.J(this.Bn,0);this.J(this.BY,0);this.J(this.I3,0);this.CO.
Eq=[this,this.AdS];this.CO.AxF(this.If);this.If.AGE=[this,this.BCz];this.If.ZE=[
this,this.AA7];this.Bn.AS9=[this,this.BB4];this.Bn.D3=[this,this.A4k];this.Bn.Ly=[
this,this.BCs];},_Done:function(){this.__proto__=A.Core.P;this.CO._Done();this.If.
_Done();this.Bn._Done();this.BY._Done();this.I3._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.CO._ReInit();this.If._ReInit(
);this.Bn._ReInit();this.BY._ReInit();this.I3._ReInit();},_Mark:function(D){var B;
A.Core.P._Mark.call(this,D);if((B=this.AE5)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.A_C)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.CO)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.If)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Bn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.I3)._cycle!=D)B._Mark(B._cycle=D);},_className:"DropDown::DDItemList"};C.
DU={Data:null,AD:null,ADq:null,AvY:null,Ab_:null,Q:null,Ael:null,JE:null,Bn:null
,HR:null,Ab2:null,Ab$:100,GT:20,Bdw:A.wg,A6P:0xFF252528,AN0:0xFF252528,AN5:0xFFF1EEEA
,A6Q:0xFFFAFFFE,AN8:0xFFF8FDFF,AN1:0xFF0008C1,Az1:0,AN9:0xFF7EFEFF,AOr:-1,ACQ:0xFF000000
,BiU:0xFFFAFFFE,BiV:0,CS:function(){this.BkS(this);},Init:function(aArg){this.ATQ(
this.A6P);this.Asr(this.ADq);this.ATR(this.A6Q);},Kx:function(C2,aClip,aOffset,Cl
,aBlend){A.Core.P.Kx.call(this,C2,aClip,aOffset,Cl,aBlend);if(!A.aaY(this.Bdw,this.
M)){this.Bdw=this.M;A.pe([this,this.BzC],this);}},Bl:function(aSize){var B;A.Core.
P.Bl.call(this,aSize);this.JE.H([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);this.JE.H([].
concat(this.JE.M[0],this.JE.M.slice(1,4)));this.JE.H(A.abN(this.JE.M,this.JE.M[2
]-((B=this.Ab2.M)[2]-B[0])));this.JE.H(A.abP(this.JE.M,this.JE.M[1]));this.JE.H([
].concat(this.JE.M.slice(0,3),this.JE.M[3]));},Au:function(E){if(A.aaZ(this.Q,E)
)return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.
C7],E,0);if(!!E)A.pe([this,this.C7],this);},A_2:function(E){if(this.Data===E)return;
this.Data=E;A.pe([this,this.Bhq],this);},Bm0:function(G){var B;if(!this.AD)return;
var Gk=this.AD.CO.G8;var AaX=(C.AC1.isPrototypeOf(B=this.AD.CO.Ck)?B:null);if(!!
AaX){if(this.Data.Arz()>Gk){AaX.Bnf(this.Data.Av3(Gk));AaX.WZ(this.AN0);AaX.A6r=
this.AN1;AaX.BaS=this.AN9;AaX.S(this.AvY);AaX.K6=this.AN8;AaX.A6(0x12);AaX.Bc.L(
this.AN5);AaX.Hp(CK);}AaX.H(A.abK(AaX.M,[(B=this.AD.CO.M)[2]-B[0],this.AD.CO.GT]
));}},BBL:function(G){var F;if(!!this.Q){(F=this.Q,F[2].call(F[0],this.AD.FS()));
A.abo(this.Q,0);}A.pe([this,this.A5j],this);},A5j:function(G){if(!this.AD){this.
BAe(this);if(!this.AD)return;this.HR.Cy=0;this.HR.B5=this.AD.Ab$;this.AD.Aq(true
);}else{this.HR.Cy=this.AD.Ab$;this.HR.B5=0;this.AD.Aq(false);}this.HR.Aq(true);
this.AD.Bnv(this.Ab$<(this.AD.ATm()*this.AD.Ase()));},BAe:function(G){var B;if(!
this.Data)return;this.Ab_=A._NewObject(C.AO1,0);this.AD=A._NewObject(C.AOi,0);this.
AD.BoC([this,this.Bm0]);this.AD.BoA([this,this.BBL]);this.AD.Afp(this.GT);this.AD.
JH(this.Data.Arz());this.AD.I3.L(this.ACQ);if(this.Ab$>(this.AD.ATm()*this.AD.Ase(
)))this.Asz(this.AD.ATm()*this.AD.Ase());this.AD.Asz(this.Ab$);this.AD.If.Gf=[0,
this.Ab$];this.AD.H(this.M);this.AD.Aq(false);this.AD.GX(this.Az1);var IO=this.Iu(
);if(!!IO){this.Ab_.H([0,0,(B=IO.M)[2]-B[0],B[3]-B[1]]);this.Ab_.AuD=[this,this.
A5j];this.Ab_.J(this.AD,0);IO.J(this.Ab_,0);IO.ZW(this.Ab_);IO.ANy(this.Ab_);}},
Asz:function(E){if(this.Ab$===E)return;this.Ab$=E;if(this.AOr<0)this.AOr=E;},AA3:
function(G){var B;if(!this.AD||!this.Iu())return;var AJZ=this.BAS(this);this.AD.
H([].concat(AJZ[0],this.AD.M.slice(1,4)));this.AD.H(A.abN(this.AD.M,AJZ[2]));this.
AD.H(A.abP(this.AD.M,AJZ[3]));this.AD.H([].concat(this.AD.M.slice(0,3),AJZ[3]+this.
HR.A4));if((this.AD.M[3]>this.Iu().M[3])&&(this.AD.M[3]!==((B=this.Iu().M)[3]-B[
1])))this.AD.H([].concat(this.AD.M.slice(0,3),this.Iu().M[3]));if((this.AD.M[1]<
this.Iu().M[1])&&(this.AD.M[3]!==((B=this.Iu().M)[3]-B[1])))this.AD.H(A.abP(this.
AD.M,this.Iu().M[1]));},Bhq:function(G){this.JE.R(this.Data.Av3(this.Az1));},Ajb:
function(G){if((!this.AD||!this.Ab_)||!this.Iu())return;if(!this.AD.A9I()){this.
Iu().ADg(this.Ab_);this.Iu().HT(this.Ab_);this.AD=null;}},BzC:function(G){var B;
if(!!this.AD&&(((this.M[0]!==this.AD.M[0])||(this.M[2]!==this.AD.M[2]))||(this.M[
3]!==this.AD.M[1])))this.AD.H([this.M[0],this.M[3],this.M[2],this.M[3]+((B=this.
AD.M)[3]-B[1])]);},Asr:function(E){this.ADq=E;this.JE.S(E);},Axj:function(E){if(
this.AvY===E)return;this.AvY=E;},ATQ:function(E){this.A6P=E;this.Ael.L(E);},A_P:
function(E){if(this.AN0===E)return;this.AN0=E;},A_U:function(E){if(this.AN5===E)
return;this.AN5=E;},ATR:function(E){this.A6Q=E;this.JE.L(E);},A_V:function(E){if(
this.AN8===E)return;this.AN8=E;},A_Q:function(E){if(this.AN1===E)return;this.AN1=
E;},C7:function(G){var F;if(!!this.Q){this.Az1=(F=this.Q,F[1].call(F[0]));if(!!this.
AD)this.AD.GX(this.Az1);this.Bhq(this);}},BAS:function(App){var B;var B2=App;var
AJY=App.M;var Azw=Ht;while(!!B2){var AaM=B2.FJ;if(!B2.Ab&&(B2!==App)){B2.Bj(AJY);
return A.abh([0,0,(B=App.M)[2]-B[0],B[3]-B[1]],Azw);}if(!!AaM){if(((B=AaM.Q6)[0]>=
B[2])||(B[1]>=B[3])){A.we(B2,0);A.we(AaM,0);}AaM.Q6=A.wC(AaM.Q6,AJY);}if(!((B2.U&
0x1)===0x1))return A.abh([0,0,(B=App.M)[2]-B[0],B[3]-B[1]],Azw);if(B2===App)AJY=
A.lb(A.abh(AJY,B2.M.slice(0,2)),B2.M);Azw=A.abf(Azw,B2.M.slice(0,2));B2=B2.Ab;}return A.
abh([0,0,(B=App.M)[2]-B[0],B[3]-B[1]],Azw);},A_W:function(E){if(this.AN9===E)return;
this.AN9=E;},BkS:function(G){this.Asz(this.AOr);if(!!this.AD&&!!this.AD.CO)this.
AD.CO.Ab3(0,this.AD.CO.A0);if(!!this.Data)this.JE.R(this.Data.Av3(this.Az1));},A_T:
function(E){if(this.ACQ===E)return;this.ACQ=E;if(!!this.AD)this.AD.I3.L(this.ACQ
);},A_S:function(E){this.BiU=E;this.Ab2.L(E);},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.acg.N_._Init.call(this.Ael={I:this},0);A.acg.Text._Init.call(this.
JE={I:this},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acl.Gp._Init.call(this.
HR={I:this},0);A.acg.Ap._Init.call(this.Ab2={I:this},0);this.__proto__=C.DU;this.
H(Fi);this.Ael.A1(0x3F);this.Ael.H(Fi);this.Ael.L(0xFF252528);this.JE.A1(0x3F);this.
JE.H(Fi);this.JE.R(A.jV);this.Bn.A1(0x3F);this.Bn.J8(Ht);this.Bn.KH(LL);this.Bn.
DE(Qt);this.Bn.DO(Kc);this.HR.HS(1);this.HR.Fu(250);this.Ab2.A1(0x3A);this.Ab2.H(
Ot);this.Ab2.Cx(1);this.BiV=A.jb.Text;this.J(this.Ael,0);this.J(this.JE,0);this.
J(this.Bn,0);this.J(this.Ab2,0);this.Ael.Ax(A.aaL(A.acw.AHW));this.JE.S(A.aaL(A.
fl.Ag));this.Bn.Ly=[this,this.A5j];this.HR.SZ=[this,this.Ajb];this.HR.AhL=[this,
this.AA3];this.ADq=A.aaL(A.fl.Ag);this.AvY=A.aaL(A.fl.Ak);this.Ab2.Ax(A.aaL(A.aci.
ASM));this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.Ael._Done(
);this.JE._Done();this.Bn._Done();this.HR._Done();this.Ab2._Done();A.Core.P._Done.
call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Ael._ReInit();this.
JE._ReInit();this.Bn._ReInit();this.HR._ReInit();this.Ab2._ReInit();this.JE.S(A.
aaL(A.fl.Ag));this.Asr(A.aaL(A.fl.Ag));this.Axj(A.aaL(A.fl.Ak));this.CS();},_Mark:
function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Data)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.AD)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ADq
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvY)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ab_)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Ael)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
JE)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HR)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab2)._cycle!=D)B._Mark(B._cycle=
D);},_className:"DropDown::DropDown"};C.AO1={AuD:null,Bn:null,BhO:function(G){var
B;(B=this.AuD)?B[1].call(B[0],this):null;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);A.Core.Bn._Init.call(this.Bn={I:this},0);this.__proto__=C.AO1;this.H(
Qu);this.Bn.A1(0x3F);this.Bn.J8(Ht);this.Bn.KH(LL);this.Bn.DE(M1);this.Bn.DO(RE);
this.J(this.Bn,0);this.Bn.AwE=[this,this.BhO];this.Bn.BI=[this,this.BhO];},_Done:
function(){this.__proto__=A.Core.P;this.Bn._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Bn._ReInit();},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.AuD)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Bn)._cycle!=D)B._Mark(B._cycle=D);},_className:"DropDown::EventCatcher"
};
C._Init=function(){C.AC1.__proto__=A.Core.P;C.AOi.__proto__=A.Core.P;C.DU.__proto__=
A.Core.P;C.AO1.__proto__=A.Core.P;};C._ReInit=function(){};C.DJ=function(D){};return C;
})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
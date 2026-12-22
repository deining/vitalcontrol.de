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
var Cg="Text";var BC=[0,0,100,24];var E_=[0,0,100,1];var Hu=[0,0];var I6=[0,0,100
,120];var IC=[100,0];var Po=[100,120];var Qr=[0,120];var Qs=[90,0,100,60];var CK=[
0,0,0,0];var Fi=[0,0,240,40];var LL=[240,0];var Qt=[240,40];var Kc=[0,40];var Ou=[
210,0,240,40];var Qu=[0,0,240,50];var M4=[240,50];var RD=[0,50];
C.Wa={Av5:function(aIndex){return A.jV;},ArB:function(){return 0;},_Init:function(
aArg){this.__proto__=C.Wa;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;}
,_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DropDown::DDData"};C.AC2={
B_:null,Background:null,Text:null,Bd:null,V:Cg,L7:0xFF000000,A6w:0xFF454545,BaU:
0,K6:0,Ks:0x12,Jn:A.wg,Bl:function(aSize){var B;A.Core.P.Bl.call(this,aSize);this.
Text.H([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);this.Text.H([].concat(this.Text.M[0]+
this.Jn[0],this.Text.M.slice(1,4)));this.Text.H(A.abN(this.Text.M,this.Text.M[2]-
this.Jn[2]));this.Text.H(A.abP(this.Text.M,this.Text.M[1]+this.Jn[1]));this.Text.
H([].concat(this.Text.M.slice(0,3),this.Text.M[3]-this.Jn[3]));},Aj:function(Ae){
var B;A.Core.P.Aj.call(this,Ae);if(((Ae&0x20)===0x20)){this.Background.L(this.A6w
);this.Text.L(this.BaU);}else{this.Background.L(this.L7);this.Text.L(this.K6);}}
,Bni:function(E){this.V=E;this.Text.R(E);},W2:function(E){this.L7=E;this.Background.
L(E);},S:function(E){this.B_=E;this.Text.S(E);},A6:function(E){this.Ks=E;this.Text.
A6(E);},Hq:function(E){if(A.aaY(this.Jn,E))return;this.Jn=E;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);
A.acg.Text._Init.call(this.Text={I:this},0);A.acg.AL._Init.call(this.Bd={I:this}
,0);this.__proto__=C.AC2;this.H(BC);this.Background.A1(0x3F);this.Background.H(BC
);this.Background.L(0xBE000000);this.Text.A1(0x3F);this.Text.H(BC);this.Text.R(Cg
);this.Text.L(0xFFFFFFFF);this.Bd.A1(0x1D);this.Bd.H(E_);this.Bd.L(0x9EFFFFFF);this.
J(this.Background,0);this.J(this.Text,0);this.J(this.Bd,0);this.Text.S(A.aaL(A.fl.
Ak));this.B_=A.aaL(A.fl.Ag);},_Done:function(){this.__proto__=A.Core.P;this.Background.
_Done();this.Text._Done();this.Bd._Done();A.Core.P._Done.call(this);},_ReInit:function(
){A.Core.P._ReInit.call(this);this.Background._ReInit();this.Text._ReInit();this.
Bd._ReInit();this.Text.S(A.aaL(A.fl.Ak));this.S(A.aaL(A.fl.Ag));},_Mark:function(
D){var B;A.Core.P._Mark.call(this,D);if((B=this.B_)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Background)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Text)._cycle!=
D)B._Mark(B._cycle=D);if((B=this.Bd)._cycle!=D)B._Mark(B._cycle=D);},_className:
"DropDown::DDItem"};C.AOj={AE6:null,A_E:null,CO:null,Ig:null,Bn:null,BY:null,I3:
null,Gw:0,A0:0,GT:0,Acb:0,ADg:false,A4p:function(G){if(this.Bn.JC>100){var Gk=this.
CO.A7X(this.Bn.H8);if(Gk<0)return;this.CO.GX(Gk);this.CO.HN(Gk,true,null,null);}
},BCv:function(G){var B;if(!this.Bn.N3){var Gk=this.CO.A7X(this.Bn.H8);if(Gk<0)return;
this.CO.GX(Gk);this.CO.HN(Gk,true,null,null);(B=this.AE6)?B[1].call(B[0],this):null;
}},AA7:function(G){this.Bn.Aq(true);},BoD:function(E){if(A.aa0(this.AE6,E))return;
this.AE6=E;},GX:function(E){this.Gw=E;this.CO.GX(E);},FS:function(){return this.
CO.Gw;},BB7:function(G){if(this.ADg){var He=A.abe(this.Bn.H8,this.Bn.Oa);if((He[
1]>8)||(He[1]<-8)){this.Iv().AOt(this.Ig,Hu);this.Bn.Aq(false);}}},JH:function(E
){this.A0=E;this.CO.JH(E);},BoF:function(E){this.A_E=E;this.CO.Hp=E;},Afr:function(
E){this.GT=E;this.CO.Afr(E);},ATp:function(){return this.CO.GT;},Bny:function(E){
if(this.ADg===E)return;this.ADg=E;},Asg:function(){return this.CO.A0;},AsB:function(
E){if(this.Acb===E)return;this.Acb=E;},BCC:function(G){},AdU:function(G){var B;var
VL=this.CO.M;var Aud=this.CO.Arz(0,this.CO.A0-1);var y1=(((VL[1]-Aud[1])*(VL[3]-
VL[1]))/(Aud[3]-Aud[1]))|0;var y2=(((VL[3]-Aud[1])*(VL[3]-VL[1]))/(Aud[3]-Aud[1]
))|0;if(y1<0)y1=0;if(y2>(VL[3]-VL[1]))y2=VL[3]-VL[1];this.I3.H([VL[2]-10,y1+VL[1
],VL[2],y2+VL[1]]);this.I3.Y(this.ADg);},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);A.Core.CO._Init.call(this.CO={I:this},0);A.Core.Ig._Init.call(this.Ig={
I:this},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acg.BY._Init.call(this.BY={
I:this},0);A.acg.AL._Init.call(this.I3={I:this},0);this.__proto__=C.AOj;this.H(I6
);this.CO.A1(0x3F);this.CO.H(I6);this.CO.GX(0);this.CO.JH(5);this.CO.Oi(C.AC2);this.
Ig.A1(0x3F);this.Ig.H(I6);this.Ig.AHk=false;this.Ig.Ban=false;this.Bn.A1(0x3F);this.
Bn.J8(Hu);this.Bn.KH(IC);this.Bn.DE(Po);this.Bn.DO(Qr);this.BY.A1(0x3F);this.BY.
H(I6);this.BY.L(A.jb.Text);this.I3.H(Qs);this.I3.L(0xFF000000);this.J(this.CO,0);
this.J(this.Ig,0);this.J(this.Bn,0);this.J(this.BY,0);this.J(this.I3,0);this.CO.
Eq=[this,this.AdU];this.CO.AxH(this.Ig);this.Ig.AGF=[this,this.BCC];this.Ig.ZG=[
this,this.AA7];this.Bn.AS$=[this,this.BB7];this.Bn.D3=[this,this.A4p];this.Bn.Ly=[
this,this.BCv];},_Done:function(){this.__proto__=A.Core.P;this.CO._Done();this.Ig.
_Done();this.Bn._Done();this.BY._Done();this.I3._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.CO._ReInit();this.Ig._ReInit(
);this.Bn._ReInit();this.BY._ReInit();this.I3._ReInit();},_Mark:function(D){var B;
A.Core.P._Mark.call(this,D);if((B=this.AE6)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.A_E)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.CO)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ig)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Bn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.I3)._cycle!=D)B._Mark(B._cycle=D);},_className:"DropDown::DDItemList"};C.
DU={Data:null,AD:null,ADr:null,Av0:null,Aca:null,Q:null,Aen:null,JE:null,Bn:null
,HS:null,Ab4:null,Acb:100,GT:20,Bdx:A.wg,A6U:0xFF252528,AN1:0xFF252528,AN6:0xFFF1EEEA
,A6V:0xFFFAFFFE,AN9:0xFFF8FDFF,AN2:0xFF0008C1,Az4:0,AN_:0xFF7EFEFF,AOs:-1,ACR:0xFF000000
,BiX:0xFFFAFFFE,BiY:0,CT:function(){this.BkV(this);},Init:function(aArg){this.ATT(
this.A6U);this.Ast(this.ADr);this.ATU(this.A6V);},Kx:function(C2,aClip,aOffset,Cl
,aBlend){A.Core.P.Kx.call(this,C2,aClip,aOffset,Cl,aBlend);if(!A.aaY(this.Bdx,this.
M)){this.Bdx=this.M;A.pe([this,this.BzF],this);}},Bl:function(aSize){var B;A.Core.
P.Bl.call(this,aSize);this.JE.H([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);this.JE.H([].
concat(this.JE.M[0],this.JE.M.slice(1,4)));this.JE.H(A.abN(this.JE.M,this.JE.M[2
]-((B=this.Ab4.M)[2]-B[0])));this.JE.H(A.abP(this.JE.M,this.JE.M[1]));this.JE.H([
].concat(this.JE.M.slice(0,3),this.JE.M[3]));},Au:function(E){if(A.aaZ(this.Q,E)
)return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.
C7],E,0);if(!!E)A.pe([this,this.C7],this);},A_4:function(E){if(this.Data===E)return;
this.Data=E;A.pe([this,this.Bht],this);},Bm3:function(G){var B;if(!this.AD)return;
var Gk=this.AD.CO.G9;var Aa0=(C.AC2.isPrototypeOf(B=this.AD.CO.Ck)?B:null);if(!!
Aa0){if(this.Data.ArB()>Gk){Aa0.Bni(this.Data.Av5(Gk));Aa0.W2(this.AN1);Aa0.A6w=
this.AN2;Aa0.BaU=this.AN_;Aa0.S(this.Av0);Aa0.K6=this.AN9;Aa0.A6(0x12);Aa0.Bd.L(
this.AN6);Aa0.Hq(CK);}Aa0.H(A.abK(Aa0.M,[(B=this.AD.CO.M)[2]-B[0],this.AD.CO.GT]
));}},BBO:function(G){var F;if(!!this.Q){(F=this.Q,F[2].call(F[0],this.AD.FS()));
A.abo(this.Q,0);}A.pe([this,this.A5o],this);},A5o:function(G){if(!this.AD){this.
BAh(this);if(!this.AD)return;this.HS.Cy=0;this.HS.B5=this.AD.Acb;this.AD.Aq(true
);}else{this.HS.Cy=this.AD.Acb;this.HS.B5=0;this.AD.Aq(false);}this.HS.Aq(true);
this.AD.Bny(this.Acb<(this.AD.ATp()*this.AD.Asg()));},BAh:function(G){var B;if(!
this.Data)return;this.Aca=A._NewObject(C.AO2,0);this.AD=A._NewObject(C.AOj,0);this.
AD.BoF([this,this.Bm3]);this.AD.BoD([this,this.BBO]);this.AD.Afr(this.GT);this.AD.
JH(this.Data.ArB());this.AD.I3.L(this.ACR);if(this.Acb>(this.AD.ATp()*this.AD.Asg(
)))this.AsB(this.AD.ATp()*this.AD.Asg());this.AD.AsB(this.Acb);this.AD.Ig.Gf=[0,
this.Acb];this.AD.H(this.M);this.AD.Aq(false);this.AD.GX(this.Az4);var IO=this.Iv(
);if(!!IO){this.Aca.H([0,0,(B=IO.M)[2]-B[0],B[3]-B[1]]);this.Aca.AuF=[this,this.
A5o];this.Aca.J(this.AD,0);IO.J(this.Aca,0);IO.ZY(this.Aca);IO.ANz(this.Aca);}},
AsB:function(E){if(this.Acb===E)return;this.Acb=E;if(this.AOs<0)this.AOs=E;},AA3:
function(G){var B;if(!this.AD||!this.Iv())return;var AJ0=this.BAV(this);this.AD.
H([].concat(AJ0[0],this.AD.M.slice(1,4)));this.AD.H(A.abN(this.AD.M,AJ0[2]));this.
AD.H(A.abP(this.AD.M,AJ0[3]));this.AD.H([].concat(this.AD.M.slice(0,3),AJ0[3]+this.
HS.A4));if((this.AD.M[3]>this.Iv().M[3])&&(this.AD.M[3]!==((B=this.Iv().M)[3]-B[
1])))this.AD.H([].concat(this.AD.M.slice(0,3),this.Iv().M[3]));if((this.AD.M[1]<
this.Iv().M[1])&&(this.AD.M[3]!==((B=this.Iv().M)[3]-B[1])))this.AD.H(A.abP(this.
AD.M,this.Iv().M[1]));},Bht:function(G){this.JE.R(this.Data.Av5(this.Az4));},Ajc:
function(G){if((!this.AD||!this.Aca)||!this.Iv())return;if(!this.AD.A9K()){this.
Iv().ADh(this.Aca);this.Iv().HU(this.Aca);this.AD=null;}},BzF:function(G){var B;
if(!!this.AD&&(((this.M[0]!==this.AD.M[0])||(this.M[2]!==this.AD.M[2]))||(this.M[
3]!==this.AD.M[1])))this.AD.H([this.M[0],this.M[3],this.M[2],this.M[3]+((B=this.
AD.M)[3]-B[1])]);},Ast:function(E){this.ADr=E;this.JE.S(E);},Axl:function(E){if(
this.Av0===E)return;this.Av0=E;},ATT:function(E){this.A6U=E;this.Aen.L(E);},A_R:
function(E){if(this.AN1===E)return;this.AN1=E;},A_W:function(E){if(this.AN6===E)
return;this.AN6=E;},ATU:function(E){this.A6V=E;this.JE.L(E);},A_X:function(E){if(
this.AN9===E)return;this.AN9=E;},A_S:function(E){if(this.AN2===E)return;this.AN2=
E;},C7:function(G){var F;if(!!this.Q){this.Az4=(F=this.Q,F[1].call(F[0]));if(!!this.
AD)this.AD.GX(this.Az4);this.Bht(this);}},BAV:function(Apr){var B;var B2=Apr;var
AJZ=Apr.M;var Azz=Hu;while(!!B2){var AaP=B2.FJ;if(!B2.Ab&&(B2!==Apr)){B2.Bj(AJZ);
return A.abh([0,0,(B=Apr.M)[2]-B[0],B[3]-B[1]],Azz);}if(!!AaP){if(((B=AaP.Q5)[0]>=
B[2])||(B[1]>=B[3])){A.we(B2,0);A.we(AaP,0);}AaP.Q5=A.wC(AaP.Q5,AJZ);}if(!((B2.U&
0x1)===0x1))return A.abh([0,0,(B=Apr.M)[2]-B[0],B[3]-B[1]],Azz);if(B2===Apr)AJZ=
A.lb(A.abh(AJZ,B2.M.slice(0,2)),B2.M);Azz=A.abf(Azz,B2.M.slice(0,2));B2=B2.Ab;}return A.
abh([0,0,(B=Apr.M)[2]-B[0],B[3]-B[1]],Azz);},A_Y:function(E){if(this.AN_===E)return;
this.AN_=E;},BkV:function(G){this.AsB(this.AOs);if(!!this.AD&&!!this.AD.CO)this.
AD.CO.Ab5(0,this.AD.CO.A0);if(!!this.Data)this.JE.R(this.Data.Av5(this.Az4));},A_V:
function(E){if(this.ACR===E)return;this.ACR=E;if(!!this.AD)this.AD.I3.L(this.ACR
);},A_U:function(E){this.BiX=E;this.Ab4.L(E);},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.acg.N$._Init.call(this.Aen={I:this},0);A.acg.Text._Init.call(this.
JE={I:this},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acl.Gp._Init.call(this.
HS={I:this},0);A.acg.Ap._Init.call(this.Ab4={I:this},0);this.__proto__=C.DU;this.
H(Fi);this.Aen.A1(0x3F);this.Aen.H(Fi);this.Aen.L(0xFF252528);this.JE.A1(0x3F);this.
JE.H(Fi);this.JE.R(A.jV);this.Bn.A1(0x3F);this.Bn.J8(Hu);this.Bn.KH(LL);this.Bn.
DE(Qt);this.Bn.DO(Kc);this.HS.HT(1);this.HS.Fu(250);this.Ab4.A1(0x3A);this.Ab4.H(
Ou);this.Ab4.Cx(1);this.BiY=A.jb.Text;this.J(this.Aen,0);this.J(this.JE,0);this.
J(this.Bn,0);this.J(this.Ab4,0);this.Aen.Ax(A.aaL(A.acw.AHX));this.JE.S(A.aaL(A.
fl.Ag));this.Bn.Ly=[this,this.A5o];this.HS.SY=[this,this.Ajc];this.HS.AhL=[this,
this.AA3];this.ADr=A.aaL(A.fl.Ag);this.Av0=A.aaL(A.fl.Ak);this.Ab4.Ax(A.aaL(A.aci.
ASO));this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.Aen._Done(
);this.JE._Done();this.Bn._Done();this.HS._Done();this.Ab4._Done();A.Core.P._Done.
call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Aen._ReInit();this.
JE._ReInit();this.Bn._ReInit();this.HS._ReInit();this.Ab4._ReInit();this.JE.S(A.
aaL(A.fl.Ag));this.Ast(A.aaL(A.fl.Ag));this.Axl(A.aaL(A.fl.Ak));this.CT();},_Mark:
function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Data)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.AD)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ADr
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Av0)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Aca)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Aen)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
JE)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HS)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Ab4)._cycle!=D)B._Mark(B._cycle=
D);},_className:"DropDown::DropDown"};C.AO2={AuF:null,Bn:null,BhR:function(G){var
B;(B=this.AuF)?B[1].call(B[0],this):null;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);A.Core.Bn._Init.call(this.Bn={I:this},0);this.__proto__=C.AO2;this.H(
Qu);this.Bn.A1(0x3F);this.Bn.J8(Hu);this.Bn.KH(LL);this.Bn.DE(M4);this.Bn.DO(RD);
this.J(this.Bn,0);this.Bn.AwG=[this,this.BhR];this.Bn.BJ=[this,this.BhR];},_Done:
function(){this.__proto__=A.Core.P;this.Bn._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Bn._ReInit();},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.AuF)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Bn)._cycle!=D)B._Mark(B._cycle=D);},_className:"DropDown::EventCatcher"
};
C._Init=function(){C.AC2.__proto__=A.Core.P;C.AOj.__proto__=A.Core.P;C.DU.__proto__=
A.Core.P;C.AO2.__proto__=A.Core.P;};C._ReInit=function(){};C.DK=function(D){};return C;
})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */
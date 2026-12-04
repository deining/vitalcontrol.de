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
var Cg="Text";var BC=[0,0,100,24];var E_=[0,0,100,1];var Ht=[0,0];var I5=[0,0,100
,120];var Iy=[100,0];var Pk=[100,120];var Qn=[0,120];var Qo=[90,0,100,60];var CK=[
0,0,0,0];var Fi=[0,0,240,40];var LK=[240,0];var Qp=[240,40];var Kb=[0,40];var Oq=[
210,0,240,40];var Qq=[0,0,240,50];var M0=[240,50];var Tn=[0,50];
C.V8={AvN:function(aIndex){return A.jV;},Arc:function(){return 0;},_Init:function(
aArg){this.__proto__=C.V8;A.h7++;},_Done:function(){this.__proto__=null;A.h7--;}
,_ReInit:function(){},_Mark:function(D){var B;if((B=this.I)&&(B._cycle!=D))B._Mark(
B._cycle=D);},I:null,_cycle:0,_observers:null,_className:"DropDown::DDData"};C.ACU={
B_:null,Background:null,Text:null,Bc:null,V:Cg,L6:0xFF000000,A6k:0xFF454545,BaM:
0,K3:0,Kq:0x12,Jm:A.wg,Bl:function(aSize){var B;A.Core.P.Bl.call(this,aSize);this.
Text.H([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);this.Text.H([].concat(this.Text.M[0]+
this.Jm[0],this.Text.M.slice(1,4)));this.Text.H(A.abN(this.Text.M,this.Text.M[2]-
this.Jm[2]));this.Text.H(A.abP(this.Text.M,this.Text.M[1]+this.Jm[1]));this.Text.
H([].concat(this.Text.M.slice(0,3),this.Text.M[3]-this.Jm[3]));},Aj:function(Ae){
var B;A.Core.P.Aj.call(this,Ae);if(((Ae&0x20)===0x20)){this.Background.L(this.A6k
);this.Text.L(this.BaM);}else{this.Background.L(this.L6);this.Text.L(this.K3);}}
,Bm8:function(E){this.V=E;this.Text.R(E);},WW:function(E){this.L6=E;this.Background.
L(E);},S:function(E){this.B_=E;this.Text.S(E);},A6:function(E){this.Kq=E;this.Text.
A6(E);},Hp:function(E){if(A.aaY(this.Jm,E))return;this.Jm=E;},_Init:function(aArg
){A.Core.P._Init.call(this,aArg);A.acg.AL._Init.call(this.Background={I:this},0);
A.acg.Text._Init.call(this.Text={I:this},0);A.acg.AL._Init.call(this.Bc={I:this}
,0);this.__proto__=C.ACU;this.H(BC);this.Background.A1(0x3F);this.Background.H(BC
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
"DropDown::DDItem"};C.AOd={AEY:null,A_w:null,CO:null,Ic:null,Bn:null,BY:null,I2:
null,Gw:0,A0:0,GT:0,Ab6:0,AC_:false,A4d:function(G){if(this.Bn.JB>100){var Gk=this.
CO.A7N(this.Bn.H5);if(Gk<0)return;this.CO.GX(Gk);this.CO.HL(Gk,true,null,null);}
},BCf:function(G){var B;if(!this.Bn.NZ){var Gk=this.CO.A7N(this.Bn.H5);if(Gk<0)return;
this.CO.GX(Gk);this.CO.HL(Gk,true,null,null);(B=this.AEY)?B[1].call(B[0],this):null;
}},AA2:function(G){this.Bn.Aq(true);},Bor:function(E){if(A.aa0(this.AEY,E))return;
this.AEY=E;},GX:function(E){this.Gw=E;this.CO.GX(E);},FS:function(){return this.
CO.Gw;},BBR:function(G){if(this.AC_){var Hd=A.abe(this.Bn.H5,this.Bn.N8);if((Hd[
1]>8)||(Hd[1]<-8)){this.Ir().AOn(this.Ic,Ht);this.Bn.Aq(false);}}},JG:function(E
){this.A0=E;this.CO.JG(E);},Bot:function(E){this.A_w=E;this.CO.Ho=E;},Afl:function(
E){this.GT=E;this.CO.Afl(E);},ATg:function(){return this.CO.GT;},Bnm:function(E){
if(this.AC_===E)return;this.AC_=E;},ArT:function(){return this.CO.A0;},Asc:function(
E){if(this.Ab6===E)return;this.Ab6=E;},BCm:function(G){},AdN:function(G){var B;var
VG=this.CO.M;var AtY=this.CO.Ara(0,this.CO.A0-1);var y1=(((VG[1]-AtY[1])*(VG[3]-
VG[1]))/(AtY[3]-AtY[1]))|0;var y2=(((VG[3]-AtY[1])*(VG[3]-VG[1]))/(AtY[3]-AtY[1]
))|0;if(y1<0)y1=0;if(y2>(VG[3]-VG[1]))y2=VG[3]-VG[1];this.I2.H([VG[2]-10,y1+VG[1
],VG[2],y2+VG[1]]);this.I2.Y(this.AC_);},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);A.Core.CO._Init.call(this.CO={I:this},0);A.Core.Ic._Init.call(this.Ic={
I:this},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acg.BY._Init.call(this.BY={
I:this},0);A.acg.AL._Init.call(this.I2={I:this},0);this.__proto__=C.AOd;this.H(I5
);this.CO.A1(0x3F);this.CO.H(I5);this.CO.GX(0);this.CO.JG(5);this.CO.Oe(C.ACU);this.
Ic.A1(0x3F);this.Ic.H(I5);this.Ic.AHc=false;this.Ic.Baf=false;this.Bn.A1(0x3F);this.
Bn.J7(Ht);this.Bn.KF(Iy);this.Bn.DE(Pk);this.Bn.DO(Qn);this.BY.A1(0x3F);this.BY.
H(I5);this.BY.L(A.jb.Text);this.I2.H(Qo);this.I2.L(0xFF000000);this.J(this.CO,0);
this.J(this.Ic,0);this.J(this.Bn,0);this.J(this.BY,0);this.J(this.I2,0);this.CO.
Eq=[this,this.AdN];this.CO.Axp(this.Ic);this.Ic.AGx=[this,this.BCm];this.Ic.ZB=[
this,this.AA2];this.Bn.AS3=[this,this.BBR];this.Bn.D3=[this,this.A4d];this.Bn.Lx=[
this,this.BCf];},_Done:function(){this.__proto__=A.Core.P;this.CO._Done();this.Ic.
_Done();this.Bn._Done();this.BY._Done();this.I2._Done();A.Core.P._Done.call(this
);},_ReInit:function(){A.Core.P._ReInit.call(this);this.CO._ReInit();this.Ic._ReInit(
);this.Bn._ReInit();this.BY._ReInit();this.I2._ReInit();},_Mark:function(D){var B;
A.Core.P._Mark.call(this,D);if((B=this.AEY)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.A_w)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=D);if((B=this.CO)._cycle
!=D)B._Mark(B._cycle=D);if((B=this.Ic)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
Bn)._cycle!=D)B._Mark(B._cycle=D);if((B=this.BY)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.I2)._cycle!=D)B._Mark(B._cycle=D);},_className:"DropDown::DDItemList"};C.
DU={Data:null,AD:null,ADj:null,AvI:null,Ab5:null,Q:null,Aeh:null,JD:null,Bn:null
,HQ:null,AbX:null,Ab6:100,GT:20,Bdq:A.wg,A6J:0xFF252528,ANU:0xFF252528,ANZ:0xFFF1EEEA
,A6K:0xFFFAFFFE,AN2:0xFFF8FDFF,ANV:0xFF0008C1,AzX:0,AN3:0xFF7EFEFF,AOm:-1,ACK:0xFF000000
,BiO:0xFFFAFFFE,BiP:0,CS:function(){this.BkJ(this);},Init:function(aArg){this.ATK(
this.A6J);this.Ar6(this.ADj);this.ATL(this.A6K);},Kv:function(C2,aClip,aOffset,Cl
,aBlend){A.Core.P.Kv.call(this,C2,aClip,aOffset,Cl,aBlend);if(!A.aaY(this.Bdq,this.
M)){this.Bdq=this.M;A.pe([this,this.Bzr],this);}},Bl:function(aSize){var B;A.Core.
P.Bl.call(this,aSize);this.JD.H([0,0,(B=this.M)[2]-B[0],B[3]-B[1]]);this.JD.H([].
concat(this.JD.M[0],this.JD.M.slice(1,4)));this.JD.H(A.abN(this.JD.M,this.JD.M[2
]-((B=this.AbX.M)[2]-B[0])));this.JD.H(A.abP(this.JD.M,this.JD.M[1]));this.JD.H([
].concat(this.JD.M.slice(0,3),this.JD.M[3]));},Au:function(E){if(A.aaZ(this.Q,E)
)return;if(!!this.Q)A.z$([this,this.C7],this.Q,0);this.Q=E;if(!!E)A.zX([this,this.
C7],E,0);if(!!E)A.pe([this,this.C7],this);},A_W:function(E){if(this.Data===E)return;
this.Data=E;A.pe([this,this.Bhk],this);},BmR:function(G){var B;if(!this.AD)return;
var Gk=this.AD.CO.G8;var AaS=(C.ACU.isPrototypeOf(B=this.AD.CO.Ck)?B:null);if(!!
AaS){if(this.Data.Arc()>Gk){AaS.Bm8(this.Data.AvN(Gk));AaS.WW(this.ANU);AaS.A6k=
this.ANV;AaS.BaM=this.AN3;AaS.S(this.AvI);AaS.K3=this.AN2;AaS.A6(0x12);AaS.Bc.L(
this.ANZ);AaS.Hp(CK);}AaS.H(A.abK(AaS.M,[(B=this.AD.CO.M)[2]-B[0],this.AD.CO.GT]
));}},BBy:function(G){var F;if(!!this.Q){(F=this.Q,F[2].call(F[0],this.AD.FS()));
A.abo(this.Q,0);}A.pe([this,this.A5c],this);},A5c:function(G){if(!this.AD){this.
Bz4(this);if(!this.AD)return;this.HQ.Cy=0;this.HQ.B5=this.AD.Ab6;this.AD.Aq(true
);}else{this.HQ.Cy=this.AD.Ab6;this.HQ.B5=0;this.AD.Aq(false);}this.HQ.Aq(true);
this.AD.Bnm(this.Ab6<(this.AD.ATg()*this.AD.ArT()));},Bz4:function(G){var B;if(!
this.Data)return;this.Ab5=A._NewObject(C.AOV,0);this.AD=A._NewObject(C.AOd,0);this.
AD.Bot([this,this.BmR]);this.AD.Bor([this,this.BBy]);this.AD.Afl(this.GT);this.AD.
JG(this.Data.Arc());this.AD.I2.L(this.ACK);if(this.Ab6>(this.AD.ATg()*this.AD.ArT(
)))this.Asc(this.AD.ATg()*this.AD.ArT());this.AD.Asc(this.Ab6);this.AD.Ic.Gf=[0,
this.Ab6];this.AD.H(this.M);this.AD.Aq(false);this.AD.GX(this.AzX);var IN=this.Ir(
);if(!!IN){this.Ab5.H([0,0,(B=IN.M)[2]-B[0],B[3]-B[1]]);this.Ab5.Aun=[this,this.
A5c];this.Ab5.J(this.AD,0);IN.J(this.Ab5,0);IN.ZT(this.Ab5);IN.ANs(this.Ab5);}},
Asc:function(E){if(this.Ab6===E)return;this.Ab6=E;if(this.AOm<0)this.AOm=E;},AAY:
function(G){var B;if(!this.AD||!this.Ir())return;var AJR=this.BAH(this);this.AD.
H([].concat(AJR[0],this.AD.M.slice(1,4)));this.AD.H(A.abN(this.AD.M,AJR[2]));this.
AD.H(A.abP(this.AD.M,AJR[3]));this.AD.H([].concat(this.AD.M.slice(0,3),AJR[3]+this.
HQ.A4));if((this.AD.M[3]>this.Ir().M[3])&&(this.AD.M[3]!==((B=this.Ir().M)[3]-B[
1])))this.AD.H([].concat(this.AD.M.slice(0,3),this.Ir().M[3]));if((this.AD.M[1]<
this.Ir().M[1])&&(this.AD.M[3]!==((B=this.Ir().M)[3]-B[1])))this.AD.H(A.abP(this.
AD.M,this.Ir().M[1]));},Bhk:function(G){this.JD.R(this.Data.AvN(this.AzX));},Ai1:
function(G){if((!this.AD||!this.Ab5)||!this.Ir())return;if(!this.AD.A9C()){this.
Ir().AC$(this.Ab5);this.Ir().HS(this.Ab5);this.AD=null;}},Bzr:function(G){var B;
if(!!this.AD&&(((this.M[0]!==this.AD.M[0])||(this.M[2]!==this.AD.M[2]))||(this.M[
3]!==this.AD.M[1])))this.AD.H([this.M[0],this.M[3],this.M[2],this.M[3]+((B=this.
AD.M)[3]-B[1])]);},Ar6:function(E){this.ADj=E;this.JD.S(E);},Aw5:function(E){if(
this.AvI===E)return;this.AvI=E;},ATK:function(E){this.A6J=E;this.Aeh.L(E);},A_J:
function(E){if(this.ANU===E)return;this.ANU=E;},A_O:function(E){if(this.ANZ===E)
return;this.ANZ=E;},ATL:function(E){this.A6K=E;this.JD.L(E);},A_P:function(E){if(
this.AN2===E)return;this.AN2=E;},A_K:function(E){if(this.ANV===E)return;this.ANV=
E;},C7:function(G){var F;if(!!this.Q){this.AzX=(F=this.Q,F[1].call(F[0]));if(!!this.
AD)this.AD.GX(this.AzX);this.Bhk(this);}},BAH:function(Ao4){var B;var B2=Ao4;var
AJQ=Ao4.M;var Azs=Ht;while(!!B2){var AaH=B2.FJ;if(!B2.Ab&&(B2!==Ao4)){B2.Bj(AJQ);
return A.abh([0,0,(B=Ao4.M)[2]-B[0],B[3]-B[1]],Azs);}if(!!AaH){if(((B=AaH.Q3)[0]>=
B[2])||(B[1]>=B[3])){A.we(B2,0);A.we(AaH,0);}AaH.Q3=A.wC(AaH.Q3,AJQ);}if(!((B2.U&
0x1)===0x1))return A.abh([0,0,(B=Ao4.M)[2]-B[0],B[3]-B[1]],Azs);if(B2===Ao4)AJQ=
A.lb(A.abh(AJQ,B2.M.slice(0,2)),B2.M);Azs=A.abf(Azs,B2.M.slice(0,2));B2=B2.Ab;}return A.
abh([0,0,(B=Ao4.M)[2]-B[0],B[3]-B[1]],Azs);},A_Q:function(E){if(this.AN3===E)return;
this.AN3=E;},BkJ:function(G){this.Asc(this.AOm);if(!!this.AD&&!!this.AD.CO)this.
AD.CO.AbY(0,this.AD.CO.A0);if(!!this.Data)this.JD.R(this.Data.AvN(this.AzX));},A_N:
function(E){if(this.ACK===E)return;this.ACK=E;if(!!this.AD)this.AD.I2.L(this.ACK
);},A_M:function(E){this.BiO=E;this.AbX.L(E);},_Init:function(aArg){A.Core.P._Init.
call(this,aArg);A.acg.N7._Init.call(this.Aeh={I:this},0);A.acg.Text._Init.call(this.
JD={I:this},0);A.Core.Bn._Init.call(this.Bn={I:this},0);A.acl.Gp._Init.call(this.
HQ={I:this},0);A.acg.Ap._Init.call(this.AbX={I:this},0);this.__proto__=C.DU;this.
H(Fi);this.Aeh.A1(0x3F);this.Aeh.H(Fi);this.Aeh.L(0xFF252528);this.JD.A1(0x3F);this.
JD.H(Fi);this.JD.R(A.jV);this.Bn.A1(0x3F);this.Bn.J7(Ht);this.Bn.KF(LK);this.Bn.
DE(Qp);this.Bn.DO(Kb);this.HQ.HR(1);this.HQ.Fu(250);this.AbX.A1(0x3A);this.AbX.H(
Oq);this.AbX.Cx(1);this.BiP=A.jb.Text;this.J(this.Aeh,0);this.J(this.JD,0);this.
J(this.Bn,0);this.J(this.AbX,0);this.Aeh.Ax(A.aaL(A.acw.AHO));this.JD.S(A.aaL(A.
fl.Ag));this.Bn.Lx=[this,this.A5c];this.HQ.SU=[this,this.Ai1];this.HQ.AhC=[this,
this.AAY];this.ADj=A.aaL(A.fl.Ag);this.AvI=A.aaL(A.fl.Ak);this.AbX.Ax(A.aaL(A.aci.
ASG));this.Init(aArg);},_Done:function(){this.__proto__=A.Core.P;this.Aeh._Done(
);this.JD._Done();this.Bn._Done();this.HQ._Done();this.AbX._Done();A.Core.P._Done.
call(this);},_ReInit:function(){A.Core.P._ReInit.call(this);this.Aeh._ReInit();this.
JD._ReInit();this.Bn._ReInit();this.HQ._ReInit();this.AbX._ReInit();this.JD.S(A.
aaL(A.fl.Ag));this.Ar6(A.aaL(A.fl.Ag));this.Aw5(A.aaL(A.fl.Ak));this.CS();},_Mark:
function(D){var B;A.Core.P._Mark.call(this,D);if((B=this.Data)&&(B._cycle!=D))B.
_Mark(B._cycle=D);if((B=this.AD)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.ADj
)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.AvI)&&(B._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Ab5)&&(B._cycle!=D))B._Mark(B._cycle=D);if((B=this.Q)&&((B=B[0])._cycle
!=D))B._Mark(B._cycle=D);if((B=this.Aeh)._cycle!=D)B._Mark(B._cycle=D);if((B=this.
JD)._cycle!=D)B._Mark(B._cycle=D);if((B=this.Bn)._cycle!=D)B._Mark(B._cycle=D);if((
B=this.HQ)._cycle!=D)B._Mark(B._cycle=D);if((B=this.AbX)._cycle!=D)B._Mark(B._cycle=
D);},_className:"DropDown::DropDown"};C.AOV={Aun:null,Bn:null,BhI:function(G){var
B;(B=this.Aun)?B[1].call(B[0],this):null;},_Init:function(aArg){A.Core.P._Init.call(
this,aArg);A.Core.Bn._Init.call(this.Bn={I:this},0);this.__proto__=C.AOV;this.H(
Qq);this.Bn.A1(0x3F);this.Bn.J7(Ht);this.Bn.KF(LK);this.Bn.DE(M0);this.Bn.DO(Tn);
this.J(this.Bn,0);this.Bn.Awo=[this,this.BhI];this.Bn.BH=[this,this.BhI];},_Done:
function(){this.__proto__=A.Core.P;this.Bn._Done();A.Core.P._Done.call(this);},_ReInit:
function(){A.Core.P._ReInit.call(this);this.Bn._ReInit();},_Mark:function(D){var
B;A.Core.P._Mark.call(this,D);if((B=this.Aun)&&((B=B[0])._cycle!=D))B._Mark(B._cycle=
D);if((B=this.Bn)._cycle!=D)B._Mark(B._cycle=D);},_className:"DropDown::EventCatcher"
};
C._Init=function(){C.ACU.__proto__=A.Core.P;C.AOd.__proto__=A.Core.P;C.DU.__proto__=
A.Core.P;C.AOV.__proto__=A.Core.P;};C._ReInit=function(){};C.DJ=function(D){};return C;
})();

/* VitalControl demonstration application, © Urban GmbH & Co.KG 2025 */